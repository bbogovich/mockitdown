---
id: R-REND-012.CR-4
target: R-REND-012
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: ab328f950814
to: 602c7d9dbd00
---

## Clauses

(none)

## Files

```diff
--- /dev/null
+++ b/TC-4.md
@@ -0,0 +1,11 @@
+---
+id: TC-4
+title: Charts by the corpus
+verifies: [C1, C2, C3, C5]
+---
+
+Recorded by the audit of 2026-12-15 (#199) from the tests the repository already holds; no test was added for it. Each clause below is exercised by the tests named after it.
+
+1. C1, C2, C3: conformance `chart-bar-series`, `chart-bar-horizontal`, `chart-bar-stacked`, `chart-line`, `chart-area-stacked`, `chart-combo`, `chart-pie`, `chart-donut`, `chart-radar`, `chart-scatter`, `chart-bubble`, `chart-candlestick`, `chart-heatmap`, `chart-funnel`, `chart-gauge`, `chart-treemap`, `chart-sparkline` and the `chart-empty-*` cases; `python/tests/test_shapes_charts.py`; `role-chart-*` cases.
+
+2. C5: `typescript/tests/browser/shared-examples.spec.mjs` (a chart grows at most 1.3 times with its card) and `python/tests/test_shapes_charts.py`.
```
