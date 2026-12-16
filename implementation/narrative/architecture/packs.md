---
title: Packs
impl_version: 0.3.204
status: draft
updated: 2026-12-16
page_id: IMPL.PACKS
---

# Packs

Realizes **A-PACK-1** (registry) and **A-PACK-2** (built-in packs); requirements R-PACK-001 –
R-PACK-009, R-PACK-014, R-PACK-015, R-PACK-018 (C8 here, the rest in the builds), R-PACK-031 (the pack
data and stylesheets; the renderer's part is in [Rendering](render.md)), R-DEV-009, R-DEV-010 and R-DEV-011 (the watch, visionOS and tvOS forms).

## `PackRegistry` — `packs/__init__.py`

- `PackRegistry(extra_dirs)` searches `extra_dirs` then `BUILTIN_DIR` (the `packs/` package
  directory). `registry(extra_dirs)` is an `lru_cache`d factory so the fence, the extension and the
  CLI share one registry per set of directories.
- `get(id)` loads `pack.json`, loads the parent first (default `base`), merges `elements`,
  `modifiers`, `chrome`, `sizes`, `icons` and per-mode `tokens` over the parent's, records
  `own_elements`, and caches the `Pack` (M-PACK-1). `_element` builds each `ElementDef` (M-PACK-2)
  and rejects a missing `role`.
- A pack found in an `extra_dirs` (`pack_paths`) directory whose `pack.css` holds `@import` outside a
  comment is refused before its `pack.json` is read (`_refuse_import`, R-PACK-018.C8): partials are
  resolved only when a built-in pack is copied. TypeScript's `registerPack` refuses the same way.
- `ids()` lists pack directories; `for_module(name)` builds a lower-cased module index on first use.
- `Pack.lineage()` (root first), `Pack.font(name)` (alias lookup up the lineage),
  `Pack.chrome_for(device)`, `Pack.css_text()`.

## Built-in packs — `packs/<id>/`

| Directory | Contents |
|---|---|
| `base/` | the core vocabulary (90 elements), base tokens, generic modifier maps, the structural CSS of every role (`pack.css`, ~650 lines) |
| `swiftui/`, `fluent/`, `mui/`, `angular-material/`, `sapui5/`, `bootstrap/`, `shadcn/` | framework packs (R-PACK-008), each `extends` base |

The packs are written only in `shared/packs/<id>/` (R-REPO-002.C1). The Python build copies them
into `python/src/mockitdown/packs/<id>/`, where `BUILTIN_DIR` finds them, and ships them as package
data (`python/pyproject.toml` `[tool.setuptools.package-data]`: `packs/*/pack.json`,
`packs/*/pack.css`). Edit `shared/`, then reinstall or run `python/tools/sync_shared.py`. A built-in
`pack.css` may include stylesheet partials from `shared/packs/_partials/`; its package copy has them
resolved (see [Repository layout and shared assets](../repository.md#stylesheet-partials-r-pack-018)).

## The SwiftUI stylesheet — `shared/packs/swiftui/pack.css` and `_partials/swiftui-*.css` (R-PACK-018, #208)

`swiftui/pack.css` was one file of 2182 lines; its rules are now ten partials of this pack's alone, included
after the three it shares (`apple-system`, `cupertino`, `mac-desktop`). The file keeps its header comment and its
thirteen `@import` lines and nothing else. At the split a built copy kept its bytes, in both packages.

| Partial | Lines | Holds |
|---|---|---|
| `swiftui-core.css` | 444 | metrics, frame and device chrome, text, buttons, slider, stepper, progress, gauge, charts, fields, DatePicker, the navigation bar |
| `swiftui-containers.css` | 641 | lists, NavigationSplitView, TabView, containers, presentations, media placeholders |
| `swiftui-mac.css` | 328 | the macOS block (desktop and wide frames): sidebar, lists, Form, controls, Table, menus, cards, toolbar |
| `swiftui-controls.css` | 296 | greedy-view layout and the control styles of R-PACK-014 |
| `swiftui-mac-chrome.css` | 125 | the macOS 26 window and its unified toolbar, the floating sidebars, the windowed iPad app (R-DEV-010) |
| `swiftui-mac-windows.css` | 237 | macOS: push buttons, check boxes, form rows, sheets, tabs, alerts, dates, radio buttons and the smaller controls, the Table's disclosure and sorting, `Settings`, `UtilityWindow` and the file panels (R-PACK-048) |
| `swiftui-mac-controls.css` | 169 | macOS: the ground of grouped forms, GroupBox, the month and the clock, labels beside controls, gauges, progress, tips, chips and the strip of tabs (R-PACK-048.C18, #215) |
| `swiftui-watch.css` | 135 | watchOS (R-DEV-011.C5) |
| `swiftui-watch-controls.css` | 165 | watchOS: the app's controls, presentations, Now Playing and notifications (R-PACK-048.C4, R-DEV-011.C33 to C39) |
| `swiftui-vision-tv.css` | 218 | visionOS and tvOS (R-DEV-011.C6, C7) |

An include may only stand among the comments and blank lines at the top of a `pack.css` (both builds refuse
one after the first rule, R-PACK-018.C2), so the partials cannot stand where their rules stood among rules kept in
`pack.css`. They are in the order the rules had, and `pack.css` holds none of its own: macOS rules that stood
between general rules (`swiftui-mac.css`, then `swiftui-controls.css`, then `swiftui-mac-chrome.css`) stay in
that order, and `swiftui-mac-windows.css`, then `swiftui-mac-controls.css`, follow them to outweigh all three. A rule added to a partial is placed by its file, so a
rule meant to outweigh another of equal weight goes in the later file. A comment cannot be added to `pack.css`
below its header either, as it would be copied into the built file. Each partial's selectors start with `.mkd-scope`,
which the builds write as `.mkd-pack-swiftui`; `catalyst` extends `swiftui` at run time and reads the built file, so
it is unaffected. The tests that read `swiftui`'s rules as text (`test_swiftui_chrome`, `_forms`, `_presentations`,
`test_catalyst`) read them through `tests/swiftui_css.py`, which puts the pack's own partials in place of their lines.

## SwiftUI control styles — `shared/packs/_partials/swiftui-controls.css` (R-PACK-014)

The control styles block of the SwiftUI stylesheet styles each control style of R-PACK-014 by `data-el` and
`data-variant` (one sub-block per element, after the general rules so it takes precedence); the
`base` `pack.css` holds the structural rules of the parts it needs (`.mkd-wheel`, the gauge bounds and
marker, the date picker stepper, the control group menu button) so the markup renders in every pack.
`pack.json` sets the defaults the clauses name — `Gauge` `.automatic`, `ControlGroup` and
`DatePicker` `.automatic` — maps `.tag(…)` to the `tag` attribute (C11), gives `ControlGroup` a
`label` parameter and declares the samples (a `Gauge` with bounds, a `List(selection:)`).

| Element | Styles drawn by CSS | Markup from the renderer |
|---|---|---|
| ControlGroup | joined glass capsule; icon-only capsule (labels hidden); palette of borderless circles | `.compactMenu`/`.menu`: `.mkd-toolbar__menu` (label and icon, or the ellipsis; chevron for `.menu`) |
| DatePicker | grey capsules; graphical calendar with filled accent selection, columns ≥ 38 pt; wheel band | date/time capsules, `.mkd-wheel` columns, `11/23/2026, 9:41 AM` field, `.mkd-datepicker__stepper` |
| Form | inset grouped (existing); `.columns`: a subgrid of trailing labels and leading controls, toggles as checkboxes, a filled text field labelled by `attr(aria-label)` | `aria-label` on a filled `TextField` |
| Gauge | linear grid (label/value, min/track/max); `.linearCapacity`, `.accessoryLinearCapacity` heights; `.accessoryLinear` gradient track and dot | open 240° arc (`data-open`), `.mkd-progress__marker`, `__min`/`__max` |
| List | grouped hairlines; inset on `surface-2`; plain separators; sidebar source list (accent selection, macOS translucent with tinted selection); bordered box with alternating rows | `data-selected` on the selected row's wrapper |
| Picker | label leading and accent value with up-down chevron; inline rows with checkmark; macOS radio group; palette highlight | `.mkd-wheel` (role `wheel`), palette through `r_segmented`, first option by default, tagged options |
| Toggle, Button | 51 × 31 switch, tinted button, checkbox; translucent glass capsules with a light edge | — |
| ColorPicker (C18) | `::after` of the value: a ring of colours round the colour chosen, on a Mac a capsule of it; both read `--mkd-well` and fall back to the accent | `r_labeled` writes `--mkd-well` when `selection:` resolves to a colour |
| ProgressView without a value (C19) | `cupertino.css`: the spokes on `__track`, or in the style `.circular` on `__ring`, whose own svg is hidden; a column, so the label stands under it | — |
| PointMark (C20) | — | `kind: scatter` in `pack.json` |

**A button in a form** (C17). The rows of a form stretch their `Button`, which is right on iOS and iPadOS. For the
`desktop` and `wide` frames one rule beside the macOS controls sets `align-self: flex-start; justify-self: start` on it
(a grouped row is a flex column, a columns row a subgrid), except on a filled one (`data-fill` with `x`), and one in the
columns block puts it in column 2, the controls column. A section's body there has the form's `column-gap` of 8 points:
with the 0 of other forms the subgrid began its second column 4 points early, for check boxes too. `catalyst` takes all
of this in its Mac idiom, whose frame is always `desktop`.

**A card too narrow for its control or title** (C15, C16). `--sw-card-spill`, set on `.mkd-card` (14 points, 10 on
`desktop` and `wide`, the card's padding less 2), is how far a `Stepper` in the card's body and the card's title may
reach into the padding: both are `width: min-content; min-width: 100%; max-width: calc(100% + var(--sw-card-spill))`, so
only a word that does not fit the column makes them wider than it, and a label or title of several words wraps first.
Past that the title ends in an ellipsis, and the stepper's two spaces shrink from 10 points to 3: they are `::before`
and `::after` (with `order`), since a flex `gap` cannot shrink, and the label's `flex-shrink: 10000` makes it wrap before
they do. The iPad example no longer needs any of this: its Nutrition card is 180 points wide, so that the Ingredients
card beside it has room for the Servings stepper (#183); the browser test draws the stepper in a 210-point card instead.

## SwiftUI presentations and navigation — `shared/packs/_partials/swiftui-{core,containers,mac}.css` (R-PACK-015)

The presentation and navigation blocks of the SwiftUI `pack.css` draw:

| Element | CSS |
|---|---|
| Alert | glass card 300 wide, `--mkd-radius-alert` (34 px, a pack token), bold centred title and message; actions as 48-pixel grey capsules, side by side for two (cancel first), stacked for three or more (cancel last); destructive red, prominent accent. A text field among the actions (C12) has `order: -2` and the whole row of the wrapping flex box, and the rule that stacks three counts `:nth-child(3 of :not(.mkd-textfield))`; on a watch `swiftui-watch-controls.css` keeps one column |
| ConfirmationDialog | phone: the header, message and rows as one glass panel (28-pixel corners, hairline rows), the cancel action as its own glass capsule below; with `ipados` or `macos` chrome the alert selector applies (`:is(.mkd-dialog[data-variant="alert"], .mkd-frame:is([data-chrome="macos"], [data-chrome="ipados"]) .mkd-dialog[data-variant="action-sheet"])`) and the phone rules are limited to other chrome |
| Popover | glass bubble, no dimming (transparent scrim), `.mkd-dialog__arrow` / `.mkd-presented__arrow` as a clipped triangle above it |
| Sheet | a grid: title between the first action (leading) and the last (trailing, accent) as glass capsules (`.mkd-dialog__actions { display: contents }`), the content as a grouped section |
| Tab alone | `[data-standalone="true"]`: the tab bar capsule in flow, one item |
| TabView | at `fit` the bar is static below the panel (content never under it); `.page` dots without a capsule; `.sidebarAdaptable` on tablet and desktop: the bar as a sidebar column of rows |
| NavigationSplitView | sidebar 320 (220 on desktop) on `sidebar-bg` with hairlines; column titles (large, inline on the detail); `.prominentDetail` floats the sidebar as a glass panel; at `fit` at least 640 × 360 and bleeding over the fit padding |

## SwiftUI platform chrome — `shared/packs/{base/pack.css,_partials/swiftui-mac-chrome.css}` (R-DEV-010)

The base pack carries the chrome geometry every pack gets with that chrome; the SwiftUI pack adds the
Liquid Glass look and its containers' adaptations (the "Multi-platform chrome" block, `swiftui-mac-chrome.css`, of the stylesheet.
Tokens: `window-radius` (16 px), `window-shadow`, `wallpaper` (a light and a dark gradient).

| Frame | Base | SwiftUI |
|---|---|---|
| `[data-chrome="macos"]` | `--mkd-window-radius` (16 px) corners, `--mkd-window-shadow` | no border; 32-point title bar |
| `[data-titlebar="unified"]` | title bar absolute over the screen (52 px, lights only, z-index 30); the root navigation bar, split view's first column and tab bar make room for the lights | the navigation bar's large title moved past the lights |
| `[data-titlebar="toolbar"]` | a 52-point title bar: lights, leading items, title, spacer, trailing items | 15-point bold title on the window background |
| `[data-windowed="true"]` | wallpaper on the frame; status bar and home indicator over it in white; the screen inset (10/28/4 px) with 26-pixel corners and the window shadow; `.mkd-chrome--lights` at the window's top leading corner | the toggle beside the lights, the sidebar's top padding |
| `[data-device^="phone"]` | — | the split view collapsed: the other columns hidden, the sidebar a grouped list with chevrons, no selection; the frame on the grouped background |

Split view sidebars: with `macos` chrome an 8-pixel inset, 12-pixel-corner panel on `sidebar-bg`, 44
pixels of top padding under the lights, its title hidden and, when no other column has a title, placed
in the toolbar row beside it (`:has()`); the toggle at the sidebar's trailing end of the toolbar row;
the other columns' headers leading, 52 pixels. With `ipados` chrome an 8-pixel inset, 26-pixel-corner
glass panel with the toggle as a 40-pixel glass circle at its top leading corner and the large title
below. `.prominentDetail` keeps the floating overlay on both, the macOS detail toolbar shifted past
the sidebar. `TabView(.sidebarAdaptable)` floats its sidebar the same way. Toolbars (`.mkd-navbar__leading`,
`.mkd-navbar__trailing`, `.mkd-split__toolbar`, `.mkd-chrome__toolbar`) with `macos`/`ipados` chrome:
one glass capsule, icon-only buttons (the label hidden when the button has an icon). `Form` defaults
to `.automatic`: on `desktop` and `wide` frames the `.columns` rules apply to it (the selectors read
`:is(.mkd-form[data-variant="columns"], .mkd-frame:is([data-device="desktop"], [data-device="wide"]) .mkd-form[data-variant="automatic"])`).

## macOS windows, panels and controls — `shared/packs/_partials/swiftui-mac-windows.css`, `render/roles/windows` (R-PACK-048)

The partial stands after `swiftui-mac-chrome.css`, since a window's tabs stand in that file's title bar. Its rules key on
`data-device` `desktop` or `wide`, not on the chrome: a `fit` figure with `platform="macos"` has a device and no chrome.

| Part | How it is drawn |
|---|---|
| Push button (C11) | `Button`, `PhotosPicker`, a popover's button and a `Menu`'s trigger without `data-variant`, when they stand in a content container (screen, stack, grid, form row, dialog, panel). Bars, lists and menus are not in that list, so their buttons keep their look |
| `.link`, `.accessoryBar`, `.accessoryBarAction` | accent text; a 20-point item, grey while off and on a grey ground while on; a 20-point grey capsule |
| `Toggle` (C11) | a 16-point check box before its label, unless `.switch` or inside a `.grouped` form |
| `Form` rows (C11) | `Link`, `Menu`, `Button` and `NavigationLink` in the controls column, as wide as their titles; the second column is `minmax(0, max-content)` in `swiftui-controls.css`, so that a form also fits a phone |
| `Sheet` (C11) | a card in front of the dimmed window, 16 points at least from its edges, no grabber, the actions at the bottom right |
| `TabView` (C11) | a segmented control at the top; a window's root has it centred in the title bar's row |
| `Settings`, `UtilityWindow` (C9) | the `card` role as `Window` draws it. `settings_title` / `settingsTitle` names the window after its open pane; the `TabView` in it is a toolbar of icons over names; the buttons a window of that kind cannot use are grey |
| `OpenPanel`, `SavePanel` (C10) | `r_card` hands both to `file_panel` / `filePanel` (`data-panel` `open` or `save`): message, name and tags (save), browser with the favourites, accessory view, buttons. A `SavePanel` without content is the compact panel |
| `Table` (C12) | `sortOrder: .reverse` turns the chevron and sets `aria-sort`; `_table_rows` / `tableRows` gives the rows of an expanded `DisclosureTableRow` after it with their `data-level`, by which the first cell is indented |
| Dates (C16) | `formVariants` draws `.automatic` and `.compact` as `stepperField`; the rules take the border from the control and give it to the text, so the stepper stands apart. `.graphical` is drawn as `monthAndClock` (C18, below) |
| `Picker` (C16) | `formVariants` draws `.inline` as `radioGroup`, and `r_radiogroup` / `radiogroup` writes the variant drawn as `data-variant`. The rows with a check mark in `swiftui-core.css` leave out a radio group of that variant at the Mac's forms |
| Controls of a `.columns` form (C16) | each is a subgrid over both columns: label trailing, without a colon (#215), control leading. A `.switch` is taken out of the check box rules in `swiftui-controls.css` and is a subgrid too, but not in `catalyst`'s Mac idiom |
| `Alert`, `ConfirmationDialog` (C17) | 260 points; `::before` stands for the app's icon unless the dialog has one. The buttons wrap in reverse (`row wrap-reverse`), so Cancel is first in a row and last in a stack. The first button without a role is the default one when none is prominent. `swiftui-containers.css` keeps the iOS and iPadOS looks and leaves the Mac's forms out of the action sheet |
| `Stepper`, `ColorPicker`, `DisclosureGroup`, `HelpLink`, loose text fields (C16) | rules on `data-el`, so that `catalyst`'s `UIColorWell` and the like keep theirs; the stepper's also name `UIStepper`, which a Mac draws the same (#213) |

### The Mac's boxes, labels and measures — `swiftui-mac-controls.css` (C18)

| Part | How it is drawn |
|---|---|
| Surfaces | `--mkd-grouped-bg` is the window's colour; the boxes of a `.grouped` form and of a `GroupBox` are 3 % of the text colour over it, without a border |
| `GroupBox` | the card itself has no ground; its header stands above and its body is the box |
| `DatePicker` `.graphical` | `formVariants` draws it as `monthAndClock`: `__month` (140 × 148, the calendar's own markup with six weeks) and `__clock` (120), twelve `__hour` numerals and `__period`. The hands are the clock's `::before` and `::after`, turned by `--mkd-hour` and `--mkd-minute`; the face is white in dark too |
| Labels | `LabeledContent`, a switch, a slider and a segmented or palette `Picker` outside a form are rows as wide as their content, 8 points between label and control; a `.grouped` form spreads them |
| `NavigationLink` | its chevron is hidden outside a `.grouped` form; alone in a container it is a push button |
| `Gauge`, `ProgressView` | one grid with the label above and the value below the track; the spinner is a conic gradient under a mask |
| `SignInWithAppleButton`, `Tag`, `Chip`, `Tabs`, `Calendar`, `TipView`, `Toast`, `Inspector`, `Dialog` | sizes only |

Most rules name `data-el`, so a `catalyst` element of another name keeps its look. `platforms.macos.samples` gives the entry's
elements a Mac's sample where the pack's own was written for a phone. The comparison (macOS 27.2.1, off screen, 2026-12-16) is on
issue #215. A `.datePickerStyle` on a container does not reach its pickers: write it on each. Tests: IT-109.

On a `Desktop`, `mac-desktop.css` gives the four new windows the place in the stack that `Window` has.

**Apple has no picture of some parts.** There was none for `UtilityWindow`, the file panels, `DisclosureTableRow`, the
accessory bar styles or the sort chevron (2026-12-15); the table, the buttons and the forms were compared with what SwiftUI itself
draws on macOS 27 and the windows with the Human Interface Guidelines' text. The comparison is on issue #195, that of the dates, pickers,
alerts and smaller controls (macOS 27.2.1, off screen, inactive windows, 2026-12-16) on #212.

Debugging: a plain button that stays blue text stands directly in a container the push button rule does not name; a control that
differs between a `fit` figure and the desktop has a rule keyed on `data-chrome`. Tests: IT-104.

## The watch's controls and screens — `shared/packs/_partials/swiftui-watch-controls.css`, `render/roles/watch` (R-PACK-048, R-DEV-011)

The partial stands after `swiftui-watch.css` and keys on `data-device="watch"`, never on the chrome, as a `fit` figure with
`platform="watchos"` has none. No other form reads it.

| Part | How it is drawn |
|---|---|
| `TextFieldLink` (C4) | the `button` role; its `prompt:` is the accessible label |
| `List` `.carousel`, `.elliptical` (C4) | stylesheet only: a carousel's rows behind the first are smaller and paler, an elliptical list's last row narrower, as if it turned off the display; a transform, so the layout is that of a plain list |
| `NowPlayingView` (C13) | `watch_screen` / `watchScreen`, called by `card` for the names in `WATCH_SCREENS`: title, artist, three transport keys with the progress as a ring (`--mkd-played`), two keys below. Every key has a role and an `aria-label` |
| `WKNotificationScene` (C14) | the same helper: `.longLook` (icon, platter, buttons, the Dismiss it adds) or `.shortLook` (icon, title, text) |
| `Slider`, `Stepper` (C33) | one platter in three parts; a slider of 2 to 12 steps writes `--mkd-steps`, the gaps in its track |
| `DatePicker` (C34) | `formVariants` draws `.automatic` as the wheel, and `_date_style` / `dateStyle` hands the wheel at `watch` to `_watch_dates` / `watchDates`: three framed wheels, the middle one focused. The base's wheel markup stays in every other form |
| `Alert`, `ActionSheet`, `ConfirmationDialog`, `Sheet` (C36) | the whole display, with capsule buttons. A sheet's `actions:` are written as for a phone, Cancel first, so the last one without a role is the primary one; an alert's is its first |
| `ProgressView` (C37) | six fading dots, or white on grey |

The two whole screens are 208 × 248 at `fit` and fill the content area at `watch` (C15). Both renderers must write the same
markup: `roles/watch.py` and `roles/watch.ts` are counterparts, checked by `swiftui-watch-controls` and `swiftui-watch-screens`.

**The entry.** The platform's `samples` give nearly every element of the watchOS entry a sample of a watch's size, and `omits`
leaves out what a watch does not have, among it the core `Tabs` strip, which is hidden at `watch` (a `TabView` is paged there). The
variants of an element stand under one another, as a display holds one.

**Apple has no picture of some parts.** There was none (2026-12-15) for `NowPlayingView`, `TextFieldLink`, the two list styles, a
watch's text field or `Stepper`; they follow the documentation's text and the pictures of their neighbours. The slider,
the date wheels, the alert, the action sheet, the sheet, the progress views and both notification looks were compared with the
Human Interface Guidelines' pictures. The comparison is on issue #196.

Debugging: a control wider than the display usually keeps a `min-width` that a larger form gave it; a green Cancel in a sheet means
the rule for the last action did not match. Tests: IT-105.

## Platforms of a pack — `shared/packs/swiftui/pack.json` (R-PACK-047, R-PACK-048)

`Pack.platforms` (both registries) holds the `platforms` of `pack.json` in order, the default first; a child pack
does not get them, so `catalyst` has none. `Pack.availability(element, variant)` gives the platforms an element or a
variant is presented on: the element's own `platforms` (absent: all) without the platforms that omit it, and for a
variant those its `variantPlatforms` names. Only `gen_reference.py` and the tests call it. Rendering never does, so an
element outside its platforms renders as before and without a diagnostic (C3).

`swiftui` is presented as five:

| Platform | Group | Devices, default first | Elements | Only there |
|---|---|---|---|---|
| `ios` | Mobile | `phone`, `phone-landscape`, `tablet`, `tablet-portrait` | 174 | 6 |
| `macos` | Desktop, after `fluent` | `desktop`, `wide` | 193 | 29 |
| `watchos` | Watch, TV and headset | `watch` | 114 | 6 |
| `visionos` | Watch, TV and headset | `vision` | 168 | 2 |
| `tvos` | Watch, TV and headset | `tv` | 120 | 3 |

**Where availability comes from.** `python/tests/test_platforms.py` holds it as tables, read from Apple's documentation
on 2026-12-15, and compares them with `pack.json`:

- `APPLE` and `APPLE_STYLES`: an element named like an Apple symbol, and its styles, are on the platforms that symbol's page
  lists. A presentation's view modifier stands for the element that draws what it presents (`.popover` for `Popover`).
- `PARTS`: an element of the pack's own making is judged by the part of a system it draws (the Dock is the Mac's, the
  Home Screen is iOS's).
- `COUNTERPARTS`: an inherited core element is judged by the Apple symbol or system app that does its job, and stands in
  the `omits` of the platforms without one. Elements that are only text, shapes or chart marks are on all five.

**macOS controls at `fit`.** The general rules key on `data-device`, which a `fit` figure with a platform has. The window and
toolbar rules of `swiftui-containers.css` and `swiftui-mac-chrome.css` key on the chrome, so they name
`[data-platform="macos"]` beside `[data-chrome="macos"]`; two more rules drop the room a sidebar leaves for window
buttons.

**The shared examples.** `Platform.shared_examples` is false where `pack.json` writes `"sharedExamples": false`: `watchos`,
`visionos` and `tvos` (R-PACK-048.C6). Only the [pack gallery](gallery.md#one-entry-per-platform) reads it, from the reference data.

**The version.** `Platform.version` is what a platform imitates (`"version": "macOS 26 SDK"`), empty when `pack.json` gives
none; the Reference (`imitated` in `gen_reference.py`) and the gallery's facts then show the pack's own. A platform's Reference page
writes the framework's name, without the versions of the pack, before the platform's own (R-PACK-047.C6).

**The samples.** `Platform.samples` maps an element, own or inherited, to the sample its entry shows on that platform, before the
element's own (R-PACK-048.C5). Only `gen_reference.py` reads it; the TypeScript registry does not parse it, as the gallery takes its
samples from the reference data. Only `watchos` has any.

**visionOS and tvOS at `fit`.** A `fit` figure has no window whose edges the ornaments could stand at, so
`swiftui-vision-tv.css` leaves the tab bar, the bottom toolbar and `Ornament` in the flow there (R-DEV-011.C31). Its tvOS
row rules leave out `.mkd-form[data-variant="columns"]`, whose grid they would break (R-DEV-011.C32).

**The guide pages.** The User guide has a page per platform in `python/examples/site/docs/packs/` (R-PACK-048.C7): `swiftui.md`
for `ios`, and `swiftui-macos.md`, `swiftui-watchos.md`, `swiftui-visionos.md` and `swiftui-tvos.md`. They are written by hand; an
example that is also in the gallery is copied from `shared/patterns/` word for word. `swiftui.md` held all of them before, so the
links in its table of platforms carry the ids of the seven sections that moved, through `attr_list`
(`[Mac mail](swiftui-macos.md#mac-mail){ #mac-mail }`): an old address opens at the link to the section's new place. A section
that moves or is renamed later needs its id kept the same way, and its name in `MOVED` of `test_swiftui_guide.py`.

Debugging: a platform's card that looks like a phone's usually has a rule keyed on `data-chrome` alone. Tests: IT-102, IT-106.

## The Apple Watch form — `shared/packs/{base,swiftui,_partials}` (R-DEV-011)

`swiftui`'s `sizes` adds `watch` (208 × 248), `vision` (1280 × 720) and `tv` (1920 × 1080), its `chrome` maps them
to `watchos`, `visionos` and `tvos`; each is drawn in its platform's form (below). `Pack.forms()` (both variants) gives the default forms, then the pack's own `sizes`
keys; the unknown-device warning, `--device`'s help, `packs --json`, the Reference pages and JSON
(`tools/gen_reference.py`: a "Device forms" line, a `devices` array), the gallery's facts and the inspector's
Device choices all read it.

Two `pack.json` keys, read by both registries: `darkForms` (a list; a child without it takes its parent's) makes
`token_css`/`tokenCss` write `.mkd-pack-<id> .mkd-frame[data-device="<form>"]{color-scheme:dark; <dark tokens>}`
after the dark rule, so the frame is dark in either appearance; `formVariants` (`{form: {element: {written:
drawn}}}`, merged per form over the parent's) is read by `Pack.form_variant(device, element, variant)`, which the
renderer calls with `renderer.device` (set by the figure assembler). `select` in `roles/controls` uses it: a Picker
of style `.menu`/`.automatic` at `watch` is drawn as the wheel (a `DatePicker` of `.automatic` too), with `data-variant="wheel"` and a
`.mkd-wheel__label` holding its label; an unmapped wheel's markup is unchanged. `swiftui` maps `desktop` and `wide` as well (#212), a `DatePicker` of `.graphical` as `monthAndClock` (#215). A
child's entry for an element at a form replaces the parent's whole one, so `catalyst` repeats them beside its own at `desktop`.

Chrome (`render/chrome`, `watchos`): `.mkd-chrome--status` holds `.mkd-chrome__title` (the navigation title,
`watch_title`/`watchTitle`: that of the page shown, which `watch_page`/`watchPage` finds: a root `TabView`'s selected
page, a `NavigationSplitView`'s sidebar) and `.mkd-chrome__time` (10:09); then
`.mkd-chrome--case` (`aria-hidden`) holds `.mkd-chrome__crown` and `.mkd-chrome__button`. Base `pack.css` draws
the frame black with 46-pixel corners and the case as a `box-shadow`, the crown and button absolute beyond the
frame's right edge, its margins (22/36/22/28 px) and `--u` (from the width plus 64) keeping them inside the cell;
the status corner is absolute over the screen (time trailing, the title under it in the accent colour) and the
screen's top padding is 38 points, 60 with a title. With chrome `watchos`, `watch_background`/`watchBackground` reads the
`containerBackground` attribute (the pack's modifier, a parameter of every role in `roles.json`) of the page shown and
writes its colour on the frame as `--mkd-container-bg`; `.blue.gradient` names the colour `blue` in a pack modifier.

`_partials/swiftui-watch.css`, the watchOS block, scoped `.mkd-frame[data-device="watch"]` (with
`:not(#mkd-watch)` to outweigh the iOS rules' `:is()` chains): the SF Compact stack and the HIG's watchOS type
sizes at the 46 mm default (xLarge); list and form rows as separate 22-point platters on `#222223`, 6 points apart,
no separators; a full-width 50-point capsule Button, a prominent one 53 points in `--sw-prominent` (green, or the
`--mkd-accent` a `.tint` wrote inline on it or around it), its text black or white by the tint's oklch lightness; a Toggle platter with its 42 × 26 switch, green when on; the
wheel framed in green (88 points) with its label as a green tag on the frame's top edge, the row around it
without a platter; `TabView` `.verticalPage` (a new variant) as pages with the dot indicator at the trailing edge
beside the crown, the selected dot white, or a 6 × 21 track with a white thumb (`::before`) when the panel holds a list,
form or scroll view. The navigation bar's row (`.mkd-navbar__bar`), a split column's header and the bottom bar are
absolute against the display, the containers between static: their items are 35-point glass circles, and `:has()` on the
frame moves the status corner's padding beside them. A split view shows its sidebar column alone. With
`--mkd-container-bg` the screen is a gradient of that colour and `--mkd-bg` transparent.

`_partials/apple-system.css` draws the watch's own elements (`swiftui`, `pack.json`): `WatchFace` (a 208 × 248
black face; at the watch's root it fills the screen and hides the status corner, its time at the top trailing
corner), `Complication` (`circular` 54-point discs, `rectangular` full-width, `corner` placed in the face's
corners by `:nth-child(n of [data-variant="corner"])`, `inline` at the top leading corner) in the face's accent
`--mkd-face-accent`, and `SmartStack` (platters stacked). At `watch` alone, `progress` writes `--mkd-gauge` (0 to 1) and, for
a `.tint(Gradient(colors:))`, `--mkd-accent` (the first colour) and `--mkd-gauge-stops` (each colour at a share of `--mkd-gs`
from `--mkd-g0`), and `card` writes an infograph `WatchFace`'s `--mkd-hour` and `--mkd-minute`. The partial draws from them:
an open gauge as a conic gradient masked by the arc's SVG path with its marker turned to the value, a ring, a bar, a
corner's arc masked by an SVG path and mirrored for the lower corners, and the infograph's dial, hands and places. Examples: `shared/patterns/swiftui-watch-face`,
`swiftui-watch-workout`, `swiftui-watch-list`, `swiftui-watch-notification` and `swiftui-watch-now-playing`.

## The Apple Vision Pro form — `shared/packs/{base,swiftui,_partials}` (R-DEV-011)

Chrome (`render/chrome`, `visionos`): `top()` writes `.mkd-chrome--room` (`aria-hidden`) before the screen and
`bottom()` writes `.mkd-chrome--windowbar` after it, holding `.mkd-chrome__close` and `.mkd-chrome__grabber`.
Base `pack.css` makes the frame the window: no border or background, 46-pixel corners, `overflow: visible`, its
glass the frame's `::after` (`z-index: -1`, a translucent warm grey with `backdrop-filter: blur(24px)`, slightly
darker in dark appearance), the screen `position: static`; `--u` is taken from the width plus 270 and the frame's
margins (70/120/140/150 px) keep the room inside the cell. The room is absolute at `z-index: -1` with negative
insets of the same sizes, painted with `--mkd-vision-room` (a plain gradient room when the pack sets none) and dimmed
by a dark overlay in dark appearance; the window bar is a three-column grid centred 16 points below the window (62
below a bottom ornament, `swiftui`'s rule), the 26-point close button leading the 140 × 10 grabber.

`swiftui/pack.json`: `darkForms` adds `vision` (white text in both appearances); `Ornament` (hstack, variant
`bottom` by default, `top`, `leading`, `trailing`) and `VolumeView` (card). The toolbar placement `bottomOrnament`
maps to the bottom group in `_PLACEMENT`/`PLACEMENT` (`roles/navigation`, `render/html.ts`), so it is drawn as
`.mkd-bottombar` in every form (R-DEV-011.C15).

`_partials/swiftui-vision-tv.css`, the visionOS block, scoped `.mkd-frame[data-device="vision"]` with
`:not(#mkd-vision)`: the panes clear (`--mkd-bg: transparent`), `--vo-raised` (white 16 %: buttons, the selected
row, toolbar circles) and `--vo-recessed` (black 14 % with an inner shadow: text and search fields, a list's rows,
the segmented track), the sidebar on `--vo-thick`, the HIG's visionOS type sizes; a large title is drawn in the
navigation bar's row, leading, with its buttons trailing; a toolbar button with a symbol shows the symbol alone.
The ornaments are absolute against the frame: every container holding one (`:has(.mkd-tabs__bar, .mkd-bottombar,
[data-el="Ornament"])`) is made `position: static`, so the overflow clipping of the screen, tab panel and navigation
stack does not apply to them. A root TabView's bar is the 68-point vertical capsule 24 points outside the window's
leading edge, vertically centred, symbols only; `.mkd-bottombar` a 64-point capsule centred on the window,
overlapping its bottom edge by 18 points, its buttons borderless.

`_partials/apple-system.css`: `--mkd-vision-room` (a living room drawn as SVG: walls, ceiling, wooden floor, the
window with its curtains, two pictures, a shelf, a sofa, a table with a plant); `Ornament` (a glass capsule in the
flow; at vision absolute at its edge, vertical at the sides); `VolumeView` (a 280 × 300 glass box, its baseplate an
ellipse with a glow, the content's symbol large in it, the title on the plate); the Home View (a `HomeScreen` at
vision hides the frame's glass and the window bar; `HomeGrid` is a 12-column grid, each icon two columns, every
eleventh from the seventh starting at the second column, so rows of six and five alternate; `AppIcon`s round, 96
points). Examples: `shared/patterns/swiftui-vision-browser` and `swiftui-vision-home`.

## The Apple TV form — `shared/packs/{base,swiftui,_partials}` (R-DEV-011)

Chrome (`tvos`): no markup (`render/chrome` writes nothing for it). Base `pack.css` draws the frame as the whole
screen, no border or corners, the bezel a two-ring `box-shadow` (14 px black, 1 px grey) outside the tv size, `--u`
taken from the width plus 36 and an 18-pixel margin keeping the bezel in the cell; it sets `--mkd-safe-y: 60px` and
`--mkd-safe-x: 80px` on the frame and pads the screen by them.

`swiftui/pack.json`: the modifier `focused` sets `state` to `focused` (as `beos` does), so `.focused()` is
`data-state="focused"` in every form; the tokens `tv-bg`, `tv-fill`, `tv-fill-2`, `tv-glass`, `tv-glass-edge`,
`tv-tab-sel`, `tv-focus-shadow` and, for the Home Screen, `tv-wallpaper`, `tv-home-fg`, `tv-home-dock`, `tv-home-edge` and
`tv-home-shadow` (light and dark; packs never branch on the appearance); the elements `Shelf`
(section), `PosterCard` (card, variants `poster` by default and `landscape`) and `TopShelf` (card), each with a
sample. `tv` is not in `darkForms`.

`_partials/swiftui-vision-tv.css`, the tvOS block after it, scoped `.mkd-frame[data-device="tv"]` with `:not(#mkd-tv)`: the
`--tv-*` working variables from the tokens, the ground (`--mkd-bg`), the HIG's tvOS text styles as the `--mkd-fs-*`
sizes (Body 29 medium); any `[data-state="focused"]` view (but a row's control, a `PosterCard` or an `AppIcon`, which
are drawn their own way) is `scale(var(--tv-scale))` (1.1) with `--tv-focus-shadow` and `z-index: 4`; the tab bar of
a `TabView` (placement bottom) absolute at `calc(46px - var(--mkd-safe-y))`, 68 px tall, centred, a translucent
capsule, a tab's 30-pixel symbol beside its title, the selected one `--tv-tab-sel`; the panel padded below it; the
navigation title centred in Title 3, the large title hidden; buttons 66-pixel capsules on `--tv-fill-2`, white with
dark text when focused; a list's or form's rows separate 16-pixel rounded rows on `--tv-fill`, 12 px apart, without
separators, the row holding the focused control white, scaled 1.03; a `Toggle`'s track hidden and `::after` reading
"On" or "Off", or the row's `.mkd-toggle__state` (from `onText` and `offText`) in its place; a horizontal `ScrollView` `overflow: visible` with a negative trailing margin of the safe area.

`_partials/apple-system.css`: `Shelf` (its body a no-wrap row; at tv 40 px apart, running past the trailing edge,
padded for the focused card), `PosterCard` (`--poster-w`, 120/200 px and at tv 220/410 px; the body first, a grid
stacking the content over a radial highlight and a gradient in `--mkd-accent`, i.e. the tint; at tv the focused one's
body scaled with its shadow and its header moved down by `--poster-h × 0.05`, `--tv-focus-light` over it as the body's
`::after`, a variable only the tv form sets), `TopShelf` (a 16:5 banner, the title
at the bottom leading corner over a shade, page dots as `::after`; at tv in a `HomeScreen` or the screen 620 px tall
with negative margins of the safe area and a mask fading its foot), and the Home Screen at tv (`tv-wallpaper`, a drawn
gradient for each appearance, `HomeDock` the glass top row overlapping the Top Shelf, `HomeGrid` five columns, an `AppIcon` a 5:3 tile,
its name hidden unless focused; an `*App` glyph is as tall as the tile with its 16-unit ground `rect` stretched to the
tile's width, any other symbol 48% of the width; the focused tile's `::after` carries the light). Examples: `shared/patterns/swiftui-tv-home`
and `swiftui-tv-player-library`.

## The macOS menu bar — `shared/packs/base/pack.css` (R-DEV-009)

All in the base pack, so any pack drawn with `macos` chrome gets it. Tokens (base, light and dark):
`desktop` (the wallpaper behind the window's top corners), `menubar-bg`, `menubar-fg`, `menubar-sel`
(the open title's highlight), `menu-bg`, `menu-fg`, `menu-fg-2` (shortcuts, chevrons), `menu-fg-3`
(disabled), `menu-sep`, `menu-sel`/`on-menu-sel` (an open submenu's row), `menu-shadow`.

- `.mkd-frame[data-menubar="true"]`: a 10-pixel-corner frame on `--mkd-desktop`; the 16-point radius
  and window shadow move to `.mkd-window` (flex column, `position: relative`, `overflow: hidden`), which
  fills the frame below the bar.
- The title bar rules that used `.mkd-frame[data-titlebar=…] > …` now read
  `:is(.mkd-frame, .mkd-window)[data-titlebar=…] > …` (base and SwiftUI): the window carries
  `data-titlebar` too, so the unified and toolbar title bars work under the bar.
- `.mkd-menubar`: 24 px, `z-index: 40`, 13 px system font, no `backdrop-filter` (it would become the
  dropdown's backdrop root and the open menu would stop blurring the window). Menus are 22-pixel pills
  (`data-menu="app"` bold, `data-open` highlighted); the gap, the status icons 16 px (battery 22 px) and
  the clock with `white-space: pre`.
- `.mkd-menubar__dropdown`: absolute under its title (`top: calc(100% + 4px)`), 5-pixel padding,
  12-pixel corners, `menu-bg` with `backdrop-filter: blur(30px) saturate(1.8)`, `menu-shadow`; rows
  24 px with a 18-pixel checkmark column, optional 22-pixel icon column, label, shortcut (20-pixel gap,
  `menu-fg-2`) and chevron; separators inset 10 px; `--sub` cascades to the right.

## Windows 1.0 in its default colours — `shared/packs/win1/` (R-PACK-020)

The light appearance follows the screenshot SRC-18#image1, its colours at the standard EGA levels
(`#ffff55` for the capture's `#fcfc54`, and so on: the period palette, R-PACK-031). Every colour is a token,
so the dark appearance keeps the CGA-style monochrome inversion by giving the new tokens black or white.

| Part | Rule | Tokens (light) |
|---|---|---|
| Desktop | `Desktop`'s background `repeating-conic-gradient(desktop 0 25%, desktop-dither 0 50%) 0 0 / 2px 2px`, a one-pixel checkerboard | `desktop` `#5555ff`, `desktop-dither` `#55ffff` |
| Icon area | the same checkerboard on `IconArea` | `icon-area` `#55ffff`, `icon-area-dither` `#55ff55` |
| Captions | `Window` headers and the frame's `window` chrome: `caption-bg` under two `conic-gradient(at 1px 1px, …)` layers tiled at 2 × 2 px (positions `0 0` and `1px 1px`), one black and one white dot per tile, so the rows alternate; `.variant(.inactive)` resets the image (plain blue); `.mkd-card__titles` and `.mkd-chrome__title` on `caption-title-bg` | `caption-bg`, `caption-inactive-bg` `#5555ff`; `caption-fg` white; `caption-title-bg` black; `caption-dot-dark` black, `caption-dot-light` white |
| Menus | `MenuBar` yellow and `flex: none`, so a full client area never squeezes it; `.mkd-menu__popup` and `.mkd-select__popup` white with a black border; selected items inverted | `menu-bg` `#ffff55`, `menu-popup-bg` `#ffffff`, `hilite-bg` black |
| Scroll bars | the shaft on `scroll-bg`, thumb and arrow boxes on `box-bg` outlined in `frame-line` | `scroll-bg` `#ff5555`, `box-bg` `#ffffff` |
| Cardfile | `CardStack` on the application workspace | `workspace` `#5555ff` |
| Calendar | `MonthView`'s title centred, the selected day inverted | `hilite-bg`, `hilite-fg` |

Twenty of the pack's own elements declare a `sample` (R-PACK-013), so their Reference and gallery
cards show a tiled window, a menu bar, an open menu, the desktop with its icon area, a card stack and
the rest. The gallery examples, in this order, all with `packs: ["win1"]`, device `desktop` and chrome
`none`, are `shared/patterns/win1-calendar-cardfile.mockitdown` (also the conformance case
`win1-screen`), `win1-desktop.mockitdown` (the MS-DOS Executive as Windows 1.0 starts: `DriveBar`,
`PathLine`, a four-column `FileList`, an empty `IconArea`) and `win1-running.mockitdown` (Write and Paint
tiled side by side, Paint in black, the two greys and white; the Executive iconised with the pack glyph
`executive` and Notepad with `pencil`) (R-PACK-020.C11, R-PACK-008.C10). The example-site page
`python/examples/site/docs/retro/win1.md` shows the two desktops first.

The shared examples are shown in `win1` without variants or omissions (R-PACK-020.C12). Besides the
period section below, the end of `pack.css` adds what the shared layouts need in the fixed-pitch font:
`MenuBar` wraps (`flex-wrap: wrap; height: auto`), so a narrow window's titles take a second line;
a selected `NavItem` row on `hilite-bg`/`hilite-fg` (the base rule uses `accent-soft` and `accent`, both
black here); calendar events with `flex: none` children and 1 × 3 px padding, so the title is not
squeezed under the time; `.mkd-chart__area` at opacity 1 (solid series colour, no tint); `Stat` with
6 × 8 px padding and its figure at `fs-title2`. The base stylesheet sizes a Kanban card's meta icon to
12 px only when it is not a text fallback (`:not(.mkd-icon--text)`), so the words of a text-fallback icon
are never cut. Tests: IT-75.

## Period rules — `period` and `glyphs` in `pack.json` (R-PACK-031, ADR-25)

An operating-system pack declares its period once, and the renderer applies it to every mockup in the
pack, shared patterns included:

```json
"glyphs": {"calendar": "<path fill-rule=\"evenodd\" d=\"M1 2h14v13h-14z M2 5v9h12v-9z …\"/>", …},
"period": {
  "palette": ["#000000", "#0000aa", …, "#ffffff"],
  "icons": {"calendar": "calendar", "exclamationmark.triangle": "exclamation", "palette": "paint", …},
  "iconFallback": "text",
  "imagery": "dither-palette"
}
```

| Key | Read by | Meaning |
|---|---|---|
| `glyphs` | `Pack.glyphs` (merged over the parent's, like `icons`) | the pack's own icons: SVG markup in a 16 × 16 box, drawn filled with the current colour (C8) |
| `period.palette` | the renderer's picture filter; `period.spec.mjs` | the colours the system could show: a list, `{"light": [...], "dark": [...]}`, or `"truecolor"` (C1, C4) |
| `period.icons` | `Renderer.icon` | core icon name (as written, its alias or the shared glyph it resolves to) → one of `glyphs` (C2) |
| `period.iconFallback` | `Renderer.icon` | a glyph name, or `"text"` (C9) |
| `period.imagery` | `Renderer.picture`, the figure's filters, the `imagery` token | `dither-1bit`, `dither-palette`, `placeholder` or `photo` (C3, C10, C11) |

`Pack.period` is the pack's own `period`, else its parent's. `win1` is the first pack with one: the
sixteen EGA colours (dark uses four of them), twelve pixel glyphs (the message-box `hand`,
`exclamation`, `question` and `asterisk`; `calendar`, `clock`, `calculator`, `paint`; Paint's `pencil`,
`rectangle` and `oval`; the MS-DOS Executive's iconic window, `executive`, #109) that also replace its old `icons` aliases, the text fallback and a palette dither. The filter (`render/period.py`
`filter_svg`, `period.ts` `filterSvg`) reduces each channel to the palette's levels, its tone kept whether the levels are evenly spaced or not ([Rendering](render.md), #156, #162);
for `dither-1bit`, and
for a palette whose colours are all greys (`nextstep`, #116), it first takes the picture's grey through an
`feColorMatrix`, so a grey screen never shows a coloured pixel.

The stylesheet does the rest (C4, C5). For `win1` the period section of `pack.css` gives avatars and
Kanban tags a black-framed box with black initials instead of the base pastel hues; calendar events and
Gantt bars solid EGA colours with black frames instead of `color-mix` tints; heat-map cells the picture
filter (`filter: var(--mkd-imagery)`), so their shades are a dither of palette colours; sticky notes, map
tokens, the callout token, framed message boxes and black rating stars; and the controls Windows 1.0
lacked as its own: a segmented picker as radio buttons (a round `::before` mark, no track), a `Toggle` as
a check box before its label (the knob hidden), a toast as a message box centred in the screen. A search
field's magnifier is left out by the renderer (the text fallback beside a label, C9), and the base
stylesheet hides an empty icon slot in a period figure. Tests: IT-77.

## The 1968 oN-Line System — `shared/packs/nls/` (R-PACK-032)

`nls` declares a period with no glyphs (R-PACK-032.C2):

```json
"period": {"palette": {"light": ["#1d201e", "#d3d7cf", "#eef1ea"], "dark": ["#060706", "#f1f4ee", "#ffffff"]},
           "icons": {}, "iconFallback": "text", "imagery": "placeholder"}
```

— the field, the character colour and its intensified level per appearance. Every colour token is one of
those or a lower brightness level: the character colour (or the field, or black for the glass) at less
than full opacity (`crt-mid`, `crt-lo`, `crt-faint`, `fg-2`, `fg-3`, `border`, `divider`, the lower
chart and code colours); `surface-2` is `transparent`, so the base heat map's `color-mix(… surface-2)`
cells come out as the character colour at their share of opacity. The bezel is an outline in the field
colour with translucent black rings beyond it.

The section "only what the 1968 display could draw" of `pack.css` turns the core elements the system had
no form for into text or lines (C7): the text fallback of every icon in brackets and upper case
(`.mkd-icon--text::before/::after`; inside a button label and a rating unbracketed, a rating's stars as
asterisks), a picture as a dashed frame with `picture:` and its label, an avatar as initials in a square,
`.mkd-color` and swatches as outlined boxes (`!important` over the inline `background`), chart slices and
areas as outlines over a fill at a low level, axes and map road groups with `fill: none`, Gantt bars
framed, a `Toggle` as a square box marked `x`, a segmented control as words after square marks, a slider
as a line with an upright tick, a progress bar as an outlined box, a terminal without its window bar's
buttons, a video as an outlined frame, a toast centred and framed.

Examples: ten patterns of `shared/patterns/` naming only `nls` — `nls-desktop` (also the conformance case
`nls-screen`) and `nls-running` (three display areas: the file with both bugs, a second view, the
partner's television picture), then the eight screens of the example site's NLS page
(`nls-shopping-list` … `nls-video-session`, C4); `desktop` or `wide`, chrome `none`. The keyset and mouse
drawing of `nls-mid-command` uses `Rectangle().class("nls-key")` inside `.class("nls-device")` boxes,
so the page's former custom components (`mockups/nls/console.mockitdown`) are gone. Every shared pattern
omits `nls` (C3), and `python/examples/site/docs/retro/nls.md` holds each pattern file's text unchanged
(C6). Tests: IT-75, IT-77.

## Xerox Star 8010 — `shared/packs/xerox-star/` (R-PACK-008.C14, C15)

The pack has no requirement of its own; R-PACK-008 names its examples and period. It draws the 8010's
1-bit 1024 × 808 screen in `ink` and `paper` (black and white, swapped in dark) over the stippled
`desktop` token.

| Part | Elements | How it is drawn |
|---|---|---|
| Windows and sheets | `StarWindow`/`Window`, `PropertySheet`, `OptionSheet` (card), `WindowCommand` (button, `variant: command`) | the header wraps onto two lines: a `repeating-linear-gradient` of one-point black and white lines, the title centred in a paper box outlined in ink, the commands (`?` first in the examples) in the row below at the left; the chrome `window` bar draws the same band and hides an empty title box |
| Icons | `DesktopIcon` (label) | the period glyphs (`document`, `folder`, `printer`, `inbasket`, `outbasket`, `filedrawer`, `directory`, `calculator`, `recordfile`, `graphics`, `mail`, `user`, `check`: 16 × 16 pixel art, one path of one-point rects each); a label whose glyph is a document, record file, graphics or folder (`:has(svg[data-icon$=…])`) becomes the pictogram itself, a 56 × 68 paper box with its name written inside: the document's folded corner a `clip-path` and a diagonal gradient, the record file's grid a band of gradients, the folder's tab a `::before`; the others keep the picture above a name box. `.selected()` inverts; `.disabled()` is the ghost of an opened icon, paper without an outline |
| Period rules | — | charts, their swatches, heat-map cells and a message's reactions through `filter: var(--mkd-imagery)` (the 1-bit dither: the chart series keep their grey tokens, drawn as halftones); framed avatars, tags, events, Gantt bars and bubbles; a core segmented picker (not `ChoiceButtons`, which keeps the Star's reverse-video choices) as boxes to tick, a toggle as an on/off box, a centred toast without a shadow; map, note and callout tokens black and white; the terminal bar hidden |

The period: `palette` `["#000000", "#ffffff"]` for both appearances, the core icons `doc`, `doc.text`,
`folder`, `printer`, `tray`, `tray.full`, `archivebox`, `book`, `number`, `square.grid.3x3`, `chart.bar`,
`envelope`, `person` and `checkmark` mapped to the glyphs, `text` for the rest and `dither-1bit` pictures. No
shared example needed a variant or an omission. The gallery examples, all with `packs: ["xerox-star"]`, device
`desktop` and chrome `none`, are `shared/patterns/xerox-star-desktop.mockitdown` (also the conformance case
`xerox-star-screen`), `xerox-star-running.mockitdown` (the document editor above a record file, a property sheet
over them) and `xerox-star-records.mockitdown` (records processing); each lays out an `HStack` of the tiled
windows (fixed width 636, as the 8010 opened them left of the icons) and the `IconColumn`s inside the `Desktop`,
and places a sheet over it with padding. `python/examples/site/docs/retro/xerox-star.md` opens with the first two.
No logo, so no trademark notice. Tests: IT-75, IT-77.

## Apple Lisa Office System — `shared/packs/lisa/` (R-PACK-008.C16, C17)

The pack has no requirement of its own; R-PACK-008 names its examples and period. It includes the
`mac-1bit` partial it shares with `mac-classic` and overrides it in `pack.css` only (the partial is
unchanged), drawing the Lisa's 1-bit 720 × 364 screen in `ink` and `paper` (black and white, swapped in
dark) over the `desktop` token, now the 50 % dither of the Office System (`repeating-conic-gradient` in a
2 × 2 tile, in both token sets).

| Part | Elements | How it is drawn |
|---|---|---|
| Title bars | `DocumentWindow`, `FolderWindow`, `Window` (card) | 19 points with a one-point rule; no close or zoom box; `::before` of the header is the window's small icon (a page for `document`, the disk for `folder`); the active window's title is `ink` with `paper` text, padded 26 points, two 18-point `linear-gradient` stripe runs (lines of 1, 1, 1, 2, 3 and 4 points) at its ends; an inactive title is plain paper |
| Icons | `DesktopIcon`, `StationeryPad`, `Folder` (label) | the partial's 32-point drawings by `kind`, with the Lisa's own `trash` (a lidless ribbed basket, a rolled sheet rotated 40° as `::after`), `floppy` (the Twiggy: a square, the head window and hub) and the new `clock`; `.state(.open)` makes `::before` and `::after` paper on paper (a white silhouette) |
| The Apple key | `MenuItem` (shortcut), `Image(systemName: "apple.logo")` | the shortcut's `::before` is a 10 × 9 `currentColor` box masked by an inline SVG data URL of the logo, dithered when the item is disabled; `apple.logo` maps to the glyph `appleLogo`, the same pixels in a 16 × 16 box (taken from the Office System 3.1 screen dump) |
| Period rules | — | charts, their swatches and a message's reactions through `filter: var(--mkd-imagery)`; framed avatars, tags, events, Gantt bars, banners and bubbles; a segmented control as radio buttons, a toggle as a check box, a centred toast with the 3-point border; an icon-only button whose icon fell back to text as wide as the word; the terminal's window bar hidden; the screen's surround `#000000` in both appearances |

The period: `palette` `["#000000", "#ffffff"]` for both appearances, the core icons `doc`, `doc.text`,
`folder`, `printer`, `trash`, `doc.on.doc`, `clock`, `gear`, `number`, `checkmark` and `apple.logo` mapped to
the glyphs (`document`, `folder`, `printer`, `wastebasket`, `clipboard`, `clock`, `preferences`, `calculator`,
`check`, `appleLogo`; `profile` and `diskette` are declared for components), `text` for the rest and
`dither-1bit` pictures. No shared example needed a variant or an omission. The gallery examples, all with
`packs: ["lisa"]`, device `desktop` and chrome `none`, show the Office System 1.0 of 1983:
`shared/patterns/lisa-desktop.mockitdown` (also the conformance case `lisa-screen`), `lisa-running.mockitdown`
(LisaWrite over LisaCalc, the status panel's `Image(systemName: "apple.logo")`) and `lisa-draw.mockitdown`
(LisaDraw); each places its windows and the bottom row of icons in the `Desktop` with `.offset`, the windows
ending above y 288. `python/examples/site/docs/retro/lisa.md` opens with all three; its component file's
`DeskIcons` now stands along the bottom. The notice names Apple, the Apple logo, Lisa, LisaWrite, LisaCalc,
LisaDraw, LisaGraph, LisaList, LisaProject and ProFile. Tests: IT-75, IT-77, IT-78.

## Black-and-white Macintosh, System 1 – 6 — `shared/packs/mac-classic/` (R-PACK-008.C18, C19)

The pack has no requirement of its own; R-PACK-008 names its examples and period. Like `lisa` it includes
the `mac-1bit` partial and overrides it in `pack.css` only (the partial is unchanged, so `lisa` is
unaffected), drawing the 512 × 342 screen in `ink` and `paper` (black and white, swapped in dark) over the
`desktop` token, the 50 % dither, now in both token sets so the dark screen never takes `base`'s desktop.
The colour and grey tokens (`color-*`, `fg-3`, `grey`, `callout`, `code-comment`, `map-park`,
`map-water`) are black, or white in dark; the chart series keep their greys, drawn through the dither.

| Part | Elements | How it is drawn |
|---|---|---|
| The Apple menu | `AppleMenu` (menu) | the trigger is 34 points wide; its label is a 12 × 14 `currentColor` box masked by an inline SVG data URL of the Apple logo (ADR-16.D1, D4), replacing the partial's neutral four-petal glyph; pulled down it is reversed, so the logo turns paper |
| The logo as an icon | `Image(systemName: "apple.logo")` | `apple.logo` maps to the glyph `appleLogo`, the same pixels in a 16 × 16 box |
| MultiFinder | `MultiFinderIcon` (label) | pushed to the menu bar's right end (`margin-left: auto`); `::before` is a small application diamond |
| MacWrite's ruler | `Ruler` (divider, `kind: ruler`) | 34 points: inch and eighth marks and the margin and indent markers as background gradients; `::before` the line-spacing boxes, `::after` the four alignment boxes, the first reversed |
| HyperCard | `StackIcon` (label, `kind: stack`), `CardArrow` (button, `kind: left/right`) | a stack is three cards offset by box shadows (also `DesktopIcon`/`FinderIcon` `kind: stack`); an arrow is a black triangle (`::before`, clip-path) and an outlined shaft (`::after`) |
| Period rules | — | charts, their swatches and a message's reactions through `filter: var(--mkd-imagery)`; framed avatars, tags, events, Gantt bars, banners and bubbles; a segmented control as radio buttons; a toggle as a check box crossed when on (overriding the partial's dithered on-track); a plain square search field; a centred toast with a 4-point double border; a picture without an image framed; an icon-only button whose icon fell back to text as wide as the word; the terminal's window bar hidden; the screen's surround black |

The period: `palette` `["#000000", "#ffffff"]` for both appearances, the core icons `doc`, `doc.text`,
`folder`, `printer`, `trash`, `archivebox`, `clock`, `number`, `checkmark` and `apple.logo` mapped to the
glyphs `document`, `folder`, `printer`, `trash`, `disk`, `clock`, `calculator`, `check` and `appleLogo`
(the document, folder, printer, clock, calculator and check pixels shared with `lisa`; the trash can, the
hard disk and the logo drawn for the Mac), `text` for the rest and `dither-1bit` pictures. No shared
example needed a variant or an omission. The gallery examples, all with `packs: ["mac-classic"]`, device
`desktop` and chrome `none`: `shared/patterns/mac-classic-desktop.mockitdown` (the Finder with the Apple
menu pulled down; also the conformance case `mac-classic-screen`), `mac-classic-running.mockitdown`
(MacWrite over MacPaint under MultiFinder), `mac-classic-paint.mockitdown` (MacPaint) and
`mac-classic-hypercard.mockitdown` (the Home card); each places its windows, palettes and icons in the
`Desktop` with `.offset`, MacPaint and HyperCard over a white `.background(.background)`.
`python/examples/site/docs/retro/mac-classic.md` opens with all four in place of its former Finder
section. The notice names Apple, the Apple logo, Macintosh, Finder, MacPaint, MacWrite and HyperCard.
Tests: IT-75, IT-77, IT-78.

## Windows 2.x — `shared/packs/win2/` (R-PACK-008.C20, C21)

The pack has no requirement of its own; R-PACK-008 names its examples and period. It draws Windows 2.03's
default colour scheme on the 640 × 480 VGA screen, taken from the Windows 2.03 screenshots on toastytech's
GUI Gallery, in place of its earlier grey desktop, white menu bars and dark blue caption: light tokens
`desktop`, `menu-bg` `#55ffff`, `caption-bg` `#5555ff`, `caption-inactive-bg` `#ffffff`, `caption-title-bg`
`#000000` with `caption-fg` white, `menu-hilite-bg` `#ff5555`, `dialog-frame` and `workspace` `#5555ff`,
`frame`/`frame-line` and `scroll-bg`/`scroll-dither` the two colours of the 50 % dithers; the dark set is a
monochrome inversion on a black desktop that defines every token `base` would otherwise supply (`desktop`,
the map colours, `callout`). The `font` stack is now fixed-pitch (`Fixedsys`, `Terminal`, … `monospace`).

| Part | Elements | How it is drawn |
|---|---|---|
| Window frame | `Window` (card) | a 1-point line, 3 points of `repeating-conic-gradient` dither, the caption and client area each in their own line |
| Caption | `Window`'s header | the system-menu box (`::before`, line gradients), the title in a `caption-title-bg` box (`.mkd-card__titles`), the minimise and maximise boxes as background gradients with the outlined ⇩ ⇧ arrows a `currentColor` box masked by one inline SVG (`::after`); `.variant(.inactive)` changes only `background-color`; the frame chrome `window` draws the same caption with each arrow masked in its `i[data-btn]` |
| Menus | `MenuBar`, `MenuBarItem`, `PopupMenu`, `MenuItem` | cyan bars and popups; a chosen command or open title `menu-hilite-bg` with white text; a greyed command's letters a dither clipped to the text (`background-clip: text`); the bar wraps when narrow |
| Iconic windows | `IconicWindow` (label) | the 32-point glyph alone, the title clipped to 1 × 1 point (kept for assistive technology), placed with `.offset` |
| Executive | `DriveBar`, `DriveIcon`, `PathLine`, `FileList` | a drive is its letter, then a slotted box (`::after`); the path follows the drives in the bar; `FileList` defaults to one column |
| Scroll bars | `ScrollBar`, `VScrollBar`, `SizeBox` (color, `sizebox`) | dithered shafts, arrows with stems (U+2190–2193) in white boxes; the size box where the bars meet |
| Clock | `ClockFace` (color, `clockface`) | radial and repeating conic gradients for the sixty dots and the hour marks; the hands are `::before` and `::after` rotated to ten past ten |
| Excel | `Worksheet` (spreadsheet) | the formula bar without `fx`, white headers ruled in black, grey cell lines, the active cell framed by an inset shadow, no sheet tabs |
| Dialogs | `DialogBox`, `MessageBox` | a 1-point line and the light blue modal frame as inset shadows; a message box with a title gets a caption bar (`:has(> .mkd-dialog__header)`) and no modal frame |
| Period rules | — | a heat map's shades and a message's reactions through `filter: var(--mkd-imagery)`; chart areas opaque; framed avatars, tags, events, Gantt bars and bubbles; a segmented control as radio buttons; a toggle as a check box crossed when on; a plain search field; a centred toast with the light blue frame as its border; a picture without an image framed; an icon-only button whose icon fell back to text as wide as the word; the screen's surround black |

The period: `palette` the sixteen EGA colours for both appearances, `text` fallback and `dither-palette`
pictures. The pack's `icons` aliases are gone: its own glyphs `hand`, `exclamation` (a triangle),
`question`, `asterisk`, `application`, `drive`, `file`, `executive` (the floppy disk of the iconised MS-DOS
Executive), `paint` (the palette), `notepad`, `cardfile`, `write`, `calendar`, `clock`, `calculator`,
`pencil`, `rectangle`, `oval`, `check` and PageMaker's `pointer`, `line`, `perpline`, `roundrect` and `crop`
(the hand, question, asterisk, calendar, clock, calculator, pencil, rectangle and oval pixels shared with
`win1`), with the core icons `exclamationmark.triangle`, `questionmark.circle`, `info.circle`,
`xmark.circle`, `number`, `palette`, `square`, `circle`, `doc`, `doc.text`, `checkmark`, `archivebox` and
`app` mapped to them. No shared example needed a variant or an omission. The gallery examples, all with
`packs: ["win2"]`, device `desktop` and chrome `none`: `shared/patterns/win2-desktop.mockitdown` (the
MS-DOS Executive in front of the Clock; also the conformance case `win2-screen`), `win2-running.mockitdown`
(Microsoft Excel 2 in front of Windows Write) and `win2-pagemaker.mockitdown` (Aldus PageMaker 1.0 with
its Toolbox); each places its windows and icons in the `Desktop` with `.offset`, the active window last.
`python/examples/site/docs/retro/win2.md` opens with all three in place of its former desktop section.
Windows 2 showed no logo, so the pack has no notice. Tests: IT-75, IT-77, IT-78.

## NeXTSTEP 3.3 — `shared/packs/nextstep/` (R-PACK-008.C22, C23)

The pack has no requirement of its own; R-PACK-008 names its examples and period. It draws NeXTSTEP 3.3 on
the monochrome MegaPixel display (1120 × 832, device `screen`), compared with the NeXTSTEP 2.0 and 3.3
screenshots on toastytech's GUI Gallery, in the display's four greys only: every colour token of both
appearances is `#000000`, `#555555`, `#aaaaaa` or `#ffffff`. The light set gives the base colour, chart,
map, callout, marquee and menu tokens greys (`color-*` and `chart-*` now greys, `menu-sel` white); the
dark set turns the greys round (dark grey cells, white text, black fields, a black workspace, the key title
white with black text) and defines every token `base` would otherwise supply, in place of its former
"NeXTSTEP Color on darker greys" with a slate-blue selection.

| Part | Elements | How it is drawn |
|---|---|---|
| The NeXT logo | `DockTile(icon: "Workspace")`, the glyph `nextLogo` | the glyph's `svg` painted `--mkd-logo-cube` and masked by `--mkd-next-logo`, an inline SVG of the cube tilted 28° with its left, bottom and front faces and the letters N, e, X, T cut out of the front (`fill-rule: evenodd`), so the tile's grey shows through the letters; 54 points on a Dock tile |
| Own icons | `glyphs` | 16 × 16 pixel drawings, `crispEdges`: `folder`, `document`, `application`, `home`, `computer`, `disk`, `recycler`, `printer`, `mail`, `clock`, `calendar`, `calculator`, `librarian`, `edit`, `terminal`, `preferences` (the clock and calendar the Preferences tile shows), `check`, Mail's `arrowUp`, `arrowDown`, `deleteSign`, `find`, `compose`, `reply`, `forward`, `mailboxes`, `improv` and `picture`; 40 points on Dock tiles and Workspace icons |
| Improv | `CategoryTile` (chip, variant `category`) | a raised cell with a small black square before the bold name |
| Period rules | — | a heat map's shades and a message's reactions through `filter: var(--mkd-imagery)`; chart areas opaque; framed avatars, tags, events, Gantt bars, bubbles and picture placeholders; a segmented control as a radio matrix (a sunken round `::before`); a `Toggle` as a raised box before its label, its tick an SVG mask in `::after`; a plain search field; a toast as a panel centred in the screen with a thick top edge and no shadow; raised square chips; an icon-only button whose icon falls back to text as wide as the word |

The period: `palette` the four greys for both appearances, `text` fallback and `dither-palette` pictures
(the grey filter above). The `icons` aliases now name the pack's glyphs (`Workspace` → `nextLogo`, `Mail` →
`mail`, `Edit` → `edit`, `Delete` → `deleteSign` …), and `period.icons` maps the core icons `folder`, `doc`,
`doc.text`, `app`, `house`, `archivebox`, `trash`, `printer`, `envelope`, `clock`, `calendar`, `number`,
`book`, `square.and.pencil`, `pencil`, `gear`, `checkmark`, `arrow.up`, `arrow.down`,
`arrowshape.turn.up.left`, `forward`, `paperplane` and `photo` to them. `Renderer.icon` looks a name up in
`period.icons` (as written, its alias, the shared glyph it resolves to) before the pack's glyphs, and the shared
set resolves `deleteSign` to `trash` and `compose` to `square.and.pencil`; so `period.icons` also maps Mail's
`Delete` and `Compose` as written, or they would draw the Recycler and Edit's icon. No shared example needed a variant or an omission. The gallery
examples, all with `packs: ["nextstep"]`, device `screen` and chrome `none`:
`shared/patterns/nextstep-desktop.mockitdown` (the Workspace Manager; also the conformance case
`nextstep-screen`), `nextstep-running.mockitdown` (Mail in front of Edit, the Message menu torn off) and
`nextstep-improv.mockitdown` (Lotus Improv beside its chart); each places the main menu at the top-left
corner, its windows and miniwindows and the Dock in the `Workspace` with `.position`, the key window
last. `python/examples/site/docs/retro/nextstep.md` opens with all three in place of its former Workspace
section. Tests: IT-75, IT-77, IT-78.

## Windows 3.1 — `shared/packs/win31/` (R-PACK-008.C24, C25)

The pack has no requirement of its own; R-PACK-008 names its examples and period. It draws Windows 3.1 in the
Windows Default colour scheme on the 800 × 600 Super VGA screen (device `desktop`), compared with the Windows 3.1
screenshots on toastytech's GUI Gallery, in the sixteen colours of the VGA palette only: every colour token of both
appearances is one of them. The light set now gives the desktop Windows 3.1's light grey (`#c0c0c0`, teal until
#117, which was Windows 95's), and sets the tokens `base` would supply (`callout`, `menu-sel`, the menu bar and
menu text tokens, `menu-shadow`) in VGA colours; the dark set, the high-contrast scheme on a black desktop, defines
the same and replaces its two colours outside the palette (`color-brown`, `color-blue`). New tokens: `felt`
(Solitaire's table), `card-face`, `card-back`, `card-red`, `card-black`, `box-bg` and `box-fg` (the period rules),
`icon-caption-bg` now transparent (a minimised application's name stands on the desktop without a box).

| Part | Elements | How it is drawn |
|---|---|---|
| The Windows logo | `WindowsLogo()` (role `icon`, the glyph `windowsLogo`) | the glyph's `svg`, 32 × 28 points, masked by `--mkd-windows-logo` (an inline SVG of the waving flag and its trailing squares); its black background shows as the frame, four `linear-gradient` layers paint the panes red, green, blue and yellow inside it |
| Program icons | `ProgramItem`, `DesktopIcon`, the `icons` aliases (`FileManager` → `winfile` …) | the pack's own 16 × 16 pixel glyphs in VGA colours (`fill` per colour, `crispEdges`) shown at 32 × 32, without the bevelled box the stylesheet drew round them before #117 |
| Program groups | `ProgramGroupIcon` | the minimised group's little window with six coloured squares, drawn on the label's `::before` (the label has no glyph) |
| Paintbrush | `PaintToolbox` (grid, variant `painttools`), `PaintTool` (button, variant `painttool`), `LineSizeBox` (role `color`, variant `linesize`), `PaintPalette` (swatches, variant `paint`) | eighteen tools in two columns of white cells on black lines, the chosen one reversed; five line widths with the marker drawn by gradients; the foreground-and-background box (`::before`) beside 14 × 2 framed colours |
| Solitaire | `Felt` (zstack, kind `felt`), `PlayingCard` (label, variant `card`, kinds `back`, `empty`, `hearts`, `diamonds`, `spades`, `clubs`) | the green table; 71 × 96 cards, the rank and a small suit at the top left and a large suit (`::after`, a Unicode suit sign) in the middle, red for hearts and diamonds; the back a blue crosshatch in a white margin, an empty place its outline |
| Period rules | — | as `win2`'s: a heat map's shades and a message's reactions through `filter: var(--mkd-imagery)`; chart areas opaque; framed avatars, tags, events, Gantt bars and bubbles; a segmented control as radio buttons; a `Toggle` as a check box crossed when on (the base switch-on colour overridden); a toast as a message box framed in navy in the middle of the screen; a plain search field; text-fallback icon buttons as wide as the word; pictures through the dither |

A screen with chrome `none` has no border, so its content is exactly the device's 800 × 600 (a black surround
is drawn outside it with a `box-shadow`). A scroll bar given the row's width (`data-fill~="x"`) takes it.

The period: `palette` the sixteen VGA colours for both appearances, `text` fallback and `dither-palette`
pictures. `period.icons` maps the core icons `doc`, `doc.fill`, `doc.text`, `folder`, `folder.fill`, `printer`,
`calendar`, `clock`, `number`, `pencil`, `square.and.pencil`, `paintbrush`, `gear`, `terminal`, `app`, `checkmark`,
the four chevrons, `scissors` and `textformat` to the pack's glyphs; the other `icons` aliases (the Control Panel's
applets) still name shared icons, which the period writes as words. No shared example needed a variant or an
omission. The gallery examples, all with `packs: ["win31"]`, device `desktop` and chrome `none`:
`shared/patterns/win31-desktop.mockitdown` (Program Manager with its Main group; also the conformance case
`win31-screen`), `win31-running.mockitdown` (File Manager and Paintbrush behind Solitaire) and
`win31-write.mockitdown` (Write behind its About box with the logo); each places its windows on the `Desktop`
with `.offset`, the active one last. `python/examples/site/docs/retro/win31.md` opens with all three in place of the stylesheet.
former Program Manager section. Tests: IT-75, IT-77, IT-78.

## Windows 95 — `shared/packs/win95/` (R-PACK-008.C26, C27)

The pack has no requirement of its own; R-PACK-008 names its examples and period. It draws Windows 95 in the
Windows Standard colour scheme on an 800 × 600 Super VGA screen in 256 colours (device `desktop`, 640 × 480 until
#118), compared with the Windows 95 screenshots on toastytech's GUI Gallery. Only the twenty static colours of the
256-colour system palette are painted: every colour token of both appearances and every colour written in
`pack.css` is one of them. The light set replaces `#dfdfdf` (the 3D light, in every bevel token), `#ffffe1` (tooltip,
note), `#ffff80` (folder), `#ff8000` and `#e8590c` with palette colours, and sets `menu-sel`; the dark set, High
Contrast Black, defines `callout`, `color-orange` and `menu-sel` rather than take `base`'s. New tokens: `paint-workspace`,
`led-bg`, `led-fg`, `mine-1` … `mine-8`, `mine-exploded`, `ruler-bg` and the logo's `logo-red`, `logo-green`,
`logo-blue`, `logo-yellow` and `logo-frame`.

| Part | Elements | How it is drawn |
|---|---|---|
| The Windows logo | `StartButton` (default icon `start` → the glyph `windowsLogo`), `WindowsLogo()` (role `icon`) | the glyph's `svg`, 16 × 14 points, masked by `--mkd-windows-logo` (win31's inline SVG of the waving flag and its trailing squares); the frame colour behind four `linear-gradient` panes in the logo tokens |
| The Start menu | `StartMenu` (defaults `Windows`, `95`), `StartMenuItem` | the banner as before; items 38 points high with 32-point icons |
| Icons | the `icons` aliases (`my.computer` → `computer` …), `period.icons` | 89 own 16 × 16 pixel glyphs in palette colours (`fill` per colour, `crispEdges`), 32 × 32 on `DesktopIcon`, large `FileIcon`, `ControlPanelItem` and `StartMenuItem`; Paint's tools and some accessories copied from `win31`'s; the check mark the system's 7 × 7 tick placed pixel for pixel in the 13-point box |
| Windows | `Window` | the caption's 16-point icon, then the title, Minimize and Maximize (`order`) and Close; windows and the Start menu above the desktop icons (`z-index`) |
| WordPad | `Ruler` (divider, kind `ruler`), `RichEdit` (textfield, variant `richedit`) | tick marks by gradients on the white band; Times New Roman on white in a sunken well, the text's line breaks kept |
| Minesweeper | `MineCounter` (text, variant `led`), `FaceButton` (button, variant `face`, the glyph `smiley`), `MineField` (grid, variant `minefield`), `MineCell` (label, variant `minecell`, kinds `hidden`, `flag`, `open`, `n1` … `n8`, `mine`, `exploded`) | red digits on black; the sunken panel holding the counters and the face (`:has`); 16-point cells, raised when hidden, the count in its colour token, the flag and mine drawn by gradients |
| Paint | `PaintToolBox` (grid, variant `painttools`), `PaintTool` (button, variant `painttool`), `Workspace` (zstack, variant `paint`), `ColorBox` (swatches, variant `paint`) | sixteen raised 25-point tools in two columns above the sunken options box (`::after`), the chosen one pressed and dithered; the grey workspace round the white canvas; the current colours (`::before`) beside 14 × 2 sunken swatches |
| Period rules | — | as `win31`'s, in this pack's tokens: dithered heat maps and reactions, opaque chart areas, framed avatars, tags, events, Gantt bars and bubbles; option-button segmented controls; a `Toggle` as a check box ticked when on; a toast as a message box with a raised border in the middle of the screen; square chips and reactions; a plain search field (its icon hidden); text-fallback icon buttons as wide as the word |

A `DesktopIcon` is 74 points wide and centres its name, so a wider word, as Neighborhood in DejaVu Sans (78 points), hangs
over both sides by 2 points; nothing is cut, and the name stays whole.

A screen with chrome `none` has no border, so its content is exactly the device's 800 × 600; the root `VStack`
holding the `Taskbar` fills it and the `Desktop` takes what the taskbar leaves.

The period: `palette` the twenty static colours for both appearances, `text` fallback and `dither-palette`
pictures. `period.icons` maps `doc`, `doc.fill`, `doc.text`, `doc.richtext`, `folder`, `folder.fill`, `printer`,
`trash`, `trash.fill`, `gear`, `number`, `pencil`, `paintbrush`, `terminal`, `app`, `macwindow`, `checkmark`,
`envelope`, `tray`, `photo`, `questionmark.circle`, `globe`, `briefcase`, `desktopcomputer`, `clock`, `speaker`,
`scissors`, `doc.on.doc`, `doc.on.clipboard`, `arrow.uturn.backward`, `xmark`, `square.and.arrow.down`, `bold`,
`italic`, `underline`, the three text alignments, `list.bullet` and the four chevrons to the pack's glyphs; every
`icons` alias names a glyph. `magnifyingglass` is left unmapped, so a search field shows no magnifier. A glyph whose
name is a core icon's (`flag`, `list`) draws that icon too (R-PACK-031.C8). No shared example needed a variant or an
omission. The gallery examples, all with `packs: ["win95"]`, device `desktop` and chrome `none`, each a `Desktop`
above the `Taskbar`, windows placed with `.position`, the active one last:
`shared/patterns/win95-desktop.mockitdown` (My Computer and the open Start menu; also the conformance case
`win95-screen`), `win95-running.mockitdown` (Explorer and WordPad behind Minesweeper) and `win95-paint.mockitdown`.
`python/examples/site/docs/retro/win95.md` opens with all three in place of its former desktop section. Tests: IT-75,
IT-77, IT-78.

## Mac OS 9 — `shared/packs/macos9/` (R-PACK-008.C28, C29)

The pack has no requirement of its own; R-PACK-008 names its examples and period. It draws Mac OS 9.2 with the
Platinum appearance on the 800 × 600 screen of the Mac OS 9.2.2 screenshots on toastytech's GUI Gallery (device
`screen`, chrome `none`; the default device stays the 640 × 480 `desktop` window), in millions of colours. The
desktop is the solid blue `#31427b` read from those screenshots (a lavender-grey dither until #119), `#1c274a` in
dark. The dark set now defines every colour token the light set does (the named colours, chart series and terminal
colours were missing). New tokens: `desktop-fg`, the logo's `logo-1` … `logo-6` (green, yellow, orange, red, purple,
blue), brushed metal's `metal-hi`, `metal`, `metal-lo`, `metal-dk`, QuickTime's `lcd`, `lcd-fg`, `ruler-bg`, and the
movie picture's `movie-sky`, `movie-sun`, `movie-sea`, `movie-wave`, `movie-hill`, `movie-tower`, `movie-band`,
`movie-boat` and `movie-sail` (named by the pattern as `.fill(.movieSky)` …, so no colour is written in it).

| Part | Elements | How it is drawn |
|---|---|---|
| The Apple logo | `AppleMenu` (default icon `appleLogo`), `Image(systemName: "apple.logo")` | the glyph `appleLogo` (the bitten apple's silhouette); its `svg` gets `fill: none`, the six stripes as a `linear-gradient` (`--mkd-logo-stripes`) and the mask `--mkd-apple-logo`, gsos's inline SVG of the apple and its leaf |
| The Application menu | `ApplicationMenu` (default icon `finder`) | the frontmost application's own icon (`finder`, `appleWorks`, `quickTime`, `simpleText` …) and name |
| Icons | the `icons` aliases (`Finder` → `finder` …), `period.icons` | 50 own vector glyphs in colour (`fill` per part, smooth `geometricPrecision`): the Finder's face, the disk, CD, folders, documents, applications, the Trash, the Apple Menu Items, SimpleText, AppleWorks, QuickTime and its six buttons, the Control Strip's modules, the toolbars' save, cut, copy and paste, arrows; the Finder's large icons stay drawn in CSS from their `kind` |
| Proxy icons | `Finder(…, systemImage:)`, `Window(…, systemImage:)` | the header's `.mkd-card__icon` before the title, both centred on the pinstripes with a platinum gap (`:has`) |
| AppleWorks | `Ruler` (divider, kind `ruler`) | inch and eighth marks by gradients on the white band, the margin and indent triangles by `conic-gradient`s |
| QuickTime Player | `MetalWindow` (card, variant `metal`; `Window`'s variants gain `metal`), `TimeBar` (hstack), `TimeSlider` (slider, kind `time`), `RoundButton` (button, variant `round`) | a rounded grey gradient frame with flat boxes and no pinstripes, the movie's `Canvas` framed in black; the LCD strip with the time in the fixed-width font and the playhead's triangle; 26-point round buttons (34 with `.controlSize(.large)`) with a radial gradient |
| Period rules | — | Platinum radio-button segmented controls; a `Toggle` as a check box with a check mark masked from SVG when on (base's switch colour overridden); a plain search field (its icon hidden); a toast as an alert box framed on every side in the middle of the screen; square framed avatars, tags and message bubbles; text-fallback icon buttons as wide as the word |

The period: `palette` `truecolor`, `text` fallback and `photo` pictures. `period.icons` maps `doc`, `doc.text`,
`doc.richtext`, `note.text`, `folder`, `trash`, `archivebox`, `externaldrive`, `internaldrive`, `opticaldisc`, `app`,
`square.grid.2x2`, `printer`, `checkmark`, `gear`, `gearshape`, `slider.horizontal.3`, `globe`, `envelope`, `tray`,
`paperplane`, `photo`, `film`, `play`, `pause`, `backward`, `forward`, `speaker`, `display`, `desktopcomputer`,
`clock`, `number`, `questionmark.circle`, `apple.logo`, `scissors`, `doc.on.doc`, `doc.on.clipboard`,
`square.and.arrow.down`, `keyboard`, `book`, `link`, the chevrons and the arrows to the pack's glyphs; every `icons`
alias names a glyph. `magnifyingglass` is left unmapped, so a search field shows no magnifier, and `video` too, so a
video-call button reads Video rather than show a film. No shared example needed a variant or an omission. The gallery
examples, all with `packs: ["macos9"]`, device `screen` and chrome `none`, each a `Desktop` with the `MenuBar` first,
windows and icons placed with `.position`, the active window last: `shared/patterns/macos9-desktop.mockitdown` (the
Finder with the Apple menu pulled down; also the conformance case `macos9-screen`), `macos9-running.mockitdown`
(AppleWorks in front of SimpleText) and `macos9-quicktime.mockitdown` (QuickTime Player 4).
`python/examples/site/docs/retro/macos9.md` opens with all three in place of its former Finder section. Tests: IT-75,
IT-77, IT-78.

## CDE on Solaris 8 — `shared/packs/cde/` (R-PACK-008.C30, C31)

The pack has no requirement of its own; R-PACK-008 names its examples and period. It draws the Common Desktop
Environment 1.4 of Solaris 8 on a Sun workstation's 1152 × 900 screen (device `desktop`, 1152 × 864 until #120) in
256 colours, compared with the Solaris 8 CDE screenshots on toastytech's GUI Gallery. The light tokens are the Solaris
default palette's colour sets as those screenshots show them (a 15-bit capture, so the values are the ones on the
screen): window background `#adb5c6` with the shadows `#dedee7` / `#5a636b` and select colour `#9494a5`, the active
frame `#b54a7b` (`#deadc6` / `#522139`, white title), the text background `#fff7ef`, the workspace buttons
`#63639c` (`#b5b5d6` / `#29294a`, white labels) and the backdrop `#524a8c` with the logo's face `#5a529c` and shadow
`#31315a`. The dark set is a Charcoal palette with a teal active frame; both sets define every colour token base
defines. New tokens: `ws-fg`, `ws-ts`, `ws-bs`, `ws-raised`, `ws-sunken`, `backdrop-3`, `text-fg`, `view-bg`,
`check`; `ws-1` … `ws-4` are all the workspace buttons' colour, as Solaris gives them one colour set.

| Part | Elements | How it is drawn |
|---|---|---|
| The workspace and the Solaris backdrop | `Workspace` (zstack) | the backdrop colour; `::after` paints the logo's face and `::before`, one point lower and to the right, its shadow, both masked by `--mkd-solaris-logo` (an inline SVG of the sun's seven rays and dome, the swoosh and the word SOLARIS) tiled `0 0 / 113px 88px repeat` behind the windows (`isolation`, `z-index: -1`) |
| The Solaris logo | `SolarisLogo` (icon `solarisLogo`, variant `logo`) | the empty glyph `solarisLogo` given the backdrop colour and the same mask at 113 × 88 |
| The Front Panel | `FrontPanel`, `FrontPanelControl`, `WorkspaceSwitch` (four columns: `24px minmax(0, 124px) minmax(0, 124px) 28px`, overriding the renderer's equal columns), `WorkspaceButton`, `SwitchControl` | 84 points high with a handle at each end (`::before`, `::after`: a raised grip of lines under the minimise bar or the window-menu dot); each control 58 wide, its label kept for readers only, its 48-point icon below a raised strip with △ (`::before`); the switch's buttons in the workspace buttons' set, sunken when current |
| Minimised windows | `DtWindowIcon` (label) | a 66 × 76 raised square holding the 40-point icon and the clipped name |
| The File Manager | `IconPath` (hstack of `DtIcon`), `DtIconGrid`, `DtIcon` | the iconic path's folders joined by 2-point lines (`::before`); the path an etched field on the window background; the icon view sunken on the select colour (`view-bg`), a selected icon outlined in the active colour |
| The Calendar | `CalendarMonth` (grid, seven columns), `CalendarDay` (card) | the day names over squares ruled in the foreground colour, each day's number in a small raised box, its appointments below; an empty square for another month's day; the selected day outlined in the active colour |
| Text | `XmScrolledText`, `DtTerm` | the cream text set, spaces kept (`pre-wrap`), a scroll bar down the right side of a scrolled text |
| Icons | the `icons` aliases (`Dtfile` → `homeFolder` …), `period.icons` | 43 own 16 × 16 pixel glyphs (`crispEdges`) drawn only in CDE's static colours: folder, go up, document, text file, colour pixmap, bitmap, executable, the Front Panel's home folder drawer, text editor, mailbox, calendar, clock, printer, help, trash, lock, Exit, globe, the Style Manager's nine settings, terminal, calculator, application manager, the Motif symbols (error, warning, information, question, working), check and arrows |
| Period rules | — | Motif radio-box segmented controls with diamonds; a `Toggle` as a bevelled square toggle button filled with the select colour when on (base's switch colour overridden); a plain search field; a toast as a message box framed in the active colour in the middle of the screen; framed avatars, tags, events and bubbles on the text set; square status dots, markers and counts; dithered heat maps and reactions, opaque chart areas; text-fallback icon buttons as wide as the word |

The period: `palette` `{light, dark}`, each the appearance's colour-set colours followed by CDE's sixteen static
icon colours (`#000000`, `#ffffff`, `#ff1042`, `#39ff31`, `#5252ff`, `#ffff00`, `#00ffff`, `#ff00ff` and the greys
`#dedede` … `#212121`, as the Icon Editor shows them in the screenshots), `text` fallback and `dither-palette`
pictures. Decided in #120: CDE on a 256-colour display allocates its eight colour sets (background, foreground, top
and bottom shadow, select) and its icons' static colours from the colormap, so those lists are what a mockup may
paint; the semantic and chart colours are static colours. `period.icons` maps `doc`, `doc.text`, `doc.richtext`,
`note.text`, `folder`, `photo`, `archivebox`, `tray`, `envelope`, `paperplane`, `calendar`, `clock`, `printer`,
`questionmark.circle`, `book`, `trash`, `lock`, `power`, `globe`, `terminal`, `square.and.pencil`, `pencil`, `gear`,
`gearshape`, `slider.horizontal.3`, `square.grid.2x2`, `app`, `number`, `checkmark`, `xmark.circle`,
`exclamationmark.triangle`, `info.circle`, `palette`, `textformat`, `keyboard`, `computermouse`, `speaker`, `display`,
`desktopcomputer`, `macwindow`, `hourglass`, the chevrons and the arrows; every `icons` alias names a glyph;
`magnifyingglass` is left unmapped. No shared example needed a variant or an omission. The gallery examples, all with
`packs: ["cde"]`, device `desktop` and chrome `none`, each a `Workspace` with windows and icons placed with
`.position`, the active window last, and the `FrontPanel` unpositioned at the bottom:
`shared/patterns/cde-desktop.mockitdown` (the File Manager on the home folder; also the conformance case
`cde-screen`), `cde-running.mockitdown` (the Text Editor in front of the Mailer and a Terminal) and
`cde-calendar.mockitdown` (the Calendar in front of the Style Manager). `python/examples/site/docs/retro/cde.md` opens
with all three in place of its former desktop section; its component `StandardFrontPanel` uses the four-column switch.
Tests: IT-75, IT-77, IT-78.

## Mac OS X Aqua, 10.2 Jaguar — `shared/packs/aqua/` (R-PACK-008.C32, C33)

The pack has no requirement of its own; R-PACK-008 names its examples and period. Its system examples show Mac OS X
10.2 Jaguar on the 1024 × 768 screen (device `screen`, chrome `none`; the default device stays the 720 × 500 `desktop`
window), in millions of colours, compared with the Mac OS X 10.1 screenshots on toastytech's GUI Gallery (the
closest it has to Jaguar: the same desktop, Apple menu, Finder and Dock). The desktop's wave gradient takes its blues
from those screenshots (`desktop-a` `#4973ad`, `desktop-b` `#2e599e`, `desktop-c` `#234791`; brighter until #121).
The dark set, a deepened Graphite, now defines every colour token the light set does (the named colours were
missing). New tokens: the Apple logo's gel `logo-top` `#9bc7f4`, `logo-mid` `#357ccc`, `logo-bot` `#68acf3` and
`logo-rim` `#173484`, slate greys in dark.

| Part | Elements | How it is drawn |
|---|---|---|
| The Apple logo | `AppleMenu` (default icon `appleLogo`), its alias `SystemMenu`, `Image(systemName: "apple.logo")` | the glyph `appleLogo` (the bitten apple's silhouette); its `svg` gets `fill: none`, a gel gradient of the four logo tokens under a soft white highlight and the mask `--mkd-apple-logo`, gsos's and macos9's inline SVG of the apple and its leaf; white (`on-menu-hi`) while the Apple menu is pulled down. The neutral gel orb drawn until #121 is gone |
| Icons | the `icons` aliases (`Finder` → `finder`, `Safari` → `safari` …), `period.icons` | 82 own vector glyphs in colour (`fill` per part, smooth `geometricPrecision`): the Finder's face, the hard disk, CD, folder, document, the Applications "A", the Trash, the toolbar's places, the Dock's applications (Mail's stamp, iChat, Safari's compass, iTunes's CD, iPhoto, iCal, QuickTime, TextEdit, Sherlock, Terminal, Address Book, System Preferences), Mail's toolbar, iTunes's sources and transport buttons, Safari's buttons, System Preferences' panes, the menu extras and arrows; transport and navigation glyphs take the text colour |
| Finder icons, the Dock, alerts | `FolderIcon`, `DiskIcon`, `DocumentIcon`, `ApplicationIcon`, `PreferenceIcon`, `DockItem`, `Alert` | the pack's own picture at 46 points (34 for a preference pane, 64 in an alert) without the glossy tile, which now holds only an icon written as its word; the CSS-drawn folder, disk and document pictures are gone; a label inside a window is no longer drawn in the desktop's white |
| The Dock | `Dock` | one row (`nowrap`, `max-content`), its pictures with a soft shadow, centred on the screen's bottom edge by `.position(x: 512, y: 735.5)` |
| Proxy icons, the toolbar button | `Window(…, systemImage:)`, `MetalWindow(…, systemImage:)` | the header's `.mkd-card__icon` before the centred title; the white lozenge at the right of the title bar of a window whose body starts with a `Toolbar` |
| The Finder toolbar | `ToolbarButton`, `SegmentedControl` in a `Toolbar` | 32-point own pictures; Back as a gel bead around the arrow; a segmented control in a toolbar keeps the gel segments of the View buttons |
| iTunes | `SourceList` (list), `SourceItem` (listitem) | a white list framed in grey, 16-point source icons, the selection in the highlight colour |
| Safari | `BookmarksBar` (toolbar), `Bookmark` (button, variants `bookmark`, `folder`) | a 20-point row of plain 11-point text items, a folder's small down arrow drawn by a `conic-gradient` |
| Period rules | — | Aqua radio-button segmented controls (gel beads, blue with the dark dot when chosen) outside toolbars; a `Toggle` as an Aqua check box, blue gel with a check mark masked from SVG when on (base's switch colour overridden); a plain rounded search field (its icon hidden); a toast as a pinstriped message box framed on every side in the middle of the screen; avatars as framed buddy pictures; text-fallback icon buttons as wide as the word |

`SegmentedControl` takes its items positionally (`params: ["items"]`) as base's does; until #121 a positional list
became its label, so the shared calendar and settings examples showed the list as text.

The period: `palette` `truecolor`, `text` fallback and `photo` pictures. `period.icons` maps `doc`, `doc.text`,
`doc.richtext`, `note.text`, `folder`, `trash`, `archivebox`, `externaldrive`, `internaldrive`, `opticaldisc`, `app`,
`square.grid.2x2`, `house`, `desktopcomputer`, `display`, `heart`, `globe`, `network`, `gear`, `gearshape`,
`slider.horizontal.3`, `envelope`, `tray`, `paperplane`, `photo`, `camera`, `film`, `video`, `music.note`,
`music.note.list`, `play`, `pause`, `backward`, `forward`, `speaker`, `clock`, `calendar`, `number`, `printer`,
`checkmark`, `questionmark.circle`, `apple.logo`, `lock`, `person`, `person.2`, `book`, `wifi`, `battery.100`,
`message`, `bubble.left`, `terminal`, `keyboard`, `lightbulb`, `mic`, `arrow.clockwise`, `arrowshape.turn.up.left`,
`arrowshape.turn.up.left.2`, `arrowshape.turn.up.right`, `square.and.pencil`, `plus`, `shuffle`, `repeat`, `eject`,
`list.bullet`, `sidebar.left`, `square.grid.3x3`, `moon`, `sparkles`, `circle`, `cloud`, the chevrons and the arrows to
the pack's glyphs (and their filled forms); every `icons` alias names a glyph. `magnifyingglass` is left unmapped, so a
search field shows no magnifier. No shared example needed a variant or an omission. The gallery examples, all with
`packs: ["aqua"]`, device `screen` and chrome `none`, each a `Desktop` with the `MenuBar` first, the hard disk, windows
placed with `.position`, the active window last, then the `Dock`: `shared/patterns/aqua-desktop.mockitdown` (the
Finder with the Apple menu pulled down; also the conformance case `aqua-screen`), `aqua-running.mockitdown` (Mail with
its drawer in front of Safari and iTunes), `aqua-itunes.mockitdown` (iTunes 4) and `aqua-safari.mockitdown` (Safari
1.0 in front of TextEdit). `python/examples/site/docs/retro/aqua.md` opens with all four in place of its former
column-view Finder, jukebox and mail sections; its components (`AquaMenuBar`, `FinderToolbar`, `StandardDock`) and
the Dock anatomy use the Apple menu, the pack's own icons and the real applications. Tests: IT-75, IT-77, IT-78.

## Windows XP, Luna — `shared/packs/winxp/` (R-PACK-008.C34, C35)

The pack has no requirement of its own; R-PACK-008 names its examples and period. Its system examples show Windows XP
in the Luna Blue style on the 800 × 600 screen of toastytech's Windows XP screenshots (device `desktop`, chrome
`none`), in 32-bit colour. The Luna Noir dark set now defines every colour token the light set does (the named
colours, the tab hot-track, the terminal and callout colours were missing). New tokens: the flag's panes `logo-red`
`#ff6e13`, `logo-green` `#8fda0b`, `logo-blue` `#5078ff` and `logo-yellow` `#fecd0b` (sampled from the start button,
the same in dark); the desktop's `bliss-sky-top`, `bliss-sky` `#2c65e8`, `bliss-haze`, `bliss-cloud`, `bliss-hill`
`#7aa12e`, `bliss-crest`, `bliss-hill-deep` and `bliss-far` (a night sky and dark hill in dark); the player's skin
`player-*`; `folderbar-bg`/`-fg`; `paint-workspace`.

| Part | Elements | How it is drawn |
|---|---|---|
| The Windows logo | `StartButton` (icon `start`), `WindowsLogo`, `Throbber`, `BrandGlyph`, the icons `windows.update` and `windows.catalog` | the glyph `windowsLogo` (the four waving panes' silhouette); its `svg` gets `fill: none`, the four logo tokens as quadrant gradients under a white sheen, and the mask `--mkd-windows-logo`, an inline SVG of the four panes (win95's flag mask curved for XP, without the trailing squares); the selector carries `[viewBox][aria-hidden]` so it outranks the older per-element icon rules |
| Bliss | `Desktop` | layered gradients in the stylesheet: clouds as soft white ellipses, the hill as an ellipse rising from below the left half with a bright crest, a far blue ridge at the right, the sky from deep blue to haze; no picture is shipped |
| Icons | the `icons` aliases (`my.computer` → `computer`, `media.player` → `mediaPlayer` …), `period.icons` | 85 own vector glyphs in colour (`geometricPrecision`): the shell's places, the Start menu's programs, Explorer's and Outlook Express's toolbar buttons, folders and drives, the user picture, the player's transport (in the current colour) and Paint's sixteen tools (win95's pixel drawings); glyph names whose first word is a mapped core icon were renamed (`myNetworkPlaces`, `oeForward`, `oeDelete`), since `period.icons` would otherwise take the alias over |
| The Start menu | `StartMenu(…, systemImage: "user.picture")`, `StartMenuPrograms`, `StartMenuPlaces`, `StartMenuItem(…, submenu:)`, `AllProgramsButton`, `CascadeMenu` | a column flex box so the footer sits at the bottom of the given height; two equal columns, 32-point icons on the left, 24 on the right; All Programs pressed in the menu highlight; the cascade a plain menu popup with 16-point icons |
| Explorer | `MenuBar` with `Throbber`, `BackButton`, `ForwardButton`, `UpButton` (icon `up`), `GoButton` (icon `go`), `GroupHeader`, `FileIcon(.tiles)` | the throbber a white box at the menu bar's end with a 22-point flag; the green arrows are the glyphs (the CSS circle is dropped when a glyph is drawn); a view holding `GroupHeader`s is white, each header bold over a rule fading to the right |
| Outlook Express | `ToolBar(.large)`, `FolderBar`, `PaneHeader`, `PreviewPane` | labels below 24-point icons; the folder bar a blue band with the folder name in 16-point Trebuchet; pane captions with a close mark; the preview's `PropertyRow`s left-aligned on a pale band above the text |
| Windows Media Player 8 | `MediaPlayer` (card), `PlayerTaskList`, `PlayerTask`, `NowPlaying`, `Playlist`, `PlaylistItem`, `PlayerStatus`, `TransportBar`, `TransportButton` | the default skin: a rounded frame in the `player-*` tokens, the title hidden behind a pill with round buttons, the task list as a wing down the left with the flag at its foot, a black screen holding Now Playing, the playlist (the current song red) and the green status line, round glossy transport buttons |
| Paint | `PaintToolBox`, `PaintTool`, `ColorBox`, `Workspace` | win95's elements in Luna colours: flat tools, the chosen one framed, square swatches, the grey workspace |
| Period rules | — | option-button segmented controls; a `Toggle` as a Luna check box with the green check masked from SVG (base's switch colour overridden); a plain search field; a toast as a cream notification balloon framed on every side in the middle of the screen; messages framed, not rounded; avatars as framed display pictures; text-fallback icon buttons as wide as the word |

The period: `palette` `truecolor`, `text` fallback and `photo` pictures. `period.icons` maps `doc`, `doc.fill`,
`doc.text`, `folder`, `folder.fill`, `trash`, `trash.fill`, `printer`, `gear`, `envelope`, `tray`, `photo`,
`questionmark.circle`, `globe`, `desktopcomputer`, `app`, `macwindow`, `music.note`, `play`, `pause`, `stop`, `backward`,
`forward`, their filled forms, `speaker`, `checkmark`, `person`, `clock`, `key`, `power`, `pencil`, `paintbrush`,
`xmark`, `shield`, `number`, `terminal`, `arrowshape.turn.up.left`, `square.and.pencil`, `arrow.left`, `arrow.right`,
`arrow.up`, `arrow.down` and the chevrons to the pack's glyphs; every `icons` alias names a glyph and draws it.
`magnifyingglass` is left unmapped, so a search field shows no magnifier. No shared example needed a variant or an
omission. The gallery examples, all with `packs: ["winxp"]`, device `desktop` and chrome `none`, each a `Desktop`
with the Recycle Bin, windows placed with `.position`, the active window last, then the `Taskbar`:
`shared/patterns/winxp-desktop.mockitdown` (My Computer under the open Start menu and All Programs; also the
conformance case `winxp-screen`), `winxp-running.mockitdown` (Outlook Express in front of Windows Media Player and My
Computer), `winxp-media-player.mockitdown`, `winxp-outlook-express.mockitdown` and `winxp-paint.mockitdown`.
`python/examples/site/docs/retro/winxp.md` opens with all five; its former desktop section is gone, its Welcome
screen shows the flag. Tests: IT-75, IT-77, IT-78.

## Windows Vista, Aero — `shared/packs/vista/` (R-PACK-008.C36, C37)

The pack has no requirement of its own; R-PACK-008 names its examples and period. Its system examples show Windows
Vista with Aero on the 1024 × 768 screen of toastytech's Windows Vista screenshots (device `desktop`, now 1024 × 768,
800 × 600 before; `wide` 1280 × 1024), in 32-bit colour. The graphite dark set now defines every colour token the light
set does (the named colours, the command bar's text and the terminal colours were missing). New tokens: the flag's
panes `logo-red` `#cd471e`, `logo-green` `#80ae3b`, `logo-blue` `#4aa3d5` and `logo-yellow` `#fbc82b` (sampled from the
orb in winvistaexplorer.png, the same in dark); the wallpaper's `aurora-base` `#0b3d4f`, `aurora-deep`, `aurora-glow`
`#8ed34a`, `aurora-lime`, `aurora-teal` and `aurora-blue` (darker in dark); the player's `player-*`, `play-orb` and
`transport-bg`; `gallery-bar`, `toolbar-bg`, `toolbar-line`, `preview-head`, `gadget-dark`, `gadget-line` and
`capacity-bar`.

| Part | Elements | How it is drawn |
|---|---|---|
| The Windows logo | `StartOrb` and `StartButton` (icon `start`), `WindowsLogo`, `BrandGlyph` | the glyph `windowsLogo` (winxp's four waving panes); its `svg` gets `fill: none`, the four logo tokens as quadrant layers of one `background` shorthand under a white sheen, and the mask `--mkd-windows-logo` (winxp's inline SVG); 22 × 20 points on the orb, which keeps its dark glass |
| The aurora | `Desktop` | layered gradients in the stylesheet: lime and green ribbons sweeping across the middle and lower left, teal and blue glows, over a deep teal; no picture is shipped |
| Icons | the `icons` aliases (`photo.gallery` → `galleryApp`, `media.player` → `mediaPlayer` …), `period.icons` | 103 own vector glyphs in colour (`geometricPrecision`): the shell's places, the Start menu's programs, Explorer's command bar, the navigation balls, drives, files, the user picture, the power and lock buttons, Quick Launch, the tray, Windows Mail's folders and toolbar, the players' and Windows Photo Gallery's controls (in the current colour); `galleryApp` and `wmDelete` are named so, since `photoGallery` and `deleteItem` resolve to the mapped core icons `photo` and `trash` and `period.icons` would take their aliases over |
| The Start menu | `StartMenu(…, systemImage: "user.picture")`, `StartMenuPrograms`, `StartMenuPlaces`, `StartMenuItem(…, submenu:)`, `AllProgramsButton`, `StartSearch`, `PowerButton`, `LockButton`, `PowerMenuButton` | a column flex box; the user's picture framed above the glass pane; 30-point program icons, the pinned programs bold; the places without icons; All Programs with the black arrow before it; Start Search and `SearchBox` draw the magnifier as a masked `::before` on their empty icon slot |
| Explorer | `NavigationBar`, `BackButton`, `ForwardButton`, `BreadcrumbBar`, `RefreshButton`, `SearchBox`, `CommandBar`, `NavigationPane`, `GroupHeader`, `DriveTile`, `DetailsPane`, `Thumbnail` | a window whose body opens with the navigation bar hides its title and icon and holds the bar in its glass top; the blue balls are the glyphs `goBack`/`goForward` (the CSS circle is dropped when a glyph is drawn); group headers blue with a fading rule; a drive tile a grid of its 44-point icon, name, capacity bar (a `ProgressBar` child) and free space |
| Pictures | `Thumbnail(.sea / .hills / .autumn / .flower / .desert / .winter)`, `SlideShowGadget` | a white-framed `::before` painted with gradients for each variant, its name below; never a photograph |
| The Sidebar | `GadgetSidebar`, `ClockGadget`, `SlideShowGadget`, `FeedGadget` | the clock face as before (no caption when empty), the slide show a dark frame round a thumbnail, Feed Headlines a dark panel with the feed symbol masked from SVG |
| Windows Media Player 11 | `MediaPlayer` (card), `PlayerTabs`, `PlayerTab`, `Playlist`, `PlaylistItem`, `SeekBar`, `TransportBar`, `TransportButton` | the black glass frame with the window's caption buttons; the tabs with their arrows, the chosen one lit; the address row, tree, album view and List pane on white; the thin blue seek bar; dark round buttons and the blue `play-orb` for `.variant(.large)` on the black transport |
| Windows Photo Gallery | `CommandBar`, `TreeView`, `GroupHeader`, `Thumbnail`, `TransportBar` | Explorer's bars; the thumbnails on white; the transport light (`gallery-bar`) with silver buttons and the blue Play Slide Show |
| Windows Mail | `MenuBar`, `ToolBar`, `ToolBarButton`, `TreeView`, `ListView`, `PreviewPane`, `StatusBar` | the light toolbar, icons before labels; the preview's header band (`preview-head`) with bold labels over the message |
| Period rules | — | option-button segmented controls; a `Toggle` as an Aero check box with the check masked from SVG (base's switch colour overridden); a shared search field plain; a toast as a notification balloon framed on every side in the middle of the screen; messages framed, not rounded; avatars as framed user pictures; text-fallback icon buttons as wide as the word |

The period: `palette` `truecolor`, `text` fallback and `photo` pictures. `period.icons` maps `doc`, `doc.fill`,
`doc.text`, `folder`, `folder.fill`, `trash`, `trash.fill`, `printer`, `gear`, `gearshape`, `envelope`, `tray`, `photo`,
`questionmark.circle`, `globe`, `desktopcomputer`, `app`, `macwindow`, `music.note`, `film`, `play`, `pause`, `stop`,
`backward`, `forward`, their filled forms, `shuffle`, `repeat`, `speaker`, `speaker.slash`, `checkmark`, `person`,
`person.2`, `clock`, `calendar`, `lock`, `power`, `star`, `shield`, `number`, `terminal`, `pencil`,
`arrowshape.turn.up.left`, `square.and.pencil`, `arrow.clockwise`, `arrow.left`, `arrow.right`, `arrow.up`,
`arrow.down`, `xmark`, `wifi`, `info.circle`, `tag`, `paperplane` and the chevrons to the pack's glyphs; every `icons`
alias names a glyph and draws it. `magnifyingglass` is left unmapped, so a shared search field shows no magnifier.
`CommandLink` defaults to the green `command.arrow`. No shared example needed a variant or an omission. The gallery
examples, all with `packs: ["vista"]`, device `desktop` and chrome `none`, each a `Desktop` with the Recycle Bin and the
Sidebar, windows placed with `.position`, the active window last, then the `Taskbar`:
`shared/patterns/vista-desktop.mockitdown` (Computer under the open Start menu; also the conformance case
`vista-screen`), `vista-running.mockitdown` (Windows Photo Gallery in front of Windows Media Player and Pictures),
`vista-media-player.mockitdown`, `vista-photo-gallery.mockitdown` and `vista-mail.mockitdown`.
`python/examples/site/docs/retro/vista.md` opens with all five; its former desktop section is gone, and its Quick
Launch component (`mockups/vista/shell.mockitdown`) uses the pack's own icons. Tests: IT-75, IT-77, IT-78.

## Windows 11 — `shared/packs/fluent/` (R-PACK-008.C38, ADR-16.D5)

`fluent` imitates WinUI 3 controls for app and web mockups; since #124 it also draws Windows 11 itself for its system
examples, on the shared 1280 × 800 desktop (no `sizes` of its own). It declares no period (ADR-25.C2). Everything the
shell needs is added under names of its own, so the WinUI elements, their styles and the shared icons are untouched:
the new CSS selects only the new `data-el` names and `svg[data-icon^="fluent:"]`. New tokens, light and dark:
`logo-light` `#2cc3fb` (read from the Start button in Wikipedia's Windows 11 desktop screenshot) and `logo-deep`
`#0078d4`, the same in dark; the Bloom's `bloom-bg` `#9cbcd5` and `bloom-deep` `#033399` (read from the screenshot),
`bloom-mid`, `bloom-light` `#55c5f4` and `bloom-haze` (a navy night in dark); `taskbar-bg`, `taskbar-fg`,
`taskbar-hover`, `startmenu-bg`, `startmenu-stroke`, `start-tile` and `start-footer`. A pack modifier `.snapped()` sets
`data-kind="snapped"`.

| Part | Elements | How it is drawn |
|---|---|---|
| The Windows 11 logo | `StartButton` (icon `start`), `WindowsLogo` | the glyph `windowsLogo` (four squares); its path transparent, the `svg` masked by `--mkd-windows-logo` (SVG data URL) and painted with a diagonal gradient from `logo-light` to `logo-deep` |
| Bloom | `Desktop` | layered gradients: elliptical rings in the Bloom's blues read as curling ribbons around the lower centre, over a haze and the sky; no picture is shipped |
| Icons | the `icons` aliases (`file.explorer` → `fileExplorer`, `edge` → `edgeBrowser`, `user.documents` → `documentsFolder` …) | 45 own vector glyphs in colour (`geometricPrecision`): the apps (Edge, Word, Excel, PowerPoint, Outlook, OneNote, Microsoft Store, File Explorer, Settings, Photos, Calculator, Clock, Paint, Notepad, Terminal, Snipping Tool, Get Started), File Explorer's places, folders, drives and files, the user's picture, the weather, Task View and Outlook's apps; no glyph or alias shares a name with a shared icon or an existing alias, which `test_shared_icons_unchanged` checks; the command bars keep WinUI's line icons |
| Windows | `Window(…, systemImage:)` (`.variant(.inactive)`, `.snapped()`), `WindowTabs`, `WindowTab`, `NewTabButton`, `AddressBar`, `GroupHeader`, `FolderTile`, `StatusBar`, `AppRail`, `AppRailItem` | Mica with an 8-point corner and the large shadow; the minimize, maximize and close glyphs drawn by the title bar's `::after` from gradients; a window whose body starts with `WindowTabs` hides its icon and title and pulls the tabs up into its title bar; a snapped window has square corners and no shadow; a drive's `FolderTile` puts its capacity bar under the name (a grid) |
| The taskbar | `Taskbar`, `WidgetsButton`, `TaskbarApps`, `StartButton`, `TaskbarSearch`, `TaskbarPin`, `TaskbarButton`, `NotificationArea`, `TrayIcon`, `Clock` | 48 points; `TaskbarApps` absolutely centred inside a `Taskbar` (in place elsewhere, so its gallery sample fits); 40-point buttons with labels hidden; a running app's indicator its `::after`, 6 points grey, 16 points accent when active; the search box a pill; the clock a list item, time over date |
| The Start menu | `StartMenu`, `StartSearch`, `StartSection`, `PinnedApp`, `RecommendedItem`, `AppCategory`, `StartMenuFooter`, `UserButton`, `PowerButton` | a column; the sections' bodies wrap (eight pinned apps a row, recommended items two a row, the categories as framed tiles of four icons with the name below); the footer pinned to the bottom |

The gallery examples, all with `packs: ["fluent"]`, device `desktop` and chrome `none`, each a `Desktop` with the
Recycle Bin and Microsoft Edge at the top left, then the `Taskbar`: `shared/patterns/fluent-desktop.mockitdown` (the
Start menu over File Explorer on Home; also the conformance case `fluent-screen`), `fluent-running.mockitdown`
(Microsoft Edge snapped left, File Explorer and Outlook in the right quarters), `fluent-file-explorer.mockitdown`,
`fluent-edge.mockitdown` and `fluent-outlook.mockitdown`. `python/examples/site/docs/packs/fluent.md` shows the
desktop and the running applications after its introduction. Tests: IT-75, IT-78.

## Apple's systems — `shared/packs/swiftui/` (R-PACK-008.C39, ADR-16.D5)

`swiftui` imitates SwiftUI controls for app mockups; since #125 it also draws macOS 26, iOS 26 and iPadOS 26 themselves
for its system examples. It declares no period (ADR-25.C2). The styles are in a partial of their own,
`shared/packs/_partials/apple-system.css`, included at the top of `pack.css` (which is long already), and since #171
the desktop's canvas, menu bar, Dock and file icons in `_partials/mac-desktop.css`, which `appkit-classic` imports too; every selector in
it names one of the new `data-el` names or `svg[data-icon^="swiftui:"]`, so the SwiftUI elements and the shared icons
are untouched. New tokens, light and dark: `wallpaper-shade` (transparent; a translucent navy in dark, laid over the
same wallpaper), `dock-bg`, `dock-edge`, `dock-dot`, `sidebar-glass`, `light-close`, `light-min`, `light-max`,
`light-off`, `widget-plain` and `widget-sky`. A pack modifier `.running()` sets `data-state="running"`.

| Part | Elements | How it is drawn |
|---|---|---|
| The Apple logo | `AppleMenu`, `AppleLogo`, `Image(systemName: "apple.logo")` (also `applelogo`) | the glyph `appleLogo`, in the current colour; both names meant the generic `app` before #125 |
| Wallpapers | `Desktop`, `HomeScreen` | `--mkd-mac-wallpaper`, `--mkd-phone-wallpaper` and `--mkd-pad-wallpaper`, SVG data URLs after each system's default; a home screen's is painted on the frame (`:has(> .mkd-screen > [data-el="HomeScreen"])`), so it runs behind the status bar, whose text turns white, and the home indicator is hidden |
| Icons | the `icons` aliases `apple.finder`, `apple.safari`, `apple.folder`, `apple.document.pdf`, `apple.trash`, `apple.siri` … | 50 own glyphs in colour and the logo: the app icons (names ending `App`, whose `svg` gets the rounded square), folders, documents, the Trash, an external disk, the Siri orb, the weather and four line symbols (`apple.symbol.*`) |
| The menu bar | `MenuBar`, `AppleMenu`, `AppMenu`, `MenuBarMenu`, `MenuBarExtra`, `MenuBarClock` | over the wallpaper, white; the menus are `menu` roles, so one can be open; `chrome="none"`, because the frame's own macOS menu bar belongs to a single app window |
| Windows | `Window(…)` (`.variant(.inactive)`), `WindowToolbar`, `AddressField`, `FileIcon` | a 22-point corner; the traffic lights are the window's `::before`, grey when inactive; a window holding a `WindowToolbar` hides its card header; a `List` with `.listStyle(.sidebar)` is the floating glass sidebar; `ControlGroup`s in a toolbar are glass capsules |
| The Dock | `Dock`, `DockItem` (`.running()`), `DockSeparator` | glass, centred; 40-point icons with hidden names; the running dot is `::after`; `DockItem` defaults to the variant `dock`, which keeps the pack's macOS rules for plain buttons off it |
| Home screens | `HomeScreen`, `HomeWidget` (variants `plain`, `weather`, `dark`, `glass`), `HomeGrid`, `AppIcon` (`.badge(n)`), `HomeSearch`, `HomeDock` | the iPhone's sizes by default, the iPad's under `[data-device^="tablet"]`; a widget's title stands below it; the docked icons hide their names |

The gallery examples, all with `packs: ["swiftui"]`, follow the four app examples: `swiftui-mac-desktop` (also the
conformance case `swiftui-screen`), `swiftui-mac-running` and `swiftui-mac-mail` (device `desktop`, chrome `none`),
`swiftui-iphone-desktop` (also the case `swiftui-home-screen`), `swiftui-iphone-running` and `swiftui-iphone-safari`
(device `phone`), and `swiftui-ipad-desktop` (device `tablet`). The User guide shows the Mac's on
`packs/swiftui-macos.md` and the iPhone's and iPad's on `packs/swiftui.md`. Tests: IT-75, IT-78.

## Android itself — `shared/packs/android/` (R-PACK-008.C40, ADR-16.D5)

`android` imitates Compose Material 3 controls for app mockups; since #126 it also draws Android 16 itself for its system
examples. It declares no period (ADR-25.C2). The styles are in the partial `shared/packs/_partials/android-system.css`,
included at the top of `pack.css`; every selector in it names one of the new `data-el` names or
`svg[data-icon^="android:"]`, so the Compose elements and the shared icons are untouched. New tokens, light and dark:
`wallpaper-shade`, `widget-bg`, `widget-fg`, `overview-bg`, `overview-fg`, `map-filter`, `place-*` and the blue scheme
`g-*`.

| Part | Elements | How it is drawn |
|---|---|---|
| The Android robot | `AndroidLogo`, `Icon("android")` (also `android.logo`) | the glyph `androidRobot`; `android` meant the generic `app` before #126 |
| Icons | the `icons` aliases `android.google`, `android.gmail`, `android.maps`, `android.chrome`, `android.voice`, `android.place.food` … | own glyphs in colour; the app icons (names ending `App`) are cut to a circle; `android.symbol.*` are line symbols in the current colour |
| The home screen | `HomeScreen`, `AtAGlance`, `AppGrid`, `AppIcon`, `Hotseat`, `SearchWidget` | `--mkd-home-wallpaper`, an SVG data URL, painted on the frame (`:has(> .mkd-screen > [data-el="HomeScreen"])`) so it runs behind the status bar and the gesture handle, which turn white |
| The overview | `Overview`, `RecentsRow`, `RecentsCard`, `OverviewActions`, `OverviewAction` | a card's body is a 412-point screen under `zoom: 0.66`, so an app's own layout can be put in it as it is; the row ends in the middle of the screen, and older cards run out at the left |
| Google's apps | `GoogleApp` (`.variant(.maps)`) | sets the pack's colour roles (`--mkd-primary`, `--mkd-surface` …) from the `g-*` tokens on itself and, when it fills the screen, on the frame, so the status bar and a floating button take them too |
| Google Maps | `StreetMap`, `MapPlace`, `StreetName` | `--mkd-street-map`, an SVG data URL on `::before`, 44 points taller than the canvas to run behind the status bar; dark applies `--mkd-map-filter`; a `Surface` after the map is the panel over its bottom edge |

Roboto is not bundled, so a reader without it sees another font. An `AppIcon` is 54 points wide with `min-width: 0`
(base gives the children of a row `min-content`), so a wider name, as Calendar in DejaVu Sans, hangs over both sides
instead of widening the cell and pushing its icon off the hotseat's column; past 72 points, 3 of them padding at each
side, `overflow-x: clip` and an ellipsis end it before the next name.

The gallery examples, all with `packs: ["android"]` and device `phone`: `android-desktop` (also the conformance case
`android-screen`), `android-running`, `android-gmail`, `android-maps` and `android-messages`.
`python/examples/site/docs/packs/android.md` shows the home screen and the overview after its introduction. Tests: IT-75,
IT-78.

### Readable text and sheets (R-PACK-008.C44, #187, #201)

In `pack.css` and `pack.json` of `android`, inherited by `flutter`:

| Part | How |
|---|---|
| Tokens, light | `fg-3` `#67626c` and `color-green` `#137333`, at AA on every surface up to `surface-container-highest` and on `surface-variant` |
| A filled button with a colour of its own | matched by its inline `--mkd-current:var(--mkd-…)`, so a literal (`.white`, a hex value) never matches; clear ground and an `outline` line. Not when disabled, with a `background` or named `Cupertino…` |
| An alert's destructive button | the error text colour is for text, outlined and `primary` / `secondary` buttons; a filled or tonal one keeps the text colour of its ground |
| A sheet's content | 24 points of side padding on `.mkd-dialog__body` and on a stack in `.mkd-presented` without padding of its own; list rows, lists, forms, dividers, tabs, accordions and a scroll of rows take it back with a margin of -24, also inside one nested stack. Padding, not margins, so that a full-width button keeps its width |
| Text in a named colour | the tokens `ink-<hue>`, one for each of the thirteen `color-<hue>`. One rule matches the inline `--mkd-current:var(--mkd-color-…)` and sets that element's own `color` to `--mkd-ink`; thirteen rules pick the token. `--mkd-color-*` is not remapped (as `ionic` does), so a fill inside the element keeps its hue |
| Left out of that rule | shapes, `.mkd-symbol` and icon-only buttons (Gmail's yellow star), ratings, `Cupertino…` elements, a `HomeScreen`, and elements on or in an inline `background` other than a surface, container or soft colour |
| A chart's names and shares | `.mkd-chart__label--on` after a shape of series n takes `on-chart-n`: Material's `on-primary` and its like where there is one, else black or white. A chart with `.tint(…)` is not matched and keeps white |
| `Callout` | `on-callout`, `on-surface`'s light value in both appearances, since the fill is the core's one orange |
| `AppIcon`, `AtAGlance`, `CarouselItem` | white with a shadow only inside `HomeScreen`, or in an item with a picture or an inline background; a filled button, badge, tag, chip, card or avatar there keeps its own colour |
| A disabled button | 38 % of `on-surface`, over an inline colour and a destructive role |
| `place-food` | `#a84300` in light; the marker keeps its orange |

The inks are the appearance's own named colours in dark, but for gray. `flutter` overrides only `ink-purple` and, in dark,
`on-chart-1` and `on-chart-4`, with its seed scheme. Still below AA: `.tertiary` text in dark on the higher containers, and, in light,
the white clock and date of `android-desktop` on the pale wallpaper, as Android 16 draws them; the test does not measure
text over a drawn wallpaper or a picture.
Tests: IT-100.

### The current page in `vuetify` (R-PACK-008.C48, #201)

The kit's `Pagination` marks the current page with a grey ground; the core writes its number in `on-accent`, so the pack
sets `color: var(--mkd-fg)` in the same rule. Test: IT-100.

## The shared examples in every pack (R-PACK-008.C45, #188)

In `shared/packs/base/pack.css`, so every pack inherits it:

| Part | How |
|---|---|
| A plot's growth | `max-height` of 1.3 times `--mkd-plot-h` ([Rendering](render.md), R-REND-012.C5) |
| `.mkd-schedule__event[data-short="true"]` | a wrapping row whose 40-point row gap pushes a time that does not fit out of the box; `safe center` keeps the title's top in. Its selector outweighs the packs' event padding |
| `.mkd-split[data-columns="3"]` on a phone | only the first column, at full width, unless a column has an inline width. The figure's `data-device` is asked too, since a frame in an idiom's own form (Mac Catalyst) does not name the phone |
| `.mkd-steps`, horizontal | a step shrinks to its longest word and wraps its title under the marker; connectors at least 8 points |
| A part with an inline `max-width` in a core `VStack` | `width: 100%` and automatic margins by `data-align`; all in `:where`, so a pack's rule wins. A stretched box at its limit would otherwise stay at the leading edge |

`ionic`, `carbon`, `slds`, `mantine`, `chakra`, `vuetify`, `angular-material`, `mui` and `prime` place their own step
markers for both forms; an `IonCard` has `width: auto`. The examples themselves changed too: `dashboard` has its three
charts in an adaptive `LazyVGrid` (at least 310 points a card), `admin-console` a chart drawn 540 wide. A pack that
styles one of these parts is checked by IT-101 in all the examples.

A stat's value is the widest word of a narrow card and cannot wrap, so two packs size it down (R-PACK-008.C46, #183):
`swiftui` to `--mkd-fs-title2` where the frame's `data-device` is `phone` (three cards of `dashboard` leave 73 points),
`win95` to 20 pixels everywhere (four cards of `admin-console` leave 99). `catalyst` inherits the first. On a phone
`vuetify` and `mantine` draw it at 24 pixels and `sketch` at 26 for the same three cards (#200).

### Content in its card and on the screen (R-PACK-008.C47, #200)

| Part | How |
|---|---|
| A table's columns on a phone | `TableColumn(minDevice: "tablet" \| "desktop")` (R-PACK-009.C4): `roles/containers.py` and `containers.ts` write `data-min-device` on the head and cells, `base/pack.css` hides them by the `data-device` of the frame or the figure, since an idiom's frame (Mac Catalyst) does not name the phone |
| An adaptive grid | `minmax(min(<minimum>, 100%), 1fr)` in `roles/layout.py` and `layout.ts` (R-PACK-009.C5): `win2`'s phone is narrower than `dashboard`'s 310 points |
| A scroll view that ends the screen | under the `ios` and `ipados` chrome it has a negative margin of the home indicator's height, so it runs on under it; not in a window |
| A badge on a button whose icon is a word | in the button's line after the word, in `base/pack.css`, no longer in `_partials/one-bit.css` alone |
| A list in a card, `swiftui` | no backdrop or padding of its own; its cells take the sheet cells' colour (`_partials/swiftui-containers.css`) |
| Pagination on a phone | `tailwind` and `shadcn` keep the arrows without the words Previous and Next, `carbon` drops "Items per page" |

The small retro screens show `admin-console-compact` and `data-table-compact` through `variants` (R-PACK-031.C6).

## GNOME itself — `shared/packs/gtk/` (R-PACK-008.C41, ADR-16.D5)

`gtk` imitates GTK 4 and libadwaita widgets for app mockups; since #127 it also draws GNOME 48 and 49 themselves for its
system examples. It declares no period (ADR-25.C2). The styles are in the partial
`shared/packs/_partials/gnome-system.css`, included at the top of `pack.css`; every selector in it names one of the new
`data-el` names or `svg[data-icon^="gtk:"]`, so the GTK elements and the shared icons are untouched. New tokens:
`shell-*` (the same in light and dark: the shell is always dark), `wallpaper-shade`, `location-bg`, `backdrop-sidebar`,
`month-line`, `month-weekend` and `event-*`.

| Part | Elements | How it is drawn |
|---|---|---|
| The GNOME foot | `GnomeLogo`, `Image(systemName: "gnome")` (also `gnome.logo`) | the glyph `gnomeFoot` in the current colour; no example shows it |
| Icons | the `icons` aliases `gnome.files`, `gnome.calendar`, `gnome.folder.music`, `gnome.symbol.home` … | own glyphs: the applications and the folders in colour, `gnome.symbol.*` in the current colour with Adwaita's 2-point lines |
| The shell | `Shell`, `TopBar`, `ActivitiesButton`, `TopBarClock`, `SystemStatus` | the bar is a three-column grid, so the clock stays in the middle; black, and transparent when an `Overview` follows it |
| The overview | `Overview`, `OverviewSearch`, `Workspaces`, `PreviewIcon`, `Dash`, `DashItem` (`.variant(.running)`), `ShowAppsButton` | a `Workspace` in `Workspaces` is the 1440 × 868 point screen under `zoom: 0.747`, the next one under `0.7`, so a window keeps its own measures |
| The desktop | `Workspace`, `ShellWindow` (`.variant(.backdrop)`) | `--mkd-gnome-wallpaper`, an SVG data URL under `--mkd-wallpaper-shade`; a window holds a `ToolbarView` or a `NavigationSplitView(columnWidths: [180])` of the pack's own widgets |
| Files | `LocationBar`, `FolderGrid`, `FolderIcon` | the location with the menu's three dots; 96-point folders |
| Text Editor | `EditorText` | the monospace font with its line breaks kept and the cursor after the last character |
| Calendar | `MiniCalendar`, `MonthTitle`, `MonthWeekdays`, `MonthView`, `MonthDay`, `MonthEvent` | a seven-column grid of equal rows; a day's variant is `weekend`, `outside` or `today`, an event's its colour |

The gallery examples, all with `packs: ["gtk"]`, device `wide` and chrome `none`: `gtk-desktop` (also the conformance case
`gtk-screen`), `gtk-running`, `gtk-calendar` and `gtk-text-editor`. `python/examples/site/docs/packs/gtk.md` shows the
overview and the running applications after its introduction. Tests: IT-75, IT-78.

## KDE Plasma itself — `shared/packs/kde-plasma/` (R-PACK-008.C42, ADR-16.D5)

`kde-plasma` imitates the Breeze widgets for app mockups; since #128 it also draws KDE Plasma 6 itself for its system
examples. It declares no period (ADR-25.C2). The styles are in the partial `shared/packs/_partials/plasma-system.css`,
included at the top of `pack.css`; every selector in it names one of the new `data-el` names or
`svg[data-icon^="kde-plasma:"]`, so the Breeze elements and the shared icons are untouched: a widget of the pack changes
only inside a `BreezeWindow`. New tokens, each with a light and a dark value: `plasma-*` (the panel and Kickoff),
`places-sel`, `window-line`, `mail-count` and `wall-*`.

| Part | Elements | How it is drawn |
|---|---|---|
| The logos | `PlasmaLogo`, `KdeLogo`, `Image(systemName: "plasma.logo")`, `"kde.logo"` | the glyphs `plasmaLogo` (the current colour) and `kdeLogo` (the K and gear on blue); the aliases `kde` and `plasma` stay the shared `sparkles` |
| Icons | the `icons` aliases `kde.dolphin`, `kde.folder.music`, `kde.trash`, `kde.symbol.home` … | own glyphs: the applications and folders in colour, `kde.symbol.*` in the current colour with Breeze's 1-point lines |
| The desktop | `PlasmaDesktop`, `DesktopFile` | a canvas; `--mkd-plasma-wallpaper`, an SVG data URL with a transparent sky, over a gradient of `wall-a`, `wall-b` and `wall-c` |
| The panel | `FloatingPanel`, `KickoffButton`, `TaskButton` (`.pinned`, `.running`, `.active`), `SystemTray`, `PanelClock`, `ShowDesktopButton` | fixed to the canvas's lower edge without a `.position`; translucent with a blur |
| Kickoff | `Kickoff`, `KickoffHeader`, `KickoffUser`, `KickoffSearch`, `KickoffCategories`, `KickoffCategory`, `KickoffGrid`, `KickoffItem`, `KickoffFooter`, `KickoffAction` | a column of header, list beside grid, and footer |
| Windows | `BreezeWindow` (`.active`, `.inactive`), `WindowDecoration` | the three buttons are one mask in the title's colour; an inactive window sets `header-bg` to the window's colour |
| Dolphin | `FolderView`, `FolderItem`, `FolderSummary` | the pack's `ToolBar`, `Breadcrumb` and `PlacesPanel` at the window's measures; the summary is fixed to the window's foot |
| Kate | `ToolViewBar`, `DocumentPath` | the pack's `TabWidget` and `CodeEditor` fill the window |
| KMail | `FavoriteFolders`, `FolderListHeader`, `MailFolder`, `QuickSearch`, `MessageRow`, `PlainMessageBar`, `MailSubject`, `MailHeaderRow`, `MailBody` | a message row is a grid: the subject and the sender at the left, the status icon over the date at the right |

The `StatusBar` of a `BreezeWindow` stays on one line in a font wider than Noto Sans: each `Text` in it is a grid of
`minmax(0, 7px) max-content minmax(0, 7px)`, whose outer columns shrink with the item and whose text does not, so Kate's
six texts can give up 84 points before anything is cut at the window's edge (DejaVu Sans needs 13).

The gallery examples, all with `packs: ["kde-plasma"]`, device `wide` and chrome `none`: `kde-plasma-desktop` (also the
conformance case `kde-plasma-screen`), `kde-plasma-running`, `kde-plasma-kate` and `kde-plasma-kmail`.
`python/examples/site/docs/packs/kde-plasma.md` shows the desktop and the running applications before its controls.
Tests: IT-75, IT-78.

## Trademark notices — `trademarks` in `pack.json` (R-PACK-008.C11, ADR-16)

A pack that draws a real product's logo or icon declares one sentence naming each mark and its owner:

```json
"trademarks": "Microsoft, Windows and the Windows logo are trademarks of the Microsoft group of companies."
```

`Pack.trademarks` (Python and TypeScript registries) is the pack's own string, else its parent's, else
`""` (R-PACK-002.C11). `python/tools/gen_reference.py` writes it to `shared/reference/<pack>.json`
(`trademarks`, `null` without one, R-REPO-003.C6) and ends the pack's Reference page with
`## Trademarks` and the notice; the gallery shows it below the facts list (R-WEB-004.C35). Twenty-five packs
carry one (R-PACK-008.C13): `cde` (Oracle, for Sun's Solaris marks), the Apple packs `lisa`, `mac-classic`, `gsos`, `nextstep`, `macos9`, `aqua`
and `swiftui`, and `newton` (#71); `palm` (ACCESS and TCL, #72); the Microsoft packs `win31`, `win95`, `winxp`, `vista`, `wince` (#73) and `fluent`; `blackberry` (BlackBerry Limited, #74); `amiga`, `gem` (Atari
and Digital Research, #67), `geos` (Commodore and Berkeley Softworks, #68), `riscos` (Acorn and RISC OS
Developments, #69), `beos` (ACCESS, #70), `android`, `gtk` and `kde-plasma`. The logo artwork for most of them comes with their own system-example issues
(#109–#128); `lisa` draws the Apple logo as its Apple key since #111, `mac-classic` in its Apple
menu since #112, `nextstep` the NeXT cube on the Dock since #116, `win31` the Windows flag in its About
boxes since #117, `win95` the Windows flag on its Start button since #118, `macos9` the six-colour Apple logo on
its Apple menu since #119, `cde` the Solaris logo on its default backdrop since #120, `aqua` the blue gel Apple
logo on its Apple menu since #121, `winxp` the XP flag on its start button, All Programs menu, Explorer's throbber
and Windows Media Player since #122, its notice naming Windows XP, Windows Media, Internet Explorer and Outlook as well,
`vista` the Windows flag on its Start orb since #123, its notice naming Windows Vista, Aero, Windows Media, Internet
Explorer and Windows Mail as well, `fluent` the Windows 11 logo on Start since #124, its notice naming Windows 11,
File Explorer, Microsoft Edge, Outlook, Word, Excel, PowerPoint, OneNote, OneDrive and Microsoft Store as well,
`swiftui` the Apple logo on its Apple menu and `apple.logo` since #125, its notice naming Apple's systems and apps and
Cisco's IOS, and `android` the Android robot and the Google logo since #126, its notice naming Google's apps;
`gtk` the GNOME foot on `gnome` and `GnomeLogo` since #127, and `kde-plasma` the Plasma logo on its launcher and the KDE
logo on `kde.logo` and `KdeLogo` since #128, its notice naming KDE e.V. and the icons it draws after. Tests: IT-78.

## GS/OS beyond the Finder window — `shared/packs/gsos/` (R-PACK-021)

The pack keeps its Finder vocabulary and adds the rest of System 6.0.1 as data over existing roles; no
renderer code changed.

| Part | Elements (role) | Rule |
|---|---|---|
| Colours | `.iconColor(_:)` → the `color` attribute | tokens `gs-black` … `gs-mid-grey` (the IIgs standard palette, `gs-red` `#dd0033`), light only, so dark inherits them; `.mkd-label[data-color="<name>"]` sets `--mkd-icon-fill` and `--mkd-folder` to the token; every other colour token of both appearances is one of these sixteen (#114) |
| Apple logo | `AppleMenu` (default icon `appleLogo`), `BootScreen`, `AboutBox` | `--mkd-logo-stripes`, a six-stop gradient of `logo-1` … `logo-6` (light green, yellow, orange, red, purple, blue of the Color menu), painted on a `::before` masked by `--mkd-apple-logo`, the bitten apple and its leaf as an inline SVG data URL; both custom properties are declared on `.mkd-pack-gsos .mkd-frame` (ADR-16.D1, D4; until #114 a neutral rounded box) |
| Desktop | `Desktop` (canvas) | a flex column aligned to the end: unpositioned labels (`HardDisk`, `Disk35`, `Disk525`, `RamDisk`) stack down the right edge, `TrashIcon` takes `margin-top: auto`; positioned children stay absolute |
| Volumes and aliases | `Disk525` (`kind: floppy525`), `Disk35` (`floppy`), `RamDisk` (`ramdisk`), `AliasIcon` (label) | icon shapes drawn by `::before` / `::after` like the existing kinds; the alias title is italic |
| Boot screen | `BootScreen` (card, `variant: boot`), `ExtensionIcon` (icon) | the header holds the glyph (`::before`) and the title; the body is a grid of 36 px columns whose non-icon children span the row, `align-content: space-between`, so the extension icons sit at the lower left |
| Shut down, About | `ShutDownScreen`, `AboutBox` (dialog, `inline: true`) | defaults give the message, the Restart and Shut Down buttons, the Finder's name and version; the screen behind a shut-down box takes the desktop colour (`.mkd-screen:has(…)`) |
| Desk accessories | `Calculator`, `KeyboardNDA`, `FindFile` (card, `variant: nda`), `ControlPanelItem` (listitem), `Launcher`, `TeachWindow` (card, `variant: document`) | windows whose content the author writes; compact keypad buttons, framed `Kbd` keys; Teach maps `.fontDesign(.serif)` to Times |
| Teach menus | `FontMenu`, `SizeMenu`, `StyleMenu` (menu) | menu titles with their label as default |
| Ruler | `Ruler` (canvas), `TabStop` (shape, variants `left`, `center`, `right`, `decimal`, `margin`) | three repeating gradients hang inch, half-inch and eighth marks (every 72, 36 and 9 points) from the ruler's top edge; the inch numbers and the stops are positioned children; a stop is a 9 × 7 box cut to a triangle (a diamond for `decimal`, pointing up for `margin`) by `clip-path` |
| Palettes and tools | `Palette` (card, `variant: palette`), `ToolButton` (button) | a 14-point lined title bar with a small close box and title; tool cells fill their grid column (at least 28 × 24), share their rules (right and bottom borders) and invert when `.selected()` |
| Screen | every chrome-`none` device (`screen`, `phone`) | the bezel is an `outline` outside the frame, so the screen keeps 640 × 400 points (it was a 6-point border inside them, leaving 628 × 388; the `phone` frame since #105) |

`.fontDesign(.serif)` and `.rounded` map to Times and Helvetica anywhere in the frame (they were Teach's
only). Every new element and `Desktop`, `ControlPanel`, `Folder`, `MenuBar` and `AppleMenu` declare a
`sample`. The gallery shows the system in four examples, all device `screen` and chrome `none`:
`gsos-finder-desktop` (the startup disk in icon view behind a folder in list view, the Control Panel,
the volumes, an alias and the Trash; also the conformance case `gsos-screen`) and three application
mimics — `gsos-word-processor` (a document window with a `Ruler` and a styled letter, in the style of
AppleWorks GS), `gsos-card-stack` (a full-screen `Canvas` card with fields and buttons, the Tools and
Navigation `Palette`s, in the style of HyperCard IIgs) and `gsos-paint` (a `Canvas` picture, a column of
`ToolButton`s and a `ColorSwatches` bar of the sixteen `gs-` colours, in the style of Deluxe Paint II).
Their tools are the pack's own pixel icons or single characters, never a product's artwork.

**System examples and period (#114, R-PACK-021.C15, C16).** The Finder example is now
`shared/patterns/gsos-desktop.mockitdown` (renamed from `gsos-finder-desktop`, with System 6.0.1's menus
File, Edit, Windows, View, Disk, Special, Colors and Extras; `gsos-screen` follows it), and
`gsos-running.mockitdown` follows it in the index: Teach running with Find File and the Calculator over its
document, the Calculator active, its keypad on a red body (`.mkd-card[data-el="Calculator"] > .mkd-card__body`);
no Finder volume, Trash or window, since GS/OS's Finder quits when an application starts. The period:
`palette` the sixteen Color-menu colours for both appearances, `text` fallback and `dither-palette` pictures;
the dark set defines every colour token `base` sets (ink white on black, the desktop a dither of black and
`#000099`, `note-paper` brown for sticky notes). The `icons` aliases are gone: thirty 16 × 16 glyphs drawn row
by row as pixel runs — `appleLogo`, `application`, `document`, `folder`, `trash`, `printer`, `clock`,
`calculator`, `disk`, `check`, the Control Panel's `general`, `monitor`, `sound`, `mouse`, `keyboard`, `slots`
and `ram`, and the tools `pencil`, `spray`, `bucket`, `zoom`, `grid`, `undo`, `home`, `left`, `right`,
`first`, `last`, `buttonTool` and `fieldTool` — with the core icons `doc`, `doc.text`, `folder`, `trash`,
`printer`, `clock`, `number`, `gear`, `speaker`, `archivebox`, `externaldrive`, `checkmark`, `apple.logo`,
`house`, `arrow.left`, `arrow.right`, `pencil`, `app`, `display`, `keyboard`, `memorychip`, `cube` and
`square.grid.2x2` mapped to them; `magnifyingglass` stays unmapped so a search field shows no magnifier. The
Finder icons keep their CSS drawings (the mapped glyph only fills the icon slot they paint over). Period
rules at the end of `pack.css`: a heat map's shades and reactions through `filter: var(--mkd-imagery)`, chart
areas opaque, framed avatars, tags, events, Gantt bars, banners and bubbles (2 × 1-point borders), a
segmented control as radio buttons, a toggle as a crossed check box, a plain search field, a centred toast
with a double frame, a stepper as two framed buttons, no terminal bar, a picture without an image framed,
text-fallback icon buttons as wide as the word; the screen's bezel outline is black. No shared example needed
a variant or an omission. `python/examples/site/docs/retro/gsos.md` opens with both desktops. Tests: IT-75,
IT-77, IT-78.

## Amiga Workbench 1.3 — `shared/packs/amiga/` (R-PACK-019)

A pack of its own, written over existing roles with no renderer change and no stylesheet partial (none of the stylesheet.
rules repeats another pack's). Every colour of a window part is one of four tokens, `wb-blue` `#0055aa`,
`wb-white`, `wb-black` and `wb-orange` `#ff8800`, through named part tokens (`title-bg`, `hilite-bg`, `well`,
`knob` …); the dark set is a copy of the light set, so the base pack's dark values never show. The gadgets are
custom properties declared on `.mkd-pack-amiga .mkd-frame` — `--amiga-close`, `--amiga-depth` (both depth
gadgets in one 48-pixel box) and `--amiga-size` — each a stack of gradient layers ending in white, reused by
the window chrome, the `Window` header's `::before` / `::after`, the requester header and the screen title bar.

| Part | Elements (role) | Rule |
|---|---|---|
| Screen | `WorkbenchScreen` (canvas), `ScreenTitleBar`, `MenuStrip` (toolbar), `Menu` (menu) | a flex column aligned to the end: unpositioned icons line up down the right edge; the title bar's text blue, its depth gadgets drawn by `::after`; the strip is the top 20 px of its box (two background layers), so padding under it leaves room for an open menu |
| Windows | `Window` (card, `workbench`, `drawer`, `tool`), `Shell` (`shell`), `Clock` (`clock`), `Preferences` (`tool`) | white frame (`border-width: 2px 1px`), the header filled `title-bg` under two 2-px lines of `title-fg` (the drag bar; the title's own `title-bg` background masks them), `[data-state="inactive"]` (`.inactive()`) `title-inactive-bg` with lines of `title-inactive-fg`; the sizing gadget is the body's `::after`; `workbench` and `drawer` draw the proportional gadgets as the card's `::before` (right) and `::after` (bottom); the Shell's last line ends in an orange block cursor; the Clock's face is a conic and radial gradient stack on the card's `::after` |
| Menus | `MenuItem`, `CheckMarkItem` (menuitem, `checked: true`) | blue (`menu-fg`) on white, `[data-state="hover"]` (`.highlighted()`) and the open title complemented, `hilite-fg` orange on `hilite-bg` black; a disabled item covered by a 2 × 4 px dot pattern; the shortcut's `::before` is `currentColor` masked by `--mkd-amiga-key`, the Amiga key as an inline SVG data URL declared on `.mkd-pack-amiga .mkd-frame` (ADR-16.D1, D4) |
| Gadgets | `BoolGadget` (button), `StringGadget` (textfield), `PropGadget` (slider) | buttons, check boxes and radio boxes share one bevel rule (white top left, black bottom right); a focused string gadget ends in the orange cursor; the slider track's side borders are well-coloured and half a knob wide, so the knob stays inside at 0 and 1, and its white frame is drawn by shadows |
| Icons | `DiskIcon`, `RamDiskIcon`, `DrawerIcon`, `ToolIcon`, `ProjectIcon`, `TrashcanIcon` (label, `kind:`, default `icon:` the glyph `disk`, `ramdisk`, `drawer`, `tool`, `project`, `trashcan`) | the pack's own glyph, a 48 × 48 `svg` in a 40-point row; a selected icon is complemented by `filter: invert(1) hue-rotate(180deg)` (an approximation of the pens' swap) |
| Requesters | `Requester`, `GuruMeditation` (dialog, `inline: true`) | the requester is a window titled "System Request" with its buttons at the two bottom corners (`justify-content: space-between`); the Guru alert is red (`guru-red`) on black with an 8 × 6 px red border, the screen behind it black (`.mkd-screen:has(…)`) |

The pack declares samples for twelve of its elements. Its own gallery examples (device `desktop`, chrome `none`)
are `shared/patterns/amiga-desktop.mockitdown` (the Workbench disk's window inactive behind the Utilities
drawer, the disks and the RAM disk down the right edge), also the conformance case `amiga-screen`;
`amiga-running.mockitdown` (Notepad active, the Calculator's sixteen `BoolGadget` keys in a `Grid`, the AmigaShell
and the Clock); `amiga-paint.mockitdown` (in the style of Deluxe Paint: a `Canvas` of shapes, mountains being
squares turned 45° half hidden by the sea, the toolbox a `Grid` of eighteen `BoolGadget`s with characters, the
palette four `Rectangle`s); and `amiga-basic.mockitdown` (in the style of AmigaBASIC: the List window over the
BASIC output window, whose stroked shapes are what the listed program draws). They paint only with the tokens
`wbBlue`, `wbWhite`, `wbBlack` and `wbOrange`. A `BoolGadget` keeps the pack's 64-point minimum width unless the
call gives `.frame(minWidth:)`, which the calculator keys and the tools do. Tests: IT-75.

**Period, icons and the Amiga key (#115, R-PACK-019.C6, C12, C13).** `pack.json` declares the period: `palette`
the four pens and `#ff0000` (the Guru alert's own screen), for both appearances; `text` fallback;
`dither-palette` pictures. The `icons` aliases are gone: fourteen 16 × 16 glyphs drawn row by row as pixel runs
filled with the pens — `amigaKey` (the current colour), `disk`, `ramdisk`, `drawer`, `tool`, `project`,
`trashcan`, `clock`, `notepad`, `calculator`, `shell`, `prefs`, `printer` and `check` (the current colour) — with
the core icons `archivebox`, `externaldrive`, `cube`, `memorychip`, `folder`, `app`, `doc`, `trash`, `clock`,
`doc.text`, `number`, `terminal`, `gear`, `printer`, `checkmark` and `command` mapped to them; `magnifyingglass`
stays unmapped so a search field shows no magnifier. The icon elements' CSS drawings are gone; the desktop and
running examples name the tools' own icons (`ToolIcon("Clock", icon: "clock")`). The tokens add the
`base` colour tokens the pack did not set (menu bar, menu, callout, marquee) in the pens, the title and menu
text `#0055aa`, the highlight orange on black. Period rules at the end of `pack.css`: heat-map shades and
reactions through `filter: var(--mkd-imagery)`, chart areas opaque, white-framed blue avatars, tags, chips,
events, Gantt bars, banners and bubbles (mine `sel`), a segmented control as small bevelled toggle gadgets
filled orange when chosen, a toggle as a bevelled box complemented to orange, a plain search field, a centred
toast with a white double frame, a stepper as two gadgets, no terminal bar, a picture without an image framed,
text-fallback icon buttons as wide as the word, a sticky note a black-framed white sheet; the bezel outline is
black. No shared example needed a variant or an omission. The running example's Calculator gains CE, ← and ÷,
and the Clock is inactive, so one window is active. `python/examples/site/docs/retro/amiga.md` describes them.
Tests: IT-75, IT-77.

## Atari ST GEM — `shared/packs/gem/` (R-PACK-022)

A pack of its own over existing roles, with no renderer change and no stylesheet partial. It draws the
medium-resolution screen point for point: one ST pixel is one point wide and two tall, so horizontal rules
are 2px and vertical rules 1px (`border-width: 2px 1px`), and every device but `window` is the 640 × 400
screen with chrome `none` (the bezel a black `outline` outside it). The light tokens name only white,
`#00e000`, `#e00000` and black; the dark ones only black and white, the dark desktop being the `desktop` /
`desktop-dither` pair as a one-pixel checkerboard. The window parts are custom properties declared on
`.mkd-pack-gem .mkd-frame`: `--gem-dither` and `--gem-ghost` (2 × 4 px `repeating-conic-gradient` tiles: the
mover and slider wells, and the white dots over a disabled item), `--gem-close` (two crossed gradients), and
`--gem-full`, `--gem-up`, `--gem-down`, `--gem-left`, `--gem-right` (small SVG drawings as data URIs, black
on white in both appearances).

| Part | Elements (role) | Rule |
|---|---|---|
| Desktop | `Desktop` (canvas) | a flex column aligned to the start: the `MenuBar` first, unpositioned labels stack down the left, `TrashIcon` takes `margin-top: auto`; positioned children stay absolute |
| Icons | `DriveIcon` (label, params `kind`, `title`), `TrashIcon`, `FolderIcon`, `ProgramIcon`, `FileIcon` (label) | the pack's 32 × 32 bitmap glyphs (`drive`, `trash`, `folder`, `program`, `document`), drawn 32 × 64 by `transform: scaleY(2)`; their white parts (`.gem-w`) filled `paper`; the drive letter is `content: attr(data-kind)` on the label's `::after`; a selected icon swaps ink and paper |
| Menus | `MenuBar` (toolbar), `MenuTitle` (menu), `MenuItem` (menuitem), `MenuSeparator` (divider) | a white bar with a 2px rule; an open title inverted; the popup white with a black `2px 1px` border and a `1px 2px` black shadow; a disabled item under `--gem-ghost`; a separator a dashed line under the same dots |
| Windows | `Window` (card), `ControlPanel` (card, `variant: accessory`), `InfoLine` (text) | the header is the mover (`--gem-dither`, the title on a white field), its `::before` the close box and, for `Window`, `::after` the full box; `[data-state="inactive"]` (`.inactive()`) leaves it white without the boxes and the scroll bars empty; the card's `::before` / `::after` draw the right and bottom scroll bars (arrows, a white slider, the dithered well), the body's `::after` the size box; `InfoLine` as a window's first child spans the window under the title and moves the right scroll bar below it (`:has()`) |
| Dialogs | `Alert` (dialog, `variant: alert`), `Dialog` (`modal`), `ItemSelector` (`selector`, inline, OK and Cancel), `DesktopInfo` (`about`, inline) | a `4px 2px` black frame round a thin inner rule (inset shadows); an alert a grid with its 32-point icon (`exclamation`, `question`, `stop` glyphs) left of the message and buttons; the selector's list carries its own scroll bar; the Desktop Info box stacks the title, the `atari-logo` glyph at 48 points, the copyright and OK |
| Controls | `ExitButton`, `DefaultButton` (button), `Slider` (slider) | rectangular buttons, the default (`default`, `primary`) with a `4px 3px` border, a selected one inverted, a disabled one under `--gem-ghost`; the slider's well reaches under half the thumb at each end through transparent side borders, its frame drawn by shadows |

The period (R-PACK-031): `palette` `{light: four colours, dark: black and white}`, ten glyphs (the five
icons, the alert's three, `check` and `atari-logo`), `trash`, `folder`, `doc`, `app`, `archivebox`, the
warning, question and stop icons and `checkmark` mapped to them, `text` for the rest and `dither-1bit`
pictures. The end of `pack.css` draws the shared examples' parts in the four colours (framed avatars and
tags, events marked with their solid colour, a heat map through the dither filter, solid chart areas,
radio-button pickers, check-box switches, a centred toast, inverted navigation selection and calendar
day); no shared example needed a variant or an omission. Every element whose generic sample shows
nothing declares one. The gallery examples, all with `packs: ["gem"]`, device `desktop` and chrome
`none`, are `shared/patterns/gem-desktop.mockitdown` (also the conformance case `gem-screen`),
`gem-running.mockitdown` (a word processor in the style of 1st Word Plus with the Control Panel accessory
over it) and `gem-basic.mockitdown` (a BASIC editor in the style of GFA BASIC 3); the example-site page
`python/examples/site/docs/retro/gem.md` shows the first two and the third. The `DesktopInfo` box draws the
Atari logo, so the pack declares its trademark notice. Tests: IT-75, IT-77, IT-78.

## GEOS on the Commodore 64 — `shared/packs/geos/` (R-PACK-023)

A pack of its own over existing roles, with no renderer change and no stylesheet partial. It draws the
C64's 320 × 200 high-resolution screen with each pixel two points square, so every rule is 2px and every
device but `window` is the 640 × 400 screen with chrome `none`; the C64's light blue border is a 20-point
`outline` in the token `c64-border`, outside the screen and kept light blue in dark. The light tokens name
black and white only (and the border), the dark ones the same pair swapped, so the screen inverts. Three
custom properties on `.mkd-pack-geos .mkd-frame` carry the shared drawings: `--geos-dither` (the deskTop's
checkerboard of one C64 pixel, the `desktop` / `desktop-dither` pair as a 4 × 4 px `repeating-conic-gradient`),
`--geos-stripes` (the title bars' 2px rules) and `--geos-shadow` (the solid `16px 16px` shadow of dialog boxes
and desk accessories).

| Part | Elements (role) | Rule |
|---|---|---|
| deskTop | `DeskTop` (canvas), `AppScreen` (canvas) | the deskTop dithered, an application's screen white; their unpositioned `MenuBar` sits at the top left and the `Clock` (deskTop) or `DocumentTitle` (application, 260 points wide) at the top right; on the deskTop the `Notepad` stands at (16, 40), 512 × 264, `DriveIcon`s down the right edge (`:nth-child(n of [data-el="DriveIcon"])`, up to three) and the `BorderArea` along the bottom; an application's other children flow in a column under the menu bar; positioned children stay absolute |
| Menus | `MenuBar` (toolbar), `MenuTitle` (menu), `MenuItem` (menuitem), `Clock` (text) | a white box as wide as its titles (`width: max-content`), the titles separated by 2px dotted rules; an open title inverted; the popup a black-bordered box, each item above a dotted rule, `.highlighted()` inverted, a disabled one masked by a dot pattern; the clock a box with the date and time |
| Notepad | `Notepad` (card, params `title`, `subtitle`), `NotepadPage` (hstack, param `kind`), `DeskAccessory`, `DocumentTitle` (card) | the header is a grid with `.mkd-card__titles` as `display: contents`: row 1 the stripes with the title on a white field and, for the notepad and accessories, the close box as `::after`; row 2 the subtitle (files and bytes) between rules; the notepad's body ends in a `6px double` rule. The page is a four-column grid; its `::before` is the dog-eared corner (a diagonal gradient under a top and right rule), its `::after` the page number `attr(data-kind)` |
| Icons | `FileIcon`, `DriveIcon` (params `title`, `kind`), `PrinterIcon`, `WasteBasket` (label), `BorderArea` (hstack) | the pack's 24 × 21 bitmap glyphs (`disk`, `printer`, `wastebasket`, `geowrite`, `geopaint`, `desktop`, `geos-boot`, `document`, `picture`, `preferences`, `calculator`, `notepad`), each written in a 24-cell grid scaled into the 16 × 16 glyph box and drawn 48 points wide; their white parts (`.geos-w`) filled `paper`; on the dither the names stand in white boxes; the drive letter is `attr(data-kind)` on the label's `::before`; a selected icon swaps ink and paper; the border area has a rule on top and pushes `PrinterIcon` (and the `WasteBasket` after it) to its right |
| Dialogs | `DialogBox` (dialog, `variant: box`, 384 points wide), `GeosInfo` (`about`, inline) | white, a 2px black border, `--geos-shadow`; messages bold; the info box stacks the `commodore-logo` glyph, the version, the copyright and OK |
| Controls | `IconButton` (button, params `icon`, `label`), `TextField`, `GeoPaintToolbox` (vstack), `PatternPalette` (hstack), `Ruler` (divider) | buttons are rounded 96 × 32 boxes with bold labels; an icon-only button a 32-point square holding a 12-cell tool glyph or a pattern tile, and wider when its icon falls back to a word; the toolbox a two-column grid with full-width text buttons after the tools; the pattern palette a row of tiles, the current one outlined; the ruler two repeating gradients of ticks |

The period (R-PACK-031): `palette` `{light, dark}` each black, white and `#7869c4`; 34 glyphs and
`trash`, `doc`, `app`, `archivebox`, `printer`, `pencil`, `square`, `circle`, `number`, `checkmark` and the
chevrons and arrows mapped to them; `text` for the rest and `dither-1bit` pictures. The end of `pack.css`
draws the shared examples' parts in black and white (framed avatars and tags, events marked by a black left
bar, a heat map through the dither filter, solid chart areas, radio-button pickers, check-box switches, a
centred toast without a shadow, inverted navigation selection and calendar day); no shared example needed a
variant or an omission. `IconButton` keeps the base pack's first parameter, the icon, so the shared
examples' `IconButton("chevron.left")` finds the pack's arrows; GEOS's labelled icons use `label:`. The gallery
examples, all with `packs: ["geos"]`, device `desktop` and chrome `none`, are
`shared/patterns/geos-desktop.mockitdown` (also the conformance case `geos-screen`),
`geos-running.mockitdown` (geoWrite with the Calculator desk accessory over it) and `geos-paint.mockitdown`
(geoPaint, drawing with `.ink` and `.paper` so the picture inverts in dark); the example-site page
`python/examples/site/docs/retro/geos.md` shows all three. The info box and the GEOS system file's icon draw the
Commodore logo, so the pack declares its trademark notice. Tests: IT-75, IT-77, IT-78.

## RISC OS 3 — `shared/packs/riscos/` (R-PACK-024)

A pack of its own over existing roles, with no renderer change and no stylesheet partial. It draws mode 20,
640 × 512 pixels one point each, so every device but `window` is the 640 × 512 screen with chrome `none` and
the monitor's bezel a 6px black `outline` outside it; `window` (480 × 300) gets a RISC OS title bar. The
tokens name only the sixteen Wimp colours, the parts by their own names (`desktop`, `workarea`, `iconbar`,
`title-bg`, `title-focus`, `furniture`, `well`, `slider`, `caret`, `option-on`, `check-on`, `bump`, `bar`,
`shade`), and the dark set is a copy of the light one. The window furniture is drawn by custom properties on
`.mkd-pack-riscos .mkd-frame` (`--ro-back`, `--ro-close`, `--ro-toggle`, `--ro-adjust`, the four scroll
arrows and `--ro-arrow`, each an inline SVG in Wimp colours).

| Part | Elements (role) | Rule |
|---|---|---|
| Desktop | `Desktop` (canvas), `IconBar` (hstack) | the desktop `#777777`; an unpositioned `IconBar` is pushed to the bottom (`margin-top: auto`), 68 points tall, light grey under a 1px black rule; the first non-device icon after a device icon gets `margin-left: auto`, so the discs stay left and the applications and the Acorn go right |
| Icons | `DiscIcon` (label, `kind: device`, default `:0` and `floppy`), `IconBarIcon`, `TaskManagerIcon` (`acorn-logo`), `FilerIcon` (label) | a 34-point glyph over its name (discs 46 points wide, the Acorn 42); a selected icon's name inverted |
| Windows | `Window`, `FilerWindow`, `TaskManager` (card) | a 1px black border; the 21-point title bar light grey, cream with `.focused()` (`state: focused`); `::before` of the header the back and close icons (42 points), `::after` the toggle-size icon (21); the card's `::before` and `::after` the scroll bars (21 points, arrows, a light grey slider outlined in black on the mid grey well), the body's `::after` the adjust-size icon; `.variant("document")` a white work area; the Filer's body a grid of 96-point columns and 56-point rows |
| Task Manager | `TaskManager`, `ProgressView` | each task a three-column grid: name, size (`currentValueLabel`), a white track holding the red bar |
| Menus | `Menu` (menu), `MenuItem` (menuitem) | open: the trigger is the title, a light grey bar, the popup static below it; items black on white, the tick (`checked`) at the left, `.submenu()` (`kind: submenu`) or nested items a white arrow at the right, `.highlighted()` inverted; a divider a 2px dashed rule |
| Dialogues | `SaveBox`, `Dialogue`, `ErrorBox` (dialog) | a cream title bar on a light grey box; `Dialogue` (380 points) adds the back and close icons on a grey title bar; `SaveBox` (250 points) a grid: the file's glyph above the name, drawn as a writable field from the dialog's message, and OK; `ErrorBox` (400 points) the message centred above OK and Cancel |
| Controls | `ActionButton`, `DefaultActionButton` (`variant: default`), `BumpIcon` (`variant: bump`), `OptionIcon` (radio), `CheckIcon` (checkbox), `WritableIcon` (textfield), `Slider`, `Toolbox` (vstack) | buttons light grey with a black border, the default one ringed by a second black line (`box-shadow`); bump icons light blue with the white arrow glyph; option icons a rotated square with a green centre; check icons (and switches) a white square with a dark blue star of gradients; the focused field's red caret; sliders and progress a red bar in a white box; a stepper's minus and plus drawn as bump icons each side of its value; the badge of a picture button in the row beside its picture, not over it (C14, #213); Draw's toolbox a column of 34 × 30 buttons, the chosen one black with its tool in white |

The period (R-PACK-031): `palette` the sixteen Wimp colours; 36 glyphs and the core icons for documents,
folders, applications, discs, the printer, editing, painting, the palette, pictures, the calculator, the bell,
settings, help, chevrons and arrows, minus and plus, the tick and the shapes mapped to them; `text` for the rest
(a picture button grows to hold the word) and `dither-palette` pictures. The end of `pack.css` draws the shared
examples' parts in the sixteen colours (cream framed avatars and tags, events marked by a coloured left bar, a
heat map through the dither filter, solid chart areas, diamond option pickers, check-icon switches, a centred
toast with a cream title bar, inverted navigation selection and calendar day, square chips); no shared example
needed a variant or an omission. The gallery examples, all with `packs: ["riscos"]`, device `desktop` and chrome
`none`, are `shared/patterns/riscos-desktop.mockitdown` (also the conformance case `riscos-screen`),
`riscos-running.mockitdown` (Edit, its menus and the Task Manager) and `riscos-draw.mockitdown` (Draw and its
save box); the example-site page `python/examples/site/docs/retro/riscos.md` shows all three. The Task
Manager's icon draws the Acorn logo, so the pack declares its trademark notice. Tests: IT-75, IT-77, IT-78.

## BeOS R5 — `shared/packs/beos/` (R-PACK-025)

A pack of its own over existing roles, with no renderer change and no stylesheet partial. Every device but
`window` is the 1024 × 768 screen with chrome `none` and the monitor's bezel an 8px dark `outline` outside it;
`window` (480 × 300) draws the yellow tab over a strip of desktop blue. The tokens name the parts (`desktop`,
`tab-focus`, `tab-bg`, `panel`, `selection`, `bevel-light`, `bevel-dark`, `frame-dark`, `mark`, `navigation`,
`status-bar`, `scroll-track`, `alert-strip`, `be-blue`, `be-red`, `bezel`), and the dark set is a copy of the light
one. Custom properties on `.mkd-pack-beos .mkd-frame` hold the drawings (`--be-close`, `--be-zoom`, the scroll
arrows `--be-sb-*`, `--be-down`, `--be-right`) and the two bevels (`--be-raised`, `--be-sunken`, inset shadows).

| Part | Elements (role) | Rule |
|---|---|---|
| Desktop | `Desktop` (canvas), `DesktopIcon` (label) | the desktop `#336698`, a column flex box aligned to the end, so an unpositioned `Deskbar` stands at the top right (`position: relative; z-index: 10`, above the windows); icons 32 points over a white name |
| Deskbar | `Deskbar` (vstack, 150 wide), `BeMenu` (menu, icon `beos-logo`), `DeskbarTray` (hstack, sunken), `DeskbarClock` (text), `DeskbarItem` (label) | the logo glyph is drawn wider than its 16-point box (`overflow: visible`); open, the Be menu's popup is absolute at `right: 100%`, level with the logo; items 22 points with a white top and grey bottom rule |
| Windows | `Window`, `TrackerWindow`, `Workspaces` (card) | the card is transparent; its header is the tab (`align-self: flex-start`, the close box its `::before` and the zoom box its `::after`, both flex items), `#E8E8E8`, yellow with `.focused()` (`state: focused`); the body is the frame, a dark rule round the raised panel; `.variant("document")` a white body with a scroll bar (`::after`); a first `MenuBar` spans the frame's top |
| Tracker | `TrackerWindow`, `TrackerIcon`, `Table` | the body white with scroll bars as its `::before` and `::after`; the `subtitle` (the count) absolute at the card's bottom left; a `Table` the list view (grey headers, the first underlined); `TrackerIcon` children make the body a grid of 92 × 62 cells |
| Menus | `MenuBar` (toolbar), `MenuTitle` (button, `variant: menutitle`), `Menu`, `MenuItem` | menus `#DBDBDB` with a dark rule and a 1px shadow, the highlighted item `#989898`, an item leading on (`.submenu()` → `kind: submenu`, or nested items) a black triangle at its right, a divider an etched rule |
| Controls | `BButton` (`.defaultButton()` → `variant: default`), `BCheckBox`, `BRadioButton`, `BTextControl`, `BMenuField`, `BSlider`, `BScrollBar` (slider, `variant: scrollbar`), `BStatusBar` (progress), `BTabView`, `BListView`, `BOutlineListView`, `BBox` (card, `variant: box`), `BColorControl` (hstack) | buttons rounded 3px with the raised bevel, the default one ringed by a second dark line; the X of a check box and the centre of a radio button in `mark`; fields white and sunken with the label at the left; a menu field raised with a down arrow (`::after`); a scroll bar's trough with two arrows at each end and a 48-point knob carrying three grip lines (`::after`); a status bar's label and text above the blue bar; tabs with slanted corners joined to the panel; boxes etched with the label on the edge; the colour control's four ramps its `::before` |
| Alerts | `BAlert` (dialog, `variant: alert`) | `min(360px, 100%)` wide, the strip `::before` at the left, the icon (`alert-info`, `alert-idea`, `alert-warning`, `alert-stop`) absolute over it, no title, the buttons at the bottom right |

The period (R-PACK-031): `palette` `truecolor`; 31 glyphs and the core icons for documents, folders,
applications, volumes, the Trash, home, the web, mail, settings, the alerts, people, the terminal, editing, media,
the clock, books, the chevrons and arrows, minus and plus and the check mark mapped to them; no magnifier (a search
field is a plain text control), `text` for the rest and `photo` pictures. The end of `pack.css` draws a segmented
picker as radio buttons, a switch as a check box and a toast as a centred alert; no shared example needed a
variant or an omission. The gallery examples, all with `packs: ["beos"]`, device `desktop` and chrome `none`, are
`shared/patterns/beos-desktop.mockitdown` (also the conformance case `beos-screen`), `beos-running.mockitdown`
(NetPositive, StyledEdit and the Be menu open) and `beos-mediaplayer.mockitdown` (MediaPlayer and Pulse); the
example-site page `python/examples/site/docs/retro/beos.md` shows all three and the controls. The Be menu draws the
BeOS logo, so the pack declares its trademark notice. A pattern paints a picture's colours with `.fill("#rrggbb")`;
`Color(hex:)` passed to `.fill` draws nothing (the argument is read as a `Color` view). Tests: IT-75, IT-77, IT-78.

## Apple Newton — `shared/packs/newton/` (R-PACK-026)

The first handheld pack: a pack of its own over existing roles, with no renderer change and no stylesheet
partial, in the Mobile group after `android` (`tools/pack_groups.py`; its default device `phone` files it
there). `phone` is the MessagePad's upright 320 × 480 screen and `tablet`, `desktop` and `wide` the same screen on
its side (480 × 320), all with chrome `none` and the case a 12px `outline` (`case`) outside the screen. The tokens
are the LCD's tones (`paper`, `lcd-1` to `lcd-4`, `ink`; every colour token of `base` set to one of them), the
backlit screen in dark, `case`, and `font-ink`, the pen-like hand of `Ink`. Custom properties on
`.mkd-pack-newton .mkd-frame` hold the small drawings as SVG masks (`--nw-diamond`, `--nw-check`, `--nw-down`,
`--nw-left`, `--nw-right`, `--nw-x`), painted with `background: var(--mkd-ink)` so they follow the appearance.

| Part | Elements (role) | Rule |
|---|---|---|
| Screen | `MessagePad` (canvas) | a column flex box: an unpositioned child fills it, the `ButtonBar` stays at its bottom; slips and the `Keyboard` float with `.position(x:y:)` |
| Button bar | `ButtonBar` (hstack), `ButtonBarItem`, `KeyboardButton` (label), `ButtonBarClock` (text) | 40 points under a 2-point rule; items share the width, a 20-point icon over a 9-point name; the keyboard button after a rule, the time at the right |
| Notepad | `Notepad`, `Note` (vstack), `NoteRule`, `Ink` (text), `FolderTab` (label) | the page's lines a repeating gradient every 22 points; a note rule the date between a short and a long 3-point bar (`::before`, `::after`); ink in `font-ink`; the folder tab's title a rounded tab at the right of a 2-point rule, its down arrow a `::before` |
| Status bar | `StatusBar` (hstack), `CloseBox` (button, `variant: close`) | 24 points under a rule, `margin-top: auto` at the bottom of its application; the close box the `--nw-x` mask, its label hidden |
| Extras drawer | `ExtrasDrawer` (vstack), `AppIcon` (label) | a grid of four columns, the folder tab across it, the status bar absolute at its bottom; icons 32 points over their names |
| Dates | `DateHeader` (text) | the date in bold between the arrow masks (`::before`, `::after`) under a 2-point rule |
| Slips | `Slip`, `NewtonInfo` (dialog, `variant: about`) | a 3-point border with 8-point corners, the close box an absolute `::after` at the bottom right; the About slip centred with the 48-point logo |
| Controls | `Picker` (select), `TextButton` (button), `CheckBox`, `RadioButton`, `InputLine` (textfield), `Keyboard` (kbd) | a picker's label after the diamond (`::before`), its list framed with a check mask on the chosen option; buttons rounded 6px with a 1-point border; an input line's control transparent over a dotted rule; the keyboard's default `keys` (55) on a 28-column grid, wide keys spanning more columns by position |

The period (R-PACK-031): the palette per appearance (the six LCD tones; the backlit tones and the case), 33
glyphs drawn in `currentColor` with paper parts (`.nw-p`) and the core icons for notes, folders, people, the
calendar, the clock, undo, settings, mail, the In and Out Boxes, information, help, the keyboard, the telephone,
the globe, applications, the calculator, the light bulb, the check mark, chevrons and arrows mapped to them, no
magnifier, `text` for the rest and `dither-1bit` pictures; a heat map's shades go through the same filter, and the
end of `pack.css` draws charts, maps, pointers, players and the terminal in ink and paper, a segmented picker as
radio buttons, a switch as a check box and a toast as a centred slip. The shared `admin-console`, `kanban-board`,
`product-page`, `dashboard`, `data-table` and `chat` omit `newton` in `shared/patterns/index.json`. The gallery
examples, all with `packs: ["newton"]`, device `phone` and chrome `none`, are
`shared/patterns/newton-desktop.mockitdown` (the Extras drawer, also the conformance case `newton-screen`),
`newton-running.mockitdown` (the Notepad with the keyboard) and `newton-dates.mockitdown` (Dates with a meeting
slip); the example-site page `python/examples/site/docs/packs/newton.md` shows all three and the controls.
`NewtonInfo` draws the Newton logo, so the pack declares its trademark notice. A dialog's message is one line:
a line break would emit a `<br>`, which the frame does not reset. Tests: IT-75, IT-77, IT-78.

## Palm OS — `shared/packs/palm/` (R-PACK-027)

The second handheld pack, over existing roles with no renderer change and no stylesheet partial, in the Mobile
group after `newton` (`tools/pack_groups.py`). Every device form is the Palm V's face, 320 × 440 points:
the 160 × 160 screen at two points a pixel (320 × 320) above the 120-point silkscreen, chrome `none` and the
aluminium case a 12px `outline` (`case`) outside the face. Every one-pixel rule is 2px. The tokens are the LCD's
four greys (`paper`, `lcd-1`, `lcd-2`, `ink`; every colour token of `base` set to one of them), swapped in dark
for the backlight's inverted screen, `case`, and `silk` and `silk-ink`, which stay the same in dark: the
backlight lights only the screen. Custom properties on `.mkd-pack-palm .mkd-frame` hold the small drawings as SVG
masks (`--pm-down`, `--pm-up`, `--pm-left`, `--pm-right`, `--pm-check`, `--pm-stroke`) and the whole silkscreen
print (`--pm-silk`, a 160 × 60 drawing stretched over the area).

| Part | Elements (role) | Rule |
|---|---|---|
| Face | `PalmScreen` (canvas) | a column flex box: an unpositioned form or launcher fills the 320 points above the `SilkscreenArea`; an unpositioned `MenuBar` is absolute at the top left; the frame's `.mkd-layer` stops 120 points above the bottom, so an `Alert` sits at the bottom of the screen |
| Silkscreen | `SilkscreenArea` (hstack) | 120 points of `silk` under a 2-point rule, its `::before` the `--pm-silk` mask in `silk-ink`: the house and menu icons at the left, the Graffiti area split into letters and numbers with the divider's triangles, the calculator and magnifier at the right |
| Forms | `Form`, `Launcher` (vstack), `FormTitle` (toolbar), `BatteryGauge` (progress) | the title's rule a 4-point gradient along the bottom of its 26 points; the title a black tab with rounded top corners reaching the rule; children at the right; the battery a framed 26 × 12 bar with a nub (`::after`) |
| Launcher | `Launcher`, `AppIcon` (label) | a grid of four columns, the title across it; icons 44 points above 14-point names |
| Buttons | `Button`, `PushButton` (`variant: push`), `CategoryTrigger` and `PopupTrigger` (`variant: popup`), `SelectorTrigger` (`variant: selector`), `PushButtonGroup` (hstack) | rounded 8px with a 2-point frame; push buttons square, overlapping by their frame in a group, the selected one inverted, icon-only ones narrow; pop-up triggers unframed after the `--pm-down` triangle (`::before`); selector triggers a dotted grey frame |
| Fields, lists, tables | `Field` (textfield), `CheckBox` (checkbox), `List` (list), `Table` (table) | a field's control over a dotted grey bottom border; `kind: "multiline"` lines every 22-point row with two gradients (the paper's half-stripes over grey rules) and is `--mkd-rows` rows tall; a popup list framed; table cells on dotted grey lines, the first column bold and right-aligned |
| Scroll bars | `ScrollBar` (slider, `variant: scrollbar`, `orientation: vertical`) | the slider 14 points wide is a size container; its control is the slider's height long (`100cqh`), rotated upright, the arrows its `::before` and `::after`, the car the thumb placed by its inline `left`; the control restores the frame unit from the slider's width (`--u: calc(100cqw / 14)`), as the container would otherwise shrink every length inside it |
| Menus | `MenuBar` (toolbar), `MenuTitle` (menu), `MenuItem` (menuitem) | a framed bar as wide as its bold titles, the open title inverted, the popup framed with a 2-point shadow; a shortcut's stroke the `--pm-stroke` mask before its letter at the right |
| Alerts | `Alert`, `PalmInfo` (dialog, `variant: alert` and `about`) | a grid: the title bar across the top, the 32-point icon at the left of the message, the buttons along the bottom; the splash centred with the 96-point logo |
| Keyboard | `Keyboard` (kbd) | the default `keys` (40) on a 24-column grid of 11-point columns, wide keys spanning more, `abc` inverted |

The period (R-PACK-031): one palette for both appearances (the four greys and the case), 28 glyphs drawn in
`currentColor` with paper parts (`.pm-p`), the core icons mapped to them, no magnifier, `text` for the rest and
`dither-1bit` pictures; the end of `pack.css` draws charts, maps, pointers, players and the terminal in ink and
paper, a segmented picker as square check marks, a switch as a check box, a stepper as two framed buttons and a
toast as a centred frame. The shared `admin-console`, `kanban-board`, `product-page`, `dashboard`, `data-table`,
`chat`, `mail-client`, `calendar` and `list-detail` omit `palm` in `shared/patterns/index.json`: on a 320-point
face their desktop layouts have no faithful form. The gallery examples, all with `packs: ["palm"]`, device `phone`
and chrome `none`, are `shared/patterns/palm-desktop.mockitdown` (the Launcher, also the conformance case
`palm-screen`), `palm-running.mockitdown` (Memo Pad with the Record menu) and `palm-datebook.mockitdown` (Date
Book's day); the example-site page `python/examples/site/docs/packs/palm.md` shows all three and the controls.
`PalmInfo` draws the Palm logo and `hotsync` the HotSync logo, so the pack declares its trademark notice. Tests:
IT-75, IT-77, IT-78.

## Windows CE (Pocket PC) — `shared/packs/wince/` (R-PACK-028)

The third handheld pack, over existing roles with no renderer change and no stylesheet partial, in the Mobile
group after `palm` (`tools/pack_groups.py`). Every device form is the 240 × 320 colour screen at two
points a pixel, 480 × 640 points, chrome `none` and the device's case a 12px `outline` (`case`) outside it.
Every one-pixel rule is 2px; text is Tahoma at 22 points on a 28-point line. The tokens are the Pocket PC 2002
default theme: the navigation bar's gradient (`nav-1` `#0a246a` to `nav-2` `#3a6ea5`, `nav-fg`), the command
bar's grey (`cmd-bg`, `cmd-fg`), the selection (`sel`, `on-sel`), button faces with their bevel colours (`face`,
`shadow`, `light`), white content; the dark set is a copy of the light one. Custom properties on
`.mkd-pack-wince .mkd-frame` hold the small drawings as SVG masks (`--wc-up`, `--wc-down`, `--wc-left`,
`--wc-right`, `--wc-check`, `--wc-x`) and the raised and sunken bevels as box shadows (`--wc-raised`,
`--wc-sunken`).

| Part | Elements (role) | Rule |
|---|---|---|
| Screen | `PocketPC` (canvas) | a column flex box: the navigation bar, then an unpositioned program or `TodayScreen` filling the rest, an `InputPanel` and the `CommandBar` at the bottom; an unpositioned `StartMenu` is absolute 52 points from the top at the left; a `Notification`'s layer (`data-kind="notification"`) starts 66 points down, a `MessageBox` is centred |
| Navigation bar | `NavigationBar` (appbar, `logo: "windows-logo"`), `OkButton` (button, `variant: ok`) | 52 points of the left-to-right gradient; the appbar's logo icon is the 36-point Windows flag before the white bold 24-point title; the children (icons, the time, ok) in the actions at the right; ok a 40-point circle with a white border, `kind: "close"` its X through `--wc-x` |
| Start menu | `StartMenu` (menu, `open: true`), `RecentPrograms` (hstack) | the standalone popup 300 points wide, framed with a 4-point grey shadow; the recent row of icon-only menu items on a rule; items 34 points tall with 32-point glyphs, the divider a grey rule |
| Today | `TodayScreen` (vstack), `TodayItem` (listitem) | rows of a 32-point icon beside a bold title and a plain subtitle, a light rule under each; `kind: "date"` centres the date row and draws its rule in the dark blue |
| Command bar | `CommandBar` (toolbar), `NewMenu` and `CommandBarMenu` (menu), `CommandBarButton` and `InputPanelButton` (button) | 52 points of grey with a grey and a white line at the top, no wrapping; menus open upwards (`bottom: 100%`), an open name inverted; New's arrow and the input-panel button's arrow are `--wc-up` masks (`::after`); buttons sunken when selected; the input-panel button pushed to the right (`margin-left: auto`); the 8 points beside New and each menu name are the outer columns `minmax(0, 8px)` of a grid, so in a font wider than Tahoma they give way before a button is cut; outside a bar a command-bar menu stacks its popup above its name (`column-reverse`) |
| Input panel | `InputPanel` (kbd) | the default `keys` (60) on a 30-column grid of 32-point rows, 160 points tall: white keys with grey right and bottom rules on grey, the wide keys (123, ←, Tab, ], CAP, ', Shift, ↵, Ctl, áü and the space bar) spanning more, the modifier keys grey |
| Controls | `Button`, `CheckBox`, `RadioButton`, `Edit` (textfield), `ComboBox` (select), `DateTimePicker` (datepicker) | a button's word on `face` in a 2-point black frame, inverted while pressed, in a `VStack` or a card no wider than it (`max-width: 100%`), its label then ending in an ellipsis; square and round 26-point marks; fields white in a 2-point black frame; `.variant("document")` a borderless document area filling its parent; the end icon of a combo box or date picker a raised 32-point button (the date picker's glyph replaced by the `--wc-down` arrow) |
| Lists, trees, tables | `ListView` (list), `TreeView` (tree), `DayStrip` (hstack) | rows 32 points tall, the selection the dark blue; tree branches a framed box with a minus or plus drawn by gradients, children on a dotted rule; table cells on light rules, the first column grey and right-aligned (Calendar's hours); the day strip's letters 24 points wide (`max-width: none`, as `base` caps a text in a row at its content), the selected one in the dark blue |
| Tabs | `TabControl` (tabs, `placement: bottom`) | the bar after the panel under a black rule, tabs framed without a top edge, the selected one white and 2 points taller to cover the rule, the others grey |
| Scroll bars | `ScrollBar` (slider, `variant: scrollbar`, `orientation: vertical`) | as in `palm`: a 22-point size container whose control is rotated upright, the frame unit restored from its width (`--u: calc(100cqw / 22)`); the arrow buttons framed boxes, the thumb a framed grey box on a light track |
| Dialogs | `MessageBox` (dialog, `variant: messagebox`), `Notification` (dialog, `variant: notification`) | a 440-point grid: the title in a 40-point bar of the navigation gradient, the 40-point icon at the left of the message, the buttons centred; a notification a white bubble with rounded corners and a rotated square as its pointer, its title bold beside the icon, its buttons at the right |

The period (R-PACK-031): `truecolor` (the 16-bit screen), 46 full-colour glyphs (the Windows flag, the
programs of the Start menu, documents, folders, the alert icons, the formatting and Calendar view buttons, the
arrows), the core icons mapped to them, no magnifier, `text` for the rest and `photo` pictures; the end of
`pack.css` draws a segmented picker as round radio marks, a switch as a check box, a stepper as two framed
buttons and a toast as a centred frame. The shared `admin-console`, `kanban-board`, `product-page`,
`dashboard`, `data-table`, `chat`, `mail-client`, `calendar` and `list-detail` omit `wince` in
`shared/patterns/index.json`: on a 240-pixel screen their desktop layouts have no faithful form. The gallery
examples, all with `packs: ["wince"]`, device `phone` and chrome `none`, are
`shared/patterns/wince-desktop.mockitdown` (the Today screen with the Start menu, also the conformance case
`wince-screen`), `wince-running.mockitdown` (Pocket Word with the input panel) and `wince-calendar.mockitdown`
(Calendar's day with a reminder); the example-site page `python/examples/site/docs/packs/wince.md` shows all
three and the controls. The navigation bar draws the Windows flag, so the pack declares its trademark notice.
The element samples are at most 300 points wide, so the gallery's cards show them whole. Tests: IT-75, IT-77,
IT-78.

## BlackBerry — `shared/packs/blackberry/` (R-PACK-029)

The fourth handheld pack, over existing roles with no renderer change and no stylesheet partial, last in the
Mobile group after `wince` (`tools/pack_groups.py`). Every device form is the BlackBerry Bold 9700's
480 × 360 landscape screen at one point a pixel, chrome `none` and the device's case a 12px `outline` (`case`
`#1c1c1c`) outside it. Text is BBAlpha Sans (with sans-serif fallbacks) at 20 points on a 24-point line; rules
are 1px. The tokens are the Precision theme: the banner's and the Home screen's dark gradient (`dark-2`
`#3a3a3a` to `dark-1` `#1b1b1b`, `on-dark`, `on-dark-2`), the focus highlight (`hl-1` `#2f7bc9` to `hl-2`
`#1a4f8b`, `on-hl`), the title bar's light grey gradient (`title-1`, `title-2`, `title-fg`, `title-border`), the
date separators (`date-bg`, `date-fg`), the dialog's and the buttons' gradients (`dialog-1`, `dialog-2`,
`btn-1`, `btn-2` with their borders), the translucent `dock-bg`, white lists with `divider` rules; the dark set
is a copy of the light one. Custom properties on `.mkd-pack-blackberry .mkd-frame` hold the two gradients
(`--bb-hl`, `--bb-dark`) and two SVG masks (`--bb-down`, `--bb-tick`).

| Part | Elements (role) | Rule |
|---|---|---|
| Screens | `HomeScreen`, `MainScreen` (canvas) | column flex boxes; the Home screen's wallpaper a blue radial glow over `--bb-dark`, an `IconGrid` filling the rest, a `Dock` pushed to the bottom; an application's screen white, the unpositioned content filling the space between the title bar and an `EditField` or `SeparatorField` at the bottom; an unpositioned `MenuPopup` absolute at the right, top 0 and bottom 0; dialogs in the centred layer |
| Banner | `Banner` (hstack), `Indicator` (label) | 28 points of `--bb-dark`, no wrapping, its children not shrinking (the `Spacer` excepted), the time and the date in bold white, a nested `VStack`'s lines grey; `kind: "home"` 60 points, the first `Text` 40 points; an indicator a 20-point glyph and its bold count, `kind: "signal"` reversed so the network type precedes the bars |
| Home | `Dock` (hstack), `IconGrid` (vstack), `AppIcon` (label) | the dock 68 points of `dock-bg`, icons spread in one row and shrinking to fit; the grid six columns of 88-point rows on `dock-bg` with 28 points at the top; an icon's box at most 64 points and square, its glyph 75 % of it, the selected box in `--bb-hl` with a light rim; in the dock and the grid only the selected icon's name shows, absolutely above the dock or at the top of the grid, white with a shadow |
| Title bar | `TitleBar` (appbar) | 34 points of the light grey gradient over a rule, the 26-point `logo` glyph and the bold 19-point title, the actions grey at the right; with a subtitle 44 points and a 34-point picture |
| Lists | `ListField` (list), `ListRow` (listitem) | rows with a 1px `divider` rule; a two-line row 46 points with its 22-point glyph at the top left, the bold title over the grey subtitle, both ellipsed, the detail at the top right; the selected row in `--bb-hl`, all its text white; `kind: "date"` a 24-point `date-bg` band with the day in bold |
| Menu | `MenuPopup` (menu, `open: true`, `caret: false`), `MenuItem` (menuitem) | the trigger hidden; the popup static, 230 points wide, white in a dark grey frame with a left shadow, rounded; inside a `MainScreen` its right edge flush and square; 27-point items with 18-point glyphs, the selected one in `--bb-hl`, dividers 1px |
| Dialogs | `Dialog` (dialog, `message` first, `icon: "alert-question"`) | a 360-point grid of the dialog gradient, rounded 8 points with a shadow: the 36-point glyph at the left of the message, then the actions as a column of 180-point buttons, the first in `--bb-hl` |
| Controls | `ButtonField`, `CheckboxField`, `RadioButtonField`, `ObjectChoiceField` (select), `EditField` (textfield), `LabelField` (text), `SeparatorField` (divider), `ActivityIndicator` and `GaugeField` (progress) | buttons rounded on the button gradient, in `--bb-hl` when selected or focused; 18-point square and round marks framed in `dark-2`; a field's label then its text on a 1px underline (multiline: framed); a choice field's control borderless at the right with a 14-point down arrow; a label field's `strong` in `hl-2` (`kind: "me"` grey); the indicator a 32-point ring in `hl-1`; the gauge a sunken track filled with `--bb-hl` |
| Tables, tabs | `Table`, `TabView` | Calendar's hours: 26-point rows on `divider` rules, the first column on `date-bg`, right-aligned; tabs on the title gradient, the selected in the highlight |

The period (R-PACK-031): `truecolor` (the Bold's colour screen), 49 full-colour glyphs (the BlackBerry logo,
the applications of the Home screen, the message states, the banner's indicators, the menu's actions, the alert
icons and the arrows), the core icons mapped to them, no magnifier, `text` for the rest and `photo` pictures;
the end of `pack.css` draws a segmented picker as round radio marks, a switch as a check box, a stepper as two
small buttons and a toast as a centred dialog box. The shared `admin-console`, `kanban-board`, `product-page`,
`dashboard`, `data-table`, `chat`, `mail-client`, `calendar` and `list-detail` omit `blackberry` in
`shared/patterns/index.json`: on a 480 × 360 handheld screen their desktop layouts have no faithful form. The
gallery examples, all with `packs: ["blackberry"]`, device `phone` and chrome `none`, are
`shared/patterns/blackberry-desktop.mockitdown` (the Home screen with the application grid, also the
conformance case `blackberry-screen`), `blackberry-running.mockitdown` (Messages with the BlackBerry menu),
`blackberry-messenger.mockitdown` (a BlackBerry Messenger chat) and `blackberry-calendar.mockitdown`
(Calendar's day with a reminder); the example-site page `python/examples/site/docs/packs/blackberry.md` shows all
four and the controls. The `blackberry-logo` glyph is the logo's seven pebbles, drawn in the pack's own path
data and reused, scaled, inside the `bbm` and `app-world` glyphs, so the pack declares its trademark notice. The
element samples are at most 300 points wide, so the gallery's cards show them whole. Tests: IT-75, IT-77,
IT-78.

## SGI IRIX 6.5 — `shared/packs/irix/` (R-PACK-033)

The pack draws IRIX 6.5 with the IRIX Interactive Desktop (the Indigo Magic look) on the 1280 × 1024 workstation
screen (every device form but `window`, chrome `none`, the monitor a 12-point `bezel` outline outside the screen;
the `window` device, 640 × 480, a 4Dwm window). Its colours were read from the GUI Gallery's IRIX 6.5 screenshots
(SRC-26#refs): the blue desktop `#4c719e`, the grey Motif panels `#c1c1c1` with `#e8e8e8` and `#707070` bevels, the
active 4Dwm frame and title bar khaki `#a59f80` (bevels `#dad7ca`, `#5b5746`), the inactive grey `#808080`. The dark
token set is a copy of the light one, so the stylesheet has no appearance branch. The import modules are `IRIX`,
`IndigoMagic`, `SGIMotif` and `SGI` (`Motif` selects `cde`).

| Part | Elements | How it is drawn |
|---|---|---|
| 4Dwm windows | `Window`, `DirectoryView`, `DesktopOverview`, `WinTerm`, `JotWindow`, `SystemManager`, `AboutIrix` (cards); `.inactive()` sets `data-variant="inactive"` | custom properties `--irix-f`, `--irix-fl`, `--irix-fd`, `--irix-ff` take the active or inactive title tokens; the card's padding is the 5-point frame, six one-point `linear-gradient` layers are the resize-corner grooves; the header is the title bar, its `::before` (the window-menu button) and `::after` (minimise and maximise) placed in the frame from the SVG data URLs `--irix-wm-menu`, `--irix-wm-min`, `--irix-wm-max`, drawn in translucent white and black so they suit either frame colour |
| The desktop | `IrixDesktop` (canvas) | a column aligned to its right edge, so unpositioned icons line up down it; an unpositioned `Toolchest` is placed absolutely at 10, 10 |
| The Toolchest | `Toolchest` (card), `ToolchestMenu` (menu) | raised Motif titles with the drawer (`--irix-drawer`) at their right; an open menu's popup is in the flow beside its title when it stands alone and absolute at the Toolchest's right inside it; nested menus cascade with the `--irix-cascade` arrow |
| Desktop icons | `HomeIcon`, `FolderIcon`, `FileIcon`, `CdromIcon`, `DumpsterIcon`, `CameraIcon`, `MicIcon` (labels with `kind` `file` or `device`) | the pack's vector glyphs at `--irix-icon` (56 points; `.iconSize(_:)` sets `data-size`, mapped to sizes 16–128); italic names, bold white for devices, pale yellow for files |
| Directory View | `DirectoryView`, `IconView` (hstack), `ContentViewer` (vstack), a `TextField` and a vertical `Thumbwheel` | a grid of two columns: the menu bar, the path field (pink, the drop pocket `--irix-pocket` on its `::before`), the roller left of the teal icon view, the Content Viewer; the subtitle is placed along the bottom of the window above the body |
| Desks Overview | `DesktopOverview`, `Desk` (card), `DeskWindow` (vstack) | desks in a row on `list-bg` (the body wraps, so a `MenuBar` first spans its top), each a picture of the blue desktop holding outlines; `.selected()` outlined in `desk-current` |
| winterm and jot | `WinTerm`, `JotWindow` (cards) | winterm's body white on black in `font-mono`; jot's a `MenuBar` over white; both keep their lines' spaces (`white-space: pre`) |
| System Manager | `SystemManager` (card), a `MenuBar`, two `VStack`s of `Text` and `Link` | a grid of two columns, the menu bar across both; the panes are chosen with `:nth-child(n of :not([data-el="MenuBar"]))`, so the menu bar is optional: the categories on `manager-bg`, each link's bullet its `::before` in `bullet-off` (`bullet-on` when `data-selected`), the page in a serif face on `page-bg`; the subtitle is the status line, placed like the Directory View's count |
| Motif controls | `Thumbwheel` (slider, variant `thumbwheel`), `OptionMenu` (select), `Alert` (dialog), `MenuBar`, `MenuTitle` | the wheel's ribs a `repeating-linear-gradient` under a shading gradient, its home button the control's `::after`; check boxes with the red check (`--irix-check`), diamonds `rotate: 45deg` filled `radio-on` |
| The SGI logo | `SgiLogo` (icon, glyph `sgiLogo`), `AboutIrix` | `--mkd-sgi-logo`, an inline SVG of the cube's twelve edges as round-capped strokes, two of them broken where they pass under others, masks a `logo-1` to `logo-2` gradient on the glyph's `svg` and on the About window's body `::before` |

The `period` is `truecolor`, the core icons mapped to the pack's 26 glyphs (documents, folders, home, the dumpster,
discs, camera, microphone, winterm, jot, System Manager, applications, printer, mail, help, information, warning,
error, check, arrows, pictures and films), `iconFallback` `text` and `imagery` `photo`; the period rules draw a
segmented control as Motif radio diamonds, a switch as a check box, a search field without its magnifier and a
toast as a framed message box in the middle of the screen; no shared example has a variant or an omission. The
gallery example `shared/patterns/irix-desktop.mockitdown` (`packs: ["irix"]`, device `desktop`, chrome `none`; also
the conformance case `irix-screen`) shows the Toolchest, the five desktop icons and the home folder in a Directory
View; `python/examples/site/docs/retro/irix.md` shows it with the Motif controls, About This System, the System
menu and the Desks Overview. The pack's other examples (#134) are `irix-running` (the Desks Overview, jot inactive
behind the active winterm, imgview minimised), `irix-winterm` (`uname -a` and `hinv`), `irix-jot` (a week's notes in
front of the home folder's Directory View) and `irix-system-manager` (Hardware and Devices chosen); the example-site
page also shows the running desktop and System Manager. The stylesheet repeats no
six-line run of another pack's, so it includes no partial (R-PACK-033.C12).

## Xerox Alto — `shared/packs/xerox-alto/` (R-PACK-036)

The Alto's display, 606 × 808 portrait and one bit deep, with the four programs people know it by. Sizes are read from
the GUI Gallery's SALTO screenshots (SRC-29#refs), one Alto pixel a point. The dark tokens are a copy of the light ones.

| Part | Elements | How it is drawn |
|---|---|---|
| The screen | `AltoScreen` (zstack) | `desktop` is white; the program in it is stretched over it |
| Executive | `Executive` (card: title, subtitle, `detail:` → `status`), `ExecutiveLine` (text; `output`, `command`, `listing`, `prompt`) | 16 lines of 14 points; the banner's two lines end in hyphens cut off at the edge; `>` and the caret are `::before` and `::after`; a listing's columns are `\t` with `tab-size: 120px` |
| Neptune | `Neptune`, `NeptuneMessage`, `PanelHeader` (vstacks drawn as grids), `NeptuneButton`, `NeptunePanel` (card), `PanelCount` (labeled), `DirectoryPath`, `FileList`, `FileEntry` | the first button is Start; the frames are `--mkd-grey` on the border box under a transparent border; a panel after another mirrors it; `BEGINNING` and `END` are the list's `::before` and `::after`; `scrollCursor: true` is the role's `withHandle`, its cursor a mask left of the list, which clips with `clip-path` so that the cursor shows |
| Bravo | `Bravo` (card; the command line by default, `status:` → `subtitle`), `BravoWindow`, `BravoHeading`, `BravoParagraph` | windows share the height equally; one given a height keeps it (`flex-basis: auto`) and leaves the rest to the others; a `Text` inside a paragraph runs on in its line |
| Smalltalk-76 | `SmalltalkScreen` (zstack), `SmalltalkWindow`, `SmalltalkBrowser` (cards), `BrowserPane`, `BrowserItem`, `CodePane`, `PopUpMenu`, `MenuItem` | the card's header is the tab, its body the framed window; the browser is a grid of four panes over the code pane; a pane's wavy rules are its `::before` and `::after`; the chosen item is inverted, or shaded with the token `shade` (a 25 % dither) when a later window makes the browser inactive (`:has(~ …)`), so the order of the windows is all that says which is active |

`fonts` maps `timesroman` to `body`, `helvetica` to `callout` and `gacha` to `caption2`, whose `data-font` takes the family.

**`one-bit.css`.** The core elements of a black-and-white screen without controls of its own are in the partial
`_partials/one-bit.css`, over the tokens `ink` and `paper` only: framed boxes, what is chosen inverted, the period rules of
R-PACK-031 (segmented control, switch, toast, icon words) and charts in halftones. The chart tokens stay black; the
partial gives a chart its shades and draws it through the dither. A later 1-bit pack includes it, sets `ink` and `paper`, and
styles its own elements after it.

Traps: braces in a `content` string break the stylesheet's rewriting, so write them `\7b` and `\7d`; a string with two `*`
reads as Markdown emphasis, so write `\\*`, and a line of `~` as strikethrough. Both screens are `position: relative`, so that
`.position(x:y:)` counts from their own corner in a `fit` frame too.

Compared in Chromium, light and dark, with the references; the differences are on #144 and #145. `python/examples/site/docs/retro/xerox-alto.md`
shows Neptune, Bravo, a panel and an inactive browser. The gallery shows `xerox-alto-desktop` (also the conformance case
`xerox-alto-screen`), `xerox-alto-running` (Bravo), `xerox-alto-executive` and `xerox-alto-smalltalk`. Tests: IT-88.

## PERQ — `shared/packs/perq/` (R-PACK-037)

The PERQ's display, 768 × 1024 portrait and one bit deep, under POS F.1. Sizes are read from the GUI Gallery's pictures
of PERQemu (SRC-29#refs), one pixel a point. The core elements come from `one-bit.css`; the dark tokens are a copy of the
light ones.

| Part | Elements | How it is drawn |
|---|---|---|
| The command screen | `PerqScreen` (zstack), `TitleLine` (card: title, `system:` → `subtitle`, `time:` → `status`), `ShellLog`, `ShellLine` (text; `output`, `command`, `listing`, `prompt`) | with a `TitleLine` in it the zstack becomes two rows and draws the hairline frame as its `::before`; anything else in it is placed with `.offset(x:y:)` from the display's corner; text is 14 points with `.6px` letter spacing, which makes the 9-point advance, on 13-point lines; `\t` is 20 columns; the prompt is `--mkd-grey` under a `clip-path`; `caret: true` is the role's `withHandle` |
| The menu | `PopUpMenu` (card), `MenuItem` | the wavy rule is the body's `::before`, the foot with the scroll bar the card's own, the scroll cursor its `::after`; the body hides what a given height cuts off |
| Windows and boxes | `PosWindow`, `OptionBox`, `ConfirmBox` (cards) | a black header over a hairline frame; choices are `MenuItem` at the left |
| DP | `DrawingPackage` (zstack), `PerqWindow` (card: title, `grid:` → `status`), `CircuitChip`, `PinRow`, `LogicGate`, `CircuitSymbol`, `Wire` (shapes), `SignalName`, `ButtonLegend`, `StatusLine` | a `Wire` is paper under `mix-blend-mode: difference` in the isolated `ZStack` of the window, so it inverts what it crosses; gates and symbols are ink under an SVG mask whose lines keep one point at any size; `variant: .magnified` doubles only what the stylesheet sizes (pin rows, padding), so the drawing itself is a `struct` that multiplies its coordinates by a scale; the window's border is its padding over `--mkd-grey`; the corner boxes are pseudo-elements; the header lies over the lower border; the legend and the last two status lines find their own place at the foot; letters are 10 points |
| Pepper | `Pepper`, `PepperStatus`, `PepperField`, `PepperFile`, `PepperLine` | the mode's line is the status's `::before`; the braces round a field are drawn by the stylesheet |
| Font Editor | `FontEditor`, `FontGrid` (zstacks), `FontPixels` (shape), `FontWidthLine`, `ArrowPad` (shapes), `FontLabels` (hstack), `FontTable` (grid of 15; `.large` gives 45-point rows and a serif face), `FontChar` | a run of pixels is one `FontPixels`, sized and offset in multiples of 8; the base line and its handle are the grid's `::after` |

Traps: the stylesheet is minified without reading strings, so a run of spaces in a `content` string becomes one (write
`\a0`); import names ignore case, so `Perq` beside `PERQ` fails the test for unique modules; a pack element named like a
core one (`Chip`) takes it over in the shared examples, hence `CircuitChip`; a core `Text` in an hstack has
`max-width: max-content`, so a fixed column needs `max-width: none`.

Compared in Chromium, light and dark, with the references; the differences are on #146 and #147.
`python/examples/site/docs/retro/perq.md` shows the command screen and DP. The gallery shows `perq-desktop` (also the
conformance case `perq-screen`), `perq-running` (DP), `perq-pepper` and `perq-font-editor`. Tests: IT-89.

## Visi On — `shared/packs/visi-on/` (R-PACK-038)

The IBM PC's CGA screen, 640 × 200 and one bit deep, shown 640 × 400: a pixel is one point wide and two tall. Sizes are
read from the GUI Gallery's pictures (SRC-29#refs), which are scaled the same way. The core elements come from
`one-bit.css` with the ink white and the paper black; the parts that are black on white (title, prompt and command
lines, fields, pop-ups) swap the two on themselves, so everything inside follows. The dark tokens are a copy of the light ones.

| Part | Elements | How it is drawn |
|---|---|---|
| Letters | all of the pack's own | 13.3 points of the reader's fixed-width font give the 8-point advance; `--mkd-visi-tall` (1.35) stretches a single line by `scaleY`; a paragraph, which must wrap, is set that much larger in a box that much wider and narrowed by `scaleX`. Shared examples are not stretched |
| The screen | `VisiOnScreen` (zstack), `GlobalCommands` (card, `message:` → title), `ClosedWindow` (card), `Pointer`, `VisiLogo` (shapes) | the stripes are the token `desktop`; without commands of its own the global line shows the eight as `::after`; closed windows find their place by how many stand before them |
| Windows | `VisiOnWindow` and the application windows (cards: title, `prompt:` → subtitle, `commands:` → actions), `Command` (menuitem) | the border is inset shadows, three rings when active and one under `data-state="inactive"`; the foot is the card's `::before`, the prompt line moved onto it, default commands its `::after`; the V is the header's `::before` through `--mkd-visi-logo` |
| Services, Archives, Help | `ServiceItem`, `ArchiveItem` (`kind:` → subtitle, `date:` → detail), `HelpTopic` (listitems) | fixed columns of 8-point characters; the path (`path:` → status) lies over the body's first line |
| Word | `WordWindow`, `WordStatus` (hstack), `Ruler`, `WordParagraph` (text), `WordText` (vstack) | the margins are backgrounds under the text's padding, the paragraph mark each paragraph's `::before` in the right one; a paragraph's right padding keeps its lines to the ruler's 520 points |
| Calc | `CalcWindow`, `CalcSheet` (spreadsheet; `cell:` → selection, `entry:` → formula) | the core table with its formula line moved to the foot, laid out wider and narrowed; a label overflows when the next cell is empty (`:has(+ :empty)`) and spaces are kept, so `"       Q1"` stands over its figures. `columnWidths:` would be narrowed with the table, so it gives 1/1.35 of the points asked for |
| Graph | `GraphWindow` | around any core chart: the series colours `--mkd-chart-n` are `url()` fills of an SVG pattern with white as fallback, lines are set back to the ink, the legend's swatches are gradients. On a line chart each `circle` grows to 14 points and is filled with a pattern holding its series' symbol, the swatch shows it as an image. The value axis is made of the core grid: each line keeps a dash of 5 points, and the lowest, 400 points thick with a dash of 1.2 and clipped to the plot, is the upright. In a `GraphWindow` the lines, areas and names are narrowed to 88 % about the middle, clear of the axis |

Traps: a card's `commands:` is drawn only as a closure, a string is ignored; the space after `\a0` in a `content` string
belongs to the escape, so it is written again for a second one; an `url()` fill works only as a data URL with a fragment;
the clip of the value axis is in percent of the core plot's 360 × 200, so a `chartHeight:` of its own puts its ends slightly off.

Compared in Chromium, light and dark, with the pictures; the differences are on #148 and #149.
`python/examples/site/docs/retro/visi-on.md` shows the desktop and the running applications. The gallery shows `visi-on-desktop`
(also the conformance case `visi-on-screen`), `visi-on-running`, `visi-on-word` and `visi-on-calc`. Tests: IT-90.

## Sun NeWS — `shared/packs/news/` (R-PACK-039)

The 1152 × 900 colour screen of a Sun-3 under NeWS 1.1. Sizes are read from the pixels of the reference capture, the clock
from the source of `roundclock` and the items from the manual's figures (SRC-30#refs). The pack does not include
`one-bit.css`, which is for black-and-white screens. The dark tokens are a copy of the light ones; `period.palette` is
written 25 rows of nine in `pack.json`, one row for each red and blue.

| Part | Elements | How it is drawn |
|---|---|---|
| The screen | `NewsDesktop` (canvas), `LiteIcon` (label) | a flex row along the bottom for icons and `.closed()` windows; everything else, and an icon with an `.offset` (its style holds `translate(`), is absolute at the top left corner |
| Windows | `LiteWindow`, `ScrollWindow`, `Console`, `LoadAverage`, `ColorCube`, `Backgammon` (cards with `kind: window`), `Terminal` (code) | the border is 14 points of padding; the header lies over it, the close control is `::before`, the stretch control `::after`, both SVG backgrounds of the same drawings as the glyphs. A card without children has no body, so the header's `::before` is the client outline. Scroll bars are one `::after` of 22 backgrounds; `data-variant="end"` moves the vertical thumb |
| Menus | `LiteMenu`, `RootMenu` (menus), `MenuItem` (menuitem) | a menu with a title is an item of its parent (the core trigger restyled) and its pop-up is absolute; an empty `RootMenu` shows its seven items as `::before` |
| The clock | `RoundClock` (canvas; `hour:` → `level`, `minute:` → `side`) | the two values arrive as `data-level` and `data-side`; a rule per hour and per digit of the minute sets custom properties, from which the hands' `rotate` is computed. Face and rim are radial gradients, the hands `clip-path` polygons |
| Backgammon | `BackgammonPanel` (hstack), `BackgammonBoard` (card: the players → title, subtitle), `BackgammonPoint` (badge; `size` is the number of pieces) | the title and subtitle hold a player and the score; a zero-height `Divider()` starts the panel's message lines; a grid of fifteen columns of 40 points; each point is a conic gradient, its pieces a repeated radial one as high as their number |
| The items | `ItemPanel`, `LiteButton`, `CycleItem`, `ArrayItem`, `SliderItem`, `TextItem`, `MessageItem` | core controls restyled; the slider's value is anchored to its thumb (CSS anchor positioning) |

Traps: shared controls have the same look as the toolkit's items, except that a segmented control keeps the radio mark
R-PACK-031.C5 asks for. A closed window needs `isolation: isolate`, or its picture covers the windows over it. The core dims what a
terminal prints (`.mkd-code__out`) and indents its lines, so `Terminal` sets both back; after an empty last line, as a program
leaves it, its cursor stands at the edge. The circles of `news-terminal` stand in the middle of a `ZStack` that fills the window. The period
filter dithers each channel by its own levels (five red, nine green, five blue; #156, #162).

Compared in Chromium, light and dark, with the capture and the manuals; the differences are on #150 and #151.
`python/examples/site/docs/retro/news.md` shows the desktop and the running applications. The gallery shows `news-desktop` (also the
conformance case `news-screen`), `news-running`, `news-backgammon` and `news-terminal`. Tests: IT-91.

## Classic AppKit, macOS 14 Sonoma — `shared/packs/appkit-classic/` (R-PACK-040)

`appkit-classic` draws Mac applications built with AppKit as macOS 14 Sonoma draws them, before Liquid Glass (macOS 13
to 15 differ from it in details only); `swiftui` draws macOS 26. It declares no period (R-PACK-031.C1) and stands in
the Desktop group after `fluent` (`python/tools/pack_groups.py`). `import AppKit`, `Cocoa` and `AppKitClassic` select
it; `AppKit` left `neutral_modules` in `shared/language/vocabulary.json` (R-EVAL-011.C3). The core vocabulary keeps
its SwiftUI names, so a SwiftUI mockup shows Sonoma's controls here.

| Part | Elements | How it is drawn |
|---|---|---|
| Tokens | — | macOS 14's system colours, light and dark with the same keys: the accent `#007aff` / `#0a84ff`, the selection `#0063e1` / `#0059d1`, content `#ffffff` / `#1e1e1e`, windows `#ececec` / `#323232`; `control-h` 22, `font-size` 13, Sonoma's text styles (Large Title 26 … Body 13); translucent `sidebar-bg`, `menu-bg`, `popover-bg`, `hud-bg`, `menubar-*`, `dock-*`; `--mkd-mac-wallpaper`, rolling hills drawn as SVG (an evening blue in dark) |
| The window | `macos` chrome, `NSWindow`, `Window` (`.inactive()` → state `inactive`), `NSToolbar`, `WindowToolbar`, `NSToolbarItem` | a 28-point title bar with the title centred (also under the R-DEV-009 menu bar); a first `NSToolbar` unifies with it into one 52-point bar (`[data-titlebar]`), the lights over a leading source list; toolbar items plain icons, the selected one a faint rounded fill; a hairline below; 10-point corners and the large shadow |
| Lists | `NSSourceList`, `NSOutlineView`, `NSOutlineItem`, `NSTableView` (`sortColumn:`, `selectedRows:`, `.variant(.alternating)` / `.alternatingRows()`), `NSTableColumn`, `NSTableRow`, `NSBrowser`, `NSBrowserColumn`, `NSBrowserCell` | the source list on the sidebar material with grey section titles, accent-tinted icons and a rounded grey selection; the outline's chevrons and 16-point levels; the table's rules select `th`/`td` so they outweigh base's; 24-point rows, the sort chevron the header's `::before`, the selection blue with white text and rounded ends; a table in a window fills its pane on the content background |
| Controls | `NSButton` (push, default, help, disclosure, gradient, bevel, inline, recessed), `NSSwitch`, check boxes and radios, `NSPopUpButton`, `NSPullDownButton`, `NSComboBox`, `NSSegmentedControl`, the fields, `NSStepper`, `NSSlider` (ticks, circular), `NSLevelIndicator`, `NSProgressIndicator`, `NSScroller`, `NSColorWell`, `NSDatePicker`, `NSPathControl`, `NSRuleEditor` | the white bezel with its hairline shadow; the default button's blue gradient; a non-switch `Toggle` drawn as a check box; the pop-up's blue cap with the double arrow; the level indicator's solid green segments (a mask) |
| Presentations | `NSSheet`, `NSAlert`, `NSPopover`, `NSPanel`, `NSInspector`, `NSMenu`, `NSMenuItem`, `NSVisualEffectView` | the sheet hangs 6 points below the title bar with 10-point corners and no grabber, which it keeps alone at `fit` (R-DEV-008.C4); the alert 260 points wide with the app icon and equal buttons; the inspector a trailing column with a hairline; menus 6-point corners on a blurred material |
| The desktop | `Desktop`, `DesktopIcon`, `MenuBar`, `AppleMenu`, `AppMenu`, `MenuBarMenu`, `MenuBarExtra`, `MenuBarClock`, `AppleLogo`, `Dock`, `DockItem` (`.running()`), `DockSeparator`, `FileIcon` | the layout from `_partials/mac-desktop.css`, shared with `swiftui` (R-PACK-018.C9); this pack sets the 24-point frosted menu bar, the Dock's 18-point corners and frosted material |
| Icons | `apple.logo`, `appkit.finder`, `appkit.safari`, `appkit.folder`, `appkit.drive.internal`, `appkit.document.pdf`, `appkit.trash`, `appkit.settings.wifi` … | 51 own glyphs drawn anew: the Apple logo, the apps of the Dock, folders, disks, documents, the Finder sidebar's symbols, Control Center, the battery and System Settings' twenty pane icons (`appkit.settings.*`, coloured rounded squares, the black ones rimmed so they show in dark); the notice in `trademarks` |
| Forms and rows | `Form` `.formStyle(.grouped)`, a labelled `NSPopUpButton` in a row, `.labelsHidden()`, a struct row of a `List` | System Settings' panes: each section a rounded box (`box-bg`, `box-line`) of rows divided by hairlines, the label leading and the control trailing; a source list's untitled sections 10 points apart; a pop-up's label before it and the pop-up as wide as its choice; a check box beside its label; `.selected()` on a struct row selects the row (`.mkd-listitem--wrap:has(> [data-selected="true"])`) |
| Readable text | tokens `fg-3`, `sidebar-head`, `success` | 45 % black (42 % white in dark), 48 % black and #248a3d, so that every example's text keeps 3:1 (R-PACK-040.C15) |

The example `shared/patterns/appkit-desktop.mockitdown` (`packs: ["appkit-classic"]`, device `desktop`, chrome
`none`; also the conformance case `appkit-desktop`) is the Finder on Documents in list view, Macintosh HD and the Dock.
`appkit-running` (TextEdit in front of Music's library and a Finder window), `appkit-mail` (three columns, a struct
`MailRow` per message), `appkit-xcode` (navigator, `CodeEditor` with tabs, the File inspector) and `appkit-settings`
(System Settings on Desktop & Dock) follow it, each a `Desktop` with the menu bar naming the app and its Dock item
running. `python/examples/site/docs/packs/appkit-classic.md` shows the desktop, the running applications and six app
mockups. The menu bar clock keeps its two spaces (`white-space: pre` in `mac-desktop.css`, for `swiftui` too).
Tests: IT-93, IT-75, IT-78.

## Mac Catalyst — `shared/packs/catalyst/` (R-PACK-041)

`catalyst` extends `swiftui` and draws iPad apps brought to the Mac with Mac Catalyst on macOS 26. It stands in the
Desktop group after `appkit-classic` as a toolkit (`python/tools/pack_groups.py`). `import MacCatalyst` and
`import Catalyst` select it; `UIKit` stays in `neutral_modules`, and `_select_pack` / `selectPack` take a neutral
module's pack only as a fallback, when no other import and no `@Screen(pack:)` names one, so a pasted SwiftUI view
importing UIKit stays `swiftui` (R-EVAL-011.C3).

Four `pack.json` keys, read by both registries and inherited (R-PACK-002.C12 to C14):

| Key | Catalyst's value | Read by |
|---|---|---|
| `idioms`, `idiom`, `formIdioms` | `{"mac": "desktop", "pad": "tablet"}`, `"mac"`; Ionic's `{"ios": null, "md": null}`, `"ios"`, `{"phone-android": "md", "desktop": "md", "wide": "md"}` | `screen_idiom` / `screenIdiom` (`render/__init__`, `render/index`) reads the root view's `idiom` attribute, else the default `formIdioms` names for the device, else `idiom` (the pack modifier `.userInterfaceIdiom(.pad)`; `idiom` is a common parameter in `roles.json`), an unknown one warns (code `modifier`) and gives the default; `render_screen` sets `renderer.device` to the idiom's form, writes `data-idiom` on the window and `data-device` (the form drawn) on the frame, while size and chrome stay the device's; an idiom mapped to `null` (read as `""`) draws at the device's own form; a child's `formIdioms` adds to its parent's (#176) |
| `variantNames` | UIKit's style names → swiftui's (`filled` → `borderedProminent`, `roundedRect` → `roundedBorder`, `inline` → `graphical`, `wheels` → `wheel`, `actionSheet` → `action-sheet`) | `Renderer.view` renames `attrs["variant"]` before the role handler |
| `windowToolbar` | `"NSToolbar"` | `window_views` / `windowViews`: when the first of several views is that element it is consumed and the title bar may unify (`titlebar_mode`); otherwise no toolbar row, and the navigation bar stays inside the window; content inside it warns (code `chrome`) |

`sizes` drops swiftui's `watch`, `vision` and `tv` with `null`. Its figures carry `mkd-pack-swiftui mkd-pack-catalyst`
(every lineage class below `base`, R-PACK-003.C7), so swiftui's scoped rules apply and `pack.css` only adds.

| Part | Elements | How it is drawn |
|---|---|---|
| Mac idiom | every element, at `desktop` | swiftui's macOS 26 controls at 100 % and 13 points; `.mkd-frame[data-idiom="mac"]` joins swiftui's check box rules (in `swiftui/pack.css`, which now also sizes text under the menu bar), so every toggle is a check box before its label; `formVariants` draws a `UIPickerView` wheel as the pop-up button at `desktop`, and a `UIDatePicker`'s `compact`, `automatic` and `wheel` as swiftui's `field` (`r_datepicker` / `datepicker` in `render/roles/controls` asks the pack, as the select does) (#185) |
| iPad idiom | every element, at `tablet` | swiftui's iPadOS form under `zoom: 0.77` on the screen (17-point text at 13.09); the split view's column titles at 19.5 points so they stay at 15 inside the zoom |
| UIKit names | 31 elements, `UINavigationController` … `UIToolbar`, and `NSToolbar` | over existing roles with samples (`UITableViewCell` `detailText` → subtitle, `UIPageControl` `numberOfPages`/`currentPage`, `UIAlertController` `preferredStyle`) |
| Own rules | `UIButton` `.gray` and `.tinted`, `UIPageControl`, `UICollectionViewCell`, `UITextView`, `UIColorWell`, `NSToolbar` alone | the two button configurations keep their names (`data-variant` `gray`, `tinted`), filled with `fill-3` or the tint at 15 %, in the iPad idiom at the bordered button's sizes and in the Mac idiom at the push button's (#185); page dots, a tile, a bordered text view, the colour well's ring (a conic gradient), a bar; the fit form's tab bar back in place |
| Tokens and icons | `fg-3`, `success`; `fork.knife`, `leaf`, `cup.and.saucer`, `birthday.cake`, `flame` | readable tertiary text (45 % black, 42 % white) and the increased-contrast green; five glyphs drawn anew; the notice extends swiftui's with Mac Catalyst and UIKit |

**What it takes from SwiftUI for macOS.** The Mac idiom is drawn as `desktop`, so `swiftui-mac-windows.css` applies to it: plain
buttons are push buttons, sheets cards, a `TabView` a segmented control, form rows stand as on a Mac, and alerts, `DatePicker`, `Picker`,
`Stepper` and the loose text fields are the Mac's (#212), as are the boxes, labels and measures of `swiftui-mac-controls.css` (#215). `UIStepper` has the arrows of `Stepper` (#213). A `.switch` stays a check box there, and `UIDatePicker` keeps its own look. The iPad idiom is
`tablet` and keeps the iPadOS look. The new elements are inherited (246 in all); Catalyst has no platforms, so none is left
out although Apple lists only `DisclosureTableRow` for it, and none of the watch's three.

The examples `catalyst-mac-idiom` and `catalyst-ipad-idiom` (also conformance cases) are the same recipes app, the
second with `.userInterfaceIdiom(.pad)`; `catalyst-settings` is its settings window at `fit`.
`python/examples/site/docs/packs/catalyst.md` shows the two idioms one after the other. Tests: IT-94.

## Salesforce Lightning — `shared/packs/slds/` (R-PACK-034)

The first pack that shows a vendor's own icon files; it has [its own page](slds.md).

## Atlassian — `shared/packs/atlassian/` (R-PACK-035)

Every icon and logo drawn for the pack; it has [its own page](atlassian.md).

## Fluent UI React — `shared/packs/fluent-web/` (R-PACK-042)

Fluent UI's own tokens and Fluent System Icons, copied unchanged under MIT; it has [its own page](fluent-web.md).

## Ionic — `shared/packs/ionic/` (R-PACK-043)

One source in Ionic's iOS and Material modes, chosen by the device form through `formIdioms`; Ionicons copied unchanged
under MIT; it has [its own page](ionic.md).

## Chakra UI — `shared/packs/chakra/` (R-PACK-044)

Chakra UI v3's default theme with its ten colour palettes; Lucide icons copied unchanged under the ISC licence, in a partial
another pack can import; it has [its own page](chakra.md).

## Mantine — `shared/packs/mantine/` (R-PACK-045)

Mantine 9's default theme with its fourteen ten-shade palettes; Tabler icons copied unchanged under the MIT licence, in a
partial another pack can import; it has [its own page](mantine.md).

## Flutter — `shared/packs/flutter/` (R-PACK-046)

Flutter's widget names over `android`, with the Cupertino widgets drawn through the partial `cupertino.css` it shares with
`swiftui`; it has [its own page](flutter.md).

## The contract tests — `tests/test_packs.py`

| Test | Checks |
|---|---|
| `test_packs_load_and_roles_exist` | every pack loads; every element's role is an `r_<role>` method; every pack declares modules |
| `test_css_is_scoped` | every selector of a non-base `pack.css` starts with `.mkd-pack-<id>` |
| `test_css_has_no_appearance_branching` | no `data-appearance` / `prefers-color-scheme` in non-base CSS |
| `test_tokens_have_light_and_dark` | light tokens ⊇ base light tokens; dark tokens non-empty |
| `test_module_names_are_unique` | no module name claimed by two packs |
| `test_every_element_renders` | `Name()` renders without errors (except `argument`) for every element of every pack |
| `test_stylesheet_builds_for_all` | the all-packs stylesheet assembles |

Writing a pack is described in the [Pack authoring guide](../pack-authoring.md).


## Revision history

| Version | Date | Change |
|---|---|---|
| 0.1.0 | 2026-11-24 | Page written |
| 0.3.2 | 2026-11-25 | Packs live in shared/packs and are copied into the package at build (#1) |
| 0.3.12 | 2026-11-25 | SwiftUI control styles (R-PACK-014) (#11) |
| 0.3.13 | 2026-11-25 | SwiftUI presentations and navigation (R-PACK-015) (#12) |
| 0.3.14 | 2026-11-25 | SwiftUI platform chrome (R-DEV-010) (#13) |
| 0.3.15 | 2026-11-25 | The macOS menu bar and the window under it (R-DEV-009) (#14) |
| 0.3.23 | 2026-11-27 | Site packs with `@import` refused; built-in copies resolved from partials (R-PACK-018) (#54) |
| 0.3.78 | 2026-11-28 | Windows 1.0 in its default colours (R-PACK-020) (#64) |
| 0.3.79 | 2026-11-28 | GS/OS beyond the Finder window (R-PACK-021) (#65) |
| 0.3.80 | 2026-11-28 | Amiga Workbench 1.3 (R-PACK-019) (#66) |
| 0.3.82 | 2026-11-28 | GS/OS system examples: `Ruler`, `TabStop`, `Palette`, `ToolButton`, the screen bezel outside the screen, serif anywhere in the frame (R-PACK-021.C12–C14) (#103) |
| 0.3.83 | 2026-11-28 | `gsos`: the bezel outline on every chrome-`none` device (#105) |
| 0.3.84 | 2026-11-28 | Period rules: `glyphs` and `period` in `pack.json`, `win1` the first period pack in the EGA palette with its own icons and controls; win1 tokens at the standard EGA levels (R-PACK-031, R-PACK-020, #106) |
| 0.3.85 | 2026-11-28 | Trademark notices: `trademarks` in `pack.json`, sixteen packs (R-PACK-008.C11, C13, #107) |
| 0.3.87 | 2026-11-28 | The 1968 oN-Line System: `nls` period, levels of one colour, line-drawn core elements, its ten examples (R-PACK-032, #108) |
| 0.3.88 | 2026-11-29 | Windows 1.0 system examples: `win1-desktop`, `win1-running`, the `executive` glyph; the shared examples in Windows 1.0 forms (R-PACK-020.C11, C12, #109) |
| 0.3.93 | 2026-11-29 | Atari ST GEM: the `gem` pack, its glyphs, period, examples and trademark notice (R-PACK-022, R-PACK-008.C13, #67) |
| 0.3.94 | 2026-11-29 | GEOS on the Commodore 64: the `geos` pack, its glyphs, period, examples and trademark notice (R-PACK-023, R-PACK-008.C13, #68) |
| 0.3.95 | 2026-11-29 | RISC OS 3: the `riscos` pack, its glyphs, period, examples and trademark notice (R-PACK-024, R-PACK-008.C13, #69) |
| 0.3.96 | 2026-11-29 | BeOS R5 section: devices, tokens, the Deskbar and the BeOS logo, the tab, Tracker views, controls, alerts, period and examples; twenty packs with a notice (#70) |
| 0.3.97 | 2026-11-29 | Apple Newton section: devices, the case, tokens, the button bar, Notepad, status bars, Extras drawer, Dates, slips, controls and keyboard, period with six omitted shared examples, examples and the Newton logo; twenty-one packs with a notice (#71) |
| 0.3.99 | 2026-11-29 | Windows CE (Pocket PC) section: the screen and case, the Pocket PC 2002 theme repeated in dark, the navigation bar and ok, the Start menu, the Today screen, the command bar and input panel, controls, lists, tabs, the scroll bar, dialogs, period with nine omitted shared examples, examples and the Windows logo; twenty-three packs with a notice (#73) |
| 0.3.98 | 2026-11-29 | Palm OS section: the face and case, tokens with the silkscreen kept in dark, form title tabs, the Launcher, buttons and triggers, fields, tables, the upright scroll bar and its frame unit, menus, alerts and keyboard, period with nine omitted shared examples, examples and the Palm and HotSync logos; twenty-two packs with a notice (#72) |
| 0.3.100 | 2026-11-29 | BlackBerry section: the screen and case, the Precision theme repeated in dark, the banner and indicators, the Home screen with the grid and the dock, the title bar, lists, the BlackBerry menu, dialogs, controls, period with nine omitted shared examples, examples and the BlackBerry logo; twenty-four packs with a notice (#74) |
| 0.3.107 | 2026-11-29 | Amiga section: the system examples amiga-desktop (also amiga-screen), amiga-running, amiga-paint and amiga-basic in the four pens (#104) |
| 0.3.108 | 2026-11-29 | Xerox Star section: the two-line striped window header, the pictograms with their names inside, ghosts, the period in black and white with dithered charts, the system examples xerox-star-desktop (also xerox-star-screen), xerox-star-running and xerox-star-records (#110) |
| 0.3.109 | 2026-11-29 | Apple Lisa Office System section: the Office System 1.0 title bars (the small icon, the active title reversed between stripes), the Lisa's Wastebasket, Twiggy and Clock icons, white silhouettes, the Apple key in shortcuts and LisaCalc, the period in black and white, the system examples lisa-desktop (also lisa-screen), lisa-running and lisa-draw; lisa draws a logo (#111) |
| 0.3.110 | 2026-11-29 | Black-and-white Macintosh section: the Apple menu titled with the Apple logo (no longer the neutral glyph), MultiFinder's icon, MacWrite's ruler, HyperCard's stacks and card arrows, the period in black and white, the system examples mac-classic-desktop (also mac-classic-screen), mac-classic-running, mac-classic-paint and mac-classic-hypercard (#112) |
| 0.3.111 | 2026-11-29 | Windows 2.x section: the Windows 2.03 default colours, dithered frames and scroll shafts, title boxes and SVG-masked arrow boxes, cyan menus with the light red choice and dotted greyed commands, iconised windows without names, `ClockFace`, `SizeBox`, Excel's `Worksheet`, the period with its own glyphs in place of the icon aliases, the three examples (#113) |
| 0.3.112 | 2026-11-29 | GS/OS section: the rainbow Apple logo masked from SVG (no longer the neutral glyph) on the Apple menu, boot screen and About box, the logo stripes in Color-menu colours, the system examples gsos-desktop (renamed, also gsos-screen) and gsos-running, the period with thirty pixel glyphs in place of the icon aliases and the period rules (#114) |
| 0.3.113 | 2026-11-29 | Amiga section: the period with fourteen own 16 × 16 glyphs in place of the icon aliases and the CSS icon drawings, the Amiga key masked from SVG, menus complemented (orange on black), the drag bar's lines in title bars, the period rules for the shared examples (#115) |
| 0.3.114 | 2026-11-29 | NeXTSTEP 3.3 section: the four greys in both appearances (the dark set the greys turned round), the NeXT logo masked from SVG on the Dock's first tile, the pack's own 16 × 16 icons and the aliases naming them, `CategoryTile`, the period rules, the three examples; the picture filter takes a grey palette's grey; the notice paragraph names `nextstep` (#116) |
| 0.3.115 | 2026-11-29 | Windows 3.1 section: the light grey Windows Default desktop and every token a VGA colour, the Windows logo masked from SVG in the About boxes, the pack's own 16 × 16 program and Paintbrush tool icons shown at 32 points without a frame, Paintbrush's and Solitaire's elements, the period rules, the three examples; the notice paragraph names `win31` (#117) |
| 0.3.116 | 2026-11-29 | SGI IRIX 6.5 section: the IRIX Interactive Desktop on the 1280 × 1024 screen, 4Dwm windows, the Toolchest, vector desktop icons, Motif controls with the thumbwheel, the Directory View and Desks Overview, the truecolor period, the SGI cube masked from SVG and its notice (#133) |
| 0.3.117 | 2026-11-29 | SGI IRIX 6.5: the Desks Overview's menu bar, winterm and jot, System Manager's menu bar, bulleted categories, page and status line; the examples irix-running, irix-winterm, irix-jot and irix-system-manager (#134) |
| 0.3.118 | 2026-11-29 | Windows 95 section: the 800 × 600 screen in the twenty static colours of 256-colour mode, the Windows logo masked from SVG on the Start button, 89 own pixel icons, WordPad's, Minesweeper's and Paint's elements, the period rules, the three examples; the notice paragraph names `win95` (#118) |
| 0.3.119 | 2026-11-29 | Mac OS 9 section: the 800 × 600 screen in millions of colours, the blue desktop, the six-colour Apple logo masked from SVG on the Apple menu, 50 own icons, proxy icons, AppleWorks's ruler, QuickTime Player's metal window, time bar and round buttons, the period rules; `macos9` in the trademark paragraph (#119) |
| 0.3.120 | 2026-11-29 | CDE on Solaris 8 section: the 1152 × 900 screen in 256 colours, the Solaris default palette's colour sets and CDE's static icon colours, the embossed Solaris logo backdrop masked from SVG, the Front Panel with handles and a four-column workspace switch, minimised window icons, the File Manager's iconic path, the Calendar's month, 43 own pixel icons, the period rules; `cde` in the trademark paragraph (#120) |
| 0.3.121 | 2026-11-29 | Mac OS X Aqua section: the 1024 × 768 screen in millions of colours, the Jaguar blues, the blue gel Apple logo masked from SVG on the Apple menu, 82 own icons in colour, the Dock and Finder icons without tiles, proxy icons, iTunes's Source list, Safari's bookmarks bar, the period rules, `SegmentedControl`'s positional items; `aqua` in the trademark paragraph (#121) |
| 0.3.122 | 2026-11-29 | Windows XP section: the 800 × 600 screen in 32-bit colour, the XP flag masked from SVG on start, All Programs, Explorer's throbber and Windows Media Player, the drawn Bliss-like hill and sky, 85 own icons in colour, the Start menu's columns and All Programs cascade, Explorer's group headers, Outlook Express's folder bar and preview, Windows Media Player 8's skin, Paint, the period rules, Luna Noir's full colour set; `winxp` in the trademark paragraph (#122) |
| 0.3.123 | 2026-11-29 | Windows Vista section: the 1024 × 768 screen in 32-bit colour, the Windows flag masked from SVG on the Start orb, the drawn aurora, 103 own icons in colour, the Start menu with the user's picture, Explorer's glass top, drive tiles, drawn thumbnails, the Sidebar's gadgets, Windows Media Player 11, Windows Photo Gallery, Windows Mail, the period rules, the graphite set's full colours; `vista` in the trademark paragraph (#123) |
| 0.3.124 | 2026-11-29 | Windows 11 section: the fluent system examples on the 1280 × 800 desktop, the Windows 11 logo masked from SVG on Start, the drawn Bloom, the centred taskbar, the Start menu, windows with title-bar tabs and snap layouts, 45 own colour icons under names of their own, no period; the trademark paragraph names fluent's logo (#124) |
| 0.3.129 | 2026-12-14 | Apple's systems section: the swiftui system examples for macOS 26, iOS 26 and iPadOS 26, the Apple logo on `apple.logo`, the drawn wallpapers, the menu bar, windows, the Dock and the home screens in the partial `apple-system.css`, 50 own icons under `apple.*` aliases, no period; the trademark paragraph names swiftui's logo (#125) |
| 0.3.130 | 2026-12-14 | Android itself section: the android system examples for Android 16, the Android robot on `android`, the drawn wallpaper and street map, the home screen, the Recents overview and the blue scheme of Google's apps in the partial `android-system.css`, own icons under `android.*` aliases, no period; the trademark paragraph names android's logos (#126) |
| 0.3.131 | 2026-12-14 | GNOME itself section: the gtk system examples for GNOME 48 and 49, the GNOME foot on `gnome`, the drawn wallpaper, the top bar, the Activities overview with the dash, the windows and the parts of Files, Text Editor and Calendar in the partial `gnome-system.css`, own icons under `gnome.*` aliases, no period; the trademark paragraph names the foot (#127) |
| 0.3.132 | 2026-12-14 | KDE Plasma itself section: the kde-plasma system examples for Plasma 6, the Plasma and KDE logos, the drawn wallpaper, the floating panel, Kickoff, the Breeze windows and the parts of Dolphin, Kate and KMail in the partial `plasma-system.css`, own icons under `kde.*` aliases, no period; the trademark paragraph names the logos (#128) |
| 0.3.136 | 2026-12-14 | `slds`, on [its own page](slds.md) (#140) |
| 0.3.138 | 2026-12-14 | `atlassian`, on [its own page](atlassian.md); a pack's own glyph of a built-in icon is drawn under every alias of it (#142) |
| 0.3.140 | 2026-12-14 | `xerox-alto` and the partial `one-bit` (#144) |
| 0.3.141 | 2026-12-14 | `xerox-alto`: the Bravo, Executive and Smalltalk-76 examples; Smalltalk-76 as the reference shows it (#145) |
| 0.3.142 | 2026-12-14 | `perq`, the command screen and the elements of DP, Pepper and the Font Editor (#146) |
| 0.3.143 | 2026-12-14 | `perq`: the DP, Pepper and Font Editor examples; wires, gates, the magnified window, the width line and the four arrows (#147) |
| 0.3.144 | 2026-12-14 | `visi-on`: the desktop, Services and Archives, and the elements of Word, Calc and Graph (#148) |
| 0.3.145 | 2026-12-14 | `visi-on`: the Word, Graph and Calc examples; the symbols of a line chart, the value axis, Archives at its full width (#149) |
| 0.3.146 | 2026-12-14 | `news`: the desktop, the Lite toolkit's windows, menus and items, the clock, Backgammon and the Color Cube (#150) |
| 0.3.147 | 2026-12-14 | `news`: the running applications, Backgammon and psterm examples; the terminal's text from its edge, the panel's message lines (#151) |
| 0.3.150 | 2026-12-14 | `android`: a name wider than its icon no longer moves it; `kde-plasma`: the room beside a status bar's texts gives way in a wider font (#158) |
| 0.3.151 | 2026-12-14 | `news-terminal` without its two `Spacer()`s; `amiga-paint` keeps its current colour at the leading edge of the palette (#157) |
| 0.3.152 | 2026-12-14 | Pictures in `amiga`, `cde`, `gsos`, `news`, `riscos` and `win95` dithered by each channel's own step (#156) |
| 0.3.154 | 2026-12-14 | A pack's place in the menus is listed in `tools/pack_groups.py` (#165) |
| 0.3.156 | 2026-12-14 | `swiftui`: a stepper and a title too wide for their card stay inside it; `wince`: the room beside the command bar's names gives way and a button ends in an ellipsis; `win95`: a desktop icon's wider name (#159) |
| 0.3.157 | 2026-12-14 | Thin lines drawn as their code says (R-REND-014.C9): the paint pictures of `mac-classic`, `geos`, `gsos`, `amiga`, `win31`, `win95`, `winxp` and the `macos9` movie; the page dots of `swiftui-ipad-desktop` 7 points instead of 8 (#160) |
| 0.3.159 | 2026-12-14 | Pictures in every dithering pack keep their tone, evenly spaced levels or not; `win95`'s silver drawn as `#c0c0c0` (#162) |
| 0.3.161 | 2026-12-14 | `swiftui`: the `watch`, `vision` and `tv` sizes and chrome kinds; the watch form, its chrome, `WatchFace`, `Complication`, `SmartStack`, `darkForms` and `formVariants` (R-DEV-011, #168) |
| 0.3.162 | 2026-12-14 | `swiftui`: the visionOS form, its chrome (the room, the window bar), glass controls, the tab bar and bottom toolbar as ornaments, `Ornament`, `VolumeView` and the Home View (R-DEV-011, #169) |
| 0.3.163 | 2026-12-14 | `swiftui`: the tvOS form, its chrome (the full screen in its safe area, the bezel outside), the tab bar at the top, focus, capsules and rows, `.focused()`, `Shelf`, `PosterCard`, `TopShelf` and the Apple TV Home Screen (R-DEV-011, #170) |
| 0.3.164 | 2026-12-14 | Classic AppKit, macOS 14 Sonoma: the `appkit-classic` pack, its glyphs and notice, `appkit-desktop`; the macOS desktop moved into `_partials/mac-desktop.css` for both Apple packs; `import AppKit` selects the pack (R-PACK-040, R-EVAL-011, #171) |
| 0.3.165 | 2026-12-14 | `appkit-classic`: `appkit-running`, `appkit-mail`, `appkit-xcode`, `appkit-settings`; grouped forms as System Settings, the pane icons, labelled pop-ups, `.labelsHidden()`, check boxes, struct rows, readable tertiary text; the clock's two spaces kept (R-PACK-040, #172) |
| 0.3.166 | 2026-12-14 | Mac Catalyst: the `catalyst` pack in the Mac and the iPad idiom, `idioms`, `idiom`, `variantNames`, `windowToolbar`, `sizes` `null`, lineage classes on the figure, `import UIKit` as a fallback; swiftui's text under the menu bar (R-PACK-041, R-PACK-002, R-PACK-003, R-EVAL-011, #173) |
| 0.3.167 | 2026-12-14 | Fluent UI React: the `fluent-web` pack, on [its own page](fluent-web.md) (R-PACK-042, #174) |
| 0.3.169 | 2026-12-15 | Ionic: the `ionic` pack in its two modes, on [its own page](ionic.md); `formIdioms` and an idiom drawn at the device's own form (R-PACK-043, R-PACK-002, #176) |
| 0.3.171 | 2026-12-15 | Chakra UI: the `chakra` pack, on [its own page](chakra.md) (R-PACK-044, #178) |
| 0.3.173 | 2026-12-15 | Mantine: the `mantine` pack, on [its own page](mantine.md) (R-PACK-045, #180) |
| 0.3.175 | 2026-12-15 | Flutter: the `flutter` pack, on [its own page](flutter.md); the iOS controls of `swiftui` moved into the partial `cupertino.css` (R-PACK-046, #182) |
| 0.3.176 | 2026-12-15 | `swiftui` at `watch` closer to watchOS 26: prominent buttons in the tint, the back button and toolbar items as glass circles, `.containerBackground`, the page indicator's track, the collapsed split view, gauges in complications and `WatchFace` `.infograph` (R-DEV-011, #184) |
| 0.3.177 | 2026-12-15 | `catalyst`: `UIDatePicker` as the date field in the Mac idiom, `UIButton` `.gray` and `.tinted` with fills of their own; `formVariants` for date pickers (R-PACK-041, #185) |
| 0.3.179 | 2026-12-15 | `android`: readable coloured and destructive buttons, darker `fg-3` and green, a sheet's content 24 points from its sides (R-PACK-008.C44, #187) |
| 0.3.180 | 2026-12-15 | The shared examples in every pack: the limit on a plot's growth, short events, one column of three on a phone, wrapping steps, limited parts placed by their stack (R-PACK-008.C45, #188) |
| 0.3.181 | 2026-12-15 | `swiftui`: a stat's value in title 2's size on a phone, the iPad example's Nutrition card 180 wide; `win95`: a stat's value at 20 pixels (R-PACK-008.C46, #183) |
| 0.3.182 | 2026-12-15 | `swiftui`, `catalyst`: a button in a form is sized to its title on the Mac and stands in the controls column (R-PACK-014.C17, #189) |
| 0.3.184 | 2026-12-15 | `swiftui` at `tv`: wide app artwork, a tab's symbol, a Toggle's own words, the Home Screen in both appearances, the light on the focused artwork (R-DEV-011.C30, #191) |
| 0.3.186 | 2026-12-15 | `swiftui`'s stylesheet split into seven partials, `pack.css` only their includes; the built copies are unchanged (R-PACK-018, #208) |
| 0.3.191 | 2026-12-15 | Platforms of a pack; the five of `swiftui` and where their availability comes from (R-PACK-047, R-PACK-048, #193) |
| 0.3.192 | 2026-12-15 | `sharedExamples` of a platform; `swiftui`: visionOS ornaments in a `fit` figure, `.columns` forms at `tv` (R-PACK-048.C6, R-DEV-011.C31, C32, #194) |
| 0.3.193 | 2026-12-15 | `swiftui`: macOS windows, file panels, sheets, tabs, push buttons, check boxes, form rows and the Table's disclosure and sorting in `swiftui-mac-windows.css`; a platform's `version`; what `catalyst` takes of it (R-PACK-048.C3, C9 to C12, R-PACK-047.C1, #195) |
| 0.3.194 | 2026-12-15 | `swiftui`: the watch's controls, presentations, Now Playing and notifications in `swiftui-watch-controls.css`; a platform's `samples`; what the watchOS entry lists (R-PACK-048.C4 to C6, C13 to C15, R-PACK-047.C1, R-DEV-011.C33 to C39) (#196) |
| 0.3.195 | 2026-12-15 | `swiftui`: the User guide's page per platform and the ids kept on `packs/swiftui.md` (R-PACK-048.C7, #197) |
| 0.3.199 | 2026-12-16 | `swiftui`: the Mac's date field, radio buttons, switch, alert and smaller controls in `swiftui-mac-windows.css`; `formVariants` for `desktop` and `wide`; buttons of a `.columns` form on a phone; the Reference names a platform's own version; what `catalyst` takes of it (R-PACK-048.C8, C11, C16, C17, R-PACK-047.C6, R-DEV-011.C13, #212) |
| 0.3.201 | 2026-12-16 | Content in its card and on the screen: `minDevice`, the adaptive column, a scroll view under the home indicator, the badge beside a word, the compact variants (R-PACK-008.C47, R-PACK-009.C4, C5, #200) |
| 0.3.202 | 2026-12-16 | `swiftui`: the rest of the Mac's controls, boxes and labels in `swiftui-mac-controls.css`; the month with its clock; samples for macOS (R-PACK-048.C18, R-DEV-011.C13, #215) |
| 0.3.203 | 2026-12-16 | `android`, `flutter`: inks for text in named colours, label colours on charts and callouts, grey disabled buttons; `vuetify`: the current page's number (R-PACK-008.C44, C48, #201) |
| 0.3.204 | 2026-12-16 | `swiftui`: the circular indicator, a `ColorPicker`'s chosen colour, `PointMark`, an alert's text fields, the drop; `UIStepper` in `catalyst`'s Mac idiom; the badge of a picture button in `riscos` (R-PACK-014.C18 to C20, R-PACK-015.C12, R-PACK-041.C3, R-PACK-024.C14, #213) |
