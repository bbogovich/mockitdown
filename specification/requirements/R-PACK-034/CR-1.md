---
id: R-PACK-034.CR-1
target: R-PACK-034
kind: revision
version: 0.23.12
date: 2026-12-14
issue: 140
summary: "as built (#140): the sources and versions of the hook values and icons, the generated icon partial and the attribution in the stylesheet, the core names without an SLDS icon, the phone frame, the part elements; SLDS 2's packages are not BSD"
from: aa85430cd149
to: e9c9cec80408
---

## Clauses

@ C2 edit
~ Its default device MUST be `desktop` with chrome `browser`, like the other web kits, and `phone` MUST show the Salesforce mobile app's [-frame.-]{+frame: chrome `ios`, with `GlobalHeader` reduced to the logo, the search, the notifications and the user, and `PageHeader`'s actions on a line of their own.+}
@ C3 edit
~ Its light tokens MUST take their values from SLDS 2's global styling hooks (`--slds-g-color-*`, `--slds-g-spacing-*`, `--slds-g-radius-*`, `--slds-g-font-*`) as the design system publishes them for the Cosmos theme{+ (`slds2.theme.cosmos.css` of `@salesforce-ux/design-system-2` 2.264.2)+} — at least the brand blue, the surface and container colours, the borders, the text colours, the error, warning and success colours, the radii and the shadow — and its dark tokens the values SLDS 2 publishes for its dark mode where it publishes them, else a derived dark set that keeps the same roles; each value MUST be recorded as built with the hook it comes [-from.-]{+from, and a value no hook gives (the browser frame's, the terminal's, the map's and the callout's colours, the glyph on an object tile) MUST be recorded as such.+} Text MUST use `"Salesforce Sans"` first with system sans-serif fallbacks; the font is not bundled (ADR-16.C1).
@ C5 edit
~ The pack MUST offer SLDS's components as its own elements over existing roles, at least: `GlobalHeader`, `NavigationBar`, `AppLauncher`, `PageHeader` (record, object-home and related-list variants, with its icon, title, fields and actions), `Card` (header with icon and actions, body, footer), `RecordLayout` and `RecordField` (label over value, read-only and edit), `Highlights` (the compact layout), `Path` (the sales path chevrons with its current and complete stages), `DataTable` (with row selection, sortable headers and row actions), `ListView` (the list view's header, filters and table), `Activity` and `ActivityItem` (the timeline), `Tabs` (default and scoped), `Badge`, `Pill`, `Avatar`, `Button` (neutral, brand, outline-brand, destructive, success; stateful; icon buttons), `ButtonGroup`, `Input`, `Combobox`, `Checkbox`, `Toggle`, `Radio`, `Textarea`, `DatePicker`, `Modal`, `Toast`, `Spinner`, `ProgressBar`, `Tooltip`, `Tree` and `VerticalNavigation`, each with its SLDS name and its [-role.-]{+role; and, as parts of these, `HeaderAction`, `NavigationTab`, `AppTile`, `PageBody`, `ExpandableSection`, `MediaObject`, `RowActions`, `ListViewFilters`, `ScopedTabs`, `VerticalNavigationSection`, `NavigationItem`, `StandardIcon`, `Link`, `ButtonIcon`, `ButtonMenu`, `SearchInput` and `ScopedNotification`.+}
@ C7 edit
~ Icons MUST be SLDS's own (ADR-26.D2): the utility icons, and the standard object icons on their coloured tiles, that the pack maps — at least those the core icon vocabulary names and those its elements and examples use (account, contact, opportunity, lead, case, task, event, home, search, settings, notification, help, add, close, edit, delete, chevrondown, chevronright, filter, refresh, apps) — each copied unchanged from the Salesforce icon set {+(`@salesforce-ux/icons` 10.18.1) +}into [-`shared/packs/slds/icons/`-]{+`shared/packs/slds/icons/utility/` and `icons/standard/`+} and drawn as a CSS mask, coloured and sized by the [-stylesheet;-]{+stylesheet, from the partial `_partials/slds-icons.css`, which `python/tools/gen_slds_icons.py` writes from the files' own bytes; the core names SLDS has no icon for (`battery`, `cellularbars`, `circle`, `square`, `sun`, `moon`, `apple.logo`) MUST keep the shared glyph;+} the folder MUST hold `LICENSE.md` with the CC BY-ND 4.0 attribution (the icon set, Salesforce, Inc., the licence's name and URL, "unmodified"), and a test MUST check that every file there is listed {+in `icons/SOURCES.json` +}with its source path and SHA-256 of the original.{+ Both packages MUST carry `LICENSE.md` with the pack, and the rendered stylesheet MUST carry the attribution (`--mkd-slds-icons-licence`).+}

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -7,5 +7,10 @@
 
-**Licences** (SRC-28#licences, ADR-26). SLDS's code is BSD 3-Clause and its icons CC BY-ND 4.0: the pack
-copies the icons it needs unchanged, with the licence's attribution beside them, and takes the styling hooks'
-values as its token values. A test keeps the copied files byte-identical to the originals.
+**Licences** (SRC-28#licences, ADR-26). The icons are CC BY-ND 4.0 (`License-for-icons.txt` of
+`@salesforce-ux/icons` 10.18.1): the pack copies the ones it needs unchanged, with the licence's attribution beside
+them, and a test keeps the copied files byte-identical to the originals. The token values are the styling hooks'. As
+found while building (#140): BSD 3-Clause covers SLDS 1 (`@salesforce-ux/design-system`); the packages that publish the
+SLDS 2 hooks (`@salesforce-ux/design-system-2`, `@salesforce-ux/design-tokens`) ship Salesforce's Terms of Use
+instead. No file of theirs is copied, only the values are used; whether ADR-26.D2 stands on that is asked on #140.
+
+**The values and their hooks** are listed on the implementation page *Salesforce Lightning (slds)*.
 
```
