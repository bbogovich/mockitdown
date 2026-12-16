---
id: R-DEV-008.CR-5
target: R-DEV-008
kind: correction
version: 0.26.16
date: 2026-12-15
issue: "#196"
summary: "as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform"
from: ecc197f50376
to: 5ac24827134a
---

## Clauses

@ C4 edit
~ At device `fit`, a sheet MUST be drawn at least 240 points tall with its grabber, its content, and a band of dimmed backdrop at least 48 points tall above it, except the Mac's sheet (`swiftui` and `catalyst` drawn at `desktop` or `wide`), which is a card without a grabber, as tall as its content, with dimmed backdrop on every [-side.-]{+side, and the watch's (drawn at `watch`), which covers the display with a round close button in place of the grabber (R-DEV-011.C36).+}
@ C9 edit
~ At device `fit`, a sheet MUST reach the frame's sides and bottom, the Mac's card (C4) [-excepted.-]{+excepted; the watch's MUST be the whole display.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,2 +6,2 @@
 
-Browser test: a lone `Sheet` at `fit` is ≥ 240 points tall with a grabber and ≥ 48 points of scrim above, and the Mac's sheet of `swiftui` and `catalyst` a card without a grabber with ≥ 16 points of scrim on every side (`geometry.mjs`, `swiftui-mac.spec.mjs`); a lone `Tooltip` shows anchor and bubble, the bubble's box not clipped by the frame and the arrow on the anchor's side.
+Browser test: a lone `Sheet` at `fit` is ≥ 240 points tall with a grabber and ≥ 48 points of scrim above, and the Mac's sheet of `swiftui` and `catalyst` a card without a grabber with ≥ 16 points of scrim on every side, and the watch's the whole display with its close button (`geometry.mjs`, `swiftui-mac.spec.mjs`, `swiftui-watch.spec.mjs`); a lone `Tooltip` shows anchor and bubble, the bubble's box not clipped by the frame and the arrow on the anchor's side.
```
