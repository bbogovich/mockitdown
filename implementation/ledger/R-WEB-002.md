---
requirement: R-WEB-002
title: The mockitdown-mockup element
status: implemented
version: 0.26.18
date: 2026-12-16
issue: 210
---

# R-WEB-002 — The mockitdown-mockup element

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.18 | 2026-12-16 | implemented | #210 | as built (#210): tests and test cases for the clauses the audit found untested; python/tests/test_clause_gaps.py, typescript/tests/unit/clause-gaps.test.ts, the new conformance cases (IT-108) | [Testing](../narrative/testing.md) |
| 0.12.12 | 2026-11-29 | implemented | #75 | typescript/src/elements/import-map.ts: the document's <script type="mockitdown-imports"> map, the observed imports attribute on top, targets resolved against import-base, "" -> import-base when absent; invalid maps reported as invalid import map: <reason> (code import) and ignored; renderWithImports and evaluateWithImports pass the map | [The mockup element](../narrative/architecture/elements.md), [Testing](../narrative/testing.md) |
| 0.12.12 | 2026-11-28 | implemented | #23 | C13: the mockup element observes the boolean edit attribute (no fence attribute) and renders with the edit option; removing it re-renders without data-mkd-node (TC-4) | [The mockup element](../narrative/architecture/elements.md), [Testing](../narrative/testing.md) |
| 0.8.9 | 2026-11-25 | implemented | #13 | the windowed attribute (FENCE_OPTIONS) | [TypeScript core](../narrative/architecture/typescript.md) |
| 0.6.7 | 2026-11-25 | implemented | #7 | no code change: editorial prose at 0.6.7 (the gallery creates elements on demand); reviewed against ADR-19 as clarified | [The mockup element](../narrative/architecture/elements.md) |
| 0.6.6 | 2026-11-25 | implemented | #6 | mockitdown-mockup element (src/elements/mockup.ts, defined by dist/mockitdown.js): script child dedented, fence attributes + window + import-base/asset-base, shadow root with one constructed stylesheet per pack set, re-render on attribute/script change, imports fetched by re-render rounds, fence and element error boxes, composed mockitdown-diagnostics event, code/diagnostics/rendered; pages/mockup.html; IT-14 | [The mockup element](../narrative/architecture/elements.md), [Web development server, test pages and browser tests](../narrative/architecture/web-dev.md), [Testing](../narrative/testing.md) |
| 0.6.0 | 2026-11-25 | implemented | #6 | mockitdown-mockup element (src/elements/mockup.ts, defined by dist/mockitdown.js): script child dedented, fence attributes + window + import-base/asset-base, shadow root with one constructed stylesheet per pack set, re-render on attribute/script change, imports fetched by re-render rounds, fence and element error boxes, composed mockitdown-diagnostics event, code/diagnostics/rendered; pages/mockup.html; IT-14 | [The mockup element](../narrative/architecture/elements.md), [Web development server, test pages and browser tests](../narrative/architecture/web-dev.md), [Testing](../narrative/testing.md) |
