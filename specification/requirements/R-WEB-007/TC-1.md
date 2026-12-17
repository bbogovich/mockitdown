---
id: TC-1
title: A tagged release
verifies: [C1, C2, C3, C5, C6, C7]
---

Steps 1 and 2 run in `npm test` and the Python suite. Steps 3 to 5 run at the first TypeScript release, with the release
procedure of `typescript/README.md`:

1. `.github/workflows/release-ts.yml` triggers on `push: tags: ["ts-v*"]` only, and `release.yml`'s
   `v*` does not match `ts-v0.1.0` (checked by reading both files; a unit test in
   `typescript/tests/unit/package.test.ts` parses both workflow files for their tag filters) (C1).
2. The same unit test finds, in order, the version check, `npm ci`, `npm audit --audit-level=high`,
   the Playwright Chromium install, `npm test`, `npm pack`, `gh release create`, then the `publish` job
   (`needs: release`, environment `npm`, `id-token: write`), the registry check
   `npm view "mockitdown@$v" version` and one `npm publish ./mockitdown-$v.tgz --provenance --access public`;
   the permission `contents: write` at the top; no `NPM_TOKEN`, `NODE_AUTH_TOKEN`, `_authToken` or
   `registry-url`, and no secret but `GITHUB_TOKEN` (C2, C3, C5, C7). `python/tests/test_release_ts.py`
   loads the workflow as YAML and checks the publish job: it needs the release job; environment `npm`;
   permissions exactly `id-token: write` and `contents: read`; `ubuntu-latest`; a pinned Node 22.14.0 or
   later; `npm install -g npm@11` when npm is older than 11.5.1; the archive passed from the release job
   by `upload-artifact` and `download-artifact` under one name; the `::notice::` and `exit 0` of a
   version already on the registry before `npm publish`; no npm token and no `vars.`; and the release
   notes' two install commands (C7, C8).
3. Pushing `ts-v0.1.0`: `gh run watch` on the `release-ts` run succeeds; `gh release view ts-v0.1.0`
   shows the title `mockitdown TypeScript 0.1.0`, the asset `mockitdown-0.1.0.tgz` and notes holding the
   install command of C6 (C5, C6).
4. In a fresh folder in the scratchpad, `npm install <the C6 URL>` succeeds, and a Node script that
   imports `mockitdown/node` and renders `Text("Hi")` with `pack: "base"` prints HTML with no diagnostic.
5. The run's `publish` job: for a version already on the registry (the first one, published by hand,
   ADR-23.C3) its log shows the notice and the job succeeds; for a new version it publishes, and
   `npm view mockitdown@X.Y.Z version` prints X.Y.Z, the npm page shows the provenance of the run, and
   `npm install mockitdown@X.Y.Z` in a fresh folder installs the same files as step 4 (C7, V1).
