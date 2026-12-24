// What a policy proves (src/policy.mjs) and which dynamic SQL can be set aside (src/dynamic.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { anyOf, allOf, REACH_ORDER } from "../src/reach.mjs";
import { executeTemplate, dynamicEffect, doBlockMayChangeAccess } from "../src/dynamic.mjs";
import { unroll } from "../src/unroll.mjs";
import { parseSqlFile } from "../src/rolelock.mjs";
import { ensureParser } from "../src/map.mjs";
import { assertIsolatedHome, mapTree, find } from "./helpers.mjs";

assertIsolatedHome();

const BASE = `create table public.user_roles (user_id uuid, role text);
alter table public.user_roles enable row level security;
create table public.profiles (id uuid primary key, tenant_id uuid, role text);
alter table public.profiles enable row level security;
`;
const reach = async (using, extra = "", files = {}) => {
  const r = await mapTree({ "supabase/migrations/20250101000000_a.sql": `${BASE}${extra}
create table public.t (id uuid primary key, user_id uuid, team_id uuid, tenant_id uuid, email text, is_public boolean);
alter table public.t enable row level security;
create policy p on public.t for select using (${using});`, ...files });
  return find(r, "t").reach;
};
const table = (title, rows) => test(title, async () => { for (const [want, using, extra] of rows) assert.equal(await reach(using, extra), want, `${using}\n${extra ?? ""}`); });

test("combining answers: every pair, for OR and for AND", () => {
  const OR = ["anyone", "unknown", "signed-in", "members", "owner", "service-role"]; // the widest wins
  const AND = ["service-role", "owner", "members", "unknown", "signed-in", "anyone"]; // the narrowest known wins
  for (const a of REACH_ORDER) for (const b of REACH_ORDER) {
    assert.equal(anyOf([a, b]), OR.find((x) => x === a || x === b), `${a} or ${b}`);
    assert.equal(allOf([a, b]), AND.find((x) => x === a || x === b), `${a} and ${b}`);
  }
});

const HAS_ROLE = `create function public.has_role(_user_id uuid, _role text) returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from public.user_roles where user_id = _user_id and role = _role) $$;`;
const MY_ROLE = `create function public.my_role() returns text language sql stable security definer as $$ select role from public.profiles where id = auth.uid() $$;`;

table("a check that looks the caller up lets in only signed-in users who pass it", [
  ["members", "public.has_role(auth.uid(), 'admin')", HAS_ROLE],
  ["members", "(select public.has_role((select auth.uid()), 'admin'))", HAS_ROLE],
  ["members", "has_role(auth.uid(), 'admin') or auth.uid() = user_id", HAS_ROLE],
  ["members", "exists (select 1 from user_roles where user_id = auth.uid() and role = 'admin')"],
  ["members", "team_id in (select team_id from memberships where user_id = auth.uid())"],
  ["members", "tenant_id = (select tenant_id from profiles where id = auth.uid())"],
  ["members", "my_role() = 'admin'", MY_ROLE],
  ["members", "my_role() = any (array['admin', 'staff'])", MY_ROLE],
  ["members", "public.is_admin()", "create function public.is_admin() returns boolean language plpgsql stable as $$ begin return exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin'); end; $$;"],
  ["members", "(auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'"],
  ["members", "email = auth.email()"],
  ["members", "email = (auth.jwt() ->> 'email')"],
  ["owner", "user_id = auth.uid() and has_role(auth.uid(), 'paid')", HAS_ROLE],
]);

table("a check anybody signed in can pass is not a check", [
  ["signed-in", "(auth.jwt() -> 'user_metadata' ->> 'role') = 'admin'"],
  ["signed-in", "exists (select 1 from auth.users where id = auth.uid() and raw_user_meta_data ->> 'role' = 'admin')"],
  ["signed-in", "exists (select 1 from profiles where id = auth.uid())"],
]);

