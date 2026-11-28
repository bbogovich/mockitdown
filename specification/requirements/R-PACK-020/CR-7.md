---
id: R-PACK-020.CR-7
target: R-PACK-020
kind: correction
version: 0.17.2
date: 2026-11-28
issue: 106
summary: "as built (#106): C3 and C4 give SRC-18's colours at the standard EGA levels (#FFFF55, #5555FF, #FFFFFF, #FF5555, #55FFFF, #55FF55), the period palette of R-PACK-031; TC-1 step 3 the same values"
from: c210c814f1ea
to: 5fff11f332c8
---

## Clauses

@ C3 edit
~ Its light tokens MUST [-be:-]{+be the image's colours at the standard EGA levels (R-PACK-031.C1):+} menu bar [-`#FCFC54`-]{+`#FFFF55`+} with black text; caption bar [-`#5454FC`;-]{+`#5555FF`;+} title text white on a black field; window frames and rules `#000000`; client areas [-`#FCFCFC`;-]{+`#FFFFFF`;+} scroll bar track [-`#FC5454`;-]{+`#FF5555`;+} scroll thumb and arrow boxes [-`#FCFCFC`-]{+`#FFFFFF`+} outlined in black; selection inverted (white on black); application workspace [-`#5454FC`;-]{+`#5555FF`;+} its dark tokens MUST keep the existing CGA-style monochrome inversion.
@ C4 edit
~ The desktop behind the tiled windows MUST be a one-pixel checkerboard of [-`#5454FC`-]{+`#5555FF`+} and [-`#54FCFC`,-]{+`#55FFFF`,+} and the icon area along the bottom a one-pixel checkerboard of [-`#54FCFC`-]{+`#55FFFF`+} and [-`#54FC54`.-]{+`#55FF55`.+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -15,3 +15,3 @@
 3. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: win1 …") renders the pack's gallery example and its element
-   samples and asserts, through computed styles and element geometry: a `MenuBar` background is `rgb(252, 252, 84)`; a window caption background colour is `rgb(84, 84, 252)`; the `VScrollBar` track is `rgb(252, 84, 84)`; the `Desktop` background image alternates `rgb(84, 84, 252)` and `rgb(84, 252, 252)`; the `IconArea` background image alternates `rgb(84, 252, 252)` and `rgb(84, 252, 84)` (C4, C5, C6, C7).
+   samples and asserts, through computed styles and element geometry: a `MenuBar` background is `rgb(255, 255, 85)`; a window caption background colour is `rgb(85, 85, 255)`; the `VScrollBar` track is `rgb(255, 85, 85)`; the `Desktop` background image alternates `rgb(85, 85, 255)` and `rgb(85, 255, 255)`; the `IconArea` background image alternates `rgb(85, 255, 255)` and `rgb(85, 255, 85)` (C4, C5, C6, C7).
 4. The conformance case `win1-screen` exists and both variants match it; `test_no_duplicated_css_runs`
```
