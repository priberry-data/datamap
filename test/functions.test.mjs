// The "also" line: functions that read a table past its rules.
import test from "node:test";
import assert from "node:assert/strict";
import { mapTree } from "./helpers.mjs";
import { functionLine, headline, toMarkdown } from "../src/report.mjs";

const TABLE = `create table people (id uuid primary key, user_id uuid, email text, phone text);
  alter table people enable row level security;
  create policy own on people for select using (auth.uid() = user_id);`;
const map = async (sql, more = {}) => {
  const r = await mapTree({ "supabase/migrations/20250101000000_a.sql": `${TABLE}\n${sql}`, ...more });
  return { r, e: r.entries.find((x) => x.name === "people") };
};
const list = `create function list_people() returns setof people language sql security definer as $$ select * from people $$;`;

test("an owner-rights function anyone can call is named beside the table, and the answer stays", async () => {
  const { r, e } = await map(list);
  assert.equal(e.reach, "owner");
  assert.deepEqual(e.viaFunctions.map((v) => [v.function, v.by, v.at.line]), [["list_people", "anyone", 4]]);
  assert.match(functionLine(e), /^anyone can call list_people\(\), which can hand back email, phone past these rules and never looks at who is calling\. Check that this is meant\.$/);
  assert.match(toMarkdown(r), /<br>also: anyone can call list/);
  assert.match(headline(r).join("\n"), /1 of these has a side door/);
});

test("the ways to call it are followed: locked to signed-in users, half locked, and locked", async () => {
  const by = async (sql) => (await map(`${list}\n${sql}`)).e.viaFunctions.map((v) => v.by);
  assert.deepEqual(await by("revoke execute on function list_people() from public, anon; grant execute on function list_people() to authenticated;"), ["signed-in"]);
  assert.deepEqual(await by("revoke execute on function list_people() from public;"), ["anyone"], "Supabase also grants anon by name");
  assert.deepEqual(await by("revoke execute on function list_people() from public, anon, authenticated;"), []);
});

test("not listed: a caller check, in it or in a function it calls; the caller's own rights; a yes/no; a trigger", async () => {
  const none = async (sql) => assert.deepEqual((await map(sql)).e.viaFunctions, [], sql);
  await none(`create function mine() returns setof people language sql security definer as $$ select * from people where user_id = auth.uid() $$;`);
  await none(`create function boss() returns boolean language sql security definer as $$ select exists (select 1 from people where user_id = auth.uid()) $$;
    create function all_people() returns setof people language plpgsql security definer as $$ begin if not boss() then raise exception 'no'; end if; return query select * from people; end $$;`);
  await none(list.replace("security definer", ""));
  await none(`create function taken(e text) returns boolean language sql security definer as $$ select exists (select 1 from people where email = e) $$;`);
  await none(`create function t() returns trigger language plpgsql security definer as $$ begin perform 1 from people; return new; end $$;`);
  await none(`create function app_private_list() returns setof people language sql security definer as $$ select * from people $$; alter function app_private_list() security invoker;`);
});

test("PL/pgSQL, joins and JSON results are read; a CTE with a table's name isn't the table", async () => {
  const names = async (sql) => (await map(sql)).e.viaFunctions.map((v) => v.function);
  assert.deepEqual(await names(`create table orders (id uuid, person uuid); create function report() returns jsonb language plpgsql security definer as $$ declare r jsonb; begin select jsonb_agg(p.email) into r from orders o join public.people p on p.id = o.person; return r; end $$;`), ["report"]);
  assert.deepEqual(await names(`create function nums() returns table (n int) language sql security definer as $$ with people as (select 1 as n) select n from people $$;`), []);
});

test("doubt means silence: a lock built at run time, or a function only in a loose script", async () => {
  const dyn = `${list}\ndo $$ declare f record; begin for f in select oid::regprocedure as s from pg_proc loop execute format('revoke execute on function %s from public, anon, authenticated', f.s); end loop; end $$;`;
  assert.deepEqual((await map(dyn)).e.viaFunctions, []);
  assert.deepEqual((await map("", { "scripts/x.sql": list })).e.viaFunctions, []);
});

test("nothing is added to a table that is already open, and long lists are cut", async () => {
  const open = await map(`create policy o on people for select using (true); ${list}`);
  assert.equal(open.e.reach, "anyone");
  assert.deepEqual(open.e.viaFunctions, []);
  const many = await map([1, 2, 3, 4, 5].map((i) => list.replace("list_people", `f${i}`)).join("\n"));
  assert.match(functionLine(many.e), /f1\(\), f2\(\), f3\(\) and 2 more, which can hand back email, phone past these rules and never look at who is calling/);
});

test("only functions that can hand back a personal column are named", async () => {
  const cols = async (sql) => (await map(sql)).e.viaFunctions.map((v) => [v.function, v.columns.join()]);
  const fn = (name, args, ret, body) => `create function ${name}(${args}) returns ${ret} language sql security definer as $$ ${body} $$;`;
  const pl = (name, ret, body) => `create function ${name}() returns ${ret} language plpgsql security definer as $$ ${body} $$;`;
  assert.deepEqual(await cols(fn("total", "", "json", "select json_build_object('n', count(*)) from people")), [], "a total");
  assert.deepEqual(await cols(fn("ids", "e text", "table (id uuid)", "select id from people where email = e")), [], "searched by email, gives an id");
  assert.deepEqual(await cols(fn("mail", "i uuid", "text", "select email from people where id = i")), [["mail", "email"]]);
  assert.deepEqual(await cols(fn("whole", "", "json", "select json_agg(p) from people p")), [["whole", "email,phone"]]);
  assert.deepEqual(await cols(fn("sub", "", "json", "select json_agg(x) from (select * from people) x")), [["sub", "email,phone"]]);
  assert.deepEqual(await cols(fn("outs", "", "table (n bigint, phone text)", "select 1::bigint, max(p.phone) from people p")), [["outs", "phone"]]);
  assert.deepEqual(await cols(pl("rec", "jsonb", "declare r record; begin select * into r from people limit 1; return jsonb_build_object('m', r.email); end")), [["rec", "email"]]);
  assert.deepEqual(await cols(pl("found_one", "jsonb", "declare r record; begin select * into r from people limit 1; return jsonb_build_object('ok', r.id is not null); end")), []);
  assert.deepEqual(await cols(fn("invite", "p_token text", "setof people", "select * from people where phone = p_token")), [], "needs a secret");
});

test("a table made in the dashboard, known only from the app's types, gets the line too", async () => {
  const r = await mapTree({
    "supabase/migrations/20250101000000_a.sql": "create function all_leads() returns json language sql security definer as $$ select json_agg(l.email) from leads l $$;",
    "src/app.ts": 'await supabase.from("leads").select("id, email");',
  });
  const e = r.entries.find((x) => x.name === "leads");
  assert.equal(e.reach, "unknown");
  assert.deepEqual(e.viaFunctions.map((v) => [v.function, v.columns]), [["all_leads", ["email"]]]);
});
