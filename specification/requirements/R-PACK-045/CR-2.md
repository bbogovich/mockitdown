---
id: R-PACK-045.CR-2
target: R-PACK-045
kind: revision
version: 0.25.23
date: 2026-12-15
issue: 181
summary: "as built (#181): C7 names the form's parts and the core controls drawn as Mantine's, C4 DatePicker and weeks from Monday; TC-2 names its tests"
from: 64fcd5dde226
to: 62af7dc097b5
---

## Clauses

@ C4 edit
~ The pack MUST offer the kit's components under their own names over existing roles, at least: `AppShell`, `AppShellHeader`, `AppShellNavbar`, `AppShellMain`, `Burger`, `NavLink`, `Button` (filled, light, outline, subtle, default, white, transparent, gradient), `ActionIcon`, `CloseButton`, `CopyButton`, `TextInput`, `PasswordInput`, `NumberInput`, `Textarea`, `JsonInput`, `Select`, `MultiSelect`, `Autocomplete`, `TagsInput`, `PillsInput`, `Checkbox`, `Radio`, `Switch`, `Slider`, `RangeSlider`, `SegmentedControl`, `Rating`, `ColorInput`, `FileInput`, `PinInput`, `Chip`, `Fieldset`, `DatePickerInput`, [-`Calendar`,-]{+`DatePicker`, `Calendar` (a month's weeks from Monday),+} `Card`, `Paper`, `Table`, `List`, `Timeline`, `Tabs`, `Accordion`, `Breadcrumbs`, `Pagination`, `Stepper`, `Tree`, `Menu`, `Modal`, `Drawer`, `Popover`, `HoverCard`, `Tooltip`, `Notification`, `Alert`, `Dialog`, `LoadingOverlay`, `Loader`, `Progress`, `RingProgress`, `SemiCircleProgress`, `Skeleton`, `Badge`, `Pill`, `Indicator`, `Avatar`, `ThemeIcon`, `Kbd`, `Code`, `Blockquote`, `Mark`, `Title`, `Text`, `Anchor`, `Divider`, `Spotlight`, `Stack`, `Group`, `SimpleGrid`, `Grid` and `Container`; each whose generic sample would show nothing of its job MUST have a `sample`.
@ C7 edit
~ The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern with `"packs": ["mantine"]`: `mantine-app-shell` (an analytics application in an app shell with nested navigation links, ring progress and a table), `mantine-spotlight` (the same shell with the command palette open over it) and `mantine-form` (an event form with date, {+time, +}tags and switch inputs, [-one-]{+the end date+} in error); application content is invented (ADR-16.C2), the example-site page MUST show the first two, and every shared example MUST render in the pack without a diagnostic, its controls in the kit's [-style.-]{+style: the core's buttons, fields and number steppers (R-EVAL-004.C13) 36 points high, its switches, check boxes, steps and cards drawn as Mantine's.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,4 +6,11 @@
 
-The gallery's Examples tab for the pack lists `mantine-app-shell`, `mantine-spotlight` and `mantine-form` before the shared examples, each rendering without a diagnostic
-and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
-renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
+1. `python/tests/test_mantine.py` `MantinePackTests`: the three own examples in order with their device, chrome and parts,
+   the command palette's shell the app shell's own, nothing fetched; every shared example without a diagnostic, light and
+   dark, each `Stepper` in them a number stepper; a month's weeks from Monday; the example site's page holds the first two.
+2. Browser test `typescript/tests/browser/mantine.spec.mjs`, light and dark, also in a Linux reader's wider fonts
+   (`wide-fonts.mjs`): the Examples tab lists `mantine-app-shell`, `mantine-spotlight` and `mantine-form` before the
+   shared examples, each without a diagnostic and without overflow; the command palette centred over the veiled shell
+   with its groups, the chosen action filled, its shortcuts and foot; the form's dates in a row, the end date alone in
+   error with its message below, its tags and switches; every shared example without a diagnostic, its buttons, fields,
+   switches, check boxes, number steppers, steps and cards in the kit's sizes and corners, "Delete account" red on the
+   default ground; all text of all examples at WCAG 2.2 AA but for the kit's own shortfalls.
--- a/prose.md
+++ b/prose.md
@@ -6 +6,3 @@
 Built in two issues: the pack with `mantine-app-shell`, then the other examples and the shared ones.
+
+Mantine's `Stepper` is a row of steps; the vocabulary's number stepper keeps its drawing in the pack by R-EVAL-004.C13.
```
