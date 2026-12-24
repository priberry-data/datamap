import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { assertIsolatedHome, tmpdir, writeTree, mapDir, mapTree, find } from "./helpers.mjs";
import { walkProject } from "../src/walk.mjs";

// Found by running Data Map on a large real Supabase project (22 Dec 2026): git worktrees of other branches inside
// the project, and a few statements Rolelock can't model, turned almost every table into "unknown".

assertIsolatedHome();

const OWNER_TABLE = `create table member_notes (id uuid primary key, email text);
alter table member_notes enable row level security;
grant select on member_notes to authenticated;
create policy own on member_notes for select to authenticated using (auth.uid() = id);`;

test("a folder with its own .git (a worktree or nested repo) is skipped and listed, not read", () => {
  const dir = writeTree(tmpdir(), {
    "supabase/migrations/1_a.sql": OWNER_TABLE,
    ".wt-other/.git": "gitdir: /somewhere/else\n",
    ".wt-other/supabase/migrations/1_a.sql": "create table other_branch (email text);",
    "vendor-repo/.git/HEAD": "ref: refs/heads/main\n",
    "vendor-repo/x.sql": "create table vendored (email text);",
  });
  try {
    const w = walkProject(dir);
    assert.deepEqual(w.nested, [".wt-other", "vendor-repo"]);
    assert.ok(!w.files.some((f) => f.path.startsWith(".wt-other/") || f.path.startsWith("vendor-repo/")));
    assert.ok(w.files.some((f) => f.path === "supabase/migrations/1_a.sql"));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("the project's own root is read even though it has a .git", async () => {
  const dir = writeTree(tmpdir(), { ".git/HEAD": "ref: refs/heads/main\n", "supabase/migrations/1_a.sql": OWNER_TABLE });
  try {
    const r = await mapDir(dir);
    assert.equal(find(r, "member_notes").reach, "owner");
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("dynamic SQL that only revokes rights on functions doesn't make tables unknown", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": OWNER_TABLE,
    "supabase/migrations/2_b.sql": `do $$
declare fn record;
begin
  for fn in select p.oid::regprocedure::text as sig from pg_proc p loop
    execute format('revoke all on function %s from anon', fn.sig);
    execute format('grant execute on function %s to service_role', fn.sig);
  end loop;
end $$;`,
  });
  assert.equal(find(r, "member_notes").reach, "owner");
  const note = r.notes.find((n) => n.code === "sql-unmodelled");
  assert.ok(note && note.setAside >= 1, "the set-aside statements are still reported");
});

test("dynamic SQL that grants on one named table narrows the doubt to that table only", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": OWNER_TABLE + `
create table articles (id uuid primary key, author_email text);
alter table articles enable row level security;
create policy own_a on articles for select to authenticated using (auth.uid() = id);`,
    "supabase/migrations/2_b.sql": `do $$
declare cols text;
begin
  execute format('grant select (%s) on public.articles to anon, authenticated', cols);
end $$;`,
  });
  assert.equal(find(r, "member_notes").reach, "owner", "the other table is unaffected");
  assert.equal(find(r, "articles").reach, "unknown", "the named table stays unknown");
});

test("a grant to a table named only at run time matters where a migration took the rights away", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": OWNER_TABLE + "\ncreate table taken (id uuid, email text); revoke all on taken from anon, authenticated;",
    "supabase/migrations/2_b.sql": `do $$
declare tbl text := current_setting('app.table');
begin
  execute format('grant select on %I to anon', tbl);
end $$;`,
  });
  assert.equal(find(r, "member_notes").reach, "owner", "every new table has this right already; the policy still decides");
  assert.equal(find(r, "taken").reach, "unknown");
});

test("dynamic SQL that isn't a grant or revoke still makes every table unknown", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": OWNER_TABLE,
    "supabase/migrations/2_b.sql": `do $$ declare tbl text := current_setting('app.table');
begin execute format('alter table %I disable row level security', tbl); end $$;`,
  });
  assert.equal(find(r, "member_notes").reach, "unknown");
});

test("the same blocks with the table's name written in them are worked out exactly", async () => {
  for (const [sql, want] of [["grant select on %I to anon", "owner"], ["alter table %I disable row level security", "anyone"]]) {
    const r = await mapTree({
      "supabase/migrations/1_a.sql": OWNER_TABLE,
      "supabase/migrations/2_b.sql": `do $$ declare tbl text := 'member_notes'; begin execute format('${sql}', tbl); end $$;`,
    });
    assert.equal(find(r, "member_notes").reach, want, sql);
  }
});

test("a function defined inside a DO block doesn't make tables unknown", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": OWNER_TABLE,
    "supabase/migrations/2_b.sql": `do $$
begin
  create or replace function public.f() returns int language sql as 'select 1';
end $$;`,
  });
  const t = find(r, "member_notes");
  assert.notEqual(t.reach, "unknown", JSON.stringify(t.why ?? t));
});

test("TEMP tables from one-off scripts and tables created in test folders are left out, and counted", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": OWNER_TABLE,
    "scripts/dry-run.sql": "create temp table dry_salary (email text);\ncreate temporary table scratch as select 1 as phone;",
    "src/__tests__/helpers/base.sql": "create table if not exists public.events_for_tests (email text);",
  });
  assert.equal(find(r, "dry_salary"), undefined);
  assert.equal(find(r, "scratch"), undefined);
  assert.equal(find(r, "events_for_tests"), undefined);
  assert.equal(find(r, "member_notes").reach, "owner");
  assert.deepEqual(r.notes.find((n) => n.code === "left-out"), { code: "left-out", temp: 2, test: 1 });
});

test("a name created both as TEMP and as a real table stays on the map", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": "create table leads (email text);",
    "scripts/x.sql": "create temp table leads (email text);",
  });
  assert.ok(find(r, "leads"), "the real table is still mapped");
});
