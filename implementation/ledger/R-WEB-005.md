---
requirement: R-WEB-005
title: Web test suites
status: implemented
version: 0.26.27
date: 2026-12-16
issue: 220
---

# R-WEB-005 — Web test suites

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.27 | 2026-12-16 | implemented | #220 | C7: allWide of tests/browser/wide-fonts.mjs, the wide letters in every pack for shared-examples.spec.mjs, in place of spacing the machine's own (IT-101, #220) | [Testing](../narrative/testing.md) |
| 0.26.18 | 2026-12-16 | implemented | #210 | as built (#210): tests and test cases for the clauses the audit found untested; python/tests/test_clause_gaps.py, typescript/tests/unit/clause-gaps.test.ts, the new conformance cases (IT-108) | [Testing](../narrative/testing.md) |
| 0.25.5 | 2026-12-14 | implemented | #159 | the swiftui, wince and win95 example tests run twice (C7, TC-2) | [Testing](../narrative/testing.md) |
| 0.24.3 | 2026-12-14 | implemented | #158 | tests/browser/wide-fonts.mjs: wideLetters and wideLettersLoaded declare a pack's first family as a FontFace from the local DejaVu Sans or Verdana; the android, kde-plasma and atlassian example tests run twice (C7, TC-2) | [Testing](../narrative/testing.md) |
| 0.6.5 | 2026-11-25 | implemented | #5 | npm test = build + node --test + Playwright (chromium); playwright.config.mjs with webServer and chromium/firefox/webkit projects; core render smoke page and test (IT-13); .github/workflows/ci.yml (python + typescript on Node 22) | [Web development server, test pages and browser tests](../narrative/architecture/web-dev.md), [Testing](../narrative/testing.md), [Build and publish](../narrative/build-publish.md) |
