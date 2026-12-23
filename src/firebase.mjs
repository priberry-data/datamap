// Firebase from code: firestore.rules, storage.rules and database.rules.json, and who can read each path they name.
// Only `read`, `get` and `list` rules count (Data Map answers who can READ). Conditions are read as text, in a small
// grammar: true, false, request.auth != null, request.auth.uid == <path variable or resource.data field>, &&, ||,
// parentheses, and functions with no arguments defined in the same file. Anything else is "unknown".
// Firestore and Storage deny what no rule allows, so a path with no read rule is "only your servers (admin SDK)",
// but only when the rules file parsed completely.
import { anyOf, allOf } from "./reach.mjs";

const MAX_RULES_BYTES = 1024 * 1024;

// ---------------------------------------------------------------------------------------------------------------
// Tokenizer and block parser for the rules language (firestore.rules, storage.rules).

function stripComments(src) {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "/") {
      while (i < src.length && src[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      const end = src.indexOf("*/", i + 2);
      const chunk = src.slice(i, end < 0 ? src.length : end + 2);
      out += chunk.replace(/[^\n]/g, " ");
      i = end < 0 ? src.length : end + 2;
      continue;
    }
    if (c === "'" || c === '"') {
      let j = i + 1;
      while (j < src.length && src[j] !== c && src[j] !== "\n") j += src[j] === "\\" ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

class RulesParser {
  constructor(text) {
    this.s = stripComments(text);
    this.i = 0;
    this.errors = 0;
    this.steps = 0;
  }
  line(at = this.i) {
    let n = 1;
    for (let k = 0; k < at && k < this.s.length; k++) if (this.s.charCodeAt(k) === 10) n++;
    return n;
  }
  ws() {
    while (this.i < this.s.length && /\s/.test(this.s[this.i])) this.i++;
  }
  word() {
    this.ws();
    const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(this.s.slice(this.i, this.i + 100));
    if (!m) return null;
    this.i += m[0].length;
    return m[0];
  }
  // Text up to `;` or the `}` that closes the current block, at bracket depth 0, outside strings.
  until(stops) {
    let depth = 0;
    const start = this.i;
    while (this.i < this.s.length) {
      const c = this.s[this.i];
      if (c === "'" || c === '"') {
        let j = this.i + 1;
        while (j < this.s.length && this.s[j] !== c) j += this.s[j] === "\\" ? 2 : 1;
        this.i = j + 1;
        continue;
      }
      if (depth === 0 && stops.includes(c)) break;
      if (c === "(" || c === "[" || c === "{") depth++;
      else if (c === ")" || c === "]" || c === "}") depth = Math.max(0, depth - 1);
      this.i++;
    }
    return this.s.slice(start, this.i);
  }
  path() {
    this.ws();
    const segs = [];
    while (this.s[this.i] === "/") {
      this.i++;
      if (this.s[this.i] === "{") {
        const end = this.s.indexOf("}", this.i);
        if (end < 0) return null;
        segs.push(this.s.slice(this.i, end + 1));
        this.i = end + 1;
      } else {
        const m = /^[^/\s{]*/.exec(this.s.slice(this.i, this.i + 300));
        segs.push(m[0]);
        this.i += m[0].length;
      }
    }
    return segs;
  }
  // Parse statements until the closing `}` (or the end). Returns { matches, allows, functions }.
  block(depth = 0) {
    const out = { matches: [], allows: [], functions: new Map() };
    while (this.i < this.s.length) {
      if (++this.steps > 200000 || depth > 50) {
        this.errors++;
        this.i = this.s.length;
        break;
      }
      this.ws();
      const c = this.s[this.i];
      if (c === undefined) break;
      if (c === "}") {
        this.i++;
        return out;
      }
      if (c === ";") {
        this.i++;
        continue;
      }
      const at = this.i;
      const w = this.word();
      if (w === "match") {
        const segs = this.path();
        this.ws();
        if (!segs || this.s[this.i] !== "{") {
          this.errors++;
          this.until([";", "}"]);
          continue;
        }
        this.i++;
        const body = this.block(depth + 1);
        out.matches.push({ segs, line: this.line(at), body });
      } else if (w === "allow") {
        const head = this.until([":", ";", "}"]);
        const methods = head.split(",").map((m) => m.trim()).filter(Boolean);
        let cond = "true";
        if (this.s[this.i] === ":") {
          this.i++;
          const rest = this.until([";", "}"]).trim();
          cond = rest.replace(/^if\b/, "").trim();
        }
        if (this.s[this.i] === ";") this.i++;
        out.allows.push({ methods, cond, line: this.line(at) });
      } else if (w === "function") {
        const name = this.word();
        this.ws();
        const params = this.s[this.i] === "(" ? this.until(["{"]) : "";
        if (this.s[this.i] !== "{") {
          this.errors++;
          continue;
        }
        this.i++;
        const bodyStart = this.i;
        let d = 1;
        while (this.i < this.s.length && d > 0) {
          if (this.s[this.i] === "{") d++;
          else if (this.s[this.i] === "}") d--;
          this.i++;
        }
        const body = this.s.slice(bodyStart, this.i - 1);
        const m = /^\s*(?:let\s[^;]*;\s*)*return\s+([\s\S]*?);?\s*$/.exec(body);
        const noArgs = /^\(\s*\)$/.test(params.trim());
        if (name) out.functions.set(name, noArgs && m && !/\blet\b/.test(body) ? m[1].trim() : null);
      } else if (w === "service") {
        this.until(["{"]);
        if (this.s[this.i] === "{") {
          this.i++;
          const body = this.block(depth + 1);
          out.matches.push(...body.matches);
          out.allows.push(...body.allows);
          for (const [k, v] of body.functions) out.functions.set(k, v);
        }
      } else if (w === "rules_version") {
        this.until([";", "}"]);
      } else {
        this.errors++;
        this.until([";", "}"]);
        if (this.s[this.i] === ";") this.i++;
      }
    }
    return out;
  }
}

// ---------------------------------------------------------------------------------------------------------------
// Conditions -> reach

function splitTop(expr, op) {
  const parts = [];
  let depth = 0;
  let start = 0;
  let quote = null;
  for (let i = 0; i < expr.length; i++) {
    const c = expr[i];
    if (quote) {
      if (c === "\\") i++;
      else if (c === quote) quote = null;
      continue;
    }
    if (c === "'" || c === '"') quote = c;
    else if (c === "(" || c === "[") depth++;
    else if (c === ")" || c === "]") depth--;
    else if (depth === 0 && expr.startsWith(op, i)) {
      parts.push(expr.slice(start, i));
      start = i + op.length;
      i += op.length - 1;
    }
  }
  parts.push(expr.slice(start));
  return parts.map((p) => p.trim());
}

const wrapped = (e) => {
  if (!(e.startsWith("(") && e.endsWith(")"))) return false;
  let d = 0;
  for (let i = 0; i < e.length; i++) {
    if (e[i] === "(") d++;
    else if (e[i] === ")") d--;
    if (d === 0 && i < e.length - 1) return false;
  }
  return true;
};

// vars: path variables in scope (userId...). fns: functions with no arguments -> their return expression (or null).
// flavour: "rules" (Firestore, Storage) or "rtdb" (Realtime Database strings: auth, $uid, ===).
export function classifyCondition(expr, { vars = new Set(), fns = new Map(), flavour = "rules" } = {}, depth = 0) {
  let e = String(expr ?? "").trim();
  if (depth > 30 || e.length > 4000) return "unknown";
  while (wrapped(e)) e = e.slice(1, -1).trim();
  const ors = splitTop(e, "||");
  if (ors.length > 1) return anyOf(ors.map((p) => classifyCondition(p, { vars, fns, flavour }, depth + 1))) ?? "unknown";
  const ands = splitTop(e, "&&");
  if (ands.length > 1) return allOf(ands.map((p) => classifyCondition(p, { vars, fns, flavour }, depth + 1))) ?? "unknown";
  const s = e.replace(/\s+/g, "");
  if (s === "true") return "anyone";
  if (s === "false") return "service-role";
  const auth = flavour === "rtdb" ? "auth" : "request\\.auth";
  if (new RegExp(`^(${auth}|${auth}\\.uid)(!=|!==)null$`).test(s) || new RegExp(`^null(!=|!==)(${auth}|${auth}\\.uid)$`).test(s)) return "signed-in";
  const uid = flavour === "rtdb" ? "auth\\.uid" : "request\\.auth\\.uid";
  const m = new RegExp(`^${uid}(===|==)(.+)$`).exec(s) ?? new RegExp(`^(.+?)(===|==)${uid}$`).exec(s);
  if (m) {
    const other = m[1] === "==" || m[1] === "===" ? m[2] : m[1];
    if (flavour === "rtdb" && /^\$[A-Za-z0-9_]+$/.test(other)) return "owner";
    if (flavour === "rules" && (vars.has(other) || /^resource\.data\.[A-Za-z0-9_]+$/.test(other) || /^resource\.data\[['"][A-Za-z0-9_]+['"]\]$/.test(other))) return "owner";
    return "unknown";
  }
  const call = /^([A-Za-z_][A-Za-z0-9_]*)\(\)$/.exec(s);
  if (call && fns.has(call[1]) && fns.get(call[1]) != null) return classifyCondition(fns.get(call[1]), { vars, fns, flavour }, depth + 1);
  return "unknown";
}

// ---------------------------------------------------------------------------------------------------------------

const READ_METHODS = new Set(["read", "get", "list"]);

// Flatten a parsed rules tree into paths, each with the read reach of its own rules and the wildcard rules above it.
function flatten(block, { prefix = [], vars = new Set(), fns = new Map(), inherited = [] } = {}, out = []) {
  const scopeFns = new Map([...fns, ...block.functions]);
  for (const m of block.matches) {
    const segs = [...prefix, ...m.segs];
    const v = new Set(vars);
    for (const s of m.segs) {
      const mm = /^\{([A-Za-z0-9_]+)(=\*\*)?\}$/.exec(s);
      if (mm) v.add(mm[1]);
    }
    const fnsHere = new Map([...scopeFns, ...m.body.functions]);
    const reads = m.body.allows.filter((a) => a.methods.some((x) => READ_METHODS.has(x)));
    const own = reads.map((a) => ({ level: classifyCondition(a.cond, { vars: v, fns: fnsHere }), line: a.line, cond: a.cond }));
    const recursive = m.segs.some((s) => /=\*\*\}$/.test(s));
    const levelOwn = anyOf(own.map((o) => o.level));
    out.push({ segs, line: m.line, own: levelOwn, inherited: anyOf(inherited.map((x) => x.level)), rules: own, recursive });
    const nextInherited = recursive && levelOwn ? [...inherited, { level: levelOwn }] : inherited;
    flatten(m.body, { prefix: segs, vars: v, fns: fnsHere, inherited: nextInherited }, out);
  }
  return out;
}

// Does the match pattern P cover the path E? A literal must equal; {v} takes one segment (literal or variable);
// {v=**} takes the rest, zero or more segments. Firestore and Storage allow a request when any covering match allows.
function covers(P, E) {
  let i = 0;
  for (; i < P.length; i++) {
    if (/^\{[A-Za-z0-9_]+=\*\*\}$/.test(P[i])) return true;
    if (i >= E.length) return false;
    if (/^\{[A-Za-z0-9_]+\}$/.test(P[i])) continue;
    if (P[i] !== E[i]) return false;
  }
  return i === E.length;
}

// -> { entries: [{ kind, name, at, reach, why }], errors, levelFor(segs) }
export function parseRulesFile(path, text, service) {
  if (text.length > MAX_RULES_BYTES) return { entries: [], errors: 1, unread: true, levelFor: () => "unknown" };
  const p = new RulesParser(text);
  const root = p.block();
  const flat = flatten(root);
  // Firestore paths start /databases/{database}/documents; Storage paths start /b/{bucket}/o. Shown without that part.
  const strip = (segs) => {
    if (service === "firestore" && segs[0] === "databases" && segs[2] === "documents") return segs.slice(3);
    if (service === "storage" && segs[0] === "b" && segs[2] === "o") return segs.slice(3);
    return segs;
  };
  const patterns = flat.map((f) => ({ ...f, path: strip(f.segs) })).filter((f) => f.path.length);
  // The read answer for a path: every match that covers it counts. Partly unreadable rules make narrow answers unknown.
  const levelFor = (E) => {
    const hits = patterns.filter((f) => f.own && covers(f.path, E));
    let level = anyOf(hits.map((f) => f.own));
    if (level == null) level = p.errors ? "unknown" : "service-role";
    else if (p.errors && level !== "anyone") level = "unknown";
    return { level, hits };
  };
  const entries = [];
  for (const f of patterns) {
    const segs = f.path;
    const named = segs.filter((x) => !x.startsWith("{")).length;
    const { level, hits } = levelFor(segs);
    const why = [];
    if (f.rules.length) why.push(...f.rules.map((r) => `allow read if ${r.cond.replace(/\s+/g, " ").slice(0, 160)}`));
    const others = hits.filter((h) => h !== f);
    if (others.length) why.push(`${others.length === 1 ? "a wider match also applies" : `${others.length} wider matches also apply`}: ${others.slice(0, 2).map((h) => `match /${h.path.join("/")} (line ${h.line})`).join(", ")}`);
    if (!hits.length) why.push(p.errors ? "part of the rules file couldn't be read" : "no rule allows reading it, so only your servers' admin access can");
    else if (p.errors && level === "unknown") why.push("part of the rules file couldn't be read");
    entries.push({
      kind: service === "storage" ? "storage-path" : "collection",
      name: f.recursive && !named && segs.length === 1 ? "every document" : segs.join("/"),
      firstSegment: segs[0]?.startsWith("{") ? null : segs[0],
      at: { file: path, line: f.line },
      reach: level,
      why,
    });
  }
  return { entries, errors: p.errors, unread: false, levelFor: (E) => levelFor(E).level };
}

// database.rules.json: JSON (comments allowed by Firebase), { "rules": { ".read": ..., "users": { "$uid": { ".read": ... } } } }
export function parseRtdbRules(path, text) {
  if (text.length > MAX_RULES_BYTES) return { entries: [], errors: 1, unread: true };
  let json;
  try {
    json = JSON.parse(stripComments(text).replace(/,(\s*[}\]])/g, "$1"));
  } catch {
    return { entries: [], errors: 1, unread: true };
  }
  const rules = json && typeof json === "object" ? json.rules : null;
  if (!rules || typeof rules !== "object") return { entries: [], errors: 1, unread: true };
  const entries = [];
  const levelOf = (v) => (v === true ? "anyone" : v === false ? "service-role" : typeof v === "string" ? classifyCondition(v, { flavour: "rtdb" }) : "unknown");
  const visit = (node, segs, inherited, depth) => {
    if (!node || typeof node !== "object" || depth > 32) return;
    const own = Object.hasOwn(node, ".read") ? levelOf(node[".read"]) : null;
    // In the Realtime Database a read granted higher up can't be taken back below it.
    const level = anyOf([own, inherited]);
    const named = segs.filter((s) => !s.startsWith("$")).length;
    if ((segs.length === 0 && own) || named) {
      const why = [];
      if (own) why.push(`.read is ${typeof node[".read"] === "string" ? JSON.stringify(node[".read"]).slice(0, 160) : String(node[".read"])}`);
      if (inherited) why.push("a .read rule above it applies to everything below");
      if (!level) why.push("no .read rule allows it, so only your servers' admin access can read it");
      entries.push({ kind: "rtdb-path", name: segs.length ? segs.join("/") : "/ (the whole database)", firstSegment: segs[0] && !segs[0].startsWith("$") ? segs[0] : null, at: { file: path, line: null }, reach: level ?? "service-role", why });
    }
    for (const k of Object.keys(node)) if (!k.startsWith(".")) visit(node[k], [...segs, k], level, depth + 1);
  };
  visit(rules, [], null, 0);
  return { entries, errors: 0, unread: false };
}
