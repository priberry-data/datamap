#!/usr/bin/env node
// datamap: what personal data your app holds, where, and who can read it.
import fs from "node:fs";
import path from "node:path";
import { parseArgs } from "node:util";
import { VERSION } from "../src/version.mjs";

// Loaded here so that, when run from source, a missing install is said plainly. The npm package has everything built in.
let walkProject, WalkError, buildMap, finalize, render, toJson, toSarif, toMarkdown, liveCheck, mergeLive, checkKey, checkUrl, KEY_REFUSALS, MINE_REQUIRED;
async function load() {
  try {
    ({ walkProject, WalkError } = await import("../src/walk.mjs"));
    ({ buildMap, finalize } = await import("../src/map.mjs"));
    ({ render, toJson, toSarif, toMarkdown } = await import("../src/report.mjs"));
    ({ liveCheck, mergeLive, checkKey, checkUrl, KEY_REFUSALS, MINE_REQUIRED } = await import("../src/live.mjs"));
  } catch (e) {
    if (e?.code === "ERR_MODULE_NOT_FOUND") fail("the parser isn't installed. Run npm ci --ignore-scripts in Data Map's folder, then try again.");
    throw e;
  }
}

const HELP = `Data Map ${VERSION}: what personal data your app holds, where, and who can read it.

Usage
  datamap [folder]                       map a project from its files (default: this folder). Runs nothing.
  datamap [folder] --json                the full result as JSON
  datamap [folder] --sarif               findings as SARIF 2.1.0 (for code scanning)
  datamap [folder] --md report.md        write a Markdown report
  datamap [folder] --fail-on <level>     exit 1 if personal data is readable by: anyone, signed-in or unknown (and wider)
  datamap [folder] --supabase            the database is on Supabase, though nothing in the folder says so
  datamap [folder] --live --mine --url https://<project>.supabase.co --key <public anon or publishable key>
                                         your own Supabase project only: ask each table the code names for a row
                                         count with the public key (never rows). The key can also come from
                                         DATAMAP_SUPABASE_KEY, the address from DATAMAP_SUPABASE_URL.

Reads supabase/migrations and other .sql files, Prisma and Drizzle schemas, firestore.rules, storage.rules,
database.rules.json, generated Supabase types and the app's own code. Every data label is a guess from a name; Data Map never reads a value.
Secret keys (service_role, sb_secret_) are refused.

Exit codes: 0 map made; 1 --fail-on matched; 2 usage error, refused input, or a folder that
can't be read or has nothing to map.
`;

const LEVELS = { anyone: ["anyone"], "signed-in": ["anyone", "signed-in"], unknown: ["anyone", "signed-in", "unknown"] };

function fail(msg) {
  process.stderr.write(`datamap: ${msg}\n`);
  process.exit(2);
}

async function main() {
  let args;
  try {
    args = parseArgs({
      allowPositionals: true,
      options: {
        json: { type: "boolean" },
        sarif: { type: "boolean" },
        md: { type: "string" },
        live: { type: "boolean" },
        mine: { type: "boolean" },
        supabase: { type: "boolean" },
        url: { type: "string" },
        key: { type: "string" },
        "fail-on": { type: "string" },
        "no-color": { type: "boolean" },
        help: { type: "boolean", short: "h" },
        version: { type: "boolean", short: "v" },
      },
    });
  } catch (e) {
    fail(`${String(e.message).split("\n")[0]}. Try datamap --help`);
  }
  const o = args.values;
  if (o.help) return process.stdout.write(HELP);
  if (o.version) return process.stdout.write(`${VERSION}\n`);
  await load();
  if (args.positionals.length > 1) fail("give one folder at most");
  if (o.json && o.sarif) fail("choose --json or --sarif, not both");
  if (o["fail-on"] && !Object.hasOwn(LEVELS, o["fail-on"])) fail("--fail-on takes anyone, signed-in or unknown");
  const dirArg = args.positionals[0] ?? ".";

  // Live mode: refuse before reading anything when the request isn't allowed.
  let liveUrl = null;
  let liveKey = null;
  if (o.live) {
    if (!o.mine) fail(MINE_REQUIRED);
    liveUrl = o.url ?? process.env.DATAMAP_SUPABASE_URL ?? "";
    liveKey = o.key ?? process.env.DATAMAP_SUPABASE_KEY ?? "";
    const k = checkKey(liveKey);
    if (!k.ok) fail(KEY_REFUSALS[k.reason]);
    const u = checkUrl(liveUrl);
    if (!u.ok) fail(u.reason);
  } else if (o.url || o.key || o.mine) {
    fail("--url, --key and --mine are for live mode: add --live");
  }

  let walked;
  try {
    walked = walkProject(dirArg);
  } catch (e) {
    fail(`can't read the folder (${e instanceof WalkError ? e.code : "walk-failed"})`);
  }
  if (walked.nested?.length) {
    const shown = walked.nested.slice(0, 5).join(", ") + (walked.nested.length > 5 ? `, and ${walked.nested.length - 5} more` : "");
    process.stderr.write(`Skipped ${walked.nested.length} folder${walked.nested.length === 1 ? "" : "s"} with their own git checkout (separate projects or worktrees): ${shown}. Run Data Map on one directly to map it.\n`);
  }
  if (![...walked.files, ...(walked.unread ?? [])].some((f) => f.kind !== "manifest")) fail("no SQL, rules, Prisma or code files were found in this folder, so nothing was mapped. Give the folder that holds your app");
  const display = path.isAbsolute(dirArg) ? path.basename(walked.root) || "." : dirArg.split(path.sep).join("/");
  const result = await buildMap({ files: walked.files, unread: walked.unread, capped: walked.capped, dir: display, root: walked.root }, { supabase: !!(o.supabase || o.live) });

  if (o.live) {
    const tables = result.entries.filter((e) => e.platform === "supabase" && (e.kind === "table" || e.kind === "view")).map((e) => ({ schema: e.schema ?? "public", name: e.name }));
    let live;
    try {
      live = await liveCheck({ url: liveUrl, key: liveKey, tables });
    } catch (e) {
      fail(e.code === "key-refused" || e.code === "url-refused" ? e.message : "live check failed");
    }
    mergeLive(result, live);
    finalize(result);
  }

  if (o.md) {
    try {
      fs.writeFileSync(o.md, toMarkdown(result));
    } catch {
      fail("couldn't write the Markdown report");
    }
  }
  if (o.json) process.stdout.write(toJson(result));
  else if (o.sarif) process.stdout.write(toSarif(result));
  else process.stdout.write(render(result, { color: !o["no-color"] && process.stdout.isTTY && !process.env.NO_COLOR }));

  if (o["fail-on"]) {
    const hit = result.entries.some((e) => e.personal && LEVELS[o["fail-on"]].includes(e.reach));
    if (hit) process.exitCode = 1;
  }
}

main().catch(() => fail("internal error"));
