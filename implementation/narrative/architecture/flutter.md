---
title: Flutter (flutter)
impl_version: 0.3.204
status: draft
updated: 2026-12-16
page_id: IMPL.FLUTTER
---

# Flutter — `shared/packs/flutter/`

Implements **R-PACK-046** (#182) over [the packs](packs.md) (A-PACK-2): Flutter's Material 3 and Cupertino widgets under
their own names. The pack is thin. It extends `android` (Jetpack Compose draws the same Material 3) and shares the iOS
controls with `swiftui`, so it adds names, a colour scheme and the rules for what Flutter draws differently.

## Files

| File | What |
|---|---|
| `shared/packs/flutter/pack.json` | 79 elements over existing roles with samples, the tokens (below), `sizes` and `chrome` for `phone-ios`, Material and Cupertino icon names in `icons`, the `trademarks` notice |
| `shared/packs/flutter/pack.css` | first the Material widgets' differences, then the Cupertino widgets; no colour of its own |
| `shared/packs/_partials/cupertino.css` | the iOS switch, segmented control, activity indicator and wheel, moved out of `swiftui/pack.css`; included by `swiftui` and `flutter` |
| `shared/patterns/flutter-counter.mockitdown`, `flutter-material.mockitdown`, `flutter-cupertino.mockitdown` | a lap counter, a podcast app, a reminders app at `phone-ios` (also the conformance case `flutter-cupertino`) |
| `python/examples/site/docs/packs/flutter.md` | the example site's page with the last two |

## Two device forms, one look (C2)

`phone` is android's own form; `phone-ios` (393 × 852) has chrome `ios`. Nothing in the stylesheet swaps a widget by the
form: a `Switch` is Material's and a `CupertinoSwitch` is iOS's on both. Only an `AppBar`'s title moves, to the middle on
`phone-ios` beside fewer than two actions, as Flutter's `AppBar` does; `centerTitle:` decides it on either form. The
system bars take the colour of the bar they touch.

## The shared partial (C5, R-PACK-018.C9)

```mermaid
flowchart LR
  P["_partials/cupertino.css"] --> S["swiftui · catalyst<br/>every switch, segmented control, spinner, wheel"]
  P --> F["flutter<br/>only [data-el^=Cupertino]"]
  A["android/pack.css"] -->|extends| F
```

A `flutter` figure carries the class `mkd-pack-android` too. Each rule of the partial tests for that class in `:where()`,
which adds no weight: without it the rule draws every such control, within it only an element named `Cupertino…`. The
partial reads the tokens `switch-on`, `switch-off`, `fill-3`, `segment-sel`, `fg`, `fg-2` and `fg-3`, and
`--ios-segment-radius` for the segments' corners (a capsule unless set; Flutter's are 9 points). Every element of
`swiftui` and `catalyst` has the same computed style as before the move.

Where a Cupertino rule must outweigh one of android's, its selector starts `.mkd-pack-flutter .mkd-frame`.

## Tokens (C3)

| Tokens | Value |
|---|---|
| `primary` … `outline-variant`, `surface*`, `inverse-*` and the core tokens over them | the scheme `ColorScheme.fromSeed(seedColor: Colors.deepPurple)` gives, light and dark; a token equal to android's is not repeated |
| `switch-on`, `switch-off`, `fill-3`, `segment-sel` | iOS's values, for the partial |
| `ios-*` | `CupertinoColors` and the Cupertino widgets' own colours, light and dark; an element named `Cupertino…` puts them in place of `fg`, `fg-2`, `fg-3` and the named colours |

**Where Flutter's Cupertino widgets fall short of AA**, kept as they are and left out of the tests by name: the blue and
red button labels, white on the blue button, an unselected tab's label (`#999999`, 2.71:1), placeholders, a wheel's
neighbours, a list tile's detail and subtitle (3.44:1), an action sheet's title and message, and a destructive action of
a context menu. Everything else in the element samples is at AA; the inks for text in named colours come from `android`
([Readable text and sheets](packs-systems.md#readable-text-and-sheets-r-pack-008c44-187-201)), and `Cupertino…` widgets do not take them (#201).

## What differs from Compose

| Part | Flutter |
|---|---|
| Layout | `Row` and `Column` take `mainAxisAlignment` and `crossAxisAlignment`; `Expanded` fills; `Stack` layers with `Alignment`; `Container` and `AppBar` take a colour role with its on-colour |
| `AppBar` | 56 points (Compose's 64) |
| `BottomNavigationBar` | the Material 2 bar: 56 points, raised, the selected item in primary at 14 points, no pill |
| `SwitchListTile`, `CheckboxListTile`, `RadioListTile` | a 56-point row with the control at the end (the radio first) |
| `ExpansionTile` | lines and a primary title only while open |
| `DataTable` | no frame, a 56-point heading row, 48-point rows |
| Switch, slider, progress | the thumb without a check mark, a 4-point track and a round 20-point thumb, a bar without gap or stop |
| Text fields | an underline without a fill |
| `Stepper` | 24-point circles |
| `SnackBar`, `MaterialBanner`, `SimpleDialog`, `Drawer` | full width at the foot unless floating; a low surface with its actions below; rows without buttons; 304 points |

**Kept apart from Flutter on purpose**: a coming step's circle is drawn in the on-surface variant, since Flutter's 38 %
is unreadable. An alert's buttons are text buttons. The outlined button for a label with a colour of its own and the
24-point sides of a sheet come from `android` ([Packs](packs-systems.md), R-PACK-008.C44). A `BottomSheet` always
shows its drag handle (Flutter's only with `showDragHandle: true`), since the gallery's tests ask every sheet for one.

**Names the core has too** (`Stepper`, `Card`, `Row`, `TextField`, `AppBar`): the shared examples write them the core's
way. A `Stepper` with a value and no steps is the number stepper (R-EVAL-004.C13).

## Roadmap page (C8)

`python/examples/site/docs/roadmap.md` has no candidate left. It says so, tells how a site adds a pack through
`pack_paths`, and keeps the links to the three hidden packs.

## Tests

IT-99 (`python/tests/test_flutter.py`, `typescript/tests/browser/flutter.spec.mjs`), described in
[Testing](../testing.md).

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.175 | 2026-12-15 | Page written: the flutter pack, its two forms, the shared Cupertino partial, tokens, differences from Compose, the roadmap page (#182) |
| 0.3.179 | 2026-12-15 | The outlined coloured button, the sheet's sides, `fg-3` and green now come from `android` (#187) |
| 0.3.203 | 2026-12-16 | `ink-purple`, `on-chart-1` and `on-chart-4` of the seed scheme; the other inks from `android` (#201) |
| 0.3.204 | 2026-12-16 | `CupertinoActivityIndicator` of the variant `circular` shows its spokes (the shared partial, #213) |
