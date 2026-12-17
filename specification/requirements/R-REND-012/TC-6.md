---
id: TC-6
title: Text on a chart's colours
verifies: [C12]
---

`typescript/tests/browser/chart-labels.spec.mjs`, in every pack, the hidden ones too, light and dark: a `Heatmap` with
`showValues`, a `PieChart`, a `DonutChart` and a `Treemap`, untinted and with each of fifteen tints (the thirteen named
colours, white and black), draw no diagnostic and at least 192 texts on a chart's colours, and none of them is
below 4.5:1 against the colour beneath it as the browser draws it (`contrast-helpers.mjs`, which composes see-through
fills over the ground behind them, the glass over the room in visionOS, and leaves hatching out as a picture).
