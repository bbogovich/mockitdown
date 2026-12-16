---
id: R-PACK-048.CR-4
target: R-PACK-048
kind: correction
version: 0.26.23
date: 2026-12-16
issue: "#215"
summary: "as built (#215): the rest of the Mac's controls, boxes and labels: grouped ground, GroupBox label, month with clock, labels beside controls, gauges, progress, small parts"
from: b63bf7bc4b3e
to: cdeb8e665d0d
---

## Clauses

@ C8 edit
~ Figures without the `platform` attribute MUST stay as they were, except where C4 changes a control at `watch`, where [-C11,-]{+C11 and+} C16 [-and-]{+to+} [-C17-]{+C18+} give a [-control-]{+control, a box+} or an alert its Mac look at `desktop` and `wide`, and a `Form` with `.formStyle(.columns)` on a phone or a tablet, which MUST keep within the screen's width and have its buttons, links and menus among the controls.
@ C16 edit
~ On the forms `desktop` and `wide`, with and without chrome and `platform`, a `DatePicker` of style `.automatic` or `.compact` MUST be a bordered field with a small stepper beside it, and one of style `.graphical` a month [-168-]{+with+} [-points-]{+a+} [-wide;-]{+clock (C18);+} a `Picker` of style `.inline` or `.radioGroup` MUST be radio buttons; a `Stepper` MUST show its arrows one above the other, a `ColorPicker` its colour in a capsule, a `DisclosureGroup` its chevron before its label, a `HelpLink` a round button with a question mark, and a `TextField` or `SecureField` without a style, outside a form and a list, a border; and in a form of the style `.columns` (also by default) a switch, a radio group, a segmented control, a slider and a `LabeledContent` MUST have their label in the column of the labels and their control in the other.
@ C18 insert after C17
+ On the same forms the rest of the controls and boxes MUST have the Mac's sizes and places: the page behind a `.grouped` form, a grouped list or a `GroupBox` the window's own colour, the boxes a shade off it and without a border; a `GroupBox`'s label above its box; a `DatePicker` of style `.graphical` its label, a month of six weeks, 140 × 148 points, and a clock of 120 points whose hands show the picker's time, with `displayedComponents: .date` only the month and with `.hourAndMinute` only the clock; the label of a `LabeledContent`, a switch, a slider, a segmented or a palette `Picker` 8 points before its control, the two spread to both edges only in a `.grouped` form; no colon after a label; the chevron of a `NavigationLink` only in a `.grouped` form; a `Gauge` of style `.automatic` or `.linearCapacity` a level bar 16 points tall, its label above and its value below; a `ProgressView` a bar 8 points tall, or a spinner of spokes with its label beneath; a `SignInWithAppleButton` 30 points tall and black in both appearances; and a `Tag`, a `Chip`, a strip of `Tabs`, a `Calendar`, a `TipView`, a `Toast`, an `Inspector` and a core `Dialog` the Mac's smaller text and measures.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The platforms of swiftui, automated
-verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17]
+verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17, C18]
 ---
@@ -31 +31,6 @@
    the rows of the list styles, a `.columns` form and a watch face; a sheet's buttons and wheels (C4).
+10. `python/tests/test_swiftui_mac_look.py`, the conformance cases `swiftui-mac-dates` and `catalyst-mac-dates`, which the
+    TypeScript renderer reproduces, and `typescript/tests/browser/swiftui-mac-look.spec.mjs`, also in wider letters: the month
+    and the clock of a graphical date, each alone and both, and the hands at the picker's time; the page and the boxes of a
+    grouped form and a `GroupBox` with its label above; the labels beside their controls; the chevron of a `NavigationLink`; the
+    measures of C18; the platform's samples (C5, C18).
--- a/prose.md
+++ b/prose.md
@@ -24,6 +24,15 @@
 
-The month is 168 points wide, a little more than the Mac's, so that two digits stand clear of each other in wider letters;
-its clock is not drawn. Mockups at `desktop` and `wide` that hold one of these controls changed, in `swiftui` and, through the
+Mockups at `desktop` and `wide` that hold one of these controls changed, in `swiftui` and, through the
 Mac idiom, in `catalyst` (R-PACK-041.C2). Phones and tablets changed only in a `.columns` form, whose button had stood among
 the labels.
+
+**Boxes, labels and measures of the Mac (C18).** As built (#215), compared in the same way with real controls of macOS 27.2.1
+(2026-12-16). Until then a `.grouped` form and a `GroupBox` stood on the iPhone's grey, the label of a `GroupBox` was inside its
+box, labels stood above or at the far edge from their controls, some with a colon, and gauges, progress bars, tags, tips and
+calendars had a phone's size. The graphical `DatePicker` now has the Mac's clock, drawn by the date style `monthAndClock`.
+Mockups at `desktop` and `wide` that hold one of these changed again, in `swiftui` and in `catalyst`'s Mac idiom.
+
+Found right, or without a counterpart to compare: a Mac's `Gauge` is a thick bar; a `NavigationLink` in a `.grouped` form has a
+chevron; a window's `TabView` is a capsule in its title bar; the `.page` style and `Toast` do not exist on a Mac; "Save As:" and
+"Tags:" in a file panel are AppKit's own labels and keep their colons. Push buttons stay the capsules of macOS 26.
 
```
