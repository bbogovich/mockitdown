---
title: Packs
impl_version: 0.3.245
status: draft
updated: 2026-12-21
page_id: IMPL.PACKS
---

# Packs

Realizes **A-PACK-1** (registry) and **A-PACK-2** (built-in packs); requirements R-PACK-001 –
R-PACK-009, R-PACK-018 (C8 here, the rest in the builds) and R-PACK-031 (the pack
data and stylesheets; the renderer's part is in [Rendering](render.md)). The registry, the built-in directories, the
trademark notices and the contract tests are on this page; the packs themselves, with R-PACK-014, R-PACK-015, R-DEV-009,
R-DEV-010 and R-DEV-011 and the rest, are on the pages listed under *Where the sections are*.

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
| every other `<id>/` (68 of them) | a framework, system, period or themed pack (R-PACK-008, R-PACK-010), each `extends` base; `python/tools/pack_groups.py` lists each shipped one once in its Reference group (Wireframe, Desktop, Web, Mobile, Watch, TV and headset, Retro, Retro Mobile; the Web group `mui`, `angular-material`, `sapui5`, `bootstrap`, `shadcn`, `antd`, `tailwind`, `carbon`, `primer`, `vuetify`, `prime`, `slds`, `atlassian`, `fluent-web`, `chakra`, `mantine`), the hidden `hologram`, `lcars` and `phosphor` in none; the pages below say where each is described |

Every element of every pack, `base` and the hidden packs included, has a `doc` line saying what it is in its framework
(R-PACK-008.C4); `PackTests.test_every_element_has_a_doc_line` fails on one without (#253).

The packs are written only in `shared/packs/<id>/` (R-REPO-002.C1). The Python build copies them
into `python/src/mockitdown/packs/<id>/`, where `BUILTIN_DIR` finds them, and ships them as package
data (`python/pyproject.toml` `[tool.setuptools.package-data]`: `packs/*/pack.json`,
`packs/*/pack.css`). Edit `shared/`, then reinstall or run `python/tools/sync_shared.py`. A built-in
`pack.css` may include stylesheet partials from `shared/packs/_partials/`; its package copy has them
resolved (see [Repository layout and shared assets](../repository.md#stylesheet-partials-r-pack-018)).

Two of base's rules every pack inherits unless it overrides them (R-PACK-009.C6, C7, #235). An `IconButton`'s
badge hangs over the button's top right corner (`top` and `right` −8 px) with `box-shadow: 0 0 0 2px var(--mkd-bg)`,
a ring of the background; a badge beside a text icon is static and has no ring, and so are `primer`'s and `riscos`'s.
On a screen (not at `fit`), a split's sidebar and a three-column split's content column may shrink, and the detail
column of a split without author widths keeps `min(200px, 40%)`, so that list-detail stays inside a small own screen
(`mac-classic`, `gsos`, `apple2-desktop`, `gem` …); the rules are scoped with `:where(:not([data-fit="true"]))`
because a fit frame takes its content's max-content width and would come out narrower than it. A dialog's action row
wraps (`flex-wrap`), so three buttons in a 320-point alert stay in the panel (R-DEV-008.C11); `carbon` keeps its
buttons in one row, each `flex: 0 1 50%`.

## Where the sections are

Most of this page's sections moved to four pages by audit (0.3.205), unchanged; the revision history below keeps every row.

| Page | Holds |
|---|---|
| [Packs: SwiftUI, AppKit and Catalyst](packs-apple.md) | the stylesheet of `swiftui` and its partials, control styles, presentations, chrome, the Mac, watch, Vision Pro and TV forms, platforms of a pack, the macOS menu bar, `appkit-classic`, `catalyst` |
| [Packs: the system shells and the shared examples](packs-systems.md) | `fluent`, Apple's systems, `android` (readable text and sheets), the shared examples and their content in its card, GNOME, KDE Plasma, Avalonia, Qt |
| [Packs: the period and retro packs](packs-retro.md) | `win1`, the period rules, then `nls` to `vista` |
| [Packs: the later retro packs](packs-retro-later.md) | `gsos`, `amiga`, `gem`, `geos`, `riscos`, `beos`, the handhelds, `irix`, `xerox-alto`, `perq`, `visi-on`, `news`, `openstep`, `psion`, `apple2-desktop`, `qnx-photon`, `os2`, `globalview`, `magic-cap`, `ms-bob` |
| [Packs: the web component libraries](packs-web.md) | `angular-material`, `antd`, `bootstrap`, `carbon`, `mui`, `prime`, `primer`, `shadcn`, `tailwind`, `vuetify` |
| [Packs: the themed and fictional packs](packs-themed.md) | `sketch`, and the hidden `hologram`, `lcars`, `phosphor` |
| [Salesforce Lightning](slds.md) · [Atlassian](atlassian.md) · [Fluent UI React](fluent-web.md) · [Ionic](ionic.md) · [Chakra UI](chakra.md) · [Mantine](mantine.md) · [Flutter](flutter.md) | one page per toolkit pack |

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
| 0.3.205 | 2026-12-16 | Audit: split into [SwiftUI, AppKit and Catalyst](packs-apple.md), [the system shells](packs-systems.md) and [the period and retro packs](packs-retro.md); the toolkit packs keep their pages |
| 0.3.228 | 2026-12-18 | Audit: the later retro packs page lists `openstep`, `psion`, `apple2-desktop` and `qnx-photon` |
| 0.3.229 | 2026-12-18 | base: the badge over the corner with a ring, list-detail's columns giving way on a small screen, the dialog's action row wrapping; `carbon`'s buttons in one row (R-PACK-009.C6, C7, R-DEV-008.C11, #235) |
| 0.3.237 | 2026-12-18 | Pages for [the web component libraries](packs-web.md) and [the themed and fictional packs](packs-themed.md); Qt in [the system shells](packs-systems.md) (R-PACK-008.C1, R-PACK-010, #250) |
| 0.3.245 | 2026-12-21 | The built-in packs: every pack by its group (the framework list named only seven); every element has a doc line, and a test says so (R-PACK-008.C4, #253) |
