// What a policy proves (src/policy.mjs) and which dynamic SQL can be set aside (src/dynamic.mjs).
import { test } from "node:test";
import assert from "node:assert/strict";
import { anyOf, allOf, REACH_ORDER } from "../src/reach.mjs";
import { executeTemplate, dynamicEffect, doBlockMayChangeAccess } from "../src/dynamic.mjs";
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
  for (const t of ["drop policy if exists %I on public.%I", "drop trigger if exists %I on %I", "create trigger t after insert on public.%I for each row execute function f()", "alter table %I drop constraint %I", "alter table public.%I enable row level security", "alter publication supabase_realtime add table public.%I", "alter function %s set search_path = public", "grant execute on function public.%I(%s) to anon", "grant all on public.%I to service_role", "revoke all on public.%I from anon", "create policy %I on public.%I for insert to authenticated with check (true)", "create policy %I on public.%I as restrictive for all using (x())"])
    assert.equal(dynamicEffect(t), null, t);
  for (const t of ["grant select on public.%I to anon", "grant select, insert on table public.%I to anon, authenticated", "grant all on %I to authenticated"]) assert.deepEqual(dynamicEffect(t), { grant: true }, t);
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
