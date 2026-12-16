---
id: R-REND-012.CR-5
target: R-REND-012
kind: correction
version: 0.26.18
date: 2026-12-16
issue: "#210"
summary: "as built (#210): a test case names the tests that verify the clauses the audit (#199) found untested"
from: 602c7d9dbd00
to: c6c9c50828b4
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-5.md
@@ -0,0 +1,7 @@
+---
+id: TC-5
+title: Series colours
+verifies: [C4]
+---
+
+Automated by the conformance case `chart-series-colours` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_series_colours_cycle_through_six_and_a_tint_sets_the_first`: seven series use `--mkd-chart-1` to `--mkd-chart-6` and the seventh returns to the first; `.tint(.red)` sets `--mkd-chart-1` on the chart.
```
