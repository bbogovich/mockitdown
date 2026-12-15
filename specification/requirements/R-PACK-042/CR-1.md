---
id: R-PACK-042.CR-1
target: R-PACK-042
kind: correction
version: 0.25.16
date: 2026-12-14
issue: 174
summary: "as built (#174): C3 FluentProvider(theme:) too, the teams-* tokens, the kit's shortfalls named, own colours chosen for AA; C4 more of the kit's names, RailItem, ChannelHeader, Page, a Persona's avatar of its own name; C5 the generated partial and SOURCES.json, Fluent's names, presence icons; C6 the marks drawn anew; TC-1 names its tests and V1"
from: 10ee7e1dad2f
to: f09799f87424
---

## Clauses

@ C3 edit
~ Its tokens MUST be Fluent UI's web light and web dark themes (neutral, brand and status colours, radii of 2, 4, 6 and 8 points, the six shadows, the type ramp with a 14-point body in the Segoe UI stack), taken from `@fluentui/tokens`; the modifier `.theme(.teams)` on the screen {+(or `FluentProvider(theme: .teams)`) +}MUST switch to the Teams light or dark [-theme-]{+theme, its brand ramp+} and its [-brand-]{+neutrals,+} [-ramp.-]{+as tokens `teams-*` the stylesheet puts in place of the web ones.+} A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then [-records.-]{+records (Fluent's dark red text on the dark surface, 4.2:1; the away presence's yellow in light and the busy presence's red in dark, below 3:1 though told apart by their icons' shapes); the colours the kit does not set (annotation callouts, a chart's text on its slices, the Office applications' colours) MUST be chosen to keep AA.+}
@ C4 edit
~ The pack MUST offer the kit's components under their own names over existing roles, at least: `FluentProvider`, `Button` (primary, outline, subtle, transparent; small, medium, large), `CompoundButton`, `SplitButton`, `MenuButton`, `ToggleButton`, `Toolbar`, `ToolbarButton`, `Input`, `SearchBox`, `Textarea`, `Field`, `Combobox`, `Dropdown`, `Option`, `Checkbox`, `RadioGroup`, `Radio`, `Switch`, `Slider`, `SpinButton`, `DatePicker`, `TagPicker`, `Tag`, `InteractionTag`, `Avatar`, `AvatarGroup`, `Persona`, `PresenceBadge`, `Badge`, `CounterBadge`, `Card`, `CardHeader`, `CardFooter`, `DataGrid`, `Table`, `List`, `Tree`, `TreeItem`, `Accordion`, `AccordionItem`, `TabList`, `Tab`, `Nav`, `NavItem`, `NavDrawer`, `Drawer`, `Breadcrumb`, `Dialog`, `Popover`, `TeachingPopover`, `Menu`, `MenuItem`, `MessageBar`, `Toast`, `Tooltip`, `ProgressBar`, `Spinner`, `Skeleton`, `Divider`, `Link`, `Image`, `Rating`, `Carousel`, and the surfaces `TeamsShell` (the Teams application's rail and title bar), `OfficeShell` (an Office application's ribbon and document) and `TaskPane`; each whose generic sample would show nothing of its job MUST have a [-`sample`.-]{+`sample`; it MAY add more of the kit's names (`ToolbarDivider`, `TagPickerInput`, `CardPreview`, `NavCategory`, `NavSectionHeader`, `MenuDivider`, `MenuGroupHeader`, `CarouselSlide`, the typography presets `Display` to `Caption2`) and, for the hosts, `RailItem`, `ChannelHeader` and `Page` (the document inside `OfficeShell`); a `Persona` MUST show an avatar of its own name with its `presence:` (the list item role draws `avatar: true` as the initials of the item's title).+}
@ C5 edit
~ The icons the core vocabulary and the pack's examples name MUST be Fluent System Icons (regular and filled), copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the [-stylesheet;-]{+stylesheet, through a partial generated from the files and a record of each file's path in the package and SHA-256; the pack's own names (Fluent's, such as `people_team` or `chat_filled`) MUST resolve to the same files, and a person's presence MUST be drawn by Fluent's presence icons;+} a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
@ C6 edit
~ `TeamsShell` and `OfficeShell` MUST draw the application's [-mark,-]{+mark (Teams; Word, Excel or PowerPoint), drawn anew in the pack's stylesheet,+} and the pack MUST declare a `trademarks` notice naming Microsoft, Fluent, Teams, Office and the applications whose marks it draws.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,6 +3,6 @@
 title: The pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C8, C9]
+verifies: [C1, C2, C3, C4, C5, C6, C8, C9, V1]
 ---
 
-1. `FluentWebPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
+1. `FluentWebPackTests` and `FluentWebIconTests` (`python/tests/test_fluent_web.py`): the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
    and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
@@ -12,3 +12,3 @@
    example site has its page, and the roadmap page no longer lists it.
-3. Browser test, light and dark: `fluent-web-teams-tab` shows the parts its clause names, in the pack's tokens, requests nothing from
-   the network and does not overflow; the conformance case `fluent-web-teams-tab` exists and both variants match it.
+3. Browser test (`typescript/tests/browser/fluent-web.spec.mjs`), light and dark: `fluent-web-teams-tab` shows the parts its clause names, in the pack's tokens, requests nothing from
+   the network and does not overflow; the conformance case `fluent-web-teams-tab` exists and both variants match it. The same file renders `Button`, a focused `Input` and a `TabList` in `fluent-web` and their counterparts (`TextBox`, `SelectorBar`) in `fluent` and finds C9's differences (V1).
```
