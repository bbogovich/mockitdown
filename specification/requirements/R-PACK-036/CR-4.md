---
id: R-PACK-036.CR-4
target: R-PACK-036
kind: correction
version: 0.26.22
date: 2026-12-16
issue: "#200"
summary: "as built (#200): content past its card or screen in admin-console, data-table and dashboard; minDevice of a table column; compact variants in small retro packs"
from: 2415a4e0b352
to: 6549d6a9dd3e
---

## Clauses

@ C11 edit
~ The pack MUST declare its period (R-PACK-031): `palette` black and white, the same in both appearances; `icons` mapping only the shared icons the Alto drew a counterpart for (the arrows and chevrons, and the names `cursorarrow` and `character.cursor.ibeam` for the pointer and the caret) to the pack's own 16 × 16 pixel glyphs (`pointer`, `scrollCursor`, `arrowRight`, `arrowLeft`, `arrowUp`, `arrowDown` and `caret`), filled with the current colour; `iconFallback` `"text"` (the Alto had no icons); `imagery` `"dither-1bit"`; and every shared example of `shared/patterns/` shown in the Alto's own forms with no {+omission, and no +}variant [-or-]{+but+} [-omission-]{+the compact ones of R-PACK-008.C47+} (R-PACK-031.C6): a segmented control as framed words, each after a small square mark (R-PACK-031.C5), with the chosen one inverted, a switch as a framed box inverted when on, a search field as a framed field, a toast as a black-framed white box in the middle of the screen, avatars, tags, chips, calendar events, banners and message bubbles as black-framed white boxes (mine inverted), and an icon-only button whose icon is written as its word as a framed button as wide as the word.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -22,3 +22,3 @@
 5. `period.spec.mjs` and `test_period.py` run for `xerox-alto`: a shared example shown in the pack paints only black and
-   white and shows only the pack's own icons or the fallback words, with no variant or omission (R-PACK-031.TC-1) (C11).
+   white and shows only the pack's own icons or the fallback words, with no omission, and no variant but the compact ones of R-PACK-008.C47 (R-PACK-031.TC-1) (C11).
 6. The conformance case `xerox-alto-screen` exists and both variants match it; `test_no_duplicated_css_runs`
```
