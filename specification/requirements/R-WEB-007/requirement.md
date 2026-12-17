---
id: R-WEB-007
title: TypeScript release builds on GitHub and npm
status: active
version: 0.29.3
rev: 6
page: WEB.1
slot: reqs
order: 3
source: [SRC-18, SRC-35]
realizes: [F-17]
requires: [R-WEB-001, R-WEB-005]
decisions: [ADR-23]
hash: e3a599e0617d
pins: [specification@0.26.25]
refs: [ADR-23]
---

C1: Pushing a tag `ts-vX.Y.Z` MUST run the workflow `.github/workflows/release-ts.yml`, and only such a tag; the Python release workflow (tags `vX.Y.Z`) MUST NOT run for it.
C2: The workflow MUST fail before building when the tag's version differs from `version` in `typescript/package.json`.
C3: The workflow MUST install with `npm ci` in `typescript/`, run `npm audit --audit-level=high` and `npm test` (with Chromium installed for the browser tests), and stop at the first failure.
C4: The workflow MUST build the package archive with `npm pack` in `typescript/`, giving `mockitdown-X.Y.Z.tgz`, which holds `package.json`, `README.md`, `LICENSE` and `dist/` with `dist/shared/` and its `manifest.json`, and no test, source or page file.
C5: The workflow MUST create a GitHub release for the tag, titled `mockitdown TypeScript X.Y.Z`, with the archive attached, using only the workflow's own `GITHUB_TOKEN` (permission `contents: write`).
C6: The release notes MUST give the install command `npm install https://github.com/bbogovich/mockitdown/releases/download/ts-vX.Y.Z/mockitdown-X.Y.Z.tgz` and list the commits since the previous `ts-v` tag (every earlier commit for the first release) that change `typescript/` or `shared/`.
C7: After the GitHub release of C5, the workflow MUST publish the archive of C4 to the npm registry as `mockitdown` with `npm publish --provenance` through npm trusted publishing: in a job with the GitHub environment `npm` and the permission `id-token: write`, on a GitHub-hosted runner, with Node 22.14.0 or later and npm 11.5.1 or later, and with no npm token in any secret or variable; when the registry already has that version (`npm view mockitdown@X.Y.Z version`), it MUST skip the publish and say so in the log instead of failing.
C8: `typescript/README.md` and the example site's Installation page MUST give `npm install mockitdown` as the way to install a release, and keep installing from a GitHub release archive (the command of C6) and from the repository as alternatives; the release notes of C6 MUST give both install commands.
C9: The implementation's build-and-publish page MUST give a maintainer's one-time steps — the npm account with two-factor authentication, the first publish from their own machine (`npm publish`, or `npm stage publish` and `npm stage approve`), adding the trusted publisher (user `bbogovich`, repository `mockitdown`, workflow `release-ts.yml`, environment `npm`) no more than 2 days before the next tag, and then requiring two-factor authentication and disallowing tokens — and the steps of a release, with what to do when the npm publish fails after the GitHub release exists (the next patch version, ADR-23.C1).
V1: A tag `ts-v0.1.0` on a commit whose `typescript/package.json` says 0.1.0 produces a release with `mockitdown-0.1.0.tgz`; installing that archive into an empty project and importing `mockitdown` works; the workflow skips the npm publish for a version already on the registry and publishes a new one with provenance, and `npm install mockitdown@X.Y.Z` then installs the same files as the archive.
