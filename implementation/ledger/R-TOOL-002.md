---
requirement: R-TOOL-002
title: "The outline: mockitdown-outline"
status: implemented
version: 0.26.18
date: 2026-12-16
issue: 210
---

# R-TOOL-002 — The outline: mockitdown-outline

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.18 | 2026-12-16 | implemented | #210 | as built (#210): tests and test cases for the clauses the audit found untested; python/tests/test_clause_gaps.py, typescript/tests/unit/clause-gaps.test.ts, the new conformance cases (IT-108) | [Testing](../narrative/testing.md) |
| 0.23.11 | 2026-12-14 | implemented | #138 | The Mockups tab's Add button (C8, C16): part add-mockup, the cancelable mockitdown-new-mockup event; IT-85 | [The outline element](../narrative/architecture/outline.md), [New mockups from templates](../narrative/architecture/templates.md) |
| 0.13.5 | 2026-11-28 | implemented | #26 | typescript/src/elements/outline.ts: mockitdown-outline, an ARIA tree of the active mockup's edit-mode evaluation (evaluateWithImports in mockup.ts), rows for views with a node or derived from one, name/label/#id chip, 14 px per level, derived rows italic with a link icon selecting their construct; disclosure triangle, Up/Down/Home/End/Left/Right and typeahead; expandTo on every selection change; hover both ways; Elements and Mockups tabs; pages/editor.html shares the editor's session; outline.spec.mjs (TC-1, TC-2), IT-54 | [The outline element](../narrative/architecture/outline.md), [The editor element](../narrative/architecture/editor.md), [Testing](../narrative/testing.md) |
