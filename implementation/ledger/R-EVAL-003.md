---
requirement: R-EVAL-003
title: Name resolution for views
status: implemented
version: 0.13.24
date: 2026-11-29
issue: 77
---

# R-EVAL-003 — Name resolution for views

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.13.24 | 2026-11-29 | implemented | #77 | Qualified components L.Name in the resolution order, before dotted names and enum namespaces when L is a loaded library (#77) | [Evaluation](../narrative/architecture/evaluate.md), [TypeScript core](../narrative/architecture/typescript.md), [Conformance corpus](../narrative/conformance.md), [Testing](../narrative/testing.md) |
| 0.12.0 | 2026-11-28 | implemented | #45 | Dotted element names in both variants: _dotted / dottedName recognise a capitalised dotted callee whose first part is no variable and not Color; _call_view resolves the joined name by C1 and keeps the dotted name on the element or unknown view (data-el="Badge.Ribbon"); _is_view_expr and _call_value treat a resolving dotted call as a view. Conformance eval-dotted-names*. IT-73. | [Evaluation](../narrative/architecture/evaluate.md), [Conformance corpus](../narrative/conformance.md), [Testing](../narrative/testing.md) |
