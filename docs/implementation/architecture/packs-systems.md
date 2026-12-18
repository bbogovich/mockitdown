---
title: "Packs: the system shells and the shared examples"
impl_version: 0.3.237
status: draft
updated: 2026-12-18
page_id: IMPL.PACKS.SYSTEMS
---

# Packs: the system shells and the shared examples

Part of [Packs](packs.md) (A-PACK-2): the packs of today's systems and what they share. Realizes R-PACK-008.C38 to C49 and C1's `avalonia`: `fluent`, the system examples of `swiftui`, `android`, `gtk` and `kde-plasma`, the readable text of `android` and `flutter`, the shared examples in every pack and their content in its card and on the screen.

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

The Compose controls' rules that `angular-material` draws the same way (switch, checkbox, radio, segmented button,
filled text field, menus, cards, dialogs and 62 more) are in the partial `shared/packs/_partials/material3.css`, included
before `android-system.css`; both packs keep their tokens and the rules that differ (R-PACK-018.C9, #244).

### Readable text and sheets (R-PACK-008.C44, #187, #201)

In `pack.css` and `pack.json` of `android`, inherited by `flutter`:

| Part | How |
|---|---|
| Tokens | `fg-3` `#615c66` light and `#b7b3bd` dark (`#b8b3bd` in `flutter`'s dark), at AA on `bg` and every `surface…` token of its appearance (#217); `color-green` `#137333` in light, at AA on every light surface |
| A filled button with a colour of its own | matched by its inline `--mkd-current:var(--mkd-…)`, so a literal (`.white`, a hex value) never matches; clear ground and an `outline` line. Not when disabled, with a `background` or named `Cupertino…` |
| An alert's destructive button | the error text colour is for text, outlined and `primary` / `secondary` buttons; a filled or tonal one keeps the text colour of its ground |
| A sheet's content | 24 points of side padding on `.mkd-dialog__body` and on a stack in `.mkd-presented` without padding of its own; list rows, lists, forms, dividers, tabs, accordions and a scroll of rows take it back with a margin of -24, also inside one nested stack. Padding, not margins, so that a full-width button keeps its width |
| Text in a named colour | the tokens `ink-<hue>`, one for each of the thirteen `color-<hue>`. One rule matches the inline `--mkd-current:var(--mkd-color-…)` and sets that element's own `color` to `--mkd-ink`; thirteen rules pick the token. `--mkd-color-*` is not remapped (as `ionic` does), so a fill inside the element keeps its hue |
| Left out of that rule | shapes, `.mkd-symbol` and icon-only buttons (Gmail's yellow star), ratings, `Cupertino…` elements, a `HomeScreen`, and elements on or in an inline `background` other than a surface, container or soft colour |
| A chart's names and shares | `.mkd-chart__label--on` after a shape of series n takes `on-chart-n`: Material's `on-primary` and its like where there is one, else black or white. A chart with `.tint(…)` takes `base`'s white or black on its first series (render, C12 of R-REND-012) |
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

On a phone `mantine` draws the steps of a horizontal `Steps` without a size smaller: marker 36, gap 8, title 14 (#220).
`ionic`, `carbon`, `slds`, `mantine`, `chakra`, `vuetify`, `angular-material`, `mui` and `prime` place their own step
markers for both forms; an `IonCard` has `width: auto`. The examples themselves changed too: `dashboard` has its three
charts in an adaptive `LazyVGrid` (at least 310 points a card), `admin-console` a chart drawn 540 wide. A pack that
styles one of these parts is checked by IT-101 in all the examples.

A stat's value is the widest word of a narrow card and cannot wrap, so two packs size it down (R-PACK-008.C46, #183):
`swiftui` to `--mkd-fs-title2` where the frame's `data-device` is `phone` (three cards of `dashboard` leave 73 points),
`win95` to 20 pixels everywhere (four cards of `admin-console` leave 99). `catalyst` inherits the first. On a phone
`vuetify` and `mantine` draw it at 24 pixels and `sketch` at 26 (#200); `win31` has `win95`'s 20 (#220).

Where three or more share a phone's row, `base/pack.css` sets `--mkd-stat-narrow` on them, `max(20px, var(--mkd-w) * .05)`,
and the value's size is `min(var(--mkd-stat-narrow, <own>), <own>)` there and in `gtk`, `carbon`, `android` (so `flutter`),
`chakra`, `mantine` and `sketch`; a pack that sets a size above 20 pixels has to write it so (R-PACK-008.C49, #220). The
row is an `.mkd-hstack` with three `Stat`s or an `.mkd-grid` whose `data-columns` is neither 1 nor 2: `roles/layout.py` and
`layout.ts` write that attribute when the mockup fixes the number (a number, a list without an adaptive item, `GridRow`s).
Do not select on the inline `style` instead: the sheet's build drops the space after a comma, and one write through the
CSSOM makes the browser write the whole attribute anew.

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

## Avalonia UI 12 — `shared/packs/avalonia/` (R-PACK-008.C1, #236)

`avalonia` imitates Avalonia UI's `FluentTheme`, the cross-platform .NET toolkit that draws every control itself; it is
selected by `import Avalonia` (also `AvaloniaUI`, `Avalonia.Controls`, `Avalonia.Themes.Fluent`), declares no period and
has no system examples: a mockup is an application window, by default on `desktop` with the system's chrome. Since #236 it
follows Avalonia 12 (`version` "Avalonia 12.2"), read from `Avalonia.Themes.Fluent` at the tags 11.3.24 and 12.2.2.

12 kept 11's look: the `SystemAccentColor` #0078D7 and its shades, the base, chrome and alt colours of both appearances,
`ControlCornerRadius` 3 and `OverlayCornerRadius` 8, Inter at 14 px and every control's height (made resources by
Avalonia's PR #21403, values unchanged). What the pack changed:

| Change in 12 | In the pack |
|---|---|
| `Watermark` renamed `PlaceholderText` (PR #20303) | the argument `placeholderText`, mapped like `watermark`, which stays accepted |
| `TextBox` placeholder at `SystemBaseHighColor` 0.3, `ComboBox` at 0.5 (PR #20303) | tokens `placeholder-fg` and `combo-placeholder-fg`; the date and time pickers keep `fg-2` |
| `TabItem.Icon` (PR #22574) | `.mkd-tabs__tab` gap 8 px |
| New controls | `GroupBox` (base `section`, the header in the frame's top edge), `PipsPager` (base `pagination`, 12 x 24 pips, 4 px dots, the current 6 px; `numberOfPages` maps to `count`), `CommandBar` with `CommandBarButton`, `CommandBarToggleButton` and `CommandBarSeparator` (a 48 px toolbar, 68 x 40 buttons), `TableView` and `TableViewColumn` (12.1, base `table`), `FlexPanel` (12.2, base `stack`); token `pip-fg` |
| `TitleBar` and `CaptionButtons` removed (PR #20770) | `TitleBar` kept, so mockups written for 11 still render |

`selected:` on `DataGrid` and `TableView` maps to `selectedRows`, which the base `table` reads; before #236 it set
`data-selected` on the wrap and no row was drawn selected. The pack page `python/examples/site/docs/packs/avalonia.md`
lists each change with its source in "What changed in Avalonia 12" and draws them in the example "New in 12". Tests:
`python/tests/test_pack_avalonia.py`, `typescript/tests/browser/avalonia.spec.mjs` (light, dark, the wide letters),
the conformance cases `pack-avalonia` and `pack-avalonia-own-1` to `-9`.

## Qt 6 Widgets, Fusion — `shared/packs/qt/` (R-PACK-008.C1)

`qt` imitates Qt 6 Widgets in the Fusion style with its default palette (`framework` "Qt 6 Widgets · Fusion style (cross-platform default palette)", `version` "Qt 6.8"); `import Qt`, `QtWidgets`, `Qt6`, `PySide` or `PyQt`. It has no `extends` and imports no partial. Chrome is a window on `desktop`, `wide` and `tablet`; `phone` has none.

- **Tokens.** 162 light and 116 dark, named after the palette roles and the Fusion parts (`window`, `base`, `alt-base`, `outline`, `button-*`, `header-*`, `tab-*`, `menu-*`, `highlight-*`): highlight #308cc6, window #efefef (dark #323232), a Segoe UI stack at 12 px, control height 24, radii 2, 2 and 3, icon stroke 1.6. 18 `fonts` (`h1` to `h6`, `generalFont`, `titleFont`, `smallestReadableFont`, `bold`, `small` and others).
- **Arguments.** `attrs` map `placeholderText` onto `placeholder`, `currentText` and `currentIndex` onto `selection`, `checkState` onto `checked`, `windowTitle` onto `title`, `clearButtonEnabled` onto `clearButton`, `selectedDate` onto `selection`. Modifiers `toolButtonStyle`, `frameShape`, `frameShadow`, `flat`, `setDefault`, `checkable`, `alternatingRowColors`, `documentMode`, `orientation`, `tabPosition`. 147 icon aliases (freedesktop names such as `document-new` onto `doc`).
- **Elements.** 76, 8 with variants: `MainWindow`, the layouts, `Splitter`, `GroupBox`, `TabWidget`, `DockWidget`, `MdiArea`, the menus, buttons and item views, the dialogs, `Wizard`, `ChartView`, `SizeGrip`. Only `StackedLayout` has no `doc` line.
- **pack.css** (604 lines): Fusion's button, a vertical gradient from `button-top` to `button-bottom` under a 1px outline with 2px corners; sections for form layouts, the calendar, dialogs with their own title bar, names that are not Qt's drawn in its look, and charts (Qt Charts, light and dark).
- **Page and tests.** `packs/qt.md` (9 fences: Widgets gallery, Document editor, Text Editor 4.2 and others); the Reference group is "Desktop". 7 own conformance cases (`pack-qt-own-1` to `-7`). `test_component_roles.py` and `test_group_order.py` (with `group-order.spec.mjs`) read it among the packs; it has no test file of its own.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.205 | 2026-12-16 | Split from [Packs](packs.md) by audit: its sections kept as they were; the history of their changes is in the revision history of that page |
| 0.3.207 | 2026-12-16 | Three key figures in a phone's row, `data-columns` on a grid, `win31`'s figures and `mantine`'s steps on a phone (R-PACK-008.C49, #220) |
| 0.3.210 | 2026-12-16 | `fg-3` at AA on every surface, light and dark, in `android` and `flutter`; a tinted chart's labels from `base` (R-PACK-008.C44, #217) |
| 0.3.231 | 2026-12-18 | Section Avalonia UI 12: the pack follows Avalonia 12.2, the changes and the new controls (R-PACK-008.C1, #236) |
| 0.3.232 | 2026-12-18 | Android itself: the Material 3 rules shared with `angular-material` are in `material3.css` (R-PACK-018.C9, #244) |
| 0.3.237 | 2026-12-18 | Section Qt 6 Widgets, Fusion (R-PACK-008.C1, #250) |
