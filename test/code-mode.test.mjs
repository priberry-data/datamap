import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { assertIsolatedHome, FIXTURES, mapDir, mapTree, find } from "./helpers.mjs";
import { REACH_TEXT, REACH_TEXT_FIREBASE } from "../src/reach.mjs";

assertIsolatedHome();

test("Lovable-style app: open and closed tables, a view, buckets, types and app code", async () => {
  const r = await mapDir(path.join(FIXTURES, "lovable-app"));
  const reach = (n, k) => find(r, n, k)?.reach;
  assert.equal(reach("profiles", "table"), "anyone"); // RLS off
  assert.equal(reach("orders", "table"), "anyone"); // using (true)
  assert.equal(reach("messages", "table"), "owner");
  assert.equal(reach("kyc_records", "table"), "signed-in"); // auth.uid() is not null
  assert.equal(reach("health_notes", "table"), "service-role"); // RLS on, no policy
  assert.equal(reach("products", "table"), "anyone");
  assert.equal(find(r, "products").personal, false);
  assert.equal(reach("public_profiles", "view"), "anyone"); // owner-rights view
  assert.equal(reach("leads", "table"), "unknown"); // only in types and app code
  assert.equal(reach("avatars", "bucket"), "anyone");
  assert.equal(reach("kyc-documents", "bucket"), "owner");
  assert.equal(reach("invoices", "bucket"), "anyone");
  // Columns from the types file and the app's select() join the SQL ones.
  const leads = find(r, "leads");
  assert.deepEqual(leads.columns.map((c) => c.name).sort(), ["city", "email", "id", "source", "whatsapp"]);
  assert.ok(leads.sources.includes("types") && leads.sources.includes("app code"));
  assert.ok(find(r, "profiles").categories.some((c) => c.category === "dob"));
  assert.equal(r.summary.byReach.anyone, 5);
  assert.ok(r.fixes.length >= 6);
});

test("Firebase app: open, signed-in, owner and unknown rules", async () => {
  const r = await mapDir(path.join(FIXTURES, "firebase-app"));
  assert.equal(find(r, "users/{userId}").reach, "anyone");
  assert.equal(find(r, "chats/{chatId}").reach, "signed-in"); // through a function with no arguments
  assert.equal(find(r, "orders/{orderId}").reach, "owner");
  assert.equal(find(r, "patients/{patientId}").reach, "unknown");
  assert.equal(find(r, "payments").reach, "service-role"); // named in code, no rule: Firestore denies it
  assert.equal(find(r, "locations", "rtdb-path").reach, "anyone");
  assert.equal(find(r, "profiles/$uid", "rtdb-path").reach, "owner");
  assert.equal(find(r, "id-documents/{allPaths=**}").reach, "anyone");
  assert.equal(find(r, "avatars/{userId}/{file}").reach, "owner");
  assert.deepEqual(find(r, "users/{userId}").columns.map((c) => c.name), ["displayName", "email", "phoneNumber", "dateOfBirth"]);
});

test("hostile SQL: comments never turn Row Level Security on", async () => {
  const r = await mapDir(path.join(FIXTURES, "hostile"));
  assert.equal(find(r, "customers").reach, "anyone");
});

test("hostile SQL: always-true policies in other spellings", async () => {
  const r = await mapDir(path.join(FIXTURES, "hostile"));
  assert.equal(find(r, "addresses").reach, "anyone"); // 't'::boolean
  assert.equal(find(r, "tokens").reach, "anyone"); // owner OR 1 = 1 OR true
});

test("hostile SQL: quoted identifiers keep their exact names", async () => {
  const r = await mapDir(path.join(FIXTURES, "hostile"));
  const t = find(r, "pipes|and<b>tags</b>`ticks`");
  assert.ok(t);
  assert.deepEqual(t.columns.map((c) => c.name), ["e-mail", "card number"]);
  assert.ok(t.categories.some((c) => c.category === "payment"));
});

test("hostile SQL: Row Level Security switched on by a DO block counts only when the block always runs it", async () => {
  const r = await mapDir(path.join(FIXTURES, "hostile"));
  assert.equal(find(r, "passports").reach, "service-role", "the block has one statement, with nothing to decide");
  for (const block of ["if exists (select 1 from pg_tables where tablename = 't') then execute 'alter table t enable row level security'; end if;", "execute 'alter table t enable row level security'; exception when others then null;", "perform set_config('a', 'b', false); execute 'alter table t enable row level security';"]) {
    const m = await mapTree({ "supabase/migrations/1_a.sql": `create table t (id uuid, email text); do $$ begin ${block} end $$;` });
    assert.ok(["anyone", "unknown"].includes(find(m, "t").reach), block);
  }
  assert.equal(find(r, "payroll").reach, "members", "a check on another table: never closed, and never the owner's rows");
});

// --- unknown reachability is never shown as closed -------------------------------------------------------------

test("unknown is never shown as closed: no word for closed exists, and unknown reads as unknown", () => {
  for (const t of [REACH_TEXT.unknown, REACH_TEXT_FIREBASE.unknown]) assert.equal(t, "unknown");
  for (const t of [...Object.values(REACH_TEXT), ...Object.values(REACH_TEXT_FIREBASE)]) assert.doesNotMatch(t, /\b(closed|private|protected|locked|no one|nobody)\b/i);
});

