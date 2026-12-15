---
id: R-PACK-044.CR-2
target: R-PACK-044
kind: revision
version: 0.25.21
date: 2026-12-15
issue: 179
summary: "as built (#179): C7 names the checkout's and the settings page's parts and the core controls drawn as Chakra's; TC-2 names its tests"
from: 80ee0a05f022
to: 6aba521440c7
---

## Clauses

@ C7 edit
~ The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["chakra"]`: `chakra-dashboard` (a product team's dashboard: stats, a table with statuses, a timeline), `chakra-checkout` (a checkout [-with-]{+at its delivery step: the+} steps,{+ the address in required fields, the delivery methods as+} radio cards{+ with their price in the card's addon,+} and an order summary) and `chakra-settings` (a [-settings-]{+workspace's+} [-page with-]{+settings:+} tabs, [-fields-]{+fields, switches, a radio group+} and an action [-bar);-]{+bar for the unsaved changes);+} application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's [-style.-]{+style: the core's buttons and fields 40 points high, its switches, check boxes, cards, lists and steppers drawn as Chakra's, and a text colour given to a button readable on its fill.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,4 +6,10 @@
 
-The gallery's Examples tab for the pack lists `chakra-dashboard`, `chakra-checkout` and `chakra-settings` before the shared examples, each rendering without a diagnostic
-and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
-renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
+1. `python/tests/test_chakra.py` `ChakraPackTests`: the three own examples in order with their device, chrome and parts,
+   nothing fetched; every shared example without a diagnostic, light and dark; a required field's star, a card's addon
+   and a text's `fontWeight:` reach the drawing; the example site's page holds the first two.
+2. Browser test `typescript/tests/browser/chakra.spec.mjs`, light and dark, also in a Linux reader's wider fonts
+   (`wide-fonts.mjs`): the Examples tab lists `chakra-dashboard`, `chakra-checkout` and `chakra-settings` before the
+   shared examples, each without a diagnostic and without overflow; the checkout's steps, radio cards, required fields
+   and summary; the settings page's tabs, fields, switches and action bar clear of the fields; every shared example
+   without a diagnostic, its buttons, fields, switches, check boxes, cards, list titles and steppers in the kit's sizes
+   and corners, "Delete account" red on the subtle fill; all text of all examples at WCAG 2.2 AA.
```
