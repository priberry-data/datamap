// What people install: dist/ matches src/, works alone, and the Rolelock files are the release's, unedited.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
test("the package matches the source and works with nothing else installed", () => {
  const r = spawnSync(process.execPath, [path.join(ROOT, "scripts", "check-dist.mjs")], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
});
test("the Rolelock files are the ones SOURCE.json records", () => {
  const dir = path.join(ROOT, "src", "rolelock-src");
  const { files } = JSON.parse(fs.readFileSync(path.join(dir, "SOURCE.json"), "utf8"));
  const onDisk = fs.readdirSync(dir, { recursive: true }).map((f) => f.split(path.sep).join("/")).filter((f) => f.endsWith(".mjs")).sort();
  assert.deepEqual(onDisk, Object.keys(files).sort());
  for (const [f, sha] of Object.entries(files)) assert.equal(crypto.createHash("sha256").update(fs.readFileSync(path.join(dir, f), "utf8").replace(/\r\n/g, "\n")).digest("hex"), sha, f);
});
