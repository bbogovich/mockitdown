---
id: TC-2
title: Archive content and README
verifies: [C4, C8]
---

Unit test in `typescript/tests/unit/package.test.ts`: `npm pack --dry-run --json` after the build lists
`package.json`, `README.md`, `LICENSE`, `dist/mockitdown.js`, `dist/shared/manifest.json` and every
file of the manifest, and no path under `src/`, `tests/`, `test-build/`, `pages/` or `scripts/` (C4);
`README.md` and the example site's `installation.md` each give `npm install mockitdown` before both
`npm install https://github.com/bbogovich/mockitdown/releases/download/ts-v…` and
`git clone https://github.com/bbogovich/mockitdown` (C8). `python/tests/test_release_ts.py` checks that
`package.json` is named `mockitdown`, is not `private`, publishes with access `public` and names the
repository `github.com/bbogovich/mockitdown` with `directory: typescript` (C7: what provenance needs).
