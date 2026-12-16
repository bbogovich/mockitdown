---
id: R-PACK-042
title: Fluent UI React v9 pack
status: active
version: 0.25.17
rev: 2
page: PACK.5
slot: reqs
order: 16
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: 46decbc8d879
refs: [ADR-16, R-PACK-018, R-WEB-004]
pins: [specification@0.26.26]
---

C1: The pack `fluent-web` MUST imitate Microsoft's Fluent UI React v9, the web form of Fluent 2, with `framework` naming it, `version` "9", and the import modules `FluentWeb`, `FluentUIReact` and `FluentReactComponents` (`FluentUI` stays the `fluent` pack's), listed in the Web group.
C2: Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`.
C3: Its tokens MUST be Fluent UI's web light and web dark themes (neutral, brand and status colours, radii of 2, 4, 6 and 8 points, the six shadows, the type ramp with a 14-point body in the Segoe UI stack), taken from `@fluentui/tokens`; the modifier `.theme(.teams)` on the screen (or `FluentProvider(theme: .teams)`) MUST switch to the Teams light or dark theme, its brand ramp and its neutrals, as tokens `teams-*` the stylesheet puts in place of the web ones. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records (Fluent's dark red text on the dark surface, 4.2:1; the away presence's yellow in light and the busy presence's red in dark, below 3:1 though told apart by their icons' shapes); the colours the kit does not set (annotation callouts, a chart's text on its slices, the Office applications' colours, and in the shared views the kit has no component for, a calendar's selected day heading and a stat's fall, drawn in the brand's text colour and the palette's red text) MUST be chosen to keep AA.
C4: The pack MUST offer the kit's components under their own names over existing roles, at least: `FluentProvider`, `Button` (primary, outline, subtle, transparent; small, medium, large), `CompoundButton`, `SplitButton`, `MenuButton`, `ToggleButton`, `Toolbar`, `ToolbarButton`, `Input`, `SearchBox`, `Textarea`, `Field`, `Combobox`, `Dropdown`, `Option`, `Checkbox`, `RadioGroup`, `Radio`, `Switch`, `Slider`, `SpinButton`, `DatePicker`, `TagPicker`, `Tag`, `InteractionTag`, `Avatar`, `AvatarGroup`, `Persona`, `PresenceBadge`, `Badge`, `CounterBadge`, `Card`, `CardHeader`, `CardFooter`, `DataGrid`, `Table`, `List`, `Tree`, `TreeItem`, `Accordion`, `AccordionItem`, `TabList`, `Tab`, `Nav`, `NavItem`, `NavDrawer`, `Drawer`, `Breadcrumb`, `Dialog`, `Popover`, `TeachingPopover`, `Menu`, `MenuItem`, `MessageBar`, `Toast`, `Tooltip`, `ProgressBar`, `Spinner`, `Skeleton`, `Divider`, `Link`, `Image`, `Rating`, `Carousel`, and the surfaces `TeamsShell` (the Teams application's rail and title bar), `OfficeShell` (an Office application's ribbon and document) and `TaskPane`; each whose generic sample would show nothing of its job MUST have a `sample`; it MAY add more of the kit's names (`ToolbarDivider`, `TagPickerInput`, `CardPreview`, `NavCategory`, `NavSectionHeader`, `MenuDivider`, `MenuGroupHeader`, `CarouselSlide`, the typography presets `Display` to `Caption2`) and, for the hosts, `RailItem`, `ChannelHeader` and `Page` (the document inside `OfficeShell`); a `Persona` MUST show an avatar of its own name with its `presence:` (the list item role draws `avatar: true` as the initials of the item's title).
C5: The icons the core vocabulary and the pack's examples name MUST be Fluent System Icons (regular and filled), copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet, through a partial generated from the files and a record of each file's path in the package and SHA-256; the pack's own names (Fluent's, such as `people_team` or `chat_filled`) MUST resolve to the same files, and a person's presence MUST be drawn by Fluent's presence icons; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
C6: `TeamsShell` and `OfficeShell` MUST draw the application's mark (Teams; Word, Excel or PowerPoint), drawn anew in the pack's stylesheet, and the pack MUST declare a `trademarks` notice naming Microsoft, Fluent, Teams, Office and the applications whose marks it draws.
C7: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["fluent-web"]`: `fluent-web-teams-tab` (a project tab inside Teams: the rail, the channel header and tabs, a data grid with presence badges), `fluent-web-office-addin` (a task pane add-in beside a document) and `fluent-web-admin` (an administration page with a navigation drawer, a command toolbar, message bars and a data grid); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style.
C8: Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C9: A control MUST keep Fluent's web forms where they differ from WinUI's (`fluent`): the darker bottom stroke of a focused input as a 2-point brand underline, a selected tab's brand underline, a 32-point medium control; and the conformance corpus MUST hold the case `fluent-web-teams-tab`.
V1: The same `Button`, `Input` and `TabList` in `fluent-web` and their counterparts in `fluent` differ as C9 says.
