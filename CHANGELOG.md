# Changelog

## 0.2.0 (not released yet)

- New answer: "signed-in users who pass a check", for rules that look the caller up first (a role, a team). It used to be
  "unknown". Data Map now follows the functions your policies call, `EXISTS` and `IN` over a table searched by the caller's
  id, `auth.email()` and `auth.jwt()`. `--fail-on unknown` doesn't fail on it.
- `DO` blocks that loop over a list written in the block are worked out statement by statement.
- Fixed: a table whose Row Level Security is switched on by such a loop was called open to anyone.
- Fixed: a view that filters by the signed-in user was called open to anyone.
- Fixed: dynamic SQL that can't let anyone new in (a trigger, a constraint, a dropped policy, rights on a function) made
  every table "unknown".
- A table any signed-in user can read is now reported as that, with the doubt next to it, not as "unknown".
- A warning is taken back to "unknown" in two cases: a later `DO` block drops policies it finds at run time, or the open
  policy is only in a SQL file that isn't a migration.
- New "also" line: an owner-rights database function that outsiders can call, that never looks at who is calling, and that
  can hand back a personal column of the table. The table's own answer doesn't change. In JSON: `viaFunctions`.
- A policy that opens only some rows (`is_public = true`) says so in its reasons.

## 0.1.0

First release.
