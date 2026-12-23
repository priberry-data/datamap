#!/usr/bin/env node
// Builds dist/, the only code the npm package ships:
//   dist/datamap.mjs               one file: bin/, src/ and the two parsers, bundled by esbuild
//   dist/libpg-query.wasm          the Postgres parser, copied byte for byte after its SHA-256 is checked
//   dist/THIRD-PARTY-NOTICES.txt   the license of every package in the bundle
// src/ is the source of truth. dist/ is kept in git and must match a fresh build (npm run check:dist).
import crypto from "node:crypto";
import fs from "node:fs";
import { builtinModules, createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DIST = path.join(ROOT, "dist");
const WASM = "libpg-query.wasm", NOTICES = "THIRD-PARTY-NOTICES.txt";
export const DIST_FILES = ["datamap.mjs", NOTICES, WASM];
const ALLOWED = [/^bin\/datamap\.mjs$/, /^src\/[A-Za-z0-9_./-]+\.mjs$/, /^node_modules\/@babel\/(parser|types|helper-string-parser|helper-validator-identifier)\//, /^node_modules\/libpg-query\/wasm\//, /^node_modules\/@pgsql\/types\//];
const BUILTINS = new Set(builtinModules.flatMap((m) => [m, `node:${m}`]));
// libpg-query's glue calls require("node:fs") and needs __dirname to know it runs under Node.
const BANNER = [
  'import { createRequire as __dmRequire } from "node:module";',
  'import { fileURLToPath as __dmPath } from "node:url";',
  'import { dirname as __dmDir } from "node:path";',
  "const require = __dmRequire(import.meta.url);",
  "const __filename = __dmPath(import.meta.url);",
  "const __dirname = __dmDir(__filename);",
].join("\n");
const LOADER = {
  name: "parser-next-to-the-bundle",
  setup(b) {
    b.onResolve({ filter: /\/load\.mjs$/ }, (a) => (a.importer.replace(/\\/g, "/").endsWith("/src/rolelock.mjs") ? { path: path.join(ROOT, "src", "rolelock-src", "io", "load-bundle.mjs") } : undefined));
  },
};

export async function build(outDir = DIST) {
  const esbuild = await import("esbuild");
  const { WASM_SHA256 } = await import("../src/rolelock-src/core/sql/parse.mjs");
  fs.mkdirSync(outDir, { recursive: true });
  const r = await esbuild.build({ absWorkingDir: ROOT, entryPoints: ["bin/datamap.mjs"], outfile: path.join(outDir, "datamap.mjs"), bundle: true, platform: "node", format: "esm", target: "node22.18", plugins: [LOADER], banner: { js: BANNER }, legalComments: "none", metafile: true, logLevel: "silent" });
  const inputs = Object.keys(r.metafile.inputs).map((p) => p.replace(/\\/g, "/"));
  const problems = inputs.filter((p) => !ALLOWED.some((re) => re.test(p))).map((p) => `unexpected input bundled: ${p}`);
  for (const o of Object.values(r.metafile.outputs)) for (const i of o.imports ?? []) if (i.external && !BUILTINS.has(i.path)) problems.push(`the bundle imports ${i.path} at run time`);
  if (r.warnings.length) problems.push(`esbuild gave ${r.warnings.length} warnings`);
  if (!inputs.includes("src/rolelock-src/io/load-bundle.mjs") || inputs.includes("src/rolelock-src/io/load.mjs")) problems.push("the bundle must load the parser that ships next to it");
  if (problems.length) throw new Error(problems.join("\n"));
  const wasm = fs.readFileSync(createRequire(path.join(ROOT, "package.json")).resolve(`libpg-query/wasm/${WASM}`));
  if (crypto.createHash("sha256").update(wasm).digest("hex") !== WASM_SHA256) throw new Error("the Postgres parser isn't the build Rolelock pins");
  fs.writeFileSync(path.join(outDir, WASM), wasm);
  fs.writeFileSync(path.join(outDir, NOTICES), notices(inputs));
  return inputs;
}

function notices(inputs) {
  const pkgs = new Set(["libpg-query"]); // the .wasm isn't an esbuild input, but it ships too
  for (const p of inputs) { const m = /^node_modules\/((?:@[^/]+\/)?[^/]+)\//.exec(p); if (m) pkgs.add(m[1]); }
  const parts = ["Data Map's npm package bundles the packages below. The license of each follows, as published in that package.", ""];
  for (const name of [...pkgs].sort()) {
    const dir = path.join(ROOT, "node_modules", ...name.split("/"));
    const meta = JSON.parse(fs.readFileSync(path.join(dir, "package.json"), "utf8"));
    const file = fs.readdirSync(dir).filter((f) => /^(licen[cs]e|copying)(\.(md|txt))?$/i.test(f)).sort()[0];
    if (!file) throw new Error(`${name} has no license file`);
    parts.push("=".repeat(78), `${name}@${meta.version} (${meta.license})`, "=".repeat(78), "", fs.readFileSync(path.join(dir, file), "utf8").replace(/\r\n/g, "\n").trimEnd(), "");
  }
  return `${parts.join("\n")}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(fs.realpathSync(process.argv[1])).href) {
  const inputs = await build(process.argv[2] ? path.resolve(process.argv[2]) : DIST);
  if (process.argv.includes("--inputs")) console.log(inputs.join("\n"));
  console.log("built dist/");
}