table("anything that could let more people in stays unknown", [
  ["unknown", "public.is_ok(user_id)"], // not in the files
  ["unknown", "has_role(user_id, 'admin')", HAS_ROLE], // asks about the row's user, not the caller
  ["unknown", "has_role(coalesce(auth.uid(), user_id), 'admin')", HAS_ROLE],
  ["unknown", "not has_role(auth.uid(), 'banned')", HAS_ROLE],
  ["unknown", "my_role() is null", MY_ROLE],
  ["unknown", "coalesce(my_role(), 'guest') = 'guest'", MY_ROLE],
  ["unknown", "my_role() is distinct from 'banned'", MY_ROLE],
  ["unknown", "(select count(*) from user_roles where user_id = auth.uid()) = 0"], // a count of nothing is 0, not null
  ["unknown", "exists (select count(*) from user_roles where user_id = auth.uid())"], // always one row
  ["unknown", "exists (select 1 from user_roles where user_id = auth.uid() or role = 'admin')"],
  ["unknown", "exists (select 1 from user_roles where user_id = auth.uid() union select 1)"],
  ["unknown", "exists (select 1 from user_roles r left join profiles p on p.id = auth.uid())"],
  ["unknown", "is_public"],
  ["unknown", "is_public = true or auth.uid() = user_id"],
  // In a SQL function a bare name that is also a column is the column: user_id = user_id is true for every row.
  ["unknown", "bad_role(auth.uid())", "create function public.bad_role(user_id uuid) returns boolean language sql stable as $$ select exists (select 1 from public.user_roles where user_id = user_id) $$;"],
  // Two functions with one name: which one runs depends on types.
  ["unknown", "has_role(auth.uid(), 'admin')", `${HAS_ROLE} create function public.has_role(_role text, _user_id uuid) returns boolean language sql as $$ select true $$;`],
  ["unknown", "loop_a(auth.uid())", "create function public.loop_a(u uuid) returns boolean language sql as $$ select public.loop_a(u) $$;"],
  ["unknown", "vars()", "create function public.vars() returns boolean language plpgsql as $$ declare r text; begin select role into r from public.profiles where id = auth.uid(); if r is null then return true; end if; return false; end; $$;"],
]);

test("a later migration that opens the function is followed; a version outside the migrations makes it unknown", async () => {
  const using = "has_role(auth.uid(), 'admin')";
  const open = HAS_ROLE.replace("create function", "create or replace function").replace(/as \$\$.*\$\$/, () => "as $$ select true $$");
  assert.equal(await reach(using, HAS_ROLE, { "supabase/migrations/20250102000000_b.sql": open }), "anyone");
  assert.equal(await reach(using, HAS_ROLE, { "scripts/patch.sql": open }), "unknown");
  assert.equal(await reach(using, HAS_ROLE, { "supabase/migrations/20250102000000_b.sql": `do $$ begin execute some_text; end $$;` }), "unknown");
});

test("the text EXECUTE runs is read only when it is one quoted template", () => {
  for (const [sql, want] of [
    ["execute 'drop policy a on b';", "drop policy a on b"],
    ["execute format('drop policy %I on public.b', x);", "drop policy %I on public.b"],
    ["EXECUTE format(\n  'comment on table b is ''x''', y);", "comment on table b is 'x'"],
    ["execute format($q$drop policy %I on b$q$, x);", "drop policy %I on b"],
    ["execute 'drop policy ' || x;", null], ["execute format('drop ' || y, x);", null], ["execute stmt;", null], ["execute 'open", null],
  ]) assert.equal(executeTemplate(sql), want, sql);
});

