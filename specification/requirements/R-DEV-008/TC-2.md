---
id: TC-2
title: Sheet and tooltip at fit
verifies: [C4, C5]
---

Browser test: a lone `Sheet` at `fit` is ≥ 240 points tall with a grabber and ≥ 48 points of scrim above, and the Mac's sheet of `swiftui` and `catalyst` a card without a grabber with ≥ 16 points of scrim on every side, and the watch's the whole display with its close button (`geometry.mjs`, `swiftui-mac.spec.mjs`, `swiftui-watch.spec.mjs`); a lone `Tooltip` shows anchor and bubble, the bubble's box not clipped by the frame and the arrow on the anchor's side.
