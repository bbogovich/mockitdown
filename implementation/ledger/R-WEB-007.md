---
requirement: R-WEB-007
title: TypeScript release builds on GitHub
status: implemented
version: 0.23.3
date: 2026-12-14
issue: 63
---

# R-WEB-007 — TypeScript release builds on GitHub

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.23.3 | 2026-12-14 | implemented | #63 | No code change: the workflow, README and tests of 0.12.12 stand. Deferred by the developer (2026-11-28): TC-1 steps 3 and 4 (a real ts-v tag and its GitHub release, installing the released archive) are not run; they run at the first TypeScript release, cut after the work queue is done. The release procedure stays in typescript/README.md and Build and publish, TypeScript releases; no CLAUDE.md section until that release is requested | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
| 0.12.12 | 2026-11-27 | implemented | #63 | .github/workflows/release-ts.yml: on ts-v* tags only, version check against typescript/package.json, npm ci, npm audit --audit-level=high, Playwright Chromium + npm test, npm pack, gh release create 'mockitdown TypeScript X.Y.Z' with the archive and notes (install command, commits since the previous ts-v tag touching typescript/ or shared/), GITHUB_TOKEN only, no npm publish; typescript/README.md Installing a release; IT-46 (TC-1 steps 1-2, TC-2); TC-1 steps 3-4 await the first ts-v tag | [Build and publish](../narrative/build-publish.md), [Testing](../narrative/testing.md) |
