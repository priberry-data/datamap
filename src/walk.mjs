// Read a project folder without running anything in it.
// - Only files Data Map reads are opened: *.sql, *.prisma, Firebase rules files, firebase.json, JavaScript or TypeScript
//   source, and (only to look for the word "supabase") package manifests, README files, example
//   env files (never .env itself), pages and source in other languages. Symlinks are never followed; each file is opened with O_NOFOLLOW where the OS has it (Rolelock's
//   readBoundedBytes) and must be a regular file.
// - node_modules, .git and build output folders are skipped. Caps on entries, files, bytes per file and in total.
// - Text is UTF-8 (a BOM is dropped) or UTF-16 with a BOM. Anything else is not read and is listed as unread.
// Paths in results are relative to the root with "/" on every OS.
import fs from "node:fs";
import path from "node:path";
import { readBoundedBytes, refuseRoot, normalizeText, compareBytes } from "./rolelock.mjs";

export const LIMITS = Object.freeze({ maxEntries: 200000, maxFiles: 5000, maxSqlBytes: 4 * 1024 * 1024, maxCodeBytes: 1024 * 1024, maxTotalBytes: 64 * 1024 * 1024, maxDepth: 40 });

const SKIP_DIRS = new Set(["node_modules", ".git", ".next", ".nuxt", ".svelte-kit", ".vercel", ".netlify", ".turbo", ".cache", ".output", "dist", "build", "out", "coverage", "vendor", ".expo", "Pods", ".venv", "venv", "__pycache__", ".firebase"]);
const RULE_FILES = new Set(["firestore.rules", "storage.rules", "database.rules.json", "firebase.json"]);
const CODE = /\.(ts|tsx|mts|cts|js|jsx|mjs|cjs)$/i;

export class WalkError extends Error {
  constructor(code) {
    super(`cannot read the folder (${code})`);
    this.code = code;
  }
}

// Read only for a sign that the project uses Supabase (src/orm.mjs): nothing else is taken from them.
const MANIFEST = /^(package\.json|deno\.jsonc?|pubspec\.yaml|requirements[\w.-]*\.txt|pyproject\.toml|pipfile|go\.mod|gemfile|composer\.json|cargo\.toml|package\.swift|build\.gradle(\.kts)?|readme(\.\w+)?|\.env\.(example|sample|template)|config\.toml|[^/]*\.(html?|vue|svelte|astro|dart|swift|kt|py))$/i;

export function kindOf(rel) {
  const base = rel.slice(rel.lastIndexOf("/") + 1);
  if (/\.sql$/i.test(base)) return "sql";
  if (/\.prisma$/i.test(base)) return "schema";
  if (RULE_FILES.has(base) || /\.rules$/i.test(base)) return "rules";
  if (CODE.test(base) && !/\.min\.js$/i.test(base)) return "code";
  if (MANIFEST.test(base)) return "manifest";
  return null;
}

export function decode(buf) {
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) return normalizeText(new TextDecoder("utf-16le").decode(buf.subarray(2)));
  if (buf.length >= 2 && buf[0] === 0xfe && buf[1] === 0xff) return normalizeText(new TextDecoder("utf-16be").decode(buf.subarray(2)));
  try {
    const t = new TextDecoder("utf-8", { fatal: true }).decode(buf);
    if (t.includes("\u0000")) return null;
    return normalizeText(t);
  } catch {
    return null;
  }
}

