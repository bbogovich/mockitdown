---
id: TC-2
title: The pack's examples
verifies: [C3, C7]
---

1. `python/tests/test_ionic.py` `IonicPackTests`: the three own examples in order with their devices, the split pane's
   parts and menu rules, the core's controls, fields, pickers, cards and lists sharing the rules of Ionic's own, the named red and green, the ink of each named colour at AA, and the
   accordion's chevron (down when closed, up when open).
2. Browser test `typescript/tests/browser/ionic.spec.mjs`: the gallery's Examples tab for the pack lists `ionic-tabs-ios`,
   `ionic-tabs-md` and `ionic-split-pane` before the shared examples, each rendering without a diagnostic and without
   overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); the split pane shows the parts C7
   names; every shared example renders in the pack without a diagnostic in its form's mode and, with `.mode(_:)`, in the
   other one, its switches in the mode's form and its text at WCAG 2.2 AA but for Ionic's own
   shortfalls, which only Ionic's elements have (C3).
3. Browser test, light and dark and both modes: a core text field, secure field, editor, picker, date picker, card, group box,
   list and graphical date picker have the computed form of `IonInput`, `IonTextarea`, `IonSelect`, `IonCard`, `IonList` and
   `IonDatetime`; an error is told in the danger colour; text in each of the core's named colours, on the page and on a card,
   reads at AA, and a green fill, shape and `IonBadge` keep Ionic's success.
