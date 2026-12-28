import { test } from "node:test";
import assert from "node:assert/strict";
import { assertIsolatedHome, mapTree, find, runCli, tmpdir, writeTree, BANNED } from "./helpers.mjs";
import { parsePrismaFiles, signOfSupabase } from "../src/orm.mjs";
import { render, toMarkdown } from "../src/report.mjs";
import fs from "node:fs";

// Prisma and Drizzle schemas, and apps with no sign of Supabase (28 Dec 2026: 34 of 57 such public apps were told that
// "anyone with the public key" could read their tables, though the app has no such key).

assertIsolatedHome();

const PRISMA = `// a comment with model Fake { email String }
generator client { provider = "prisma-client-js" }
datasource db {
  provider = "postgresql" // the "url" is in .env
  url      = env("DATABASE_URL")
}
enum Role { USER ADMIN }
model User {
  id          String   @id @default(cuid())
  email       String   @unique
  phoneNumber String?  @map("phone_number") // http://example.com
  dob         DateTime? @db.Date
  website     String   @default("https://x.test") @map("site_url")
  role        Role     @default(USER)
  orders      Order[]
  @@map("users")
}
model Order {
  id     Int  @id
  shippingAddress String
  user   User @relation(name: "o", fields: [userId], references: [id])
  userId String
}
`;
const SQL = `create table users (id uuid primary key, email text, passport_number text);`;

test("a Prisma schema gives tables and columns by their database names, without relations", () => {
  const { provider, tables } = parsePrismaFiles([{ path: "prisma/schema.prisma", text: PRISMA }])[0];
  assert.equal(provider, "postgresql");
  assert.deepEqual(tables.map((t) => t.name), ["users", "Order"]);
  assert.deepEqual(tables[0].columns.map((c) => `${c.name}:${c.type}`), ["id:text", "email:text", "phone_number:text", "dob:date", "site_url:text", "role:enum"]);
  assert.deepEqual(tables[1].columns.map((c) => c.name), ["id", "shippingAddress", "userId"]);
  assert.equal(tables[0].at.line, 8);
});

