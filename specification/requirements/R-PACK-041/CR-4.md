---
id: R-PACK-041.CR-4
target: R-PACK-041
kind: correction
version: 0.26.20
date: 2026-12-16
issue: "#212"
summary: "as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version"
from: aa55447d1196
to: 424bc9dfd84d
---

## Clauses

@ C3 edit
~ In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 points), the column titles of the unified toolbar kept at the Mac's 15 points; in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches (every toggle a check box before its label, a `UIPickerView` a pop-up button, a `UIDatePicker` of style `.compact` or `.wheels` the Mac's bordered date field, since that idiom has no wheels), [-sheets-]{+sheets, tabs, alerts+} and [-tabs-]{+SwiftUI's own controls+} as swiftui draws them on a Mac [-(R-PACK-048.C11),-]{+(R-PACK-048.C11, C16, C17),+} and 13-point body text; `fit` (the Reference) MUST draw the Mac idiom.

## Files

(none)
