---
title: "Packs: the themed and fictional packs"
impl_version: 0.3.245
status: draft
updated: 2026-12-21
page_id: IMPL.PACKS.THEMED
---

# Packs: the themed and fictional packs

Part of [Packs](packs.md) (A-PACK-2): the packs that imitate no shipping toolkit: `sketch`, a hand-drawn wireframe, and the three hidden easter-egg packs `hologram`, `lcars` and `phosphor`. They realize R-PACK-008.C1 (`sketch`) and R-PACK-010 (the hidden packs).

What they have in common, from `shared/packs/<id>/pack.json` and `pack.css`: no `extends` (each sits on `base`), no `glyphs`, no `trademarks`, no keyframes; only `phosphor` imports a partial. Their elements are their own (the names below); each maps onto a base role through `role`.

The three hidden packs (R-PACK-010.C1 to C5) have `"hidden": true` in `pack.json`; `mockitdown packs` omits them unless `--all`; `shared/reference/<id>.json` has `group: null` and `trademarks: null` and `shared/reference/index.json` lists them under `hidden`; they have no Reference page and no navigation entry, but an unlisted page of examples, `python/examples/site/docs/eggs/<id>.md`; and their conformance cases are `shared/conformance/pack-<id>.mockitdown` and `pack-<id>-own-<n>.mockitdown`. All four packs also have `<id>-screen`, a screen written by hand in `THEMED_SCREENS` of `python/tools/conformance_cases/packs.py` that uses every element of its own (hologram's tactical display, lcars' operations console, phosphor's payroll terminal, sketch's landing page; device `fit`), and `pack-<id>-variants-<n>`, the variant samples of the elements of its own with variants, four to a case (`themed_cases()`, #253). Each has a test file, `python/tests/test_themed_<id>.py` (IT-129), with its identity, modules, tokens, elements, type aliases and those conformance cases. Their chrome is `none` on all six forms. Tests: IT-3 (`python/tests/test_packs.py`: the `HIDDEN` and `EASTER_EGGS` sets, and `import LCARS` renders with `packs == ["base", "lcars"]`), IT-4 (`test_examples.py`, `test_hidden_packs_have_egg_pages_only`), IT-7 (`test_shared.py`: the hidden list `["hologram", "lcars", "phosphor"]`, `lcars` with `trademarks` None), IT-8 and IT-10 (the conformance cases).

## Sketch — `shared/packs/sketch/` (R-PACK-008.C1)

`sketch` draws the neutral core as a hand-drawn wireframe: paper, pencil and one highlighter (`framework` "Hand-drawn wireframe sketch of the neutral core", `version` "1"); `import Sketch`, `HandDrawn` or `Napkin`. Chrome: iOS on `phone` and `phone-landscape`, iPadOS on `tablet`, a browser on `desktop` and `wide`.

- **Tokens.** 114 light and 68 dark: accent #2b6cd4 (dark #8db8ff), paper #fbfaf5 (dark #1e2723, a chalkboard), ink #2a2a2a, a Comic Neue stack at 15 px, control height 36, radii 6, 10 and 14; `wob-1` to `wob-4`, the irregular border radii that make a stroke look drawn, and `pencil` and `hatch`. `fonts` renames four styles: `scribble` is body, `margin` callout, `heading` title, `scrawl` title3. No `attrs`, modifiers or icons.
- **Elements.** 8, 2 with variants: `Scribble` and `Squiggle` (skeleton), `Lorem` (text), `CrossedImage` (placeholder), `Annotation` and `Note` (stickynote), `Arrow` (divider), `Highlight` (text).
- **pack.css** (494 lines): a 2px pencil stroke with an irregular `border-radius`, the handwriting stack, images as crossed boxes, text as squiggle placeholders, disabled items hatched, `box-shadow: 4px 5px 0 var(--mkd-hatch)` on the frame; the last section is annotations.
- **Page and tests.** `packs/sketch.md` (9 fences); the Reference group is "Wireframe". 1 own conformance case. `gallery-render.spec.mjs` has a case for its shapes.

## Holographic HUD — `shared/packs/hologram/` (R-PACK-010)

`hologram` (name "Holographic HUD") is an original homage to the translucent cyan heads-up displays of science-fiction films (`version` "Projection build 1"); `import Hologram`, `HUD` or `HoloHUD`.

- **Tokens.** 115 light and 72 dark, named `--mkd-ho-*`: dark is cyan #4ff0ff on #030b14 with text #c8fbff; light is #007d8c on #eaf5f7. A Rajdhani, Orbitron or Eurostile stack at 14 px, control height 30, square corners, icon stroke 1.25. `fonts`: `readout` is largeTitle, `header` title2, `label` caption, `micro` caption2. No `attrs`, modifiers or icons.
- **Elements.** 20, 7 with variants: `HUDFrame`, `Panel`, `DataPanel` (card), `Reticle` and `TargetLock` (shape), `RadialGauge`, `Ring`, `SegmentBar` (progress), `Scanner` (map), `Alert` and `Critical` (alert), `Readout` (stat), `HexBadge` (badge), `Telemetry` and `Waveform` (chart), `DataTable`, `HUDButton`, `Header`, `Caption`, `Rule`.
- **pack.css** (499 lines): chamfered `clip-path` panels, corner brackets drawn with gradients, glow from shadows, 10 uses of `mask`. Sections: ground, type, the frames, readouts, alerts, buttons, toggles, sliders, fields and badges, rule, progress, reticle, scanner, charts, tables and the other components.
- **Page and tests.** `eggs/hologram.md` (5 fences: Flight display, Systems diagnostic, Scanner, Proximity warning, Anatomy of a display). 2 own cases.

## Starship Console (LCARS) — `shared/packs/lcars/` (R-PACK-010)

`lcars` (name "Starship Console") is an original homage to the elbow-framed console of a famous starship computer (`version` "Stardate-free edition 1"); `import LCARS`, `Console` or `StarshipConsole`.

- **Tokens.** 111 light and 71 dark, named `--mkd-lc-*`: dark is #ff9900 on black with text #ffcc99; light is #e58a00 on a warm grey #d6d2ca. An Antonio condensed stack at 15 px, control height 36, radii 6, 12 and 18, icon stroke 2.2. `fonts`: `readout`, `header`, `panelTitle`, `label`, `code`.
- **Elements.** 29, 11 with variants: `ConsoleFrame`, `Frame`, `Panel`, the `Elbow` and `Bar` shapes, `SidebarButton`, `Pill`, `ConsoleButton`, `Button`, `Readout`, `DataGrid`, `SensorTable`, `Meter`, `SegmentedBar`, `Gauge`, `Alert`, `RedAlert`, `StatusLight`, `Indicator`, `SensorSweep`, `SensorGrid`, `ConsoleLog`, `Header`, `Caption`, `Cascade`, `ConsoleTabs`, `ConsoleToggle`, `ListItem`, `Divider`.
- **pack.css** (627 lines): upper-case condensed type; every coloured component reads `--lc-c`, which `.color(.name)` or `color: .name` sets, and a colour-names section closes the file.
- **Page and tests.** `eggs/lcars.md` (7 fences). 3 own cases. Named in `test_pack_registry.py` (the scoping loop, line 481), `designer-platforms.spec.mjs` and the gallery test TC-11 (`#pack=lcars`, a hidden pack).

## Phosphor Terminal — `shared/packs/phosphor/` (R-PACK-010)

`phosphor` (name "Phosphor Terminal") is an original homage to the green-screen ship and mainframe computers of the 1970s and 80s (`version` "Cold-boot edition 1"); `import Phosphor`, `Mainframe` or `CRT`.

- **Tokens.** 110 light and 67 dark, named `--mkd-ph-*`: dark is green #33ff66 on #030c05, light amber #ffb000 on #120b02. VT323 or IBM Plex Mono at 15 px, control height 30, square corners. `fonts`: `header`, `banner`, `label`, `readout`, `fine`.
- **Elements.** 23, 7 with variants: `Console`, `Screen`, `Panel`, `Box` (card), `Prompt` and `CommandLine` (textfield), `Cursor`, `MenuList`, `MenuOption`, `StatusLine` (toolbar), `Readout`, `Banner` and `Priority` (alert), `Wireframe` (map), `VectorPlot` and `Plot` (chart), `LoadBar` (progress), `Log` (code), `DataTable`, `Ledger` (spreadsheet), `Header`, `Caption`, `Rule`.
- **pack.css** (411 lines): `@import "../_partials/crt.css"`, the scanline and vignette layer it shares with `nls` (R-PACK-018). Outside the device's size there is a bezel, `outline: 10px solid #15171a` with an 18px outer radius (R-DEV-001.C4). Banners are steady and never blink.
- **Page and tests.** `eggs/phosphor.md` (5 fences). 2 own cases.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.237 | 2026-12-18 | New page: sections for `sketch`, `hologram`, `lcars` and `phosphor` (R-PACK-008.C1, R-PACK-010, #250) |
| 0.3.245 | 2026-12-21 | Conformance: `<pack>-screen` with every element of its own and `pack-<pack>-variants-<n>` for each pack; one test file per pack, `test_themed_<pack>.py` (R-PACK-008.C4, R-PACK-010.C5, #253) |
