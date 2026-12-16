---
id: R-DEV-008.CR-4
target: R-DEV-008
kind: correction
version: 0.26.15
date: 2026-12-15
issue: "#195"
summary: "as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform"
from: e51df4586828
to: ecc197f50376
---

## Clauses

@ C4 edit
~ At device `fit`, a sheet MUST be drawn at least 240 points tall with its grabber, its content, and a band of dimmed backdrop at least 48 points tall above [-it.-]{+it, except the Mac's sheet (`swiftui` and `catalyst` drawn at `desktop` or `wide`), which is a card without a grabber, as tall as its content, with dimmed backdrop on every side.+}
@ C9 edit
~ At device `fit`, a sheet MUST reach the frame's sides and [-bottom.-]{+bottom, the Mac's card (C4) excepted.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,2 +6,2 @@
 
-Browser test: a lone `Sheet` at `fit` is ≥ 240 points tall with a grabber and ≥ 48 points of scrim above; a lone `Tooltip` shows anchor and bubble, the bubble's box not clipped by the frame and the arrow on the anchor's side.
+Browser test: a lone `Sheet` at `fit` is ≥ 240 points tall with a grabber and ≥ 48 points of scrim above, and the Mac's sheet of `swiftui` and `catalyst` a card without a grabber with ≥ 16 points of scrim on every side (`geometry.mjs`, `swiftui-mac.spec.mjs`); a lone `Tooltip` shows anchor and bubble, the bubble's box not clipped by the frame and the arrow on the anchor's side.
```
