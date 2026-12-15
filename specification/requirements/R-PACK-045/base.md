---
id: R-PACK-045
title: Mantine pack
status: active
version: 0.25.0
rev: 0
page: PACK.5
slot: reqs
order: 19
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: 9a49491e3e70
---

C1: The pack `mantine` MUST imitate Mantine 9 (React), with `framework` naming it, `version` "9", and the import modules `Mantine`, `MantineCore` and `MantineReact`, listed in the Web group.
C2: Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`.
C3: Its tokens MUST be Mantine's default theme, taken from `@mantine/core`: the fourteen ten-shade palettes, blue as the primary colour with shade 6 in light and 8 in dark, the radii, shadows, spacing and the system font stack; the modifier `.color(_:)` MUST recolour a component in one of the palettes and `.radius(_:)` MUST set its radius from `xs` to `xl`. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records.
C4: The pack MUST offer the kit's components under their own names over existing roles, at least: `AppShell`, `AppShellHeader`, `AppShellNavbar`, `AppShellMain`, `Burger`, `NavLink`, `Button` (filled, light, outline, subtle, default, white, transparent, gradient), `ActionIcon`, `CloseButton`, `CopyButton`, `TextInput`, `PasswordInput`, `NumberInput`, `Textarea`, `JsonInput`, `Select`, `MultiSelect`, `Autocomplete`, `TagsInput`, `PillsInput`, `Checkbox`, `Radio`, `Switch`, `Slider`, `RangeSlider`, `SegmentedControl`, `Rating`, `ColorInput`, `FileInput`, `PinInput`, `Chip`, `Fieldset`, `DatePickerInput`, `Calendar`, `Card`, `Paper`, `Table`, `List`, `Timeline`, `Tabs`, `Accordion`, `Breadcrumbs`, `Pagination`, `Stepper`, `Tree`, `Menu`, `Modal`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `Notification`, `Alert`, `Dialog`, `LoadingOverlay`, `Loader`, `Progress`, `RingProgress`, `SemiCircleProgress`, `Skeleton`, `Badge`, `Pill`, `Indicator`, `Avatar`, `ThemeIcon`, `Kbd`, `Code`, `Blockquote`, `Mark`, `Title`, `Text`, `Anchor`, `Divider`, `Spotlight`, `Stack`, `Group`, `SimpleGrid`, `Grid` and `Container`; each whose generic sample would show nothing of its job MUST have a `sample`.
C5: The icons the core vocabulary and the pack's examples name MUST be Tabler's, which Mantine's documentation uses, copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
C6: The pack MUST draw no logo of Mantine and no other mark in its elements, so it needs no `trademarks` notice; one is added if that changes (R-PACK-008.C11).
C7: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["mantine"]`: `mantine-app-shell` (an analytics application in an app shell with nested navigation links, ring progress and a table), `mantine-spotlight` (the same shell with the command palette open over it) and `mantine-form` (an event form with date, tags and switch inputs, one in error); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style.
C8: Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C9: A component's variants, sizes and error state MUST be told apart as Mantine does, and the conformance corpus MUST hold the case `mantine-app-shell`.
V1: `Button("Save").variant(.light).color(.grape)` has Mantine's light grape ground with grape text.
<!-- file: TC-1.md -->
---
id: TC-1
title: The pack, automated
verifies: [C1, C2, C3, C4, C5, C6, C8, C9]
---

1. `MantinePackTests`: the pack's `pack.json` has the framework, version, modules, devices, chrome, tokens, elements with their roles
   and samples, and the notice its clauses name; text on each surface and each control's outline have the contrast of
   WCAG 2.2 AA in light and dark where a clause asks it.
2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group directly after `chakra` (R-PACK-008.TC-1), the
   example site has its page, and the roadmap page no longer lists it.
3. Browser test, light and dark: `mantine-app-shell` shows the parts its clause names, in the pack's tokens, requests nothing from
   the network and does not overflow; the conformance case `mantine-app-shell` exists and both variants match it.
<!-- file: TC-2.md -->
---
id: TC-2
title: The pack's examples
verifies: [C7]
---

The gallery's Examples tab for the pack lists `mantine-app-shell`, `mantine-spotlight` and `mantine-form` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
<!-- file: TC-M1.md -->
---
id: TC-M1
title: The pack looks like the original
verifies: [C3, C4, C7, C9]
---

Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
dark) beside Mantine's component documentation (https://mantine.dev), and record any difference on the issue as a finding (fixed in the same issue, or a follow-up bug
citing the clause).
<!-- file: prose.md -->
**Requirement.** Mantine pack (F-3.C20, SRC-31).

**Rationale.** As for `chakra` (R-PACK-044): a popular kit with its own application shell, palettes and component names. The
two are separate packs because neither names nor looks agree.

Built in two issues: the pack with `mantine-app-shell`, then the other examples and the shared ones.
