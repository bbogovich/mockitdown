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
<!-- file: TC-1.md -->
---
id: TC-1
title: The slds pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
---

1. `python/tests/test_web_packs.py` (`SldsPackTests`): `slds`'s `pack.json` has the `framework`, `version` and
   modules of C1, the device and chrome of C2, the tokens C3 names in light and dark with the Salesforce Sans
   font stack first, every element C5 names with its role, a sample for each element of C6 that needs one, and
   the `trademarks` notice of C8 (C1, C2, C3, C5, C6, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the
   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group directly after
   `prime` (R-PACK-008.TC-1) and the example site has its page (C6, C9, C11).
3. `SldsIconTests`: every file in `shared/packs/slds/icons/` is listed in `icons/SOURCES.json` with its path in
   the Salesforce icon set and the SHA-256 of the original, and its own SHA-256 matches; `icons/LICENSE.md`
   names the icon set, Salesforce, Inc., "Creative Commons Attribution-NoDerivatives 4.0" with its URL and
   "unmodified"; each icon the pack maps exists (C7).
4. The gallery's `slds` Examples tab lists `slds-record-page`, `slds-list-view` and `slds-home` before the shared
   examples, each rendering without a diagnostic, and every shared example renders in `slds` without one;
   `SldsPackTests` checks each example's index entry and the parts it must show (C10).
5. `typescript/tests/browser/web-packs.spec.mjs` (test "TC-1: slds …"), light and dark: `slds-record-page`
   shows the global header with the logo drawn from the pack's stylesheet and no network request, the
   navigation bar with the current tab underlined in the brand colour, the page header, the Path with its
   current stage, and cards on the Cosmos background; icons are masks of the pack's files; the conformance case
   `slds-record-page` exists and both variants match it (C3, C4, C7, C8, C12).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The slds pack looks like Lightning Experience in SLDS 2
verifies: [C3, C4, C5, C10]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside SLDS 2's component documentation (https://www.lightningdesignsystem.com/)
and screenshots of Lightning Experience in the Cosmos theme, and confirm that the colours, the page shell,
the components and the examples are recognisable; record any difference in the issue as a finding (fixed in
the same issue, or a follow-up bug citing the clause).
<!-- file: prose.md -->
**Requirement.** Salesforce Lightning Design System 2 pack (F-3.C2, SRC-28).

**Rationale.** SLDS is the design system of Salesforce's Lightning Experience; SLDS 2, with its Cosmos theme,
moves its styling to global styling hooks (`--slds-g-*` CSS custom properties), which map one for one onto a
pack's tokens. Mockups of Salesforce applications and of apps built on the platform need its page shell
(global header and navigation bar), its record pages and its list views; those are the pack's examples.

**Licences** (SRC-28#licences, ADR-26). SLDS's code is BSD 3-Clause and its icons CC BY-ND 4.0: the pack
copies the icons it needs unchanged, with the licence's attribution beside them, and takes the styling hooks'
values as its token values. A test keeps the copied files byte-identical to the originals.

**Not in scope.** The Salesforce mobile app's own screens beyond its frame, Experience Cloud themes and the
older SLDS 1 (Salesforce Lightning) look; Salesforce Sans is not bundled.

Built in two issues: #140 the pack and `slds-record-page` (C1–C9, C11, C12 and C10's first example), #141
`slds-list-view`, `slds-home` and the shared examples checked (the rest of C10).
