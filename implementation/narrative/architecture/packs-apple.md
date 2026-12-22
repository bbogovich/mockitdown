---
title: "Packs: SwiftUI, AppKit and Catalyst"
impl_version: 0.3.209
status: draft
updated: 2026-12-16
page_id: IMPL.PACKS.APPLE
---

# Packs: SwiftUI, AppKit and Catalyst

Part of [Packs](packs.md) (A-PACK-2): the Apple packs. Realizes R-PACK-014, R-PACK-015, R-PACK-018 (the partials of `swiftui`), R-PACK-040, R-PACK-041, R-PACK-047, R-PACK-048, R-DEV-009, R-DEV-010 and R-DEV-011: the stylesheet of `swiftui` in its ten partials, its control styles, presentations and navigation, platform chrome, the Mac, watch, Vision Pro and TV forms, the platforms of a pack, the menu bar, `appkit-classic` and `catalyst`. The system shell of Apple's desktop and home screens is in [Packs: the system shells](packs-systems.md).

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
issue #215. Tests: IT-109.

**Small corrections (#216).** In a window's content a `ControlGroup` (role toolbar, not in a bar and not `.palette` or a
menu style) is one grey box 24 points tall of joined buttons showing only their icons. The selected row of a `List` that is
not a sidebar is an accent rectangle inset from the list's edges with white text, and the separators beside it are hidden.
A plain row of a `.grouped` form (a `NavigationLink`) is 38 points tall with the other rows' padding and separator inset, and
a `Button` in a `GroupBox` keeps its width, centred. `Accordion` takes `DisclosureGroup`'s chevron before the title
(`swiftui-mac-windows.css`). `.tabViewStyle(.page)` draws its dots under the pages on every device, also over a tablet's and a
Mac's floating bar, and at `fit` keeps them over the bottom of the pages (`swiftui-containers.css`). A `PointMark` is a dot of
8 points (`r: 4px`, `swiftui-core.css`). The comparison with SwiftUI on macOS 27.2.1, off screen, is on issue #216. Tests: IT-113.

**Small corrections (#233).** `pickerStyle` in `base/pack.json` names the role `select`, so on a container it styles the pickers inside and the container (a `Form`) keeps its own style, as `datePickerStyle` does. A `Button` whose shown children, or `label:`, are only `Image(systemName:)` is icon-only (`r_button` / `button`, `data-icon-only`, no `aria-label` of its own). The badge of a `Button` (`swiftui-core.css`) is no longer pinned 4 points down from the top right corner, where it covered the symbol and the word: on a button without a drawn box it stands in the flow after the content (`position: relative`, raised 7 points to the content's top), and the buttons beside it make room; on a drawn box (the bordered, prominent and glass styles, the push buttons of `desktop`, `wide`, `vision` and `tv`, a watch button with words, a bar button) it hangs over the top right corner (`left: calc(100% - var(--mkd-badge-in))`, 8 points in, 4 on an icon-only button, 10 up, 4 in a bar at the top of the screen) with a 2-point ring of the background, a bar button with a badge 12 points from the next. On the Mac a form's `NavigationLink` draws no text of its destination, and the `.columns` form no trailing cell for it (`swiftui-mac-controls.css`); an `Alert` without an icon of its own shows a generic application icon, a grey stroked A on the grey tile (`swiftui-mac-windows.css`). catalyst's `UIColorWell` sets `align-self: auto` over base's `stretch`, so a centred stack centres it. Tests: IT-122.

**Leftovers of the badge and the watch's toolbar (#252).** A `Text` that is a row of a `List` carries its `.badge` (`_rows` / `rows()` add `mkd-listitem__badge` after the row's text, as a `Label` already did); `base/pack.css` puts it at the row's end, and `swiftui-containers.css` draws it and a `Label`'s badge in a list row as the row's count, the number in `--mkd-fg-2` without a capsule (12 points on the Mac in `swiftui-mac.css`). On the watch, `_toolbar_items` / `toolbarItems()` gather the items placed `.automatic` (or without a placement) and `.primaryAction` into a group `pinned` and keep its first; `r_navstack` / the navigation role write it in `mkd-navbar__pinned` after the title, and `swiftui-watch.css` draws it as a watch button under the title, its badge inline (`ToolbarItemPlacement.automatic`: "On watchOS, only the first item appears, pinned beneath the navigation bar"); a split view's header takes the group like its other items. In the Mac's and the iPad's grouped glass capsule (`swiftui-mac-chrome.css`) a badged item takes `width: auto` and no end margin and its badge stands in the flow after the symbol, raised 16 points, so the capsule's spacing stays even; on `desktop` and `wide` a badged drawn button followed in an `HStack` by a view that is not a button keeps 6 points from it (`swiftui-core.css`), so `admin-console`'s bell badge no longer touches the avatar. Tests: IT-128.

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
`Stepper` and the loose text fields are the Mac's (#212), as are the boxes, labels and measures of `swiftui-mac-controls.css` (#215). `UIStepper` has the arrows of `Stepper` (#213). `UIColorWell` is a 48 × 24 capsule of the colour in a white rim in both idioms (an inset shadow, so a colour written on it stays inside the rim; 62.3 × 31.2 before the iPad idiom's 77 %), and `UIActivityIndicatorView` is 16 points in the Mac idiom and 26 (20 on the screen) in the iPad idiom, as macOS 27.2 draws them (#216). A `.switch` stays a check box there, and `UIDatePicker` keeps its own look. The iPad idiom is
`tablet` and keeps the iPadOS look. The new elements are inherited (246 in all); Catalyst has no platforms, so none is left
out although Apple lists only `DisclosureTableRow` for it, and none of the watch's three.

The examples `catalyst-mac-idiom` and `catalyst-ipad-idiom` (also conformance cases) are the same recipes app, the
second with `.userInterfaceIdiom(.pad)`; `catalyst-settings` is its settings window at `fit`.
`python/examples/site/docs/packs/catalyst.md` shows the two idioms one after the other. Tests: IT-94.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.205 | 2026-12-16 | Split from [Packs](packs.md) by audit: its sections kept as they were; the history of their changes is in the revision history of that page |
| 0.3.209 | 2026-12-16 | `swiftui` on the Mac: `ControlGroup`, a list's selection, a grouped form's plain rows, a button in a `GroupBox`, `Accordion`; page dots on every device; 8-point `PointMark` dots; `catalyst`'s `UIColorWell` and spinner (R-PACK-048.C16, C18, R-PACK-015.C6, R-PACK-014.C20, R-PACK-041.C3, #216) |
| 0.3.230 | 2026-12-18 | `swiftui`: a picker style on a container, a symbol-only button, the badge beside its content or over a drawn box's corner, a Mac form's link without its destination, the Mac alert's generic icon; `catalyst`'s colour well centred (#233) |
| 0.3.244 | 2026-12-21 | `swiftui`: a list row's badge as the row's count, the watch's first automatic toolbar item pinned under the title, a badge inside its item in the toolbar capsule, the Mac's badge clear of an avatar (#252) |
