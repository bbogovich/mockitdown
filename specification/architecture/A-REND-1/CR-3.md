---
id: A-REND-1.CR-3
target: A-REND-1
kind: correction
version: 0.26.26
date: 2026-12-16
issue: "#218"
summary: "audit #218: as built — swiftui's six systems and later examples (R-PACK-008.C1, C39), the markup contract and partials (R-PACK-007.C1-C3), designer choice written <pack>/<platform> (R-PACK-047.C9), swiftui-mac-controls and role families watch and windows (A-PACK-2, A-REND-1); R-PACK-008 move recorded as not safe"
from: f7f71e0dbddf
to: 3dd8b1612fb2
---

## Clauses

@ P1 edit
~ provides: `Renderer` (`mockitdown.render.html`) with one `r_<role>` method per render role, inherited from one mixin per role family in `mockitdown.render.roles` (layout, content, controls, navigation, containers, {+watch, windows, +}components, annotations), presentation layers, and the escaping and inline-Markdown helpers (`mockitdown.render._util`, re-exported by `mockitdown.render.html`)
@ P2 insert after P1
+ provides (TypeScript): the same families as modules of `typescript/src/core/render/roles/` (`layout`, `content`, `controls`, `navigation`, `containers`, `watch`, `windows`, `components`, `annotations`), assembled by `index.ts`; `watch` holds what only a watch has (the Now Playing view, a notification's two looks, a date picker's wheels, R-PACK-048.C4) and `windows` the macOS file panels and a Settings window's title (R-PACK-048.C9, C10), both called by the `card` role

## Files

(none)
