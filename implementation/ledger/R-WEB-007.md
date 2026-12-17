---
requirement: R-WEB-007
title: TypeScript release builds on GitHub and npm
status: implemented
version: 0.29.3
date: 2026-12-17
issue: 238
---

# R-WEB-007 — TypeScript release builds on GitHub and npm

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.29.3 | 2026-12-17 | implemented | #238 | .github/workflows/release-ts.yml: a publish job after the GitHub release (needs: release, environment npm, permissions id-token: write and contents: read, ubuntu-latest, Node 24.24.0 pinned, npm@11 installed when npm < 11.5.1) downloads the release job's mockitdown-X.Y.Z.tgz (artifact npm-archive), skips with a ::notice:: when npm view mockitdown@X.Y.Z version already prints it, else npm publish --provenance --access public through trusted publishing; no npm token, no registry-url; the release notes give npm install mockitdown@X.Y.Z and the archive's URL; header comment. typescript/package.json: repository git+https URL with directory typescript, homepage, bugs, publishConfig.access public. README.md, typescript/README.md and the Installation page give npm install mockitdown first, the GitHub release archive and the repository as alternatives, and say npm has a version only once the maintainer has published one. CLAUDE.md: Publish npm module. Tests: test_release_ts.py (IT-118), package.test.ts (IT-46). Unproven until the next ts-v tag; nothing is on npm yet (the maintainer's first publish by hand, Build and publish) | [Testing](../narrative/testing.md) |
| 0.23.3 | 2026-12-14 | implemented | #63 | No code change: the workflow, README and tests of 0.12.12 stand. Deferred by the developer (2026-11-28): TC-1 steps 3 and 4 (a real ts-v tag and its GitHub release, installing the released archive) are not run; they run at the first TypeScript release, cut after the work queue is done. The release procedure stays in typescript/README.md and Build and publish, TypeScript releases; no CLAUDE.md section until that release is requested | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
| 0.12.12 | 2026-11-27 | implemented | #63 | .github/workflows/release-ts.yml: on ts-v* tags only, version check against typescript/package.json, npm ci, npm audit --audit-level=high, Playwright Chromium + npm test, npm pack, gh release create 'mockitdown TypeScript X.Y.Z' with the archive and notes (install command, commits since the previous ts-v tag touching typescript/ or shared/), GITHUB_TOKEN only, no npm publish; typescript/README.md Installing a release; IT-46 (TC-1 steps 1-2, TC-2); TC-1 steps 3-4 await the first ts-v tag | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
