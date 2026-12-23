import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { assertIsolatedHome, tmpdir, writeTree, mapDir, find, runCli } from "./helpers.mjs";
import { walkProject, LIMITS } from "../src/walk.mjs";

assertIsolatedHome();

test("a huge SQL file isn't read, and what it could change becomes unknown", async () => {
  const dir = writeTree(tmpdir(), { "supabase/migrations/1_a.sql": "create table t (id uuid, email text); alter table t enable row level security;" });
  // Generated here, never committed: just over the 4 MB cap.
  const big = path.join(dir, "supabase", "migrations", "2_big.sql");
  const fd = fs.openSync(big, "w");
  const chunk = "-- padding padding padding padding padding padding padding padding padding padding\n".repeat(1024);
  for (let n = 0; n <= LIMITS.maxSqlBytes; n += chunk.length) fs.writeSync(fd, chunk);
  fs.writeSync(fd, "alter table t disable row level security;\n");
  fs.closeSync(fd);
  const t0 = Date.now();
  const r = await mapDir(dir);
  assert.ok(Date.now() - t0 < 20000);
  assert.ok(r.read.unread.some((u) => u.path === "supabase/migrations/2_big.sql" && u.reason === "too-large"));
  assert.equal(find(r, "t").reach, "unknown");
  fs.rmSync(dir, { recursive: true, force: true });
});

test("a SQL file with a huge single line still parses or is reported", async () => {
  const cols = Array.from({ length: 3000 }, (_, i) => `c${i} text`).join(", ");
  const dir = writeTree(tmpdir(), { "supabase/migrations/1_a.sql": `create table wide (email text, ${cols});` });
  const r = await mapDir(dir);
  assert.equal(find(r, "wide").reach, "anyone");
  fs.rmSync(dir, { recursive: true, force: true });
});

test("odd encodings: UTF-16 with a BOM is read, a UTF-8 BOM and CRLF don't matter, Latin-1 is reported", async () => {
  const le = Buffer.concat([Buffer.from([0xff, 0xfe]), Buffer.from("create table u16le (email text);\r\n", "utf16le")]);
  const be = Buffer.concat([Buffer.from([0xfe, 0xff]), Buffer.from("create table u16be (email text);\r\n", "utf16le").swap16()]);
  const dir = writeTree(tmpdir(), {
    "a/le.sql": le,
    "b/be.sql": be,
    "c/bom.sql": "\ufeffcreate table bom (phone text);\r\n",
    "d/latin1.sql": Buffer.from("create table l1 (direcci\xf3n text);", "latin1"),
  });
  const r = await mapDir(dir);
  assert.ok(find(r, "u16le"));
  assert.ok(find(r, "u16be"));
  assert.ok(find(r, "bom"));
  assert.equal(find(r, "l1"), undefined);
  assert.ok(r.read.unread.some((u) => u.path === "d/latin1.sql" && u.reason === "not-text"));
  fs.rmSync(dir, { recursive: true, force: true });
});

test("symlinks are never followed", async (t) => {
  const outside = writeTree(tmpdir(), { "secret.sql": "create table outside_t (email text);" });
  const dir = writeTree(tmpdir(), { "supabase/migrations/1_a.sql": "create table inside_t (email text);" });
  try {
    fs.symlinkSync(path.join(outside, "secret.sql"), path.join(dir, "linked.sql"));
    fs.symlinkSync(outside, path.join(dir, "linked-dir"), "dir");
  } catch {
    t.skip("this system can't make symlinks");
    return;
  }
  const w = walkProject(dir);
  assert.deepEqual(w.files.map((f) => f.path), ["supabase/migrations/1_a.sql"]);
  assert.ok(w.unread.some((u) => u.path === "linked.sql" && u.reason === "symlink"));
  const r = await mapDir(dir);
  assert.equal(find(r, "outside_t"), undefined);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.rmSync(outside, { recursive: true, force: true });
});

test("node_modules and build folders are skipped; paths use / on every OS", () => {
  const dir = writeTree(tmpdir(), { "node_modules/x/a.sql": "create table nm (email text);", "dist/a.js": "x", "db/sub/a.sql": "select 1;" });
  const w = walkProject(dir);
  assert.deepEqual(w.files.map((f) => f.path), ["db/sub/a.sql"]);
  fs.rmSync(dir, { recursive: true, force: true });
});

test("a folder with nothing to map is an error, never an empty map that passes --fail-on", async () => {
  const dir = writeTree(tmpdir(), { "notes.txt": "hello" });
  for (const args of [[dir], [dir, "--json"], [dir, "--fail-on", "unknown"]]) {
    const r = await runCli(args);
    assert.equal(r.code, 2, args.join(" "));
    assert.equal(r.stdout, "");
    assert.match(r.stderr, /nothing was mapped/);
  }
});