test("dynamic SQL: what can't let anyone new read a table is set aside, and nothing else", () => {
  for (const t of ["drop policy if exists %I on public.%I", "drop trigger if exists %I on %I", "create trigger t after insert on public.%I for each row execute function f()", "alter table %I drop constraint %I", "alter publication supabase_realtime add table public.%I", "alter function %s set search_path = public", "grant execute on function public.%I(%s) to anon", "grant all on public.%I to service_role", "revoke all on public.%I from anon", "create policy %I on public.%I for insert to authenticated with check (true)", "create policy %I on public.%I as restrictive for all using (x())"])
    assert.equal(dynamicEffect(t), null, t);
  for (const t of ["grant select on public.%I to anon", "grant select, insert on table public.%I to anon, authenticated", "grant all on %I to authenticated"]) assert.deepEqual(dynamicEffect(t), { grant: true }, t);
  for (const t of ["alter table public.%I enable row level security", "alter table %I force row level security"]) assert.deepEqual(dynamicEffect(t), { rls: true }, t);
  for (const t of ["create policy p on public.notes for select using (%s)".replace("%s", "true"), "alter table public.notes disable row level security", "grant select (%s) on public.notes to anon"]) assert.deepEqual(dynamicEffect(t), { table: "notes" }, t);
  assert.deepEqual(dynamicEffect("create policy %I on %I for insert with check (true); create policy a on b for select using (true)"), { table: "b" });
  for (const t of [null, "", "%s", "alter table %I %s", "alter table %I disable row level security", "alter table %I no force row level security", "create policy %I on %I for select using (true)", "create policy %I on %I using (true)", "alter policy %I on %I to anon", "alter policy %I on %I using (true)", "grant %s on public.%I to anon", "create view %I as select * from t", "alter table %I drop constraint %I; alter table %I disable row level security", "alter table %I owner to anon", "grant anon to %I", "alter table public.notes %s"])
    assert.equal(dynamicEffect(t), undefined, String(t));
});

test("a DO block is set aside only when nothing in it could be about access", () => {
  for (const t of ["do $$ begin alter publication supabase_realtime add table public.t; exception when duplicate_object then null; end $$", "do $$ begin if not exists (select 1 from pg_constraint where conname = 'x') then alter table public.t add constraint x check (length > 0); end if; end $$", "do $$ begin create type public.k as enum ('a'); end $$", "do $$ begin alter table t add column a text; end $$"])
    assert.equal(doBlockMayChangeAccess(t), false, t);
  for (const t of ["do $$ begin alter table t enable row level security; end $$", "do $$ begin create policy a on t using (true); end $$", "do $$ begin drop policy a on t; end $$", "do $$ begin perform open_up('t'); end $$", "do $$ begin execute x; end $$", "do $$ begin x := public.open_up('t'); end $$", "do $$ begin grant select on t to anon; end $$", "do $$ begin alter table t rename to u; end $$", "do $$ begin create view v as select * from t; end $$"])
    assert.equal(doBlockMayChangeAccess(t), true, t);
});

test("a DO block that loops over a list written in it is expanded into the statements it runs", async () => {
  await ensureParser();
  const run = (body, declare = "") => unroll(parseSqlFile("a.sql", `do $$ declare t text; r record; ${declare} begin ${body} end $$;`).statements[0])?.map((x) => x.text) ?? null;
  const T = "alter table public.%I enable row level security";
  const both = ["alter table public.a enable row level security", 'alter table public."B c" enable row level security'];
  assert.deepEqual(run(`foreach t in array array['a', 'B c'] loop execute format('${T}', t); end loop;`), both);
  assert.deepEqual(run(`foreach t in array names loop execute format('${T}', t); end loop;`, "names text[] := array['a', 'B c'];"), both);
  assert.deepEqual(run(`for r in select * from (values ('a', 1), ('B c', 2)) as s(name, n) loop execute format('${T}', r.name); end loop;`), both);
  assert.deepEqual(run(`for t in select unnest(array['a', 'B c']) loop execute format('${T}', t); end loop;`), both);
  assert.deepEqual(run(`for r in select x.name as k from (values ('a'), ('B c')) as x(name) loop execute 'alter table public.' || quote_ident(r.k) || ' enable row level security'; end loop;`), both);
  assert.deepEqual(run("foreach t in array array['a', 'b'] loop if t = 'b' then execute format('drop policy %1$I on %1$I', t); else raise notice 'skip %', t; end if; end loop;"), ["drop policy b on b"]);
  assert.deepEqual(run("t := 'a' || '_x'; execute format('comment on table %I is %L', t, 'it''s 100%');"), ["comment on table a_x is 'it''s 100%'"]);
  for (const no of ["for t in select tablename from pg_tables loop execute format('drop table %I', t); end loop;", "execute t;", "execute format('drop table %I', t);", "perform f();", "foreach t in array array['a'] loop drop policy t on t; end loop;", "execute format('drop table %I', current_user);", "execute format('drop %s %I', 'table');", "foreach t in array array['a', null] loop execute format('drop table %I', t); end loop;", "execute 'do $x$ begin end $x$';", "select f();", "begin execute 'drop table a'; exception when others then null; end;", "while true loop execute 'drop table a'; end loop;"])
    assert.equal(run(no), null, no);
});

