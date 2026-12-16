---
id: A-REND-1
title: HTML renderer
status: active
version: 0.26.26
rev: 3
page: ARCH.2
slot: elements
order: 1
level: module
hash: 3dd8b1612fb2
refs: [A-ASSET-1, A-ASSET-2, A-DIAG-1, A-REND-3, R-PACK-048]
---

P1: provides: `Renderer` (`mockitdown.render.html`) with one `r_<role>` method per render role, inherited from one mixin per role family in `mockitdown.render.roles` (layout, content, controls, navigation, containers, watch, windows, components, annotations), presentation layers, and the escaping and inline-Markdown helpers (`mockitdown.render._util`, re-exported by `mockitdown.render.html`)
P2: provides (TypeScript): the same families as modules of `typescript/src/core/render/roles/` (`layout`, `content`, `controls`, `navigation`, `containers`, `watch`, `windows`, `components`, `annotations`), assembled by `index.ts`; `watch` holds what only a watch has (the Now Playing view, a notification's two looks, a date picker's wheels, R-PACK-048.C4) and `windows` the macOS file panels and a Settings window's title (R-PACK-048.C9, C10), both called by the `card` role
U1: uses A-REND-3 — inline styles, data attributes and classes from modifiers
U2: uses A-ASSET-1 — image sources
U3: uses A-ASSET-2 — icon SVG
U4: uses A-DIAG-1 — report role, icon and asset problems
K1: The set of `r_<role>` methods MUST equal the role catalogue.
K2: The HTML renderer MUST NOT branch on the pack identifier; packs differ only in data and CSS.
