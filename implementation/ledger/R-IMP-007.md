---
requirement: R-IMP-007
title: Library names and qualified references
status: implemented
version: 0.26.18
date: 2026-12-16
issue: 210
---

# R-IMP-007 — Library names and qualified references

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.18 | 2026-12-16 | implemented | #210 | as built (#210): tests and test cases for the clauses the audit found untested; python/tests/test_clause_gaps.py, typescript/tests/unit/clause-gaps.test.ts, the new conformance cases (IT-108) | [Testing](../narrative/testing.md) |
| 0.12.0 | 2026-11-29 | implemented | #77 | Libraries in both variants: libraries.py / core/libraries.ts name each import's library (alias, first segment, ./ the importer's), resolve L.Name ahead of dotted elements and unqualified names block-first, own library, unique; the ambiguity error; qualified names in the used components (#77) | [Evaluation](../narrative/architecture/evaluate.md), [TypeScript core](../narrative/architecture/typescript.md), [Conformance corpus](../narrative/conformance.md), [Testing](../narrative/testing.md) |
