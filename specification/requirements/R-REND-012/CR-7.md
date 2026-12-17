---
id: R-REND-012.CR-7
target: R-REND-012
kind: correction
version: 0.27.3
date: 2026-12-16
issue: "#217"
summary: "as built (#217): names and values on a chart's colours read in every pack, light and dark, tinted or not, in the design system's pairing or white or black; android's third text colour reads on every surface, light and dark"
from: 9b617ff9b636
to: 2774ca18130b
---

## Clauses

@ C12 insert after C11
+ A name or value written on a chart's colour (a pie's or donut's share, a treemap's name and value, a heatmap's value under `showValues`) MUST be drawn at 4.5:1 or more on that colour as the reader sees it, light and dark, tinted or not: in the colour the pack's design system pairs with its chart colours, where it has one, and otherwise in white or black, whichever reads better; a see-through colour MUST be judged over the ground behind it, and a tint MUST take white or black. The colours of the slices, tiles and cells MUST stay the pack's.

## Files

```diff
--- /dev/null
+++ b/TC-6.md
@@ -0,0 +1,11 @@
+---
+id: TC-6
+title: Text on a chart's colours
+verifies: [C12]
+---
+
+`typescript/tests/browser/chart-labels.spec.mjs`, in every pack, the hidden ones too, light and dark: a `Heatmap` with
+`showValues`, a `PieChart`, a `DonutChart` and a `Treemap`, untinted and with each of fifteen tints (the thirteen named
+colours, white and black), draw no diagnostic and at least 192 texts on a chart's colours, and none of them is
+below 4.5:1 against the colour beneath it as the browser draws it (`contrast-helpers.mjs`, which composes see-through
+fills over the ground behind them, the glass over the room in visionOS, and leaves hatching out as a picture).
--- a/prose.md
+++ b/prose.md
@@ -8 +8,11 @@
 (C11).
+
+**Text on a chart's colours (#217).** The shares of a pie, a treemap's names and a heatmap's values were drawn in white,
+or in the default text colour, whatever they stood on: below 3:1 on most packs' lighter series, on a heatmap's strong
+cells and on a light tint (C12). Where a design system names a colour for text on its chart colours (Chakra, Ionic,
+Mantine, Fluent, the pairs `android` takes from Material for its six series, LCARS's ink, the own palettes' tile text) it is kept; elsewhere the stylesheet
+works the colour out from the fill itself, with CSS relative colours: the fill is laid over the ground behind it when it
+is see-through, and its luminance picks white below 0.1791 and black above, the point where both read equally, so the
+choice is at least 4.58:1. A browser without relative colours keeps white. A pack whose fills let something through
+names it (`--mkd-fill-seen`, `--mkd-cell-ground`, `--mkd-ground-v`); a heatmap's cell in visionOS shows the glass over the
+room, so its value is judged on that.
```
