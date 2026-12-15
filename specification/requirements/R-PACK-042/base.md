---
id: R-PACK-042
title: Fluent UI React v9 pack
status: active
version: 0.25.0
rev: 0
page: PACK.5
slot: reqs
order: 16
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: 10ee7e1dad2f
---

C1: The pack `fluent-web` MUST imitate Microsoft's Fluent UI React v9, the web form of Fluent 2, with `framework` naming it, `version` "9", and the import modules `FluentWeb`, `FluentUIReact` and `FluentReactComponents` (`FluentUI` stays the `fluent` pack's), listed in the Web group.
C2: Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`.
C3: Its tokens MUST be Fluent UI's web light and web dark themes (neutral, brand and status colours, radii of 2, 4, 6 and 8 points, the six shadows, the type ramp with a 14-point body in the Segoe UI stack), taken from `@fluentui/tokens`; the modifier `.theme(.teams)` on the screen MUST switch to the Teams light or dark theme and its brand ramp. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records.
C4: The pack MUST offer the kit's components under their own names over existing roles, at least: `FluentProvider`, `Button` (primary, outline, subtle, transparent; small, medium, large), `CompoundButton`, `SplitButton`, `MenuButton`, `ToggleButton`, `Toolbar`, `ToolbarButton`, `Input`, `SearchBox`, `Textarea`, `Field`, `Combobox`, `Dropdown`, `Option`, `Checkbox`, `RadioGroup`, `Radio`, `Switch`, `Slider`, `SpinButton`, `DatePicker`, `TagPicker`, `Tag`, `InteractionTag`, `Avatar`, `AvatarGroup`, `Persona`, `PresenceBadge`, `Badge`, `CounterBadge`, `Card`, `CardHeader`, `CardFooter`, `DataGrid`, `Table`, `List`, `Tree`, `TreeItem`, `Accordion`, `AccordionItem`, `TabList`, `Tab`, `Nav`, `NavItem`, `NavDrawer`, `Drawer`, `Breadcrumb`, `Dialog`, `Popover`, `TeachingPopover`, `Menu`, `MenuItem`, `MessageBar`, `Toast`, `Tooltip`, `ProgressBar`, `Spinner`, `Skeleton`, `Divider`, `Link`, `Image`, `Rating`, `Carousel`, and the surfaces `TeamsShell` (the Teams application's rail and title bar), `OfficeShell` (an Office application's ribbon and document) and `TaskPane`; each whose generic sample would show nothing of its job MUST have a `sample`.
C5: The icons the core vocabulary and the pack's examples name MUST be Fluent System Icons (regular and filled), copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
C6: `TeamsShell` and `OfficeShell` MUST draw the application's mark, and the pack MUST declare a `trademarks` notice naming Microsoft, Fluent, Teams, Office and the applications whose marks it draws.
C7: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["fluent-web"]`: `fluent-web-teams-tab` (a project tab inside Teams: the rail, the channel header and tabs, a data grid with presence badges), `fluent-web-office-addin` (a task pane add-in beside a document) and `fluent-web-admin` (an administration page with a navigation drawer, a command toolbar, message bars and a data grid); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style.
C8: Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C9: A control MUST keep Fluent's web forms where they differ from WinUI's (`fluent`): the darker bottom stroke of a focused input as a 2-point brand underline, a selected tab's brand underline, a 32-point medium control; and the conformance corpus MUST hold the case `fluent-web-teams-tab`.
V1: The same `Button`, `Input` and `TabList` in `fluent-web` and their counterparts in `fluent` differ as C9 says.
<!-- file: TC-1.md -->
---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9]
---

1. `FluentWebPackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group directly after `atlassian` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test, light and dark: `fluent-web-teams-tab` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `fluent-web-teams-tab` exists and both variants match it.
<!-- file: TC-2.md -->
---
id: TC-2
title: The pack's examples
verifies: [C7]
---

The gallery's Examples tab for the pack lists `fluent-web-teams-tab`, `fluent-web-office-addin` and `fluent-web-admin` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The pack looks like the original
verifies: [C3, C4, C6, C7, C9]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Fluent UI React's component documentation (https://react.fluentui.dev), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).
<!-- file: prose.md -->
**Requirement.** Fluent UI React v9 pack (F-3.C20, SRC-31).

**Rationale.** Office add-ins and Teams apps are web pages built with Fluent UI React, whose density, radii and themes
differ from WinUI's, which the `fluent` pack draws. It extends `base`, not `fluent`: the component names and nearly all rules
differ.

Built in two issues: the pack with `fluent-web-teams-tab`, then the other examples and the shared ones.
