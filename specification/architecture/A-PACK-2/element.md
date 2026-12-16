---
id: A-PACK-2
title: Built-in packs
status: active
version: 0.26.26
rev: 8
page: ARCH.1
slot: elements
order: 8
level: data
hash: 72338c4444eb
refs: [R-PACK-004, R-PACK-006, R-PACK-007, R-PACK-008, R-PACK-018, R-PACK-019, R-PACK-048]
---

P1: provides: one directory per shipped pack (R-PACK-008, R-PACK-019 to R-PACK-048), each with `pack.json` and `pack.css` (`mockitdown/packs/<id>/`), the `pack.css` copies resolved from the stylesheet partials they include (R-PACK-018); a pack whose stylesheet is large keeps its rules in partials of its own, included in the order the rules had, because an include stands only at the top of a `pack.css` (the `swiftui` pack: `swiftui-core`, `-containers`, `-mac`, `-controls`, `-mac-chrome`, `-mac-windows`, `-mac-controls`, `-watch`, `-watch-controls`, `-vision-tv`)
K1: Built-in packs MUST satisfy the pack contract tests (R-PACK-004, R-PACK-006, R-PACK-007).
