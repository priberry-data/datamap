# Contributing to Data Map

Thanks for helping. You don't have to write code: the most useful thing you can send is a case where Data Map got it wrong.

## Tell us about a wrong result

[Open an issue](https://github.com/priberry-data/datamap/issues/new) with:

- the version and the command or page you used
- the table and column names (made-up ones are fine), or the smallest SQL that shows it
- what it said, and what you think it should have said

Make the example up, or cut it down until nothing private is left. **Never post a real key, real personal data, or a problem in someone else's app.** Only check apps and code that are yours, or that you have permission to check.

If you found a security problem in Data Map itself, don't open a public issue. See [SECURITY.md](SECURITY.md).

## Change the code

```bash
git clone https://github.com/priberry-data/datamap
cd datamap
npm ci --ignore-scripts
npm test
```

You need Node 22.18 or later, or 24.11 or later. CI runs the tests on Mac, Windows and Linux.

- Keep a pull request to one change, and say what was wrong before it.
- Add a test that fails without your change. For a check, also add an example it should stay quiet on: a false alarm costs people's trust.
- Something Data Map couldn't read must be reported as not checked, never as absent.
- Use fake data only in tests: made-up names, `example.invalid` addresses, keys that are obviously fake.
- Write anything a user reads in short, plain sentences.
- If you change `src/` or `bin/`, run `npm run build` and commit `dist/` with it. `npm run check:dist` checks that they match.

New here? Look at the [open issues](https://github.com/priberry-data/datamap/issues), or open one first and ask. For anything bigger than a small fix, please ask before you build it.

## License

By contributing you agree that your work is licensed under Apache-2.0, like the rest of Data Map.
