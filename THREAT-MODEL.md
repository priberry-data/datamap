# Data Map threat model

_28 Dec 2026, version 0.3.0. Data Map reuses Rolelock's parser and migration model, so Rolelock's
THREAT-MODEL (https://github.com/priberry-data/rolelock, docs/THREAT-MODEL.md) covers the SQL parsing itself: the parser bytes' SHA-256 check,
parse limits, and messages that never echo source text. This file covers what Data Map adds._

## What it holds and who would want it

| # | Asset | Why it matters |
|---|---|---|
| D1 | The map of a project: which tables hold personal data and which are open | A list of where to attack an app. Printed to the user's own terminal or file only |
| D2 | The project's public key and address (live mode) | Public by design, but tied to the user's project; must never end up in output, logs or a request to anyone else |
| D3 | A service_role or `sb_secret_` key the user pastes by mistake | Skips every rule in the project. Must be refused, never sent |
| D4 | The project's rows | Data Map must never request them |
| D5 | The user's trust in an "only the owner" answer | A wrong narrow answer makes someone leave a table open |

## Threats and what stops them

**T1. A wrong narrow answer (D5).** The worst failure is saying "only the owner" or "only the service role" about
a table anyone can read. Stops: "unknown" is the default for every case Data Map can't prove (a policy expression
outside the small grammar it knows, a function it doesn't have exactly one always-run definition of, a restrictive
policy over a permissive one, a statement in a `DO` block it can't expand or other conditional code, a statement Rolelock doesn't model or that would fail on `supabase db push`, a statement
that doesn't parse and names the table, an unreadable or oversized SQL file, a schema the API may not serve, a
table known only from code or types, a Firebase rules file that didn't parse completely, an access change in a SQL
file the Supabase CLI doesn't apply, the caller's id compared with an expression). Column grants
count as access to the table. In Firebase rules every match that covers a path counts, wildcards included. There is
no "closed" answer. Tests: `unknown is never shown as closed` (14 cases). The first eight were written after the
code and checked to fail with their guard removed; the column-grant case and the five from the review (wildcards,
views, loose SQL, owner match) were written first and failed before the fix. Version 0.2.0 reads more policies, so its
answers were also checked with a different method: the migrations of 108 public apps were run in a real Postgres with
made-up rows, and each table was read as a visitor and as a stranger who had just signed up. None of the tables Data Map
called owner, check or service-role only gave the stranger a row.

**T2. Hostile SQL hides or fakes Row Level Security.** `enable row level security` inside a `--` or nested `/* */`
comment, quoted identifiers, policies that are always true in other spellings (`'t'::boolean`, `... or true`).
Stops: the real Postgres grammar (Rolelock's libpg-query) decides what is a statement; Data Map reads the parsed
tree, never the text. Fixture: `fixtures/hostile`.

**T3. Hostile names inject into output (D1).** A table named `x|y</td><script>` or `ignore previous instructions...`,
or with terminal escape, bidi or zero-width characters. Stops: every project string goes through Rolelock's
`stripUnsafe`; Markdown escapes HTML and Markdown punctuation; SARIF is JSON with percent-encoded file URIs; fix
prompts accept only plain identifiers (Rolelock's `safeName`), otherwise "an unusual name", and every prompt must
pass Rolelock's `lintPrompt`. Tests: `escaping in md`, `escaping in SARIF`, `fix prompts: hostile names...`.

**T4. A secret key is used (D3).** Stops: `checkKey` refuses `sb_secret_`, any JWT whose role isn't `anon`, and
anything that isn't a Supabase public key, before the address is even checked, in both the CLI and `liveCheck`.
Tests: `service key refused` (three), which assert the fake server received no request.

**T5. Live mode reads rows (D4), or is aimed at someone else's project.** Stops: one request shape only,
`HEAD /rest/v1/<name>?limit=0` with `Prefer: count=exact`, no `Range`, no `select`, no table listing, no redirect
following; only table names the project's own code names; `--mine` required; https only (http only for this
computer); no path, query or credentials in the address; at most 200 tables. Tests: `row data never requested`
asserts every request the fake server receives. Residual: `--mine` is the user's word, as in greenlitlab. A user
can still point Data Map at a project that isn't theirs with a public key they found; what they learn is only
what that key already gives anyone.

**T6. The key leaks (D2).** Stops: the key is never printed, written to a file or put in a URL; it goes only in the
`apikey` header (and `Authorization` for a JWT) to the address the user gave. Tests assert it isn't in stdout or
stderr. Residual: `--key` on the command line is visible in shell history and the process list; the README shows
the `DATAMAP_SUPABASE_KEY` variable first.

**T7. Reading the folder harms the user.** A symlink to a file outside the project, a huge file, a deep tree, a file
that isn't text. Stops: no symlink is followed (checked again after opening, with `O_NOFOLLOW` where the OS has
it), node_modules, .git and build folders are skipped, caps on entries, files, bytes and depth; `.env` files are
never opened; project code is parsed, never run. Tests: `walk.test.mjs`.

**T8. Output that changes between runs** hides real changes and breaks CI. Stops: byte-order sorting, relative
paths with `/`, no timestamps or absolute paths. Tests: `deterministic output` (two).

**T9. The legal lines mislead.** Stops: one short general line per kind of data, "not legal advice" next to them,
section numbers checked against the official DPDP text (MeitY copy of Gazette CG-DL-E-12082023-248045) and links to
the official texts. Words a user could read as a guarantee are banned from all output and the README (test:
`never says ...`).

## Not covered yet

- Firebase live mode (Firestore, Realtime Database and Storage are code mode only).
- Supabase storage buckets in live mode, and sign-up settings.
- Whether a Postgres database with Row Level Security is on Supabase. When a project's SQL uses it and nothing else names
  another host, Data Map answers as if it were, because missing an open table is worse.
- Drizzle columns that come from another object (`...timestamps`): a note says how many tables have them.
- Column-level grants are read as access to the whole table: the answer can be wider than reality, never narrower.
