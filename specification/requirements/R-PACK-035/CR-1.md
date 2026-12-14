---
id: R-PACK-035.CR-1
target: R-PACK-035
kind: revision
version: 0.23.14
date: 2026-12-14
issue: 142
summary: "as built (#142): the sources of the token values and the pack's own choices, the top navigation's parts and the phone layout, the part elements, strokes with square ends, the card marks as masks of the glyphs"
from: 6ca855449bef
to: 511f46fd944b
---

## Clauses

@ C2 replace
- Its default device MUST be `desktop` with chrome `browser`, like the other web kits.
+ Its default device MUST be `desktop` with chrome `browser`, like the other web kits; on a `phone` (chrome `ios`) `TopNavigation` MUST keep its toggle, logo, search, create, notifications and avatar, `SideNavigation` inside a `PageLayout` MUST be hidden (it is behind the toggle), and a board column MUST keep a fixed width.
@ C3 edit
~ Its light and dark tokens MUST take their values from the colour, elevation, spacing, radius and typography tokens ADS documents for its light and dark themes (`color.background.*`, `color.text.*`, `color.border.*`, `color.icon.*`, `elevation.surface.*`, `space.*`, `radius.*`) — at least the brand and selected blues, the neutral surfaces and their raised and overlay elevations, the text and subtle text, the borders, and the danger, warning, success, discovery and information accents — written as the pack's own tokens (ADR-26.D3), each value recorded as built with the token {+and the documentation page +}it comes [-from.-]{+from; a value ADS's public pages do not give (the numbers of its font weights, the callout's, note's, terminal's and map's colours, the 11-point caption, the button height read off the documentation's own examples) MUST be recorded as the pack's choice. No ADS package or token file is read (ADR-26.D3).+} Text MUST use `"Atlassian Sans"` first, then `"Charlie Text"`, then system sans-serif fallbacks; fonts are not bundled (ADR-16.C1).
@ C4 edit
~ The page shell MUST be drawn as the refreshed Jira and Confluence draw it: `TopNavigation` (the {+side navigation's toggle, the +}app switcher, the product logo and name, the search field in the [-centre,-]{+centre+} [-create,-]{+with the primary create button beside it, then+} notifications, help, settings and the profile avatar) beside or over `SideNavigation` (the space or project header, its sections and items, the current item selected in the selected colour, nested items and an expandable page tree), the content on the default surface.
@ C5 edit
~ The pack MUST offer ADS components as its own elements over existing roles, at least: `TopNavigation`, `SideNavigation`, `NavigationItem`, `PageHeader` (breadcrumbs, title, actions), `Breadcrumbs`, `Button` (default, primary, subtle, warning, danger, discovery; icon buttons; split buttons), `ButtonGroup`, `Textfield`, `TextArea`, `Select`, `Checkbox`, `Radio`, `Toggle`, `DatePicker`, `Avatar` and `AvatarGroup`, `Lozenge` (default, success, removed, in progress, new, moved; subtle and bold), `Badge`, `Tag`, `Banner`, `SectionMessage`, `Flag` (the toast), `InlineMessage`, `Modal`, `Popup`, `DropdownMenu`, `Tabs`, `DynamicTable`, `ProgressBar`, `Spinner`, `Tooltip`, `EmptyState`, the Jira board's `Board`, `BoardColumn` and `IssueCard` (summary, issue type icon, key, priority, assignee avatar, story points) and Confluence's `PageTree` and `PageTreeItem`, each with its ADS name and its [-role.-]{+role; and, as parts of these, `EndItem`, `PageLayout`, `Main`, `NavigationSection`, `IconButton`, `SplitButton`, `SearchField`, `DropdownItem` and `Link`.+}
@ C7 edit
~ Icons MUST be the pack's own drawings in ADS's refreshed icon style (16-point grid, {+1.5-point strokes with +}rounded [-strokes),-]{+joins and square ends, as ADS's iconography guidance describes them),+} drawn as SVG in the pack's own files (ADR-26.D3): at least those the core icon vocabulary names and those its elements and examples use (the issue types story, task, bug, epic and subtask; the priorities highest to lowest; add, search, notification, help, settings, app switcher, chevrons, more, edit, delete, star, watch, link, attachment, comment, page, space, filter); {+`apple.logo` MUST keep the shared glyph; an `IssueCard` MUST draw its type's and priority's marks as CSS masks of the same drawings as the glyphs of those names; +}no file is copied from `@atlaskit/icon` or atlassian.design.

## Files

(none)
