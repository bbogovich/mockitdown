---
id: TC-5
title: Series colours
verifies: [C4]
---

Automated by the conformance case `chart-series-colours` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_series_colours_cycle_through_six_and_a_tint_sets_the_first`: seven series use `--mkd-chart-1` to `--mkd-chart-6` and the seventh returns to the first; `.tint(.red)` sets `--mkd-chart-1` on the chart.