test("a view is as narrow as its own query, and a join that keeps unmatched rows doesn't count", async () => {
  const view = async (q) => find(await mapTree({ "supabase/migrations/1_a.sql": `${BASE} create view public.v as ${q};` }), "v").reach;
  assert.equal(await view("select id, role from profiles where id = auth.uid()"), "members");
  assert.equal(await view("select p.id, r.role from profiles p left join user_roles r on r.user_id = p.id where p.id = auth.uid()"), "members");
  assert.equal(await view("select p.id, r.role from profiles p left join user_roles r on r.user_id = auth.uid()"), "anyone");
  assert.equal(await view("select id, role from profiles where role = 'x'"), "anyone");
  assert.equal(await view("select id, role from profiles where coalesce(auth.uid(), id) = id"), "unknown");
  assert.equal(await view("select id, role from profiles where id = auth.uid() union all select id, role from profiles"), "anyone");
});

test("Row Level Security switched on by a loop Data Map can't follow: a table is no longer called open", async () => {
  const r = await mapTree({ "supabase/migrations/1_a.sql": "create table t (id uuid, email text); do $$ declare n text; begin for n in select tablename from pg_tables where tablename like 't%' and random() > 0.1 loop execute format('alter table %I enable row level security', n); end loop; end $$;" });
  assert.equal(find(r, "t").reach, "unknown");
});

test("doubt is added to a warning, not used to take it back", async () => {
  const r = await mapTree({ "supabase/migrations/1_a.sql": "create table t (id uuid, email text, live boolean); alter table t enable row level security; create policy p on t for select to authenticated using (true); do $$ begin execute (select x from y); end $$;" });
  assert.equal(find(r, "t").reach, "signed-in");
  assert.ok(find(r, "t").why.some((w) => /couldn't model/.test(w)));
  const some = find(await mapTree({ "supabase/migrations/1_a.sql": "create table t (id uuid, email text, live boolean); alter table t enable row level security; create policy p on t for select using (live = true);" }), "t");
  assert.equal(some.reach, "unknown");
  assert.ok(some.why.some((w) => /anyone, to the rows that match its condition/.test(w)), some.why.join("; "));
});

test("a warning is taken back when the doubt is about the policy that opens the table", async () => {
  const T = "create table t (id uuid, user_id uuid, email text); alter table t enable row level security;";
  const OPEN = "create policy p on t for select to authenticated using (true);";
  const DROP = "do $$ declare p record; begin for p in select policyname from pg_policies where tablename = 't' loop execute format('drop policy if exists %I on t', p.policyname); end loop; end $$;";
  const get = async (files) => find(await mapTree(files), "t").reach;
  assert.equal(await get({ "supabase/migrations/1_a.sql": T + OPEN + "\n" + DROP + "create policy own on t for select using (auth.uid() = user_id);" }), "unknown");
  assert.equal(await get({ "supabase/migrations/1_a.sql": T + "create policy p on t for select using (true);\n" + DROP }), "unknown");
  assert.equal(await get({ "supabase/migrations/1_a.sql": T + DROP + "create policy p on t for select using (true);" }), "anyone", "the block ran before the open policy was made");
  assert.equal(await get({ "supabase/migrations/1_a.sql": T + DROP + "\n" + OPEN }), "signed-in");
  assert.equal(await get({ "supabase/migrations/1_a.sql": T + OPEN, "supabase/migrations/2_b.sql": DROP }), "unknown");
  assert.equal(await get({ "supabase/migrations/1_a.sql": T, "docs/old.sql": OPEN }), "unknown");
  assert.equal(await get({ "schema.sql": T + OPEN }), "signed-in", "no migrations at all: the loose file is the schema");
});
