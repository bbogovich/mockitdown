---
id: R-PACK-034.CR-2
target: R-PACK-034
kind: revision
version: 0.23.13
date: 2026-12-14
issue: 141
summary: "as built (#141): what slds-list-view and slds-home show, the shared examples without variants and their readable named colours in dark"
from: e9c9cec80408
to: c06ce38a61c4
---

## Clauses

@ C10 edit
~ The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern of `shared/patterns/` with `"packs": ["slds"]`, device `desktop` and chrome `browser`: `slds-record-page` (an Opportunity record page: the global header and navigation bar, the record's page header with its Highlights fields and actions, the Path, a Details card beside an Activity timeline and related-list cards), `slds-list-view` (an Accounts list view: [-its-]{+the+} [-page-]{+global header and navigation bar, the list view's+} header with [-the-]{+its switcher, item count and actions, its search and+} list [-view switcher, filters and actions-]{+controls+} over a data table {+of twelve accounts +}with [-selection-]{+two rows selected, a sorted column+} and row actions) and `slds-home` [-(a-]{+(the+} [-Lightning-]{+Sales+} [-app-]{+app's+} home page with cards: {+the quarter's performance as +}a [-chart-]{+line+} [-placeholder,-]{+chart, the open pipeline as a bar chart, recent records, today's events and+} a task [-list and recent records);-]{+list);+} application content is invented (ADR-16.C2), and the example site's SLDS page MUST show `slds-record-page` and `slds-list-view`. Every shared example MUST render in `slds` without a diagnostic, its controls in SLDS's [-style.-]{+style, with no variant or omission; in the dark appearance, whose palette colours are container shades, a text, label, symbol or button in a named colour and a rating's stars MUST take the feedback or link token of the same hue, so that they stay readable.+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -25 +25,6 @@
    `slds-record-page` exists and both variants match it (C3, C4, C7, C8, C12).
+6. The same file (the second test "TC-1: slds …"), light and dark: the three own examples come first in the
+   Examples tab; `slds-list-view` shows its switcher, actions, six list controls and twelve sorted rows, two of them
+   selected, each with its row action; `slds-home` shows its five cards with the two charts, the records and the four
+   tasks, and neither page overflows its screen; in `product-page` and `settings` the stars, the named text colours,
+   the breadcrumb, the picture placeholders and the stepper have the colours and shape of C10 (C10).
--- a/prose.md
+++ b/prose.md
@@ -20,2 +20,2 @@
 Built in two issues: #140 the pack and `slds-record-page` (C1–C9, C11, C12 and C10's first example), #141
-`slds-list-view`, `slds-home` and the shared examples checked (the rest of C10).
+`slds-list-view`, `slds-home` and the twelve shared examples looked at in light and dark (the rest of C10).
```
