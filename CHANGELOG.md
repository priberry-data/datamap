# Changelog

## 0.2.1 (not released yet)

- Fewer wrong guesses, read by hand off 389 more public apps. No longer counted as personal data: how an order was paid
  (`payment_method`), the condition of a car or a product, the age of a building, a doctor's or a clinic's licence number,
  a supplier's tax number, and a reference such as `votes.voter_id`.
- Fixed: `blood_type` was missed. Also found now: `birth_year`, `dates_of_birth`, `identity_number`, `numero_conta`.

## 0.2.0 (25 December 2026)

- New answer: "signed-in users who pass a check", for rules that look the caller up first (a role, a team). It used to be
  "unknown". Data Map now follows the functions your policies call, `EXISTS` and `IN` over a table searched by the caller's
  id, `auth.email()` and `auth.jwt()`. `--fail-on unknown` doesn't fail on it.
- `DO` blocks that loop over a list written in the block are worked out statement by statement.
- Fixed: a table whose Row Level Security is switched on by such a loop was called open to anyone.
- Fixed: the prompt for an open file bucket could hide files people need. It now leaves profile pictures and the like
  public, and looks at the paths your app uploads to before writing a rule for each user's own folder.
- Fixed: a view that filters by the signed-in user was called open to anyone.
- Fixed: dynamic SQL that can't let anyone new in (a trigger, a constraint, a dropped policy, rights on a function) made
  every table "unknown".
- A table any signed-in user can read is now reported as that, with the doubt next to it, not as "unknown".
- A warning is taken back to "unknown" in two cases: a later `DO` block drops policies it finds at run time, or the open
  policy is only in a SQL file that isn't a migration.
- New "also" line: an owner-rights database function that outsiders can call, that never looks at who is calling, and that
  can hand back a personal column of the table. The table's own answer doesn't change. In JSON: `viaFunctions`.
- Fewer wrong guesses about what a column holds, read off the 52,271 columns of 217 public apps: `ip_address` is no longer
  also a postal address, `error_message` isn't a private message, `position` isn't a location, and a content hash isn't a
  password. About 1 in 7 of the old guesses are gone. A bare `name` in `contact_messages` or `team_members` now counts as a
  person's name.
- A policy that opens only some rows (`is_public = true`) says so in its reasons.

## 0.1.0

First release.
