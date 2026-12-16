---
id: R-PACK-038.CR-4
target: R-PACK-038
kind: correction
version: 0.26.22
date: 2026-12-16
issue: "#200"
summary: "as built (#200): content past its card or screen in admin-console, data-table and dashboard; minDevice of a table column; compact variants in small retro packs"
from: 6d4e1933d2b2
to: 3fc7d8226538
---

## Clauses

@ C11 edit
~ The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons Visi On drew a counterpart for (the pointer, the help topic's triangle and the arrows) to the pack's own glyphs (`visiLogo`, `pointer`, `triangle`, `arrowRight`, `arrowLeft`, `arrowUp` and `arrowDown`), filled with the current colour; `iconFallback` `"text"`; `imagery` `"dither-1bit"`; charts in white lines and hatching on black, as Visi On Graph drew them: an upright value axis with a short tick at each value and no grid, and each point of a line under its series' symbol, an upright cross for the first and a star for the second, which the legend repeats on a piece of the line; and every shared example of `shared/patterns/` shown in Visi On's forms with no {+omission, and no +}variant [-or-]{+but+} [-omission-]{+the compact ones of R-PACK-008.C47+} (R-PACK-031.C6): a segmented control as a command line of framed words, each after a small square mark (R-PACK-031.C5), with the chosen command inverted, a switch as a framed field inverted when on, a search field as a white field, a toast as a framed message line in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as white-framed boxes (mine inverted), and an icon-only button whose icon is written as its word as a command.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -30,3 +30,3 @@
 5. `period.spec.mjs` and `test_period.py` run for `visi-on`: a shared example shown in the pack paints only black and
-   white and shows only the pack's own icons or the fallback words, with no variant or omission (R-PACK-031.TC-1) (C11).
+   white and shows only the pack's own icons or the fallback words, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.TC-1) (C11).
 6. The conformance case `visi-on-screen` exists and both variants match it; `test_no_duplicated_css_runs`
```