test("unknown is never shown as closed: a policy Data Map can't read", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": `create table t (id uuid, email text); alter table t enable row level security;
      create policy p on t for select using (some_function_the_files_never_define(id));`,
  });
  assert.equal(find(r, "t").reach, "unknown");
});

test("unknown is never shown as closed: a restrictive policy over an open one", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": `create table t (id uuid, email text); alter table t enable row level security;
      create policy open on t for select using (true);
      create policy narrow on t as restrictive for select using (auth.uid() = id);`,
  });
  assert.equal(find(r, "t").reach, "unknown");
});

test("unknown is never shown as closed: a SQL file that couldn't be read", async () => {
  const bad = Buffer.from("create table late (x text);\n-- caf\xe9\n", "latin1");
  const r = await mapTree({
    "supabase/migrations/1_a.sql": "create table t (id uuid, email text); alter table t enable row level security;",
    "supabase/migrations/2_b.sql": bad,
  });
  assert.equal(find(r, "t").reach, "unknown");
  assert.ok(r.read.unread.some((u) => u.path === "supabase/migrations/2_b.sql" && u.reason === "not-text"));
});

test("unknown is never shown as closed: a statement that doesn't parse and names the table", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": "create table t (id uuid, email text); alter table t enable row level security;\nalter table t this is not sql;\n",
  });
  assert.equal(find(r, "t").reach, "unknown");
});

test("unknown is never shown as closed: a table only the app code names", async () => {
  const r = await mapTree({ "src/a.ts": `export const q = (s: any) => s.from("patients").select("diagnosis, phone");` });
  assert.equal(find(r, "patients").reach, "unknown");
});

test("unknown is never shown as closed: a schema the API may not serve", async () => {
  const r = await mapTree({ "supabase/migrations/1_a.sql": "create schema private; create table private.t (email text);" });
  assert.equal(find(r, "private.t").reach, "unknown");
});

test("unknown is never shown as closed: Firestore rules missing or half-read", async () => {
  const code = { "src/a.js": `import { collection, addDoc } from "firebase/firestore"; addDoc(collection(db, "users"), { email: 1 });` };
  let r = await mapTree(code);
  assert.equal(find(r, "users").reach, "unknown");
  r = await mapTree({ ...code, "firestore.rules": "service cloud.firestore { match /databases/{d}/documents { @@@ broken } }" });
  assert.equal(find(r, "users").reach, "unknown");
});

test("revoked grants: only the service role", async () => {
  const r = await mapTree({ "supabase/migrations/1_a.sql": "create table t (email text); revoke all on t from anon, authenticated;" });
  assert.equal(find(r, "t").reach, "service-role");
});

test("security_invoker views follow their table", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": `create table t (id uuid, email text); alter table t enable row level security;
      create policy own on t for select to authenticated using (auth.uid() = id);
      create view v with (security_invoker = true) as select id, email from t;`,
  });
  assert.equal(find(r, "v").reach, "owner");
});

test("auth.role() = 'authenticated' means any signed-in user", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": `create table t (email text); alter table t enable row level security;
      create policy p on t for select using (auth.role() = 'authenticated');`,
  });
  assert.equal(find(r, "t").reach, "signed-in");
});

test("unknown is never shown as closed: a column grant after a revoke still lets anon in", async () => {
  const r = await mapTree({ "supabase/migrations/1_a.sql": "create table t (id uuid, email text); revoke all on t from anon, authenticated; grant select (email) on t to anon;" });
  assert.equal(find(r, "t").reach, "anyone");
});

test("unknown is never shown as closed: a Firestore wildcard beside a narrow rule widens it", async () => {
  const r = await mapTree({
    "firestore.rules": `service cloud.firestore { match /databases/{database}/documents {
      match /{document=**} { allow read: if true; }
      match /users/{userId} { allow read: if request.auth.uid == userId; }
      match /{coll}/{docId} { allow read: if request.auth != null; }
    } }`,
    "src/a.js": `import { collection, addDoc } from "firebase/firestore"; addDoc(collection(db, "orders"), { email: 1 });`,
  });
  assert.equal(find(r, "users/{userId}").reach, "anyone");
  assert.equal(find(r, "orders").reach, "anyone");
  assert.ok(find(r, "{coll}/{docId}"));
});

test("unknown is never shown as closed: a view whose SQL files weren't all read", async () => {
  const bad = Buffer.from("-- caf\xe9\n", "latin1");
  const r = await mapTree({
    "supabase/migrations/1_a.sql": `create table t (id uuid, email text); alter table t enable row level security;
      create policy own on t for select to authenticated using (auth.uid() = id);
      create view v with (security_invoker = true) as select id, email from t;
      create view w as select email from t; revoke all on w from anon, authenticated;`,
    "supabase/migrations/2_b.sql": bad,
  });
  assert.equal(find(r, "v").reach, "unknown");
  assert.equal(find(r, "w").reach, "unknown");
});

test("unknown is never shown as closed: a security_invoker view follows its table's doubts", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": `create table t (id uuid, email text);
      do $$ begin if now() > '2025-01-01' then alter table t enable row level security; end if; end $$;
      create view v with (security_invoker = true) as select id, email from t;`,
  });
  assert.equal(find(r, "t").reach, "unknown");
  assert.equal(find(r, "v").reach, "unknown");
});

test("unknown is never shown as closed: a loose SQL script that may never have run", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": "create table t (id uuid, email text);",
    "scripts/fix_rls.sql": "alter table t enable row level security;",
  });
  assert.equal(find(r, "t").reach, "unknown");
  const open = await mapTree({ "supabase/migrations/1_a.sql": "create table t (id uuid, email text);", "scripts/report.sql": "select count(*) from other;" });
  assert.equal(find(open, "t").reach, "anyone");
});

test("unknown is never shown as closed: auth.uid() compared with an expression is not owner-only", async () => {
  const r = await mapTree({
    "supabase/migrations/1_a.sql": `create table t (id uuid, user_id uuid, email text); alter table t enable row level security;
      create policy p on t for select to authenticated using (auth.uid() = coalesce(user_id, auth.uid()));`,
  });
  assert.equal(find(r, "t").reach, "unknown");
});
