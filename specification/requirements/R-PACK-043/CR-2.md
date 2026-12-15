---
id: R-PACK-043.CR-2
target: R-PACK-043
kind: revision
version: 0.25.19
date: 2026-12-15
issue: 177
summary: "as built (#177): C7 names the split pane's parts, both modes and the core controls drawn as Ionic's; TC-2 names its tests"
from: b4dd4db6baeb
to: fe67c69e59a9
---

## Clauses

@ C7 edit
~ The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["ionic"]`: `ionic-tabs-ios` (a travel app with a large title, a card list and a tab bar, at `phone`), `ionic-tabs-md` (the same source at `phone-android`) and `ionic-split-pane` (a mail app {+at `tablet` in the iOS mode: the menu +}with its [-menu-]{+account, mailboxes and labels at 28 % of the width, at least 270 points,+} beside the [-content,-]{+inbox+} [-at-]{+and+} [-`tablet`);-]{+its toolbar, the selected mailbox in the primary colour, unread messages marked by a dot and no menu button);+} application content is invented (ADR-16.C2), the example-site page MUST show the first two one after the other, and every shared example MUST render in the pack without a [-diagnostic,-]{+diagnostic in either mode,+} its controls in the kit's [-style.-]{+style: the core's buttons, switches, check boxes, radio buttons, sliders, segmented controls, chips, breadcrumbs, accordions and floating buttons drawn as Ionic's, and the named red and green as its danger and success colours.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,4 +6,9 @@
 
-The gallery's Examples tab for the pack lists `ionic-tabs-ios`, `ionic-tabs-md` and `ionic-split-pane` before the shared examples, each rendering without a diagnostic
-and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
-renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
+1. `python/tests/test_ionic.py` `IonicPackTests`: the three own examples in order with their devices, the split pane's
+   parts and menu rules, the core's controls sharing every rule of Ionic's own, the named red and green, and the
+   accordion's chevron (down when closed, up when open).
+2. Browser test `typescript/tests/browser/ionic.spec.mjs`: the gallery's Examples tab for the pack lists `ionic-tabs-ios`,
+   `ionic-tabs-md` and `ionic-split-pane` before the shared examples, each rendering without a diagnostic and without
+   overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); the split pane shows the parts C7
+   names; every shared example renders in the pack without a diagnostic in its form's mode and, with `.mode(_:)`, in the
+   other one, its switches in the mode's form and its text at WCAG 2.2 AA but for Ionic's own shortfalls (C3).
```
