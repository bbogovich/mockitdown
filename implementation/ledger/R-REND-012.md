---
requirement: R-REND-012
title: Charts
status: implemented
version: 0.27.3
date: 2026-12-16
issue: 217
---

# R-REND-012 — Charts

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.27.3 | 2026-12-16 | implemented | #217 | as built (#217): C12, names and values on a chart's colours in the pack's pairing or white or black as seen (_on/on, mkd-chart__label--cell, base pack.css --mkd-fill-flat/--mkd-on-fill, pack hooks --mkd-on-chart, --mkd-fill-seen, --mkd-cell-ground, --mkd-ground-v); IT-114 chart-labels.spec.mjs | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.26.25 | 2026-12-16 | implemented | #213 | a scatter chart labels its points (#213) | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.26.18 | 2026-12-16 | implemented | #210 | as built (#210): tests and test cases for the clauses the audit found untested; python/tests/test_clause_gaps.py, typescript/tests/unit/clause-gaps.test.ts, the new conformance cases (IT-108) | [Testing](../narrative/testing.md) |
| 0.26.1 | 2026-12-15 | implemented | #188 | C5: --mkd-plot-h on the chart's svg, a plot at most 1.3 times its size (#188) | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.8.3 | 2026-11-25 | implemented | #9 | charts.py/charts.ts: scatter, bubble, heatmap and candlestick derive marks from values and series (_value_points, _value_matrix, _value_candles); bubble radius 17*sqrt(size/max); has_data and _empty (axes, pie/donut outline, sparkline baseline, frame); r_chart warns '<Element> has no data' (code chart); IT-17, conformance chart-* cases | [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