// -> { root, files: [{ path, kind, text }], unread: [{ path, kind, reason }], capped }
export function walkProject(rootArg, limits = LIMITS) {
  const refused = refuseRoot(rootArg);
  if (refused) throw new WalkError(refused);
  let root;
  try {
    root = fs.realpathSync(path.resolve(String(rootArg)));
    if (!fs.statSync(root).isDirectory()) throw new WalkError("not-a-folder");
  } catch (e) {
    throw e instanceof WalkError ? e : new WalkError("not-found");
  }
  const files = [];
  const unread = [];
  let entries = 0;
  let total = 0;
  let capped = null;
  const stack = [[root, "", 0]];
  const found = [];
  const nested = [];
  while (stack.length) {
    const [abs, rel, depth] = stack.pop();
    let list;
    try {
      list = fs.readdirSync(abs, { withFileTypes: true });
    } catch {
      unread.push({ path: rel || ".", kind: "folder", reason: "folder-unreadable" });
      continue;
    }
    list.sort((a, b) => compareBytes(a.name, b.name));
    for (const d of list) {
      if (++entries > limits.maxEntries) {
        capped = capped ?? "entries";
        break;
      }
      const r = rel ? `${rel}/${d.name}` : d.name;
      if (d.isSymbolicLink()) {
        if (kindOf(r)) unread.push({ path: r, kind: kindOf(r), reason: "symlink" });
        continue;
      }
      if (d.isDirectory()) {
        if (SKIP_DIRS.has(d.name)) continue;
        // A folder with its own .git (a nested repository, or a git worktree of another branch) is a separate
        // project: its migrations are not this project's, so it is listed and skipped, not read.
        if (fs.existsSync(path.join(abs, d.name, ".git"))) {
          nested.push(r);
          continue;
        }
        if (depth + 1 > limits.maxDepth) {
          capped = capped ?? "depth";
          continue;
        }
        stack.push([path.join(abs, d.name), r, depth + 1]);
      } else if (d.isFile()) {
        const kind = kindOf(r);
        if (kind) found.push({ abs: path.join(abs, d.name), rel: r, kind });
      }
    }
    if (capped === "entries") break;
  }
  found.sort((a, b) => compareBytes(a.rel, b.rel));
  // SQL and rules first: they decide who can read what, so they get the byte budget before app code does.
  const order = { sql: 0, rules: 1, schema: 2, code: 3, manifest: 4 };
  found.sort((a, b) => order[a.kind] - order[b.kind] || compareBytes(a.rel, b.rel));
  for (const f of found) {
    if (files.length >= limits.maxFiles) {
      unread.push({ path: f.rel, kind: f.kind, reason: "too-many-files" });
      if (f.kind !== "manifest") capped = capped ?? "files";
      continue;
    }
    const max = f.kind === "code" || f.kind === "manifest" ? limits.maxCodeBytes : limits.maxSqlBytes;
    let size = 0;
    try {
      size = fs.lstatSync(f.abs).size;
    } catch {
      unread.push({ path: f.rel, kind: f.kind, reason: "open-failed" });
      continue;
    }
    if (size > max) {
      unread.push({ path: f.rel, kind: f.kind, reason: "too-large" });
      continue;
    }
    if (total + size > limits.maxTotalBytes) {
      unread.push({ path: f.rel, kind: f.kind, reason: "total-size-cap" });
      if (f.kind !== "manifest") capped = capped ?? "bytes";
      continue;
    }
    const buf = readBoundedBytes(f.abs, max);
    if (!buf) {
      unread.push({ path: f.rel, kind: f.kind, reason: "open-failed" });
      continue;
    }
    // The file must still be inside the root (a folder swapped for a link while walking).
    try {
      const real = fs.realpathSync(f.abs);
      if (real !== f.abs && !real.startsWith(root + path.sep)) {
        unread.push({ path: f.rel, kind: f.kind, reason: "outside-root" });
        continue;
      }
    } catch {
      unread.push({ path: f.rel, kind: f.kind, reason: "open-failed" });
      continue;
    }
    const text = decode(buf);
    if (text == null) {
      unread.push({ path: f.rel, kind: f.kind, reason: "not-text" });
      continue;
    }
    total += buf.length;
    files.push({ path: f.rel, kind: f.kind, text });
  }
  return { root, files, unread: unread.sort((a, b) => compareBytes(a.path, b.path)), capped, nested: nested.sort(compareBytes) };
}
