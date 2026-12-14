---
id: R-PACK-031.CR-4
target: R-PACK-031
kind: correction
version: 0.25.4
date: 2026-12-14
issue: 171
summary: appkit-classic imitates a current system and declares no period (#171)
from: 6d6e52bcec93
to: 6fca46398a7b
---

## Clauses

@ C1 edit
~ Every operating-system pack of R-PACK-008.C12 other than `swiftui`,{+ `appkit-classic`,+} `android`, `fluent`, `gtk` and `kde-plasma` MUST declare in its `pack.json` a `period` object with `palette` (the list of colours the system could show in the mode the pack imitates, as `#rrggbb`, or an object of `light` and `dark` lists when the pack's dark appearance uses other colours, or `"truecolor"` for a system with thousands of colours or more), `icons` (core icon name, as written or as the shared glyph it resolves to → the name of one of the pack's own icons, its `glyphs` of C8) with `iconFallback` (the pack icon, or `"text"`, used for a core icon the map does not name) and `imagery` (`"dither-1bit"`, `"dither-palette"`, `"placeholder"` or `"photo"`).

## Files

(none)
