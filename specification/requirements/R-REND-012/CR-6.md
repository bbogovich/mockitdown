---
id: R-REND-012.CR-6
target: R-REND-012
kind: correction
version: 0.26.25
date: 2026-12-16
issue: "#213"
summary: "as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos"
from: c6c9c50828b4
to: 9b617ff9b636
---

## Clauses

@ C11 insert after C10
+ A scatter or bubble chart of `values:` or `series:` (C6, C8) with `labels:` MUST write the labels under the points' places on the horizontal axis, at most eight evenly spaced ones, in place of the index numbers; one of `points:` keeps the numbers of its own horizontal values.

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -3,5 +3,5 @@
 title: Every kind draws marks from values
-verifies: [C6, C7, C8, C9, C10]
+verifies: [C6, C7, C8, C9, C10, C11]
 ---
 
-Python and TypeScript render tests: for every kind of C1, `values: [3, 5, 2, 6, 4]` yields an SVG with at least one mark (`circle`, `rect`, `path`, `polygon` or `polyline` besides grid lines, axes and the gauge track); a chart with no data emits the `chart` warning (a gauge without a value does not); a bubble four times the size of another has twice its radius; the conformance cases `chart-bubble-series` and `chart-heatmap-series` cover `series:` (C8).
+Python and TypeScript render tests: for every kind of C1, `values: [3, 5, 2, 6, 4]` yields an SVG with at least one mark (`circle`, `rect`, `path`, `polygon` or `polyline` besides grid lines, axes and the gauge track); a chart with no data emits the `chart` warning (a gauge without a value does not); a bubble four times the size of another has twice its radius; the conformance cases `chart-bubble-series` and `chart-heatmap-series` cover `series:` (C8), and `chart-scatter-labels` the labels under the points, against the numbers of a chart of `points:` (C11).
--- a/prose.md
+++ b/prose.md
@@ -5 +5,4 @@
 As built, a chart with no data draws the axes of a cartesian chart (bar, line, area, combo, scatter, bubble, candlestick), the outline circle of a pie or donut, the baseline of a sparkline, the frame of a heatmap, funnel or treemap, and the empty grid of a radar chart. A candlestick chart derived from values labels each candle with the label of its closing value.
+
+**Labels under points (#213).** A `PointMark` with a category for its `x`, the usual SwiftUI source, had its names dropped and showed 0, 1, 2
+(C11).
```
