---
id: A-PACK-2.CR-8
target: A-PACK-2
kind: correction
version: 0.26.26
date: 2026-12-16
issue: "#218"
summary: "audit #218: as built — swiftui's six systems and later examples (R-PACK-008.C1, C39), the markup contract and partials (R-PACK-007.C1-C3), designer choice written <pack>/<platform> (R-PACK-047.C9), swiftui-mac-controls and role families watch and windows (A-PACK-2, A-REND-1); R-PACK-008 move recorded as not safe"
from: d19826abfd50
to: 72338c4444eb
---

## Clauses

@ P1 edit
~ provides: one directory per shipped pack (R-PACK-008, R-PACK-019 to [-R-PACK-046),-]{+R-PACK-048),+} each with `pack.json` and `pack.css` (`mockitdown/packs/<id>/`), the `pack.css` copies resolved from the stylesheet partials they include (R-PACK-018); a pack whose stylesheet is large keeps its rules in partials of its own, included in the order the rules had, because an include stands only at the top of a `pack.css` (the `swiftui` pack: `swiftui-core`, `-containers`, `-mac`, `-controls`, `-mac-chrome`, `-mac-windows`, {+`-mac-controls`, +}`-watch`, `-watch-controls`, `-vision-tv`)

## Files

(none)
