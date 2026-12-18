---
id: R-PACK-048.CR-6
target: R-PACK-048
kind: correction
version: 0.30.5
date: 2026-12-18
issue: "#233"
summary: "as built (#233): pickerStyle on a container styles its Pickers, the container keeps its style (R-PACK-009.C2); a Button labelled only by symbols is icon-only (R-PACK-014.C21); swiftui's button badge after its content or over a drawn box's corner, covering neither symbol nor words (C22); the Mac alert's generic app icon (R-PACK-048.C17) and no destination text for a form's NavigationLink (C18); catalyst's UIColorWell takes its stack's alignment (R-PACK-041.C8); riscos's bell without the alarm's red marks (R-PACK-024.C12)"
from: 12146b33685c
to: 5db4c632b539
---

## Clauses

@ C17 edit
~ On the same forms an `Alert` and a `ConfirmationDialog` MUST be the Mac's alert: a panel 260 points wide, the app's {+icon (where the alert gives none, a generic application +}icon,{+ a grey letter A on a grey tile, never an empty tile),+} the title and the message at its leading edge, the buttons 28 points tall, two beside each other with Cancel first, or one above the other with Cancel last where there are more or their titles need the width, the default one filled with the accent colour; the text fields among its actions MUST stand bordered above the buttons.
@ C18 edit
~ On the same forms the rest of the controls and boxes MUST have the Mac's sizes and places: the page behind a `.grouped` form, a grouped list or a `GroupBox` the window's own colour, the boxes a shade off it and without a border; a `GroupBox`'s label above its box; a `DatePicker` of style `.graphical` its label, a month of six weeks, 140 × 148 points, and a clock of 120 points whose hands show the picker's time, with `displayedComponents: .date` only the month and with `.hourAndMinute` only the clock; the label of a `LabeledContent`, a switch, a slider, a segmented or a palette `Picker` 8 points before its control, the two spread to both edges only in a `.grouped` form; no colon after a label; the chevron of a `NavigationLink` only in a `.grouped` form, {+and no text of its destination in either form, +}whose rows, a `NavigationLink` included, are of one height with one separator inset; a `ControlGroup` in a window's content one grey box 24 points tall, its icon buttons without their titles; the selected row of a `List` that is not a sidebar an accent rounded rectangle with white text; a `Button` in a `GroupBox` its own width, centred; a `Gauge` of style `.automatic` or `.linearCapacity` a level bar 16 points tall, its label above and its value below; a `ProgressView` a bar 8 points tall, or a spinner of spokes with its label beneath; a `SignInWithAppleButton` 30 points tall and black in both appearances; and a `Tag`, a `Chip`, a strip of `Tabs`, a `Calendar`, a `TipView`, a `Toast`, an `Inspector` and a core `Dialog` the Mac's smaller text and measures.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -42 +42,6 @@
     link's separator inset 10 points at both ends; a `Button` in a `GroupBox` under half its width and centred (C18).
+
+`typescript/tests/browser/swiftui-small-faults.spec.mjs`, in both letters: a `NavigationLink` with a destination of words in a Mac form,
+automatic and `.grouped`, on `desktop`, at `fit` with `platform="macos"` and in `catalyst`, shows its title and none of its
+destination's text, while on a phone the destination stays the row's detail (C18); an `Alert` without an icon on `desktop` and at
+`fit` with `platform="macos"` draws its tile with an image, the generic application icon (C17).
```
