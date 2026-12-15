---
id: TC-2
title: The pack's examples
verifies: [C7]
---

1. `python/tests/test_ionic.py` `IonicPackTests`: the three own examples in order with their devices, the split pane's
   parts and menu rules, the core's controls sharing every rule of Ionic's own, the named red and green, and the
   accordion's chevron (down when closed, up when open).
2. Browser test `typescript/tests/browser/ionic.spec.mjs`: the gallery's Examples tab for the pack lists `ionic-tabs-ios`,
   `ionic-tabs-md` and `ionic-split-pane` before the shared examples, each rendering without a diagnostic and without
   overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); the split pane shows the parts C7
   names; every shared example renders in the pack without a diagnostic in its form's mode and, with `.mode(_:)`, in the
   other one, its switches in the mode's form and its text at WCAG 2.2 AA but for Ionic's own shortfalls (C3).
