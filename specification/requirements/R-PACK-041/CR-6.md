---
id: R-PACK-041.CR-6
target: R-PACK-041
kind: correction
version: 0.26.25
date: 2026-12-16
issue: "#213"
summary: "as built (#213): the circular activity indicator, a colour picker's chosen colour, points without a line and with their labels, an alert's text fields, the stepper of catalyst's Mac idiom, the badge of a picture button in riscos"
from: 96dce9ca2691
to: 5a9471f26da1
---

## Clauses

@ C3 edit
~ In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 points), the column titles of the unified toolbar kept at the Mac's 15 points; in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches (every toggle a check box before its label, a `UIPickerView` a pop-up button, a `UIDatePicker` of style `.compact` or `.wheels` the Mac's bordered date field, since that idiom has no [-wheels),-]{+wheels, a `UIStepper` the two arrows one above the other that `Stepper` has),+} sheets, tabs, alerts and SwiftUI's own controls as swiftui draws them on a Mac (R-PACK-048.C11, C16 to C18), and 13-point body text; `fit` (the Reference) MUST draw the Mac idiom.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -20 +20,4 @@
    plain and the `.filled` button's, in both idioms (C4).
+
+7. Browser test (`typescript/tests/browser/swiftui-details.spec.mjs`), in both letters: `UIStepper` and `Stepper` are the Mac's 20 × 24
+   points of two arrows in the Mac idiom, and minus and plus beside each other in the iPad idiom (C3).
--- a/prose.md
+++ b/prose.md
@@ -11 +11,4 @@
 `TabView` is a segmented control and its unstyled SwiftUI buttons are push buttons; the iPad idiom is the `tablet` form and did not change.
+
+**The stepper (#213).** `UIStepper` was drawn with minus and plus in both idioms. A Catalyst app run on macOS 27 draws `UIStepper` and
+SwiftUI's `Stepper` alike: up and down arrows in the Mac idiom, the capsule of minus and plus in the iPad idiom (C3).
```
