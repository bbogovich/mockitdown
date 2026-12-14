---
id: R-PACK-035
title: Atlassian Design System pack
status: active
version: 0.21.0
rev: 0
page: PACK.5
slot: reqs
order: 14
source: [SRC-28]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: 6ca855449bef
refs: [ADR-16, ADR-26, R-PACK-008, R-PACK-013, R-PACK-018, R-REPO-004, R-WEB-004]
---

C1: The pack `atlassian` MUST imitate the Atlassian Design System (ADS) in its current visual refresh — its design tokens, its Atlaskit React components and the refreshed typography and iconography — as Jira and Confluence Cloud show it, with `framework` naming "Atlassian Design System · Atlaskit, design tokens (visual refresh)", `version` naming the refresh, the import modules `Atlassian` and `Atlaskit`, and MUST be listed in the Web group after `slds` (R-PACK-008.C1, C9).
C2: Its default device MUST be `desktop` with chrome `browser`, like the other web kits.
C3: Its light and dark tokens MUST take their values from the colour, elevation, spacing, radius and typography tokens ADS documents for its light and dark themes (`color.background.*`, `color.text.*`, `color.border.*`, `color.icon.*`, `elevation.surface.*`, `space.*`, `radius.*`) — at least the brand and selected blues, the neutral surfaces and their raised and overlay elevations, the text and subtle text, the borders, and the danger, warning, success, discovery and information accents — written as the pack's own tokens (ADR-26.D3), each value recorded as built with the token it comes from. Text MUST use `"Atlassian Sans"` first, then `"Charlie Text"`, then system sans-serif fallbacks; fonts are not bundled (ADR-16.C1).
C4: The page shell MUST be drawn as the refreshed Jira and Confluence draw it: `TopNavigation` (the app switcher, the product logo and name, the search field in the centre, create, notifications, help, settings and the profile avatar) beside or over `SideNavigation` (the space or project header, its sections and items, the current item selected in the selected colour, nested items and an expandable page tree), the content on the default surface.
C5: The pack MUST offer ADS components as its own elements over existing roles, at least: `TopNavigation`, `SideNavigation`, `NavigationItem`, `PageHeader` (breadcrumbs, title, actions), `Breadcrumbs`, `Button` (default, primary, subtle, warning, danger, discovery; icon buttons; split buttons), `ButtonGroup`, `Textfield`, `TextArea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `DatePicker`, `Avatar` and `AvatarGroup`, `Lozenge` (default, success, removed, in progress, new, moved; subtle and bold), `Badge`, `Tag`, `Banner`, `SectionMessage`, `Flag` (the toast), `InlineMessage`, `Modal`, `Popup`, `DropdownMenu`, `Tabs`, `DynamicTable`, `ProgressBar`, `Spinner`, `Tooltip`, `EmptyState`, the Jira board's `Board`, `BoardColumn` and `IssueCard` (summary, issue type icon, key, priority, assignee avatar, story points) and Confluence's `PageTree` and `PageTreeItem`, each with its ADS name and its role.
C6: The pack MUST declare a `sample` (R-PACK-013.C1) for each of its own elements whose generic sample would show nothing of its job, and every element it lists MUST render without a diagnostic.
C7: Icons MUST be the pack's own drawings in ADS's refreshed icon style (16-point grid, rounded strokes), drawn as SVG in the pack's own files (ADR-26.D3): at least those the core icon vocabulary names and those its elements and examples use (the issue types story, task, bug, epic and subtask; the priorities highest to lowest; add, search, notification, help, settings, app switcher, chevrons, more, edit, delete, star, watch, link, attachment, comment, page, space, filter); no file is copied from `@atlaskit/icon` or atlassian.design.
C8: The Atlassian, Jira and Confluence logos MUST be drawn from SVG in the pack's own stylesheet (`--mkd-atlassian-logo`, `--mkd-jira-logo`, `--mkd-confluence-logo`), drawn anew rather than copied from `@atlaskit/logo` (ADR-26.D3), never fetched (ADR-16.D4), shown by `TopNavigation` for its product, and the pack MUST declare the `trademarks` notice "Atlassian, Jira, Confluence and their logos are trademarks of Atlassian Pty Ltd." (R-PACK-008.C11, C13).
C9: Rules the pack shares with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C10: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern of `shared/patterns/` with `"packs": ["atlassian"]`, device `desktop` and chrome `browser`: `atlassian-board` (a Jira-like Scrum board: the top navigation, the project's side navigation, the board's header with sprint, filters and avatars, and columns To do, In progress, In review and Done holding issue cards), `atlassian-page` (a Confluence-like page: the top navigation, the space's side navigation with its page tree, breadcrumbs, the page title, byline, headings, a table, a panel and comments) and `atlassian-issue` (a Jira-like issue view: the issue's key, summary, description and activity beside its details panel of status, assignee, reporter, labels and priority); application content is invented (ADR-16.C2), and the example site's Atlassian page MUST show `atlassian-board` and `atlassian-page`. Every shared example MUST render in `atlassian` without a diagnostic, its controls in ADS's style.
C11: The example site MUST have a page for the pack in the Web section after SLDS, and the reference page and `shared/reference/atlassian.json` MUST be generated (R-PACK-012).
C12: The conformance corpus MUST hold the pack's own-element cases (R-REPO-004.C2) and a case `atlassian-board` rendering that pattern, generated by `python/tools/gen_conformance.py`.
V1: The pack's elements render without a diagnostic, its reference page and gallery entry exist, its board is recognisably Jira in ADS's refreshed colours, no ADS file is copied, and its logos and notice are present.
<!-- file: TC-1.md -->
---
id: TC-1
title: The atlassian pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
---

1. `python/tests/test_web_packs.py` (`AtlassianPackTests`): `atlassian`'s `pack.json` has the `framework`,
   `version` and modules of C1, the device and chrome of C2, the tokens C3 names in light and dark with the
   Atlassian Sans font stack first, every element C5 names with its role, a sample for each element of C6 that
   needs one, and the `trademarks` notice of C8 (C1, C2, C3, C5, C6, C8).
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the
   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group directly after
   `slds` (R-PACK-008.TC-1) and the example site has its page (C6, C9, C11).
3. `AtlassianArtworkTests`: `shared/packs/atlassian/` holds only `pack.json` and `pack.css` (no copied icon or
   logo file), the glyphs and logo masks are SVG written in those files, and each icon C7 names is drawn by the
   pack (C7, C8).
4. The gallery's `atlassian` Examples tab lists `atlassian-board`, `atlassian-page` and `atlassian-issue` before
   the shared examples, each rendering without a diagnostic, and every shared example renders in `atlassian`
   without one; `AtlassianPackTests` checks each example's index entry and the parts it must show (C10).
5. `typescript/tests/browser/web-packs.spec.mjs` (test "TC-1: atlassian …"), light and dark: `atlassian-board`
   shows the top navigation with the Jira logo drawn from the pack's stylesheet and no network request, the
   side navigation with its selected item, four board columns holding issue cards with type icons, keys and
   avatars, on the default surface in the theme's colours; the conformance case `atlassian-board` exists and
   both variants match it (C3, C4, C7, C8, C12).
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The atlassian pack looks like the refreshed Jira and Confluence
verifies: [C3, C4, C5, C7, C10]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and
Examples, light and dark) beside the Atlassian Design System's component documentation
(https://atlassian.design/components) and screenshots of Jira and Confluence Cloud after the visual refresh,
and confirm that the colours, the navigation, the components, the icons and the examples are recognisable;
record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
<!-- file: prose.md -->
**Requirement.** Atlassian Design System pack (F-3.C2, SRC-28).

**Rationale.** The Atlassian Design System is the design language of Jira, Confluence and the other Atlassian
Cloud products, published as design tokens and the Atlaskit React components; its current visual refresh
changes the colours, the typography (Atlassian Sans) and the icons. Mockups of Atlassian apps, and of apps
that sit beside them in a team's tools, need its top and side navigation, the Jira board and issue view and the
Confluence page; those are the pack's examples.

**Licences** (SRC-28#licences, ADR-26). The npm packages declare Apache-2.0, but the Atlassian Design System's
own licence restricts its use to Atlassian add-ons and forbids distribution and derivative works. mockitdown
is not an add-on, so the pack copies no ADS file: its icons and logos are drawn anew, and its token values are
the documented colours and sizes written as the pack's own tokens. Fidelity of the icons is checked by eye
(TC-M1).

**Not in scope.** The legacy (pre-refresh) ADS look, Trello and Bitbucket screens; Atlassian Sans is not
bundled.

Built in two issues: #142 the pack and `atlassian-board` (C1–C9, C11, C12 and C10's first example), #143
`atlassian-page`, `atlassian-issue` and the shared examples checked (the rest of C10).
