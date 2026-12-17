Dashboards are among the most common mockup subjects. The chart engine draws the common chart types directly, so a mockup needs neither a chart library nor JavaScript, and charts follow the pack's palette in light and dark.

**Charts never empty (SRC-9).** Scatter, bubble, heatmap and candlestick charts drew nothing when given the one-dimensional `values:` that every other kind accepts; they now derive their marks from it.

As built, a chart with no data draws the axes of a cartesian chart (bar, line, area, combo, scatter, bubble, candlestick), the outline circle of a pie or donut, the baseline of a sparkline, the frame of a heatmap, funnel or treemap, and the empty grid of a radar chart. A candlestick chart derived from values labels each candle with the label of its closing value.

**Labels under points (#213).** A `PointMark` with a category for its `x`, the usual SwiftUI source, had its names dropped and showed 0, 1, 2
(C11).

**Text on a chart's colours (#217).** The shares of a pie, a treemap's names and a heatmap's values were drawn in white,
or in the default text colour, whatever they stood on: below 3:1 on most packs' lighter series, on a heatmap's strong
cells and on a light tint (C12). Where a design system names a colour for text on its chart colours (Chakra, Ionic,
Mantine, Fluent, the pairs `android` takes from Material for its six series, LCARS's ink, the own palettes' tile text) it is kept; elsewhere the stylesheet
works the colour out from the fill itself, with CSS relative colours: the fill is laid over the ground behind it when it
is see-through, and its luminance picks white below 0.1791 and black above, the point where both read equally, so the
choice is at least 4.58:1. A browser without relative colours keeps white. A pack whose fills let something through
names it (`--mkd-fill-seen`, `--mkd-cell-ground`, `--mkd-ground-v`); a heatmap's cell in visionOS shows the glass over the
room, so its value is judged on that.
