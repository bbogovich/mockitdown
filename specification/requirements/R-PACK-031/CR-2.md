---
id: R-PACK-031.CR-2
target: R-PACK-031
kind: correction
version: 0.19.25
date: 2026-11-29
issue: 116
summary: "as built (#116): C10, a palette of greys only dithers the picture's grey; TC-1 step 1 (period-d)"
from: 653b7083ffbe
to: 823d6288f8ff
---

## Clauses

@ C10 edit
~ The renderer MUST mark the figure of a pack with a `period` with `data-period="true"` and `data-imagery`, and for a dither MUST place in the figure an SVG filter for each appearance it renders (`mkd-imagery-<pack>-<appearance>`: an ordered 4 × 4 dither reducing each colour channel to the levels of that appearance's palette; for `dither-1bit`, the grey picture reduced to the palette's darkest and lightest [-colours),-]{+colours; for a palette of greys only, the grey picture reduced to its greys),+} named by the pack token `--mkd-imagery`, through which the base stylesheet draws every picture of the frame.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -18,3 +18,4 @@
    (`placeholder`), through a 1-bit filter with levels `0 1` (`dither-1bit`), through `win1`'s filter with
-   levels `0 0.3333 0.6667 1` in both appearances (`dither-palette`), or unchanged (`photo`), and the
+   levels `0 0.3333 0.6667 1` in both appearances (`dither-palette`), through a filter that first takes the
+   picture's grey for a palette of the four greys (`period-d`, `dither-palette`), or unchanged (`photo`), and the
    pack token `--mkd-imagery` names the filter (C3, C10, C11). The same assertions in
--- a/prose.md
+++ b/prose.md
@@ -13,3 +13,4 @@
 figure carries (C10), the same markup in both renderers; the filter's levels come from the palette, so
-`win1` reduces a photograph to the EGA levels and a 1-bit pack to its two colours. The gallery and the
+`win1` reduces a photograph to the EGA levels, a 1-bit pack to its two colours and `nextstep`, whose
+palette is grey only, to the grey of each pixel in its four greys. The gallery and the
 index tests read `variants` and `omit` through one pure module, `typescript/pages/patterns.js` (C6).
```
