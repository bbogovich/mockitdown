---
id: A-PACK-2.CR-6
target: A-PACK-2
kind: correction
version: 0.26.15
date: 2026-12-15
issue: "#195"
summary: "as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform"
from: 86908f26c5be
to: 31e7af6a7d17
---

## Clauses

@ P1 edit
~ provides: one directory per shipped pack (R-PACK-008, R-PACK-019 to R-PACK-046), each with `pack.json` and `pack.css` (`mockitdown/packs/<id>/`), the `pack.css` copies resolved from the stylesheet partials they include (R-PACK-018); a pack whose stylesheet is large keeps its rules in partials of its own, included in the order the rules had, because an include stands only at the top of a `pack.css` (the `swiftui` pack: `swiftui-core`, `-containers`, `-mac`, `-controls`, `-mac-chrome`, {+`-mac-windows`, +}`-watch`, `-vision-tv`)

## Files

(none)
