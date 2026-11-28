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
<!-- file: TC-1.md -->
---
id: TC-1
title: Period palette, icons and imagery
verifies: [C1, C2, C3, C4, C5]
---

Automated, written by the issue that builds the mechanism and grown by each pack issue:

1. `python/tests/test_period.py`: every pack of C1 declares `period` with a well-formed `palette`,
   `icons` whose values are icons the pack defines, `iconFallback` and `imagery` (C1). A mockup
   `Label("Find", systemImage: "magnifyingglass")` in a pack whose `period.icons` maps
   `magnifyingglass` renders the pack's icon, and in a pack that does not map it renders the fallback;
   `"text"` renders the word "Find" and no glyph (C2). `Image("photo")` renders per `imagery` for one
   pack of each kind (C3). The same assertions in `typescript/tests/unit/period.test.ts`, with the same
   expected values.
2. `typescript/tests/browser/period.spec.mjs`: for every pack with a list palette, each example its
   Examples tab shows and every element sample, rendered light and dark: every computed `color`,
   `background-color`, `border-*-color` and SVG `fill`/`stroke` of a visible element, with alpha 1, is in
   the palette (C4); no rendered icon is a glyph of the shared icon set (C2); no `img` shows an unprocessed
   photograph unless `imagery` is `photo` (C3). It fails today for the shared patterns in `win1`.
3. The same browser test: in every period pack, a `Picker(.segmented)`, a `Toggle`, a search field and a
   toast render without the base pack's modern look (no pill track, no switch knob, no magnifier glyph,
   no floating toast), each as the control the pack names in its `doc` (C5).
<!-- file: TC-2.md -->
---
id: TC-2
title: Pattern variants and omissions
verifies: [C6]
---

`typescript/tests/unit/gallery-helpers.test.ts` and `typescript/tests/browser/gallery-examples.spec.mjs`:
an index entry with `"variants": {"win1": "calendar-win1.mockitdown"}` shows that file for `win1` and the
shared file for `win95`; an entry with `"omit": ["nls"]` is not listed for `nls` and is listed for
`win1`; a variant file must exist (the index test fails on a missing one) (C6).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: Faithful at a glance
verifies: [C7]
---

Manual, by each pack's issue: open the pack in the gallery, Examples tab, light and dark; compare its own
examples and three shared examples (calendar, chat, dashboard) side by side with reference screenshots
of the system (the pack requirement's TC-M1 names them). Nothing appears that the system could not have
shown (C7).
<!-- file: prose.md -->
**Requirement.** An operating-system pack shows shared examples as its system would have: the pack
declares its period once — palette, icons, how pictures look (C1) — and the renderer applies it to every
mockup in the pack (C2, C3); the pack's stylesheet paints only period colours (C4) and draws controls the
system lacked as its nearest control (C5). A shared pattern that cannot be made faithful this way gets a
per-pack variant or is not offered for the pack (C6). The pack's own examples are faithful by
construction (C7).

**Rationale.** SRC-23 asks that calendars, chats and the other shared examples be "degraded" to the
system, and that all examples be faithful to the original. ADR-25 chose pack-level period rules over a
copy of every pattern per pack. The modern systems need no degrading.

**Verification.** TC-1 checks palette and icons in a browser for every example a period pack shows;
TC-2 the index keys; TC-M1 is the side-by-side look.
