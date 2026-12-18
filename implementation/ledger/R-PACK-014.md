---
requirement: R-PACK-014
title: SwiftUI control styles
status: implemented
version: 0.30.5
date: 2026-12-18
issue: 233
---

# R-PACK-014 — SwiftUI control styles

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.30.5 | 2026-12-18 | implemented | #233 | C21: a Button of only Image(systemName:) is icon-only (r_button / button); C22: the badge after the content of a button without a box, over the top right corner of a drawn box with a 2-point ring (swiftui-core.css); IT-122 (#233) | [Packs: SwiftUI, AppKit and Catalyst](../narrative/architecture/packs-apple.md), [Testing](../narrative/testing.md) |
| 0.27.1 | 2026-12-16 | implemented | #216 | C20: a scatter of PointMarks with numeric x is placed by x (content.py / content.ts); 8-point dots (swiftui-core.css); IT-113 (#216) | [Rendering](../narrative/architecture/render.md), [Packs: SwiftUI, AppKit and Catalyst](../narrative/architecture/packs-apple.md), [Testing](../narrative/testing.md) |
| 0.26.25 | 2026-12-16 | implemented | #213 | a circular ProgressView without a value is drawn as the activity indicator, a ColorPicker shows the colour of its selection, a PointMark draws points without a line; drop and questionmark have glyphs of their own (#213) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [Styles and assets](../narrative/architecture/styles-assets.md), [Flutter — `shared/packs/flutter/`](../narrative/architecture/flutter.md), [Testing](../narrative/testing.md) |
| 0.26.23 | 2026-12-16 | implemented | #215 | C2, C3, C4, C6, C7 on a Mac: the month with its clock, the grouped form's ground, the level bar and the labels beside segmented controls and switches; IT-109 (#215) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.26.20 | 2026-12-16 | implemented | #212 | C2, C3, C6: formVariants of swiftui and catalyst draw a date as .stepperField and an inline picker as .radioGroup at the Mac's forms, r_radiogroup / radiogroup writing the variant drawn; a button, link or menu of a .columns form stands among the controls on every form; IT-104 (#212) | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md) |
| 0.26.15 | 2026-12-15 | implemented | #195 | C3, C7, C17: the Mac's push buttons, check boxes and form rows at desktop and wide, the styles .link, .accessoryBar and .accessoryBarAction, and a .columns form within a phone's screen; _partials/swiftui-mac-windows.css and swiftui-controls.css; IT-104 (#195) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.3 | 2026-12-15 | implemented | #189 | C17: swiftui pack.css sizes a form row's button to its title on desktop and wide and puts it in the controls column of the columns form; a section's body there keeps the column gap; catalyst's Mac idiom inherits it; browser test in both fonts (#189) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.2 | 2026-12-15 | implemented | #183 | C15: the iPad example's stepper clear of its card's padding (Nutrition card 180 wide), the stepper in a narrow card tested on its own; the stepper's rules unchanged (#183) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.25.5 | 2026-12-14 | implemented | #159 | swiftui pack.css: a stepper in a card and a card's title reach up to --sw-card-spill into the padding, then the spaces beside the stepper's value give way and the title ends in an ellipsis; browser test in both fonts (C15, C16) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.8.13 | 2026-11-25 | implemented | #15 | C14: swiftui pack.css desktop/wide selected-row rule scoped under tbody so it outranks the zebra stripe (shared CSS, both variants); checked in IT-23 | [The pack gallery](../narrative/architecture/gallery.md), [Testing](../narrative/testing.md) |
| 0.8.9 | 2026-11-25 | implemented | #13 | Form defaults to .automatic: grouped on phone, tablet and fit, the columns rules on desktop and wide | [Packs](../narrative/architecture/packs.md) |
| 0.8.6 | 2026-11-25 | implemented | #11 | SwiftUI control styles: per-variant CSS in shared/packs/swiftui (ControlGroup, DatePicker, Form columns, Gauge, List, Picker, Toggle, glass Button), base structural CSS for wheel/gauge/menu parts; renderer markup in both variants for menu control groups, date picker capsules/wheel/field, gauge arcs, bounds and marker, picker wheel/palette/tags/first option, List selection, text field titles | [Packs](../narrative/architecture/packs.md), [Rendering](../narrative/architecture/render.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
