---
id: A-PACK-2.CR-5
target: A-PACK-2
kind: clarification
version: 0.26.8
date: 2026-12-15
issue: "#208"
summary: "as built (#208): swiftui's stylesheet is seven partials of its own, included in cascade order"
from: c72571b574d8
to: 86908f26c5be
---

## Clauses

@ P1 edit
~ provides: one directory per shipped pack (R-PACK-008, R-PACK-019 to R-PACK-046), each with `pack.json` and `pack.css` (`mockitdown/packs/<id>/`), the `pack.css` copies resolved from the stylesheet partials they include [-(R-PACK-018)-]{+(R-PACK-018); a pack whose stylesheet is large keeps its rules in partials of its own, included in the order the rules had, because an include stands only at the top of a `pack.css` (the `swiftui` pack: `swiftui-core`, `-containers`, `-mac`, `-controls`, `-mac-chrome`, `-watch`, `-vision-tv`)+}

## Files

(none)