test("Prisma tables are mapped, and nothing is said about who can read them", async () => {
  const r = await mapTree({ "prisma/schema.prisma": PRISMA, "package.json": "{}" });
  const u = find(r, "users");
  assert.equal(u.platform, "database");
  assert.equal(u.reach, "unknown");
  assert.ok(u.personal && u.columns.some((c) => c.name === "phone_number"));
  assert.match(r.fixes.find((f) => f.id === u.id).prompt, /^In my app's database, the table public\.users/);
  assert.equal(r.read.schema, 1);
  assert.equal(r.read.files, 1); // package.json is looked at for one word, not counted
  for (const text of [render(r), toMarkdown(r)]) {
    assert.match(text, /(--|\\-\\-)supabase/);
    assert.doesNotMatch(text, /In my Supabase project|anyone with the public key/);
    assert.doesNotMatch(text, BANNED);
  }
});

test("the same column from a Prisma schema and its migration is one column", async () => {
  const r = await mapTree({ "prisma/schema.prisma": PRISMA, "prisma/migrations/20250101000000_init/migration.sql": `create table "users" ("id" text, "email" text, "phone_number" text);` });
  const u = find(r, "users");
  assert.equal(u.columns.filter((c) => c.name === "email").length, 1);
  assert.deepEqual(u.sources, ["Prisma schema", "migrations"]);
});

test("Drizzle tables: names, column names, a schema of their own, and the callback form", async () => {
  const r = await mapTree({
    "src/schema.ts": `import { pgTable, pgSchema, text, uuid, varchar, date } from "drizzle-orm/pg-core";
export const users = pgTable("users", { id: uuid("id").primaryKey(), email: varchar("email", { length: 255 }).notNull().unique(), dob: date("date_of_birth"), phone: text() });
const hr = pgSchema("hr");
export const staff = hr.table("staff", { id: uuid("id"), passport: text("passport_number") });
export const kyc = pgTable("kyc", (t) => ({ id: t.uuid(), aadhaar: t.text("aadhaar_number") }));`,
    "src/ui.ts": `grid.table("people", { email: "Email", phone: render("phone") });`,
  });
  assert.deepEqual(find(r, "users").columns.map((c) => c.name), ["id", "email", "date_of_birth", "phone"]);
  assert.equal(find(r, "hr.staff").schema, "hr");
  assert.ok(find(r, "kyc").personal);
  assert.equal(find(r, "people"), undefined);
});

test("no sign of Supabase: unknown, never anyone; one sign brings the answer back", async () => {
  assert.equal(find(await mapTree({ "db/schema.sql": SQL }), "users").reach, "unknown");
  const signs = {
    "package.json": `{"dependencies":{"@supabase/supabase-js":"2"}}`,
    "pubspec.yaml": "dependencies:\n  supabase_flutter: ^2.0.0\n",
    "requirements.txt": "supabase==2.0\n",
    "README.md": "Prisma with a Supabase Postgres database\n",
    "index.html": `<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js"></script>`,
    "src/db.js": `const url = "https://abc.supabase.co";`,
    "db/policies.sql": "alter table users disable row level security;",
    "supabase/config.toml.sql": "select 1;",
  };
  for (const [p, t] of Object.entries(signs)) assert.equal(find(await mapTree({ "db/schema.sql": SQL, [p]: t }), "users").reach, "anyone", p);
  assert.equal(signOfSupabase([{ path: "a.sql", kind: "sql", text: SQL }]), null);
});

test("--supabase says it by hand, and --fail-on follows", async () => {
  const dir = writeTree(tmpdir(), { "db/schema.sql": SQL });
  try {
    assert.equal((await runCli([dir, "--fail-on", "anyone"])).code, 0);
    const r = await runCli([dir, "--supabase", "--fail-on", "anyone"]);
    assert.equal(r.code, 1);
    assert.match(r.stdout, /anyone with the public key/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("a MySQL or SQLite schema beside Supabase stays apart, and doesn't hide Postgres migrations in the same folder", async () => {
  const lite = PRISMA.replace('"postgresql"', '"sqlite"');
  const mig = { "prisma/migrations/20250101000000_init/migration.sql": SQL };
  const apart = await mapTree({ "README.md": "supabase", "prisma/schema.prisma": lite, ...mig });
  assert.deepEqual(apart.entries.map((e) => e.id), ["database:table:Order@sqlite", "database:table:users@sqlite"]);
  const both = await mapTree({ "README.md": "supabase", "prisma/recovery.prisma": lite, "prisma/schema.prisma": PRISMA, ...mig });
  assert.equal(both.entries.find((e) => e.id === "supabase:table:public.users").reach, "anyone");
  assert.equal(both.entries.find((e) => e.id === "database:table:users@sqlite").reach, "unknown");
});

test("a folder with only a README or package.json has nothing to map", async () => {
  const dir = writeTree(tmpdir(), { "README.md": "supabase", "package.json": "{}" });
  try {
    assert.equal((await runCli([dir])).code, 2);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

const U = "b56d4f6d-3538-4ac9-b291-d1e933ef45d1";
const OPEN = `create table public.customers (id uuid primary key, email text); alter table public.customers enable row level security; create policy p on public.customers for select using (true);`;

test("Lovable's older migration names (a dash) run in the order of their time, before newer files", async () => {
  const fixed = await mapTree({ [`supabase/migrations/20250601000000-${U}.sql`]: OPEN, [`supabase/migrations/20250901000000_${U}.sql`]: "drop policy p on public.customers;" });
  assert.notEqual(find(fixed, "customers").reach, "anyone");
  const opened = await mapTree({ [`supabase/migrations/20250601000000-${U}.sql`]: OPEN.replace(/create policy.*/, ""), [`supabase/migrations/20250901000000_${U}.sql`]: "create policy p on public.customers for select using (true);" });
  assert.equal(find(opened, "customers").reach, "anyone");
});

test("a dash and a typed name is ordered by time but never proves a narrow answer", async () => {
  const r = await mapTree({ "supabase/migrations/20250601000000_a.sql": OPEN, "supabase/migrations/20250701000000-lock.sql": "drop policy p on public.customers;" });
  assert.ok(["unknown", "anyone"].includes(find(r, "customers").reach), find(r, "customers").reach);
});

test("a Prisma app on Supabase: turn Row Level Security on with no policy, unless the browser reads the table too", async () => {
  const app = { "README.md": "Prisma with a Supabase database", "prisma/schema.prisma": PRISMA, "prisma/migrations/20250101000000_init/migration.sql": SQL };
  const only = await mapTree(app);
  assert.equal(find(only, "users").reach, "anyone");
  assert.match(only.fixes[0].prompt, /through Prisma on the server.*drop any policy the table already has.*add no policy/);
  const both = await mapTree({ ...app, "src/a.ts": `const { data } = await supabase.from("users").select("email");` });
  assert.match(both.fixes.find((f) => f.id.endsWith(".users")).prompt, /add a SELECT policy/);
});

test("Drizzle: a table creator, and column names made by the snake_case option", async () => {
  const r = await mapTree({
    "src/db/schema.ts": `import { pgTableCreator } from "drizzle-orm/pg-core";
export const createTable = pgTableCreator((name) => \`shop_\${name}\`);
export const users = createTable("user", (d) => ({ id: d.uuid(), phoneNumber: d.varchar({ length: 20 }), mail: d.text("email") }));`,
    "src/db/index.ts": `export const db = drizzle(url, { casing: "snake_case" });`,
  });
  assert.deepEqual(find(r, "user").columns.map((c) => c.name), ["id", "phone_number", "email"]);
});

// ---- found by an independent review, 28 Dec 2026 ----
const OWNER = "create table public.users(id uuid primary key, email text);\nalter table public.users enable row level security;\ncreate policy a on public.users for select to authenticated using (auth.uid() = id);\n";
const col = (r, c) => r.entries.filter((e) => e.columns.some((x) => x.name === c));

test("a blanket REVOKE in a file the Supabase CLI skips doesn't close later tables", async () => {
  for (const sql of ["alter default privileges in schema public revoke all on tables from anon, authenticated;", "revoke all on all tables in schema public from anon, authenticated;", "revoke usage on schema public from anon, authenticated;"]) {
    const skipped = await mapTree({ "supabase/migrations/20250103000000-lock.sql": sql, "supabase/migrations/20250101000000-lock.sql": sql, "supabase/migrations/20250102000000_users.sql": "create table public.users(id uuid primary key, email text);" });
    assert.ok(["anyone", "unknown"].includes(find(skipped, "users").reach), sql);
  }
  const real = await mapTree({ "supabase/migrations/20250101000000_lock.sql": "alter default privileges in schema public revoke all on tables from anon, authenticated;", "supabase/migrations/20250102000000_users.sql": "create table public.users(id uuid primary key, email text);" });
  assert.equal(find(real, "users").reach, "service-role");
});

test("another schema's or another app's table never borrows an answer", async () => {
  const mig = { "supabase/migrations/20250101000000_a.sql": OWNER };
  const pg = `import { pgSchema, text } from "drizzle-orm/pg-core"; export const hr = pgSchema("hr");`;
  const use = `import { text } from "drizzle-orm/pg-core"; import { hr } from "./schemas"; export const u = hr.table("users", { ssn: text("ssn") });`;
  for (const files of [
    { ...mig, "src/db/schemas.ts": pg, "src/db/users.ts": use },
    { ...mig, "src/db/schemas.ts": pg.replaceAll("pgSchema", "mysqlSchema").replace("pg-core", "mysql-core"), "src/db/users.ts": use },
    { ...mig, "src/db/users.ts": use }, // nothing says which schema hr is
    { "apps/web/supabase/migrations/20250101000000_a.sql": OWNER, "apps/api/prisma/schema.prisma": `datasource db {\n provider = "postgresql"\n}\nmodel User {\n email String\n ssn String\n @@map("users")\n}` },
  ]) {
    const r = await mapTree(files);
    const [e, ...rest] = col(r, "ssn");
    assert.equal(rest.length, 0);
    assert.equal(e.reach, "unknown");
    assert.equal(r.entries.filter((x) => x.name === "users").length, 2);
    assert.equal(new Set(r.entries.map((x) => x.id)).size, r.entries.length);
  }
});

test("one long line, many tables and many columns stay fast", async () => {
  const t0 = Date.now();
  const files = { "src/a.ts": `import "drizzle-orm"; h.table("u",{a:text("a")});/*${"a".repeat(900000)}*/`, "src/b.ts": `import "drizzle-orm";\n${`h.table("u",{a:text("a")});\n`.repeat(8000)}`, "prisma/schema.prisma": `model Big {\n${Array.from({ length: 50000 }, (_, i) => ` a${i} Int`).join("\n")}\n}` };
  await mapTree(files);
  assert.ok(Date.now() - t0 < 15000, `${Date.now() - t0} ms`);
});

test("more signs of Supabase, and a column called authenticated is not one", async () => {
  const sql = "create table users(id int, email text);";
  for (const f of [{ ".env.example": "NEXT_PUBLIC_SUPABASE_URL=" }, { "src/App.vue": "<script>import { createClient } from '@supabase/supabase-js'</script>" }, { "supabase/config.toml": "x = 1" }]) {
    assert.equal(find(await mapTree({ "db/1.sql": sql, ...f }), "users").reach, "anyone", Object.keys(f)[0]);
  }
  const dir = tmpdir();
  writeTree(dir, { "supabase/migrations/20250101000000_a.sql": sql, "big/a.sql": sql, "big/README.md": "x".repeat(1024 * 1024 + 1) });
  for (const d of ["supabase", "supabase/migrations", "big"]) assert.equal((await runCli([`${dir}/${d}`, "--fail-on", "anyone"])).code, 1, d);
  assert.equal(find(await mapTree({ "db/1.sql": "create table sessions(id int, email text, authenticated boolean);" }), "sessions").reach, "unknown");
});

test("only Prisma's own migrations are left out beside a SQLite schema", async () => {
  const r = await mapTree({ "schema.prisma": `datasource db {\n provider = "sqlite"\n}\nmodel Note {\n id Int\n}`, "migrations/001.sql": "create table users(id int, email text);", "README.md": "supabase" });
  assert.equal(find(r, "users").reach, "anyone");
});

test("a Prisma schema in several files, block comments, and names every object has", async () => {
  const r = await mapTree({
    "a/prisma/schema.prisma": `datasource db {\n provider = "mysql"\n}\nmodel Thing {\n id Int\n}`,
    "b/prisma/schema/main.prisma": `datasource db {\n provider = "postgresql"\n}\n/* model Old {\n email String\n} */`,
    "b/prisma/schema/user.prisma": `model User {\n id Int\n address Address?\n area Unsupported("geography(Point, 4326)")\n}`,
    "b/prisma/schema/address.prisma": `model Address {\n id Int\n}`,
    "src/x.ts": `import "drizzle-orm"; toString("people", { email: text("email") });`,
  });
  const u = find(r, "User");
  assert.deepEqual(u.columns.map((c) => c.name), ["id", "area"]);
  assert.equal(u.columns[1].categories[0].category, "location");
  assert.ok(!u.why.join().includes("mysql"));
  assert.ok(!r.entries.some((e) => ["Old", "people"].includes(e.name)));
});

test("Drizzle: an import under another name, a returned object, and a spread", async () => {
  const r = await mapTree({ "src/s.ts": `import { pgTable as T, text } from "drizzle-orm/pg-core";\nexport const a = T("w", (t) => { return { ...base, email: t.text() }; });` });
  assert.deepEqual(find(r, "w").columns.map((c) => c.name), ["email"]);
  assert.ok(r.notes.some((n) => n.code === "schema-partial"));
  assert.match(render(r), /takes some columns from another object/);
});
