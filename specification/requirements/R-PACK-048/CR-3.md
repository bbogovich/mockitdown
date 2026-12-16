---
id: R-PACK-048.CR-3
target: R-PACK-048
kind: correction
version: 0.26.20
date: 2026-12-16
issue: "#212"
summary: "as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version"
from: c6e4f741874b
to: b63bf7bc4b3e
---

## Clauses

@ C8 edit
~ Figures without the `platform` attribute MUST stay as they were, except where C4 changes a control at `watch`, where [-C11-]{+C11,+} [-gives-]{+C16 and C17 give+} a control{+ or an alert+} its Mac look at `desktop` and `wide`, and a `Form` with `.formStyle(.columns)` on a [-phone,-]{+phone or a tablet,+} which MUST keep within the screen's [-width.-]{+width and have its buttons, links and menus among the controls.+}
@ C11 edit
~ On the forms `desktop` and `wide`, with and without chrome and `platform`, a `Button`, `PhotosPicker` or `Menu` with no style, outside a bar, a list or a menu, MUST be a push button (grey capsule, 24 points tall, 13-point label); a `Toggle` outside a `.grouped` form MUST be a check box before its label unless it is [-`.switch`;-]{+`.switch`, which stays a switch;+} a `Sheet`, as an element or a modifier, MUST be a card in front of its dimmed window, as large as its content, without a grabber, its buttons at the bottom right; a `TabView` MUST be a segmented control at the top, in the title bar's row when it is a window's root; and in a `Form` a `Link`, `Menu` or `NavigationLink` MUST stand with the controls, as wide as its title (a `NavigationLink` in a `.grouped` form keeps its row and chevron), a button wider than its title centring it.
@ C16 insert after C15
+ On the forms `desktop` and `wide`, with and without chrome and `platform`, a `DatePicker` of style `.automatic` or `.compact` MUST be a bordered field with a small stepper beside it, and one of style `.graphical` a month 168 points wide; a `Picker` of style `.inline` or `.radioGroup` MUST be radio buttons; a `Stepper` MUST show its arrows one above the other, a `ColorPicker` its colour in a capsule, a `DisclosureGroup` its chevron before its label, a `HelpLink` a round button with a question mark, and a `TextField` or `SecureField` without a style, outside a form and a list, a border; and in a form of the style `.columns` (also by default) a switch, a radio group, a segmented control, a slider and a `LabeledContent` MUST have their label in the column of the labels and their control in the other.
@ C17 insert after C16
+ On the same forms an `Alert` and a `ConfirmationDialog` MUST be the Mac's alert: a panel 260 points wide, the app's icon, the title and the message at its leading edge, the buttons 28 points tall, two beside each other with Cancel first, or one above the other with Cancel last where there are more or their titles need the width, the default one filled with the accent colour; the text fields among its actions MUST stand bordered above the buttons.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The platforms of swiftui, automated
-verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12, C13, C14, C15]
+verifies: [C1, C2, C3, C4, C5, C6, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17]
 ---
@@ -15,6 +15,9 @@
    `UtilityWindow` (C9); the parts and defaults of both file panels, compact and expanded, their texts escaped (C10); the sort
-   mark in both directions and the rows of an open, a closed and a nested disclosure row (C12).
+   mark in both directions and the rows of an open, a closed and a nested disclosure row (C12);
+   the field and stepper of a date, the radio buttons of an inline picker, and a menu bar's samples, which show the element (C5, C16).
 7. `typescript/tests/browser/swiftui-mac.spec.mjs`, in the letters as they are and in a Linux reader's wider ones: at `desktop`,
    `wide` and `platform="macos"` of `swiftui` and at `desktop` of `catalyst`, the sheet, the tabs, the check box and the push
-   button; the links, menus and buttons of a form in both styles; a phone's `.columns` form within the screen (C8, C11); the two
+   button; the links, menus and buttons of a form in both styles; a phone's `.columns` form within the screen, its button among
+   the controls (C8, C11); the labels and controls of a `.columns` form, the switch and the radio buttons among them (C16); an
+   alert and a confirmation dialog with two and three buttons and with a text field (C17); the two
    new examples with every window and text whole (C6).
--- a/prose.md
+++ b/prose.md
@@ -11,2 +11,19 @@
 there with or without `platform`, and mockups drawn at these forms changed with #195.
+
+**The rest of the Mac's controls (C8, C11, C16, C17).** As built (#212). Dates, inline pickers, alerts and a few smaller
+controls still looked like an iPhone's. They were compared with what SwiftUI and AppKit themselves draw off screen on macOS
+27.2.1, one release after the macOS 26 the pack imitates, in windows that are not active (2026-12-16):
+
+| Element | Drawn until #212 | What the Mac draws |
+|---|---|---|
+| `DatePicker` | grey capsules; a month as wide as a phone's | a field and a separate small stepper; a month about 140 points wide, with a clock |
+| `Picker`, `.inline` and `.radioGroup` in a form | rows with a check mark | radio buttons, the label beside the first |
+| `Toggle`, `.switch` in a `.columns` form | a check box | the switch in the controls column, its label in the other |
+| `Alert`, `ConfirmationDialog` | a centred glass card | 260 points wide, icon and text leading, a filled default button |
+| `Stepper`, `ColorPicker`, `DisclosureGroup`, `HelpLink` | − and +, a disc, a trailing chevron, a link | arrows, a capsule, a leading chevron, a round "?" button |
+
+The month is 168 points wide, a little more than the Mac's, so that two digits stand clear of each other in wider letters;
+its clock is not drawn. Mockups at `desktop` and `wide` that hold one of these controls changed, in `swiftui` and, through the
+Mac idiom, in `catalyst` (R-PACK-041.C2). Phones and tablets changed only in a `.columns` form, whose button had stood among
+the labels.
 
```
