---
id: R-WEB-007.CR-6
target: R-WEB-007
kind: correction
version: 0.29.3
date: 2026-12-17
issue: "#238"
summary: "as built (#238): the publish job gets the release job's archive as a workflow artifact and publishes it with npm publish --provenance --access public on a pinned Node 24.24.0, no registry-url; TC-1 and TC-2 check the publish job and the npm install commands, TC-3 the maintainer's steps; ADR-23.C2 install from npm or the archive"
from: 7a1deb5450af
to: e3a599e0617d
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,3 +6,3 @@
 
-Steps 1 and 2 run in `npm test`. Steps 3 and 4 run at the first TypeScript release, with the release
+Steps 1 and 2 run in `npm test` and the Python suite. Steps 3 to 5 run at the first TypeScript release, with the release
 procedure of `typescript/README.md`:
@@ -13,5 +13,13 @@
 2. The same unit test finds, in order, the version check, `npm ci`, `npm audit --audit-level=high`,
-   the Playwright Chromium install, `npm test`, `npm pack` and `gh release create`, the permission
-   `contents: write`, no `NPM_TOKEN` or other secret but `GITHUB_TOKEN`, and no `npm publish` (C2, C3,
-   C5, C7).
+   the Playwright Chromium install, `npm test`, `npm pack`, `gh release create`, then the `publish` job
+   (`needs: release`, environment `npm`, `id-token: write`), the registry check
+   `npm view "mockitdown@$v" version` and one `npm publish ./mockitdown-$v.tgz --provenance --access public`;
+   the permission `contents: write` at the top; no `NPM_TOKEN`, `NODE_AUTH_TOKEN`, `_authToken` or
+   `registry-url`, and no secret but `GITHUB_TOKEN` (C2, C3, C5, C7). `python/tests/test_release_ts.py`
+   loads the workflow as YAML and checks the publish job: it needs the release job; environment `npm`;
+   permissions exactly `id-token: write` and `contents: read`; `ubuntu-latest`; a pinned Node 22.14.0 or
+   later; `npm install -g npm@11` when npm is older than 11.5.1; the archive passed from the release job
+   by `upload-artifact` and `download-artifact` under one name; the `::notice::` and `exit 0` of a
+   version already on the registry before `npm publish`; no npm token and no `vars.`; and the release
+   notes' two install commands (C7, C8).
 3. Pushing `ts-v0.1.0`: `gh run watch` on the `release-ts` run succeeds; `gh release view ts-v0.1.0`
@@ -21 +29,5 @@
    imports `mockitdown/node` and renders `Text("Hi")` with `pack: "base"` prints HTML with no diagnostic.
+5. The run's `publish` job: for a version already on the registry (the first one, published by hand,
+   ADR-23.C3) its log shows the notice and the job succeeds; for a new version it publishes, and
+   `npm view mockitdown@X.Y.Z version` prints X.Y.Z, the npm page shows the provenance of the run, and
+   `npm install mockitdown@X.Y.Z` in a fresh folder installs the same files as step 4 (C7, V1).
--- a/TC-2.md
+++ b/TC-2.md
@@ -9,2 +9,6 @@
 file of the manifest, and no path under `src/`, `tests/`, `test-build/`, `pages/` or `scripts/` (C4);
-`README.md` contains `releases/download/ts-v` and `npm install https://github.com/bbogovich/mockitdown/releases/download/` (C8).
+`README.md` and the example site's `installation.md` each give `npm install mockitdown` before both
+`npm install https://github.com/bbogovich/mockitdown/releases/download/ts-v…` and
+`git clone https://github.com/bbogovich/mockitdown` (C8). `python/tests/test_release_ts.py` checks that
+`package.json` is named `mockitdown`, is not `private`, publishes with access `public` and names the
+repository `github.com/bbogovich/mockitdown` with `directory: typescript` (C7: what provenance needs).
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,16 @@
+---
+id: TC-3
+title: The maintainer's npm steps
+verifies: [C9]
+---
+
+Inspection of the implementation site's Build and publish page (`implementation/narrative/build-publish.md`,
+section TypeScript releases), at each audit and whenever the npm procedure changes. It gives, in order:
+creating the npm account with two-factor authentication; the first publish from the maintainer's machine
+(`npm login`, then `npm publish --access public` in `typescript/` after `npm ci`, `npm run build` and
+`npm test`, or `npm stage publish` and `npm stage approve`); adding the trusted publisher on npmjs.com
+(user `bbogovich`, repository `mockitdown`, workflow `release-ts.yml`, environment `npm`) no more than
+2 days before the next tag; then "Require two-factor authentication and disallow tokens"; the steps of a
+release (`git tag -a ts-vX.Y.Z`, push the tag, watch the run); and, when the npm publish fails after the
+GitHub release exists, the next patch version (ADR-23.C1). It cites
+<https://docs.npmjs.com/trusted-publishers/> and <https://docs.npmjs.com/staged-publishing/>.
--- a/prose.md
+++ b/prose.md
@@ -1,6 +1,8 @@
 **Requirement.** The TypeScript library is released by tagging `ts-vX.Y.Z`: a workflow checks the tag,
-tests, packs the package with `npm pack` and attaches the archive to a GitHub release.
+tests, packs the package with `npm pack`, attaches the archive to a GitHub release and then publishes
+the same archive to the npm registry through trusted publishing.
 
 **Rationale.** SRC-18#gallery asks for release builds of the packaged TypeScript library on GitHub so
-projects can use it; F-17.C7. Why its own tags and no npm registry: ADR-23.
+projects can use it; F-17.C7. SRC-35 adds the npm registry, F-17.C8. Why its own tags, and why trusted
+publishing and no stored token: ADR-23.
 
@@ -9,3 +11,16 @@
 
-**Verification.** TC-1 (the workflow, checked on a real tag), TC-2 (the archive's content, in `npm test`).
+**As built (#238).** The publish job is a second job, `publish`, that `needs` the release job. The
+release job uploads `mockitdown-X.Y.Z.tgz` as the workflow artifact `npm-archive`; the publish job
+downloads it and runs `npm publish ./mockitdown-X.Y.Z.tgz --provenance --access public`, so it needs no
+checkout or `npm ci` and publishes exactly the files of the GitHub release. It pins Node 24.24.0 (which
+bundles npm 11.21.3) and installs `npm@11` only when the npm it finds is older than 11.5.1; it writes no
+`.npmrc` (no `registry-url`), so no placeholder token stands in for the OIDC exchange. A version the
+registry already has is skipped with a `::notice::` annotation and `exit 0`. `typescript/package.json`
+names the repository as `git+https://github.com/bbogovich/mockitdown.git` with `directory: typescript`
+(provenance checks it against the workflow's repository) and `publishConfig.access: public`. The release
+notes give `npm install mockitdown@X.Y.Z` first, then the archive's URL. The top README says the same as
+`typescript/README.md`.
+
+**Verification.** TC-1 (the workflow, checked on a real tag), TC-2 (the archive's content and the install
+commands, in `npm test`), TC-3 (the maintainer's steps on the Build and publish page).
 
```
