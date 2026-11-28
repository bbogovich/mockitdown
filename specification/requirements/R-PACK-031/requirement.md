---
id: R-PACK-031
title: Period-faithful examples in system packs
status: active
version: 0.16.0
rev: 0
page: PACK.5
slot: reqs
order: 999
source: [SRC-23]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-25, ADR-16]
requires: [R-PACK-008, R-WEB-004]
hash: 038698fc4d90
---

C1: Every operating-system pack of R-PACK-008.C12 other than `swiftui`, `android`, `fluent`, `gtk` and `kde-plasma` MUST declare in its `pack.json` a `period` object with `palette` (the list of colours the system could show in the mode the pack imitates, as `#rrggbb`, or an object of `light` and `dark` lists when the pack's dark appearance uses other colours, or `"truecolor"` for a system with thousands of colours or more), `icons` (core icon name → the name of one of the pack's own icons) with `iconFallback` (the pack icon, or `"text"`, used for a core icon the map does not name) and `imagery` (`"dither-1bit"`, `"dither-palette"`, `"placeholder"` or `"photo"`).
C2: In a pack with a `period`, the renderer MUST draw a core icon through the pack's `period.icons`, else as `iconFallback` (the icon's accessible name as text when it is `"text"`), never as the shared icon set's glyph.
C3: In a pack with a `period`, an image or avatar picture MUST be drawn as `imagery` says: dithered to black and white (`dither-1bit`), reduced to the period palette (`dither-palette`), replaced by an outlined frame holding the image's label (`placeholder`), or unchanged (`photo`).
C4: In a pack whose `period.palette` is a list, every colour the pack's stylesheet paints for text, backgrounds, borders and shape fills in a rendered mockup MUST be one of the palette's colours for that appearance, a fully transparent colour, or a dither pattern of palette colours.
C5: A pack with a `period` MUST draw each core element its system lacked (for example a segmented control, a switch, a search field with a magnifier, a toast) as the system's nearest control in its own stylesheet (radio buttons, a check box, a plain field, a message box), so no modern affordance shows in a mockup of that pack.
C6: An entry of `shared/patterns/index.json` MAY carry `variants` (pack id → pattern file) and `omit` (pack ids); the gallery and every tool that lists examples for a pack MUST show the variant file in place of the pattern for a pack the entry's `variants` names, and MUST NOT offer the pattern for a pack its `omit` names (ADR-25.D2).
C7: Each operating-system pack's own examples (R-PACK-008.C10) MUST show only what the system could show: the system's own windows, menus, icons, fonts and palette, the logos of ADR-16.D1, and invented application content of the period.
V1: A gallery example in `win1` that paints `#6b7280` (a shared pattern's grey) fails TC-1; a `mac-classic` calendar showing the shared magnifier glyph or a colour photograph fails TC-1.
