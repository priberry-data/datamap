// Run the tests with a throwaway home folder, so nothing they do can touch the real one: HOME, USERPROFILE, the XDG
// folders and git's global config all point into a temp folder, and git's system config is off.
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "datamap-home-"));
const home = path.join(tmp, "home");
for (const d of ["home", "config", "cache", "data", "state"]) fs.mkdirSync(path.join(tmp, d), { recursive: true });
const env = {
  ...process.env,
  HOME: home,
  USERPROFILE: home,
  XDG_CONFIG_HOME: path.join(tmp, "config"),
  XDG_CACHE_HOME: path.join(tmp, "cache"),
  XDG_DATA_HOME: path.join(tmp, "data"),
  XDG_STATE_HOME: path.join(tmp, "state"),
  GIT_CONFIG_GLOBAL: path.join(tmp, "gitconfig"),
  GIT_CONFIG_NOSYSTEM: "1",
  DATAMAP_TEST_HOME: home,
  NO_COLOR: "1",
};
delete env.DATAMAP_SUPABASE_KEY;
delete env.DATAMAP_SUPABASE_URL;
const files = fs.readdirSync(path.join(here, "..", "test")).filter((f) => f.endsWith(".test.mjs")).sort().map((f) => path.join("test", f));
const r = spawnSync(process.execPath, ["--test", ...process.argv.slice(2), ...files], { cwd: path.join(here, ".."), env, stdio: "inherit" });
fs.rmSync(tmp, { recursive: true, force: true });
process.exit(r.status ?? 1);
