# Security policy

Data Map is a security tool, so a bug that says fewer people can read your data than really can is a security bug. We want to hear
about it.

## How to report

Please report privately. Don't open a public issue for a security problem.

- Report through this repository's Security tab ("Report a vulnerability"), which uses GitHub private vulnerability
  reporting. See also [priberry.com/security](https://priberry.com/security/).

Please include what you ran (version, command, operating system), what happened, and what you expected. A small
made-up project that shows the problem helps most. Please don't send real customer data, real keys or someone
else's code.

## What's in scope

- **A false answer:** a table, view, bucket or collection that Data Map says only the owner or the service role can read,
  when more people can.
- **Live mode:** any way to make it accept a secret key, read a row, write, or contact another address.
- **Hostile projects:** a scanned folder that makes Data Map run code, read files outside the folder, follow a
  symlink, hang or crash, or print a key.
- **The package and release:** anything that would let a published version differ from the source, or run code at
  install time.

## What's out of scope

- Open tables in apps that Data Map finds. Please report those to the app's owner, not to us.
- The limits listed under "What it can't see" in the README.
- Reports from automated scanners with no working example.
- Social engineering, physical attacks, and denial of service against Priberry's websites.

## Response times (targets, not promises)

We are a small team, so these are targets:
- First reply within **3 business days**.
- An assessment (confirmed or not, and how serious) within **10 business days**.
- A fix or a documented workaround for a confirmed serious issue within **30 days**, sooner for a wrong answer.

We'll keep you posted, and credit you in the release notes if you'd like.

## Safe harbor

If you act in good faith under this policy, we won't pursue legal action against you, and we'll treat your
research as authorized. Good faith means:
- you test against your own projects, your own copies of Data Map, or made-up projects;
- you don't access, change or keep anyone else's data, and you stop as soon as you've shown the problem;
- you give us a reasonable time to fix it before telling anyone else.

This covers Data Map itself. It doesn't authorize testing anyone else's app or Priberry's hosted services.

## Bounty

There's no bug bounty yet. We say thank you and give credit.

## Supported versions

Only the latest published version is supported.
