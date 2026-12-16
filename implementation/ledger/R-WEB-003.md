---
requirement: R-WEB-003
title: Development server
status: implemented
version: 0.26.18
date: 2026-12-16
issue: 210
---

# R-WEB-003 — Development server

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.18 | 2026-12-16 | implemented | #210 | as built (#210): tests and test cases for the clauses the audit found untested; python/tests/test_clause_gaps.py, typescript/tests/unit/clause-gaps.test.ts, the new conformance cases (IT-108) | [Testing](../narrative/testing.md) |
| 0.6.5 | 2026-11-25 | implemented | #5 | typescript/scripts/serve.mjs on node:http/node:fs: 127.0.0.1:8173 (PORT), /pages/ /dist/ /shared/, content types incl. .mockitdown, containment 404, 405, generated index of pages/*.html; npm run serve | [Web development server, test pages and browser tests](../narrative/architecture/web-dev.md), [Testing](../narrative/testing.md) |
