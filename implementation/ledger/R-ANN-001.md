---
requirement: R-ANN-001
title: Numbered callouts
status: implemented
version: 0.26.18
date: 2026-12-16
issue: 210
---

# R-ANN-001 — Numbered callouts

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.18 | 2026-12-16 | implemented | #210 | as built (#210): tests and test cases for the clauses the audit found untested; python/tests/test_clause_gaps.py, typescript/tests/unit/clause-gaps.test.ts, the new conformance cases (IT-108) | [Testing](../narrative/testing.md) |
| 0.10.0 | 2026-11-28 | implemented | #46 | Overlays keep their marks: r_dialog, r_toast and r_fab (dialog, toast, fab in TypeScript) add their layer through present(), which decorates the overlay's root inside the layer and puts its anchored mark after it (C6). Conformance annotate-overlay-callouts. IT-74. | [Rendering](../narrative/architecture/render.md), [Conformance corpus](../narrative/conformance.md), [Testing](../narrative/testing.md) |
