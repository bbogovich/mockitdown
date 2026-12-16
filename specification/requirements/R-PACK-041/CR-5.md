---
id: R-PACK-041.CR-5
target: R-PACK-041
kind: correction
version: 0.26.23
date: 2026-12-16
issue: "#215"
summary: "as built (#215): the rest of the Mac's controls, boxes and labels: grouped ground, GroupBox label, month with clock, labels beside controls, gauges, progress, small parts"
from: 424bc9dfd84d
to: 96dce9ca2691
---

## Clauses

@ C3 edit
~ In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 points), the column titles of the unified toolbar kept at the Mac's 15 points; in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches (every toggle a check box before its label, a `UIPickerView` a pop-up button, a `UIDatePicker` of style `.compact` or `.wheels` the Mac's bordered date field, since that idiom has no wheels), sheets, tabs, alerts and SwiftUI's own controls as swiftui draws them on a Mac (R-PACK-048.C11, [-C16,-]{+C16+} [-C17),-]{+to C18),+} and 13-point body text; `fit` (the Reference) MUST draw the Mac idiom.

## Files

(none)
