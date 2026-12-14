---
id: R-PACK-034.CR-4
target: R-PACK-034
kind: correction
version: 0.24.1
date: 2026-12-14
issue: 154
summary: "as built (#154): named colours take the ink tokens in both appearances, a rating the star token, accent text the link token; TC-1 steps 7 and 8, the rendered contrast"
from: d0f9f3812864
to: fe6ba53a489d
---

## Clauses

@ C10 edit
~ The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern of `shared/patterns/` with `"packs": ["slds"]`, device `desktop` and chrome `browser`: `slds-record-page` (an Opportunity record page: the global header and navigation bar, the record's page header with its Highlights fields and actions, the Path, a Details card beside an Activity timeline and related-list cards), `slds-list-view` (an Accounts list view: the global header and navigation bar, the list view's header with its switcher, item count and actions, its search and list controls over a data table of twelve accounts with two rows selected, a sorted column and row actions) and `slds-home` (the Sales app's home page with cards: the quarter's performance as a line chart, the open pipeline as a bar chart, recent records, today's events and a task list); application content is invented (ADR-16.C2), and the example site's SLDS page MUST show `slds-record-page` and `slds-list-view`. Every shared example MUST render in `slds` without a diagnostic, its controls in SLDS's style, with no variant or omission; in [-the-]{+both+} [-dark appearance, whose palette colours are container shades,-]{+appearances+} a text, label, symbol or button in a named colour {+MUST take the pack's ink token of that hue, +}and a rating's stars {+the star token, because the palette's shades are made for areas; text in the accent colour +}MUST take the [-feedback or -]link token [-of-]{+unless+} the [-same-]{+author+} [-hue,-]{+tinted it,+} so that they [-stay-]{+keep+} [-readable.-]{+C3's contrast.+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -30,4 +30,7 @@
    the breadcrumb, the picture placeholders and the stepper have the colours and shape of C10 (C10).
-7. `SldsPackTests`: the pack's colours are those its rule gives from its base hues; text on each surface and the
-   outline of each control reach C3's contrast in light and dark; no file of the pack, its examples or its reference
-   names a styling hook (`--slds-g-`) (C3).
+7. `SldsPackTests` (with `own_colours.py`): the pack's colours and shadows are those its rule (`tools/pack_colours.py`)
+   gives from its base hues, and its stylesheet holds no other colour but white and the logo's; text on each surface and the
+   outline of each control reach C3's contrast in light and dark; no file of the pack, its examples, its tests or its
+   reference names a styling hook (`--slds-g-`) (C3).
+8. `web-packs.spec.mjs` (the third test "TC-1: slds …"), light and dark: every text of every element and of the fifteen
+   examples, as rendered, has 4.5:1 with the ground behind it, large text 3:1, disabled parts excepted (C3, C10).
--- a/prose.md
+++ b/prose.md
@@ -3,3 +3,3 @@
 **Rationale.** SLDS is the design system of Salesforce's Lightning Experience; SLDS 2, with its Cosmos theme,
-moves its styling to global styling hooks (`--slds-g-*` CSS custom properties), which name the
+moves its styling to global styling hooks (CSS custom properties), which name the
 same roles as a pack's tokens. Mockups of Salesforce applications and of apps built on the platform need its page shell
```
