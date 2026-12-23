#!/usr/bin/env node
// Proves the package people install is what src/ builds to, and works with nothing else installed:
//   1. a fresh build gives the same three files as dist/ (line endings compared as LF);
//   2. dist/ copied to an empty folder gives the same answer as the source on every fixture.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { build, DIST, DIST_FILES, ROOT } from "./build.mjs";

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "datamap-dist-"));
try {
  await build(path.join(tmp, "fresh"));
  const read = (d, f) => (f.endsWith(".wasm") ? fs.readFileSync(path.join(d, f)).toString("base64") : fs.readFileSync(path.join(d, f), "utf8").replace(/\r\n/g, "\n"));
  for (const f of DIST_FILES) if (read(DIST, f) !== read(path.join(tmp, "fresh"), f)) throw new Error(`dist/${f} isn't what src/ builds to. Run npm run build and commit dist/.`);
  fs.cpSync(DIST, path.join(tmp, "alone"), { recursive: true });
  const run = (bin, dir) => spawnSync(process.execPath, [bin, dir, "--json"], { cwd: ROOT, encoding: "utf8" });
  const fixtures = fs.readdirSync(path.join(ROOT, "fixtures")).filter((f) => fs.statSync(path.join(ROOT, "fixtures", f)).isDirectory());
  let mapped = 0;
  for (const f of fixtures) {
    const dir = path.join("fixtures", f);
    const a = run(path.join(tmp, "alone", "datamap.mjs"), dir), b = run(path.join(ROOT, "bin", "datamap.mjs"), dir);
    if (a.status !== b.status || a.stdout !== b.stdout || a.stderr !== b.stderr) throw new Error(`${f}: the package and the source give different answers\n${a.stderr}`);
    if (a.status === 0 && JSON.parse(a.stdout).entries?.length) mapped++;
  }
  if (mapped < 2) throw new Error("fewer than two fixtures gave a map, so this check proves too little");
  console.log(`dist/ matches src/, and works alone on ${fixtures.length} fixtures`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
