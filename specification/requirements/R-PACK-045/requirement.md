---
id: R-PACK-045
title: Mantine pack
status: active
version: 0.25.23
rev: 2
page: PACK.5
slot: reqs
order: 19
source: [SRC-31]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-16, ADR-26]
requires: [R-PACK-008, R-PACK-013, R-PACK-018]
hash: 62af7dc097b5
refs: [ADR-16, R-EVAL-004, R-PACK-008, R-PACK-018, R-WEB-004]
pins: [specification@0.26.26]
---

C1: The pack `mantine` MUST imitate Mantine 9 (React), with `framework` naming it, `version` "9", and the import modules `Mantine`, `MantineCore` and `MantineReact`, listed in the Web group.
C2: Its default device MUST be `desktop` with chrome `browser`; `phone` MUST use chrome `ios`.
C3: Its tokens MUST be Mantine's default theme, taken from `@mantine/core`: the fourteen ten-shade palettes, blue as the primary colour with shade 6 in light and 8 in dark, the radii, shadows, spacing and the system font stack; the modifier `.color(_:)` MUST recolour a component in one of the palettes and `.radius(_:)` MUST set its radius from `xs` to `xl`. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records.
C4: The pack MUST offer the kit's components under their own names over existing roles, at least: `AppShell`, `AppShellHeader`, `AppShellNavbar`, `AppShellMain`, `Burger`, `NavLink`, `Button` (filled, light, outline, subtle, default, white, transparent, gradient), `ActionIcon`, `CloseButton`, `CopyButton`, `TextInput`, `PasswordInput`, `NumberInput`, `Textarea`, `JsonInput`, `Select`, `MultiSelect`, `Autocomplete`, `TagsInput`, `PillsInput`, `Checkbox`, `Radio`, `Switch`, `Slider`, `RangeSlider`, `SegmentedControl`, `Rating`, `ColorInput`, `FileInput`, `PinInput`, `Chip`, `Fieldset`, `DatePickerInput`, `DatePicker`, `Calendar` (a month's weeks from Monday), `Card`, `Paper`, `Table`, `List`, `Timeline`, `Tabs`, `Accordion`, `Breadcrumbs`, `Pagination`, `Stepper`, `Tree`, `Menu`, `Modal`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `Notification`, `Alert`, `Dialog`, `LoadingOverlay`, `Loader`, `Progress`, `RingProgress`, `SemiCircleProgress`, `Skeleton`, `Badge`, `Pill`, `Indicator`, `Avatar`, `ThemeIcon`, `Kbd`, `Code`, `Blockquote`, `Mark`, `Title`, `Text`, `Anchor`, `Divider`, `Spotlight`, `Stack`, `Group`, `SimpleGrid`, `Grid` and `Container`; each whose generic sample would show nothing of its job MUST have a `sample`.
C5: The icons the core vocabulary and the pack's examples name MUST be Tabler's, which Mantine's documentation uses, copied unchanged from its package under its licence (MIT, SRC-31#licences) and drawn as masks coloured by the stylesheet; a core name the set has no icon for MUST keep the shared glyph. The copied files MUST keep their licence text beside them, both packages MUST carry it, and nothing MUST be fetched at run time (ADR-16.D4).
C6: The pack MUST draw no logo of Mantine and no other mark in its elements, so it needs no `trademarks` notice; one is added if that changes (R-PACK-008.C11).
C7: The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["mantine"]`: `mantine-app-shell` (an analytics application in an app shell with nested navigation links, ring progress and a table), `mantine-spotlight` (the same shell with the command palette open over it) and `mantine-form` (an event form with date, time, tags and switch inputs, the end date in error); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's style: the core's buttons, fields and number steppers (R-EVAL-004.C13) 36 points high, its switches, check boxes, steps and cards drawn as Mantine's.
C8: Rules shared with another pack's stylesheet MUST come from a stylesheet partial (R-PACK-018.C9).
C9: A component's variants, sizes and error state MUST be told apart as Mantine does, and the conformance corpus MUST hold the case `mantine-app-shell`.
V1: `Button("Save").variant(.light).color(.grape)` has Mantine's light grape ground with grape text.
