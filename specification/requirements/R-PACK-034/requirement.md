---
id: R-PACK-034
title: Salesforce Lightning Design System 2 pack
status: active
version: 0.21.0
rev: 0
page: PACK.5
slot: reqs
order: 13
source: [SRC-28]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: aa85430cd149
refs: [ADR-16, ADR-26, R-PACK-008, R-PACK-013, R-PACK-018, R-REPO-004, R-WEB-004]
---

C1: The pack `slds` MUST imitate the Salesforce Lightning Design System 2 (SLDS 2) with its Cosmos theme, as Lightning Experience shows it, with `framework` naming "Salesforce Lightning Design System 2 · Cosmos theme, global styling hooks", `version` "2", the import modules `SLDS` and `Lightning`, and MUST be listed in the Web group after `prime` (R-PACK-008.C1, C9).
C2: Its default device MUST be `desktop` with chrome `browser`, like the other web kits, and `phone` MUST show the Salesforce mobile app's frame.
C3: Its light tokens MUST take their values from SLDS 2's global styling hooks (`--slds-g-color-*`, `--slds-g-spacing-*`, `--slds-g-radius-*`, `--slds-g-font-*`) as the design system publishes them for the Cosmos theme — at least the brand blue, the surface and container colours, the borders, the text colours, the error, warning and success colours, the radii and the shadow — and its dark tokens the values SLDS 2 publishes for its dark mode where it publishes them, else a derived dark set that keeps the same roles; each value MUST be recorded as built with the hook it comes from. Text MUST use `"Salesforce Sans"` first with system sans-serif fallbacks; the font is not bundled (ADR-16.C1).
C4: The page shell MUST be drawn as Lightning Experience draws it: `GlobalHeader` (the logo at the left, the global search in the centre, the favourites, help, setup, notifications and user avatar at the right) over `NavigationBar` (the App Launcher's waffle, the app's name and its tabs, the current tab underlined in the brand colour); a page sits on the Cosmos background below them.
C5: The pack MUST offer SLDS's components as its own elements over existing roles, at least: `GlobalHeader`, `NavigationBar`, `AppLauncher`, `PageHeader` (record, object-home and related-list variants, with its icon, title, fields and actions), `Card` (header with icon and actions, body, footer), `RecordLayout` and `RecordField` (label over value, read-only and edit), `Highlights` (the compact layout), `Path` (the sales path chevrons with its current and complete stages), `DataTable` (with row selection, sortable headers and row actions), `ListView` (the list view's header, filters and table), `Activity` and `ActivityItem` (the timeline), `Tabs` (default and scoped), `Badge`, `Pill`, `Avatar`, `Button` (neutral, brand, outline-brand, destructive, success; stateful; icon buttons), `ButtonGroup`, `Input`, `Combobox`, `Checkbox`, `Toggle`, `Radio`, `Textarea`, `DatePicker`, `Modal`, `Toast`, `Spinner`, `ProgressBar`, `Tooltip`, `Tree` and `VerticalNavigation`, each with its SLDS name and its role.
C6: The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and every element it lists MUST render without a diagnostic.
C7: Icons MUST be SLDS's own (ADR-26.D2): the utility icons, and the standard object icons on their coloured tiles, that the pack maps — at least those the core icon vocabulary names and those its elements and examples use (account, contact, opportunity, lead, case, task, event, home, search, settings, notification, help, add, close, edit, delete, chevrondown, chevronright, filter, refresh, apps) — each copied unchanged from the Salesforce icon set into `shared/packs/slds/icons/` and drawn as a CSS mask, coloured and sized by the stylesheet; the folder MUST hold `LICENSE.md` with the CC BY-ND 4.0 attribution (the icon set, Salesforce, Inc., the licence's name and URL, "unmodified"), and a test MUST check that every file there is listed with its source path and SHA-256 of the original.
C8: The Salesforce cloud logo MUST be drawn from SVG in the pack's own stylesheet (`--mkd-salesforce-logo`), never fetched (ADR-16.D4), at the left of `GlobalHeader`, and the pack MUST declare the `trademarks` notice "Salesforce, the Salesforce logo, Lightning and Salesforce Lightning Design System are trademarks of Salesforce, Inc." (R-PACK-008.C11, C13).
C9: Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C10: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern of `shared/patterns/` with `"packs": ["slds"]`, device `desktop` and chrome `browser`: `slds-record-page` (an Opportunity record page: the global header and navigation bar, the record's page header with its Highlights fields and actions, the Path, a Details card beside an Activity timeline and related-list cards), `slds-list-view` (an Accounts list view: its page header with the list view switcher, filters and actions over a data table with selection and row actions) and `slds-home` (a Lightning app home page with cards: a chart placeholder, a task list and recent records); application content is invented (ADR-16.C2), and the example site's SLDS page MUST show `slds-record-page` and `slds-list-view`. Every shared example MUST render in `slds` without a diagnostic, its controls in SLDS's style.
C11: The example site MUST have a page for the pack in the Web section after PrimeVue, and the reference page and `shared/reference/slds.json` MUST be generated (R-PACK-012).
C12: The conformance corpus MUST hold the pack's own-element cases (R-REPO-004.C2) and a case `slds-record-page` rendering that pattern, generated by `python/tools/gen_conformance.py`.
V1: The pack's elements render without a diagnostic, its reference page and gallery entry exist, its record page is recognisably Lightning Experience in SLDS 2's Cosmos colours, its icons are SLDS's unmodified files with their attribution, and its logo and notice are present.
