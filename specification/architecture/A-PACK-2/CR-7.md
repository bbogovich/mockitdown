---
id: A-PACK-2.CR-7
target: A-PACK-2
kind: correction
version: 0.26.16
date: 2026-12-15
issue: "#196"
summary: "as built (#196): the watch's components (TextFieldLink, NowPlayingView, WKNotificationScene, two list styles), its controls and presentations in the watch's own form, five examples, a sample per platform"
from: 31e7af6a7d17
to: d19826abfd50
---

## Clauses

@ P1 edit
~ provides: one directory per shipped pack (R-PACK-008, R-PACK-019 to R-PACK-046), each with `pack.json` and `pack.css` (`mockitdown/packs/<id>/`), the `pack.css` copies resolved from the stylesheet partials they include (R-PACK-018); a pack whose stylesheet is large keeps its rules in partials of its own, included in the order the rules had, because an include stands only at the top of a `pack.css` (the `swiftui` pack: `swiftui-core`, `-containers`, `-mac`, `-controls`, `-mac-chrome`, `-mac-windows`, `-watch`, {+`-watch-controls`, +}`-vision-tv`)

## Files

(none)
