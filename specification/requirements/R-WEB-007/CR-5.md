---
id: R-WEB-007.CR-5
target: R-WEB-007
kind: revision
version: 0.29.0
date: 2026-12-17
issue: "#238"
summary: TypeScript releases also published to the npm registry through trusted publishing (#238, SRC-35)
from: 123b116a4988
to: 7a1deb5450af
---

## Clauses

@ meta.title
- TypeScript release builds on GitHub
+ TypeScript release builds on GitHub and npm
@ meta.source
- [SRC-18]
+ [SRC-18, SRC-35]
@ C7 replace
- The workflow MUST NOT publish to the npm registry.
+ After the GitHub release of C5, the workflow MUST publish the archive of C4 to the npm registry as `mockitdown` with `npm publish --provenance` through npm trusted publishing: in a job with the GitHub environment `npm` and the permission `id-token: write`, on a GitHub-hosted runner, with Node 22.14.0 or later and npm 11.5.1 or later, and with no npm token in any secret or variable; when the registry already has that version (`npm view mockitdown@X.Y.Z version`), it MUST skip the publish and say so in the log instead of failing.
@ C8 replace
- `typescript/README.md` MUST describe installing a release from its GitHub release archive, with the install command of C6.
+ `typescript/README.md` and the example site's Installation page MUST give `npm install mockitdown` as the way to install a release, and keep installing from a GitHub release archive (the command of C6) and from the repository as alternatives; the release notes of C6 MUST give both install commands.
@ C9 insert after C8
+ The implementation's build-and-publish page MUST give a maintainer's one-time steps — the npm account with two-factor authentication, the first publish from their own machine (`npm publish`, or `npm stage publish` and `npm stage approve`), adding the trusted publisher (user `bbogovich`, repository `mockitdown`, workflow `release-ts.yml`, environment `npm`) no more than 2 days before the next tag, and then requiring two-factor authentication and disallowing tokens — and the steps of a release, with what to do when the npm publish fails after the GitHub release exists (the next patch version, ADR-23.C1).
@ V1 edit
~ A tag `ts-v0.1.0` on a commit whose `typescript/package.json` says 0.1.0 produces a release with `mockitdown-0.1.0.tgz`; installing that archive into an empty project and importing `mockitdown` [-works.-]{+works; the workflow skips the npm publish for a version already on the registry and publishes a new one with provenance, and `npm install mockitdown@X.Y.Z` then installs the same files as the archive.+}

## Files

(none)
