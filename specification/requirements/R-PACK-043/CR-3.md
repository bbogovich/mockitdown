---
id: R-PACK-043.CR-3
target: R-PACK-043
kind: correction
version: 0.25.27
date: 2026-12-15
issue: 186
summary: "as built (#186): the core's text fields, pickers, cards and lists drawn as Ionic's; text in a named colour has a readable ink"
from: fe67c69e59a9
to: e22fbe7e4a49
---

## Clauses

@ C3 edit
~ Its tokens MUST be Ionic's default palette (primary, secondary, tertiary, success, warning, danger, light, medium, dark with their shades and tints) in light and dark, taken from `@ionic/core`, with each mode's sizes and fonts. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records.{+ Text an author colours with one of the core's named colours (`.foregroundStyle(.green)`) is not a component of the kit: in each of them, and in `success` and `warning`, it MUST keep that contrast with an ink of its own, as a key figure's rise MUST, while fills, shapes and Ionic's own components keep Ionic's colour.+}
@ C7 edit
~ The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["ionic"]`: `ionic-tabs-ios` (a travel app with a large title, a card list and a tab bar, at `phone`), `ionic-tabs-md` (the same source at `phone-android`) and `ionic-split-pane` (a mail app at `tablet` in the iOS mode: the menu with its account, mailboxes and labels at 28 % of the width, at least 270 points, beside the inbox and its toolbar, the selected mailbox in the primary colour, unread messages marked by a dot and no menu button); application content is invented (ADR-16.C2), the example-site page MUST show the first two one after the other, and every shared example MUST render in the pack without a diagnostic in either mode, its controls in the kit's style: the core's buttons, switches, check boxes, radio buttons, sliders, segmented controls, chips, breadcrumbs, [-accordions-]{+accordions, floating buttons, text fields, search fields, pickers, date pickers, cards+} and [-floating buttons-]{+lists+} drawn as [-Ionic's,-]{+Ionic's in both modes,+} and the named red and green as its danger and success [-colours.-]{+colours where they fill.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: The pack's examples
-verifies: [C7]
+verifies: [C3, C7]
 ---
@@ -7,3 +7,3 @@
 1. `python/tests/test_ionic.py` `IonicPackTests`: the three own examples in order with their devices, the split pane's
-   parts and menu rules, the core's controls sharing every rule of Ionic's own, the named red and green, and the
+   parts and menu rules, the core's controls, fields, pickers, cards and lists sharing the rules of Ionic's own, the named red and green, the ink of each named colour at AA, and the
    accordion's chevron (down when closed, up when open).
@@ -13,2 +13,7 @@
    names; every shared example renders in the pack without a diagnostic in its form's mode and, with `.mode(_:)`, in the
-   other one, its switches in the mode's form and its text at WCAG 2.2 AA but for Ionic's own shortfalls (C3).
+   other one, its switches in the mode's form and its text at WCAG 2.2 AA but for Ionic's own
+   shortfalls, which only Ionic's elements have (C3).
+3. Browser test, light and dark and both modes: a core text field, secure field, editor, picker, date picker, card, group box,
+   list and graphical date picker have the computed form of `IonInput`, `IonTextarea`, `IonSelect`, `IonCard`, `IonList` and
+   `IonDatetime`; an error is told in the danger colour; text in each of the core's named colours, on the page and on a card,
+   reads at AA, and a green fill, shape and `IonBadge` keep Ionic's success.
```
