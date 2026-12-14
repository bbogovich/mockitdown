---
id: M-PACK-4
title: ColourRecipe
status: active
version: 0.24.6
rev: 0
page: MODEL.1
slot: entities
order: 12
level: entity
hash: 2f47d776337c
refs: [R-PACK-034, R-PACK-035]
---

F1: hues: dict · the base hues — name → (OKLCH hue angle in degrees, chroma)
F2: colours: dict — token name → (light colour, dark colour), each `white`, `black` or `<hue>-<step>`, with `/<opacity in percent>` when not opaque
F3: shadows: dict — `light` and `dark` → (base colour, low opacity, ring opacity), from which `shadow-1` to `shadow-4` are `0 n 3n` over `0 0 n` (pixels, n = 1 to 4)
R1: pack: → M-PACK-1 (0..1) — the recipe is held in `RECIPES` of `python/tools/pack_colours.py` under the pack's id and writes the matching tokens of that pack (F9)
I1: Every step MUST be one of the ladder `STEPS` (20, 25, 30, 36, 44, 50, 55, 64, 72, 80, 88, 93, 97, in percent of OKLCH lightness).
I2: A shade's chroma MUST be the hue's own up to 70 % lightness and fall in a straight line to none at white, reduced where sRGB cannot show it.
