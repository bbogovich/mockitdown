---
id: R-PACK-041.CR-7
target: R-PACK-041
kind: correction
version: 0.27.1
date: 2026-12-16
issue: "#216"
summary: "as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos"
from: 5a9471f26da1
to: d283eabae6bc
---

## Clauses

@ C3 edit
~ In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 [-points),-]{+points; a `UIColorWell` shown at 48 × 24 points, as in the Mac idiom, and a `UIActivityIndicatorView` at 20),+} the column titles of the unified toolbar kept at the Mac's 15 points; in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches (every toggle a check box before its label, a `UIPickerView` a pop-up button, a `UIDatePicker` of style `.compact` or `.wheels` the Mac's bordered date field, since that idiom has no wheels, a `UIStepper` the two arrows one above the other that `Stepper` [-has),-]{+has, a `UIColorWell` a capsule of 48 × 24 points of its colour in a rim, a `UIActivityIndicatorView` 16 points),+} sheets, tabs, alerts and SwiftUI's own controls as swiftui draws them on a Mac (R-PACK-048.C11, C16 to C18), and 13-point body text; `fit` (the Reference) MUST draw the Mac idiom.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -23 +23,4 @@
    points of two arrows in the Mac idiom, and minus and plus beside each other in the iPad idiom (C3).
+
+8. `typescript/tests/browser/swiftui-mac-details.spec.mjs`, in both letters: the `UIColorWell` 48 × 24 points, rounded, its rim an inset shadow, and the
+   `UIActivityIndicatorView` 16 points in the Mac idiom; 48 × 24 and 20 points on screen in the iPad idiom (C3).
--- a/prose.md
+++ b/prose.md
@@ -14 +14,5 @@
 SwiftUI's `Stepper` alike: up and down arrows in the Mac idiom, the capsule of minus and plus in the iPad idiom (C3).
+
+**The colour well and the spinner (#216).** Measured on a Catalyst app on macOS 27.2: `UIColorWell` is a capsule of 48 × 24 points
+of its colour in a light rim in both idioms (it was a disc of the colour inside a ring of every hue), and `UIActivityIndicatorView` is 16 points in the Mac
+idiom and 20 in the iPad idiom (it was swiftui's larger spinner in both). The iPad idiom is drawn at 77 %, so its sizes are written larger to show these (C3).
```
