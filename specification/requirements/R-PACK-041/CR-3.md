---
id: R-PACK-041.CR-3
target: R-PACK-041
kind: correction
version: 0.26.15
date: 2026-12-15
issue: "#195"
summary: "as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform"
from: e00e7f59af4f
to: aa55447d1196
---

## Clauses

@ C3 edit
~ In the iPad idiom the interface MUST be drawn as iPadOS draws it, controls included, scaled to 77 % (17-point body text at 13.09 points), the column titles of the unified toolbar kept at the Mac's 15 points; in the Mac idiom it MUST be drawn at 100 % with the Mac's controls: push buttons, pop-up buttons and check boxes in place of capsules, menus and switches (every toggle a check box before its label, a `UIPickerView` a pop-up button, a `UIDatePicker` of style `.compact` or `.wheels` the Mac's bordered date field, since that idiom has no wheels), {+sheets and tabs as swiftui draws them on a Mac (R-PACK-048.C11), +}and 13-point body text; `fit` (the Reference) MUST draw the Mac idiom.

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -8 +8,4 @@
 Built in one issue: most of the drawing is the `swiftui` pack's.
+
+**What the Mac elements of `swiftui` change here (#195).** The Mac idiom is swiftui's `desktop` form, so its sheets are cards, its
+`TabView` is a segmented control and its unstyled SwiftUI buttons are push buttons; the iPad idiom is the `tablet` form and did not change.
```
