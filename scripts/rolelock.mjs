#!/usr/bin/env node
// Copies the Rolelock files Data Map uses, unedited, from a Rolelock release, and records their hashes.
//   node scripts/rolelock.mjs vX.Y.Z [path to a rolelock checkout, default ../rolelock]
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { ROOT } from "./build.mjs";

const FILES = ["core/ids.mjs", "core/privileged.mjs", "core/projects.mjs", "core/prompts.mjs", "core/sql/ast.mjs", "core/sql/derive.mjs", "core/sql/parse.mjs", "core/sql/plpgsql.mjs", "core/sql/state.mjs", "core/ts/parse.mjs", "core/util.mjs", "io/ignore.mjs", "io/load-bundle.mjs", "io/load.mjs", "io/read-file.mjs", "io/walk.mjs"];
const tag = process.argv[2] ?? "", repo = path.resolve(process.argv[3] ?? path.join(ROOT, "..", "rolelock"));
if (!/^v\d+\.\d+\.\d+$/.test(tag)) { console.error("Give a release, such as v0.1.2"); process.exit(2); }
const git = (...a) => execFileSync("git", ["-C", repo, ...a], { maxBuffer: 1 << 26 });
const out = path.join(ROOT, "src", "rolelock-src"), files = {};
for (const f of FILES) {
  const bytes = git("show", `${tag}:cli/src/${f}`);
  fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true });
  fs.writeFileSync(path.join(out, f), bytes);
  files[f] = crypto.createHash("sha256").update(bytes).digest("hex");
}
fs.writeFileSync(path.join(out, "SOURCE.json"), `${JSON.stringify({ from: "https://github.com/priberry-data/rolelock", release: tag, commit: git("rev-parse", `${tag}^{commit}`).toString().trim(), license: "Apache-2.0", files }, null, 2)}\n`);
console.log(`copied ${FILES.length} files from Rolelock ${tag}`);
