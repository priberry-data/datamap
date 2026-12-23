// Shared test helpers. All data is fake. Fake keys are assembled here at run time, never stored in a file.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { walkProject } from "../src/walk.mjs";
import { buildMap } from "../src/map.mjs";

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.join(HERE, "..");
export const FIXTURES = path.join(ROOT, "fixtures");
export const BIN = path.join(ROOT, "bin", "datamap.mjs");

// The runner (scripts/test.mjs) must have moved HOME away from the real one.
export function assertIsolatedHome() {
  if (!process.env.DATAMAP_TEST_HOME || process.env.HOME !== process.env.DATAMAP_TEST_HOME) throw new Error("run the tests with npm test (scripts/test.mjs), which uses a temporary HOME");
  if (process.env.GIT_CONFIG_NOSYSTEM !== "1" || !process.env.GIT_CONFIG_GLOBAL?.includes("datamap-home-")) throw new Error("git config is not isolated");
}

export function tmpdir(prefix = "datamap-test-") {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

export function writeTree(root, obj) {
  for (const [p, content] of Object.entries(obj)) {
    const abs = path.join(root, ...p.split("/"));
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content);
  }
  return root;
}

export async function mapDir(dir, display = "project") {
  const w = walkProject(dir);
  return buildMap({ files: w.files, unread: w.unread, capped: w.capped, dir: display });
}

export async function mapTree(obj) {
  const dir = writeTree(tmpdir(), obj);
  try {
    return await mapDir(dir);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

export const find = (result, display, kind = null) => result.entries.find((e) => e.display === display && (!kind || e.kind === kind));

const b64url = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
// A JWT-shaped string with the given payload and a plainly fake signature.
export const fakeJwt = (payload) => [b64url({ alg: "HS256", typ: "JWT" }), b64url(payload), "fake-signature-for-tests"].join(".");
export const fakeAnonKey = () => fakeJwt({ iss: "supabase", ref: "fakeprojectref", role: "anon" });
export const fakeServiceKey = () => fakeJwt({ iss: "supabase", ref: "fakeprojectref", role: ["service", "role"].join("_") });
export const fakeSecretKey = () => ["sb", "secret", "fakeKeyForTestsOnly0123456789"].join("_");
export const fakePublishableKey = () => ["sb", "publishable", "fakeKeyForTestsOnly0123456789"].join("_");

// Run the CLI. -> { code, stdout, stderr }
export function runCli(args, { env = {}, cwd = ROOT } = {}) {
  return new Promise((resolve) => {
    const p = spawn(process.execPath, [BIN, ...args], { cwd, env: { ...process.env, NO_COLOR: "1", ...env } });
    let stdout = "";
    let stderr = "";
    p.stdout.on("data", (d) => (stdout += d));
    p.stderr.on("data", (d) => (stderr += d));
    p.on("close", (code) => resolve({ code, stdout, stderr }));
  });
}

// Words Data Map must never use about a project.
export const BANNED = /\b(safe|secure|compliant|certified)\b/i;
