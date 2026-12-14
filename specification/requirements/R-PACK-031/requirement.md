---
id: R-PACK-031
title: Period-faithful examples in system packs
status: active
version: 0.25.4
rev: 4
page: PACK.5
slot: reqs
order: 999
source: [SRC-23]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-25, ADR-16]
requires: [R-PACK-008, R-WEB-004]
hash: 6fca46398a7b
refs: [ADR-16, ADR-25, R-PACK-008]
pins: [specification@0.24.6]
---

C1: Every operating-system pack of R-PACK-008.C12 other than `swiftui`, `appkit-classic`, `android`, `fluent`, `gtk` and `kde-plasma` MUST declare in its `pack.json` a `period` object with `palette` (the list of colours the system could show in the mode the pack imitates, as `#rrggbb`, or an object of `light` and `dark` lists when the pack's dark appearance uses other colours, or `"truecolor"` for a system with thousands of colours or more), `icons` (core icon name, as written or as the shared glyph it resolves to → the name of one of the pack's own icons, its `glyphs` of C8) with `iconFallback` (the pack icon, or `"text"`, used for a core icon the map does not name) and `imagery` (`"dither-1bit"`, `"dither-palette"`, `"placeholder"` or `"photo"`).
C2: In a pack with a `period`, the renderer MUST draw a core icon through the pack's `period.icons`, else as `iconFallback` (the icon's accessible name as text when it is `"text"`, C9), never as the shared icon set's glyph.
C3: In a pack with a `period`, an image or avatar picture MUST be drawn as `imagery` says: dithered to black and white (`dither-1bit`), reduced to the period palette (`dither-palette`), replaced by an outlined frame holding the image's label (`placeholder`), or unchanged (`photo`).
C4: In a pack whose `period.palette` is a list, every colour the pack's stylesheet paints for text, backgrounds, borders, outlines, shadows, gradient stops and shape fills and strokes in a rendered mockup MUST be one of the palette's colours for that appearance, a colour that is not fully opaque, or a dither pattern of palette colours (an element drawn through the pack's picture filter of C10).
C5: A pack with a `period` MUST draw each core element its system lacked (for example a segmented control, a switch, a search field with a magnifier, a toast) as the system's nearest control in its own stylesheet (radio buttons, a check box, a plain field, a message box), so no modern affordance shows in a mockup of that pack: a segmented control's options each with a radio mark and no track, a switch as a square box with no knob, a search field with no magnifier, a toast framed on every side, without a shadow and centred in the screen.
C6: An entry of `shared/patterns/index.json` MAY carry `variants` (pack id → pattern file) and `omit` (pack ids); the gallery and every tool that lists examples for a pack MUST show the variant file in place of the pattern for a pack the entry's `variants` names, and MUST NOT offer the pattern for a pack its `omit` names (ADR-25.D2).
C7: Each operating-system pack's own examples (R-PACK-008.C10) MUST show only what the system could show: the system's own windows, menus, icons, fonts and palette, the logos of ADR-16.D1, and invented application content of the period.
V1: A gallery example in `win1` that paints `#6b7280` (a shared pattern's grey) fails TC-1; a `mac-classic` calendar showing the shared magnifier glyph or a colour photograph fails TC-1.
C8: A pack's `pack.json` MAY declare `glyphs`, its own icons (name → SVG markup drawn in a 16 × 16 box), inherited by packs extending it; in any pack the renderer MUST draw an icon whose name is one of the pack's glyphs as that glyph, filled with the current colour, its `data-icon` reading `<pack>:<name>`.
C9: Where `iconFallback` is `"text"`, the renderer MUST leave out an icon that stands beside a visible label (the title of a Label or Button, a field's icons, a tab's or an option's label) and MUST draw any other icon as a `span.mkd-icon--text` holding its text: the label of an icon-only Button or Label, else the element's `accessibilityLabel`, else the text the shared icon table's `text` map gives the icon's glyph, else the glyph's name in words.
C10: The renderer MUST mark the figure of a pack with a `period` with `data-period="true"` and `data-imagery`, and for a dither MUST place in the figure an SVG filter for each appearance it renders (`mkd-imagery-<pack>-<appearance>`: an ordered 4 × 4 dither reducing each colour channel to the levels of that appearance's palette; for `dither-1bit`, the grey picture reduced to the palette's darkest and lightest colours; for a palette of greys only, the grey picture reduced to its greys), named by the pack token `--mkd-imagery`, through which the base stylesheet draws every picture of the frame.
C11: With `imagery: "placeholder"` the renderer MUST draw a picture as a `span.mkd-picture` holding a `span.mkd-picture__label` (the image's alt text, else its name) and an avatar's picture as the avatar's initials.
C12: The picture filter of C10 MUST dither each colour channel by the step between that channel's own levels, `1 / (n − 1)` of the full range for a channel of `n` levels, centred on the picture's value, so that a channel with few levels is mixed as fully as one with many; the levels, evenly spaced or not, each take an equal share of the channel's range, and a channel of one level shows that level.
