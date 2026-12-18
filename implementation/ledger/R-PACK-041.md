---
requirement: R-PACK-041
title: Mac Catalyst pack
status: implemented
version: 0.30.5
date: 2026-12-18
issue: 233
---

# R-PACK-041 — Mac Catalyst pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.30.5 | 2026-12-18 | implemented | #233 | C8: UIColorWell align-self: auto, centred in a centred stack (catalyst pack.css); IT-122 (#233) | [Packs: SwiftUI, AppKit and Catalyst](../narrative/architecture/packs-apple.md), [Testing](../narrative/testing.md) |
| 0.27.1 | 2026-12-16 | implemented | #216 | C3: UIColorWell a 48 x 24 capsule in both idioms, UIActivityIndicatorView 16 / 26 points (catalyst pack.css); IT-113 (#216) | [Packs: SwiftUI, AppKit and Catalyst](../narrative/architecture/packs-apple.md), [Testing](../narrative/testing.md) |
| 0.26.25 | 2026-12-16 | implemented | #213 | UIStepper in catalyst's Mac idiom is drawn with arrows, as Stepper is (#213) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.23 | 2026-12-16 | implemented | #215 | C3: the Mac idiom takes the looks of R-PACK-048.C18 from swiftui; catalyst's formVariants name monthAndClock at desktop; conformance case catalyst-mac-dates (#215) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.20 | 2026-12-16 | implemented | #212 | C3: the Mac idiom takes the Mac's alert, date field, radio buttons and smaller controls from swiftui; catalyst's formVariants repeat swiftui's desktop entries; UIDatePicker, UIStepper and the check boxes as they were; IT-104 (#212) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.26.15 | 2026-12-15 | implemented | #195 | C3: the Mac idiom takes swiftui's Mac sheets, tabs, push buttons and form rows by inheritance; no rule of catalyst's own changed; IT-104 (#195) | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.25.26 | 2026-12-15 | implemented | #185 | catalyst in the Mac idiom draws UIDatePicker .compact and .wheels as the date field (formVariants, asked by r_datepicker / datepicker in both renderers), and UIButton .gray and .tinted keep their names and have fills of their own in both idioms (pack.css) (C3, C4); IT-94 | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.25.15 | 2026-12-14 | implemented | #173 | The catalyst pack (C1–C7): shared/packs/catalyst (pack.json: identity, modules, the Desktop group after appkit-classic, idioms mac/pad, windowToolbar NSToolbar, 31 UIKit elements with samples, variantNames, formVariants, tokens fg-3 and success, five glyphs drawn anew, the extended notice; pack.css: the iPad idiom at 77 %, UIPageControl, UICollectionViewCell, UITextView, UIColorWell, NSToolbar alone); swiftui's check boxes in the Mac idiom; catalyst-mac-idiom, catalyst-ipad-idiom and catalyst-settings, their conformance cases, the example site page and User guide entry, the roadmap without the row; IT-94 | [Packs](../narrative/architecture/packs.md), [Pack authoring guide](../narrative/pack-authoring.md), [Testing](../narrative/testing.md) |
