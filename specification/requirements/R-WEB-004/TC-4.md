---
id: TC-4
title: Variants seen whole
verifies: [C13, C15]
---

`gallery-packs.spec.mjs`: for every entry of the side panel, after `renderAll()`, no two variant cells intersect, every `fit` frame's width ≥ its scrollWidth, a card whose mockup is wider than the card scrolls (scrollWidth > clientWidth), presentation surfaces meet the minimum size. The same samples in a 320-point phone frame are checked once per pack.
