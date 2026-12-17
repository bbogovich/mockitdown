---
id: R-PACK-048.CR-5
target: R-PACK-048
kind: correction
version: 0.27.1
date: 2026-12-16
issue: "#216"
summary: "as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos"
from: cdeb8e665d0d
to: 12146b33685c
---

## Clauses

@ C16 edit
~ On the forms `desktop` and `wide`, with and without chrome and `platform`, a `DatePicker` of style `.automatic` or `.compact` MUST be a bordered field with a small stepper beside it, and one of style `.graphical` a month with a clock (C18); a `Picker` of style `.inline` or `.radioGroup` MUST be radio buttons; a `Stepper` MUST show its arrows one above the other, a `ColorPicker` its colour in a capsule, a `DisclosureGroup` [-its-]{+and the core `Accordion` their+} chevron before [-its-]{+their+} label, a `HelpLink` a round button with a question mark, and a `TextField` or `SecureField` without a style, outside a form and a list, a border; and in a form of the style `.columns` (also by default) a switch, a radio group, a segmented control, a slider and a `LabeledContent` MUST have their label in the column of the labels and their control in the other.
@ C18 edit
~ On the same forms the rest of the controls and boxes MUST have the Mac's sizes and places: the page behind a `.grouped` form, a grouped list or a `GroupBox` the window's own colour, the boxes a shade off it and without a border; a `GroupBox`'s label above its box; a `DatePicker` of style `.graphical` its label, a month of six weeks, 140 × 148 points, and a clock of 120 points whose hands show the picker's time, with `displayedComponents: .date` only the month and with `.hourAndMinute` only the clock; the label of a `LabeledContent`, a switch, a slider, a segmented or a palette `Picker` 8 points before its control, the two spread to both edges only in a `.grouped` form; no colon after a label; the chevron of a `NavigationLink` only in a `.grouped` [-form;-]{+form, whose rows, a `NavigationLink` included, are of one height with one separator inset; a `ControlGroup` in a window's content one grey box 24 points tall, its icon buttons without their titles; the selected row of a `List` that is not a sidebar an accent rounded rectangle with white text; a `Button` in a `GroupBox` its own width, centred;+} a `Gauge` of style `.automatic` or `.linearCapacity` a level bar 16 points tall, its label above and its value below; a `ProgressView` a bar 8 points tall, or a spinner of spokes with its label beneath; a `SignInWithAppleButton` 30 points tall and black in both appearances; and a `Tag`, a `Chip`, a strip of `Tabs`, a `Calendar`, a `TipView`, a `Toast`, an `Inspector` and a core `Dialog` the Mac's smaller text and measures.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -36 +36,7 @@
     measures of C18; the platform's samples (C5, C18).
+
+11. `typescript/tests/browser/swiftui-mac-details.spec.mjs`, at `desktop` and at `fit` on `macos`, in both letters: a `ControlGroup` 24 points tall with a fill, its icon
+    buttons without titles and its text buttons with them, whole; an `Accordion`'s chevron before its title as a `DisclosureGroup`'s (C16);
+    the selected row of a `List`, with and without a `Section`, filled and rounded 5 points, its title and icon white, the other row
+    without a fill; the three rows of a `.grouped` form, a `NavigationLink` among them, of one height of at least 37 points, the
+    link's separator inset 10 points at both ends; a `Button` in a `GroupBox` under half its width and centred (C18).
--- a/prose.md
+++ b/prose.md
@@ -52 +52,7 @@
 Most inherited elements have a sample in the watch's size and subject (C5), because the pack's own were written for a phone.
+
+**Smaller faults on a Mac (#216).** Compared with SwiftUI on macOS 27.2: a `ControlGroup` in a window's content is one grey box
+24 points tall, the icon buttons without titles, not a glass capsule; the core `Accordion` has a `DisclosureGroup`'s chevron before its
+label (C16); the selected row of a `List` that is not a sidebar is an accent rounded rectangle with white text, where it was the grey of
+a list without focus; a `NavigationLink` in a `.grouped` form was 10 points shorter than the switches beside it and its separator ran
+from another inset; and a `Button` in a `GroupBox` was stretched across the box, where the Mac keeps its width and centres it (C18).
```
