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
