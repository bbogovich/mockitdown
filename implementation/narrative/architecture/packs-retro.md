---
title: "Packs: the period and retro packs"
impl_version: 0.3.246
status: draft
updated: 2026-12-21
page_id: IMPL.PACKS.RETRO
---

# Packs: the period and retro packs

Part of [Packs](packs.md) (A-PACK-2): the packs that imitate one period system. Realizes R-PACK-008.C14–C37, R-PACK-020, R-PACK-031 and R-PACK-032: `win1`, the period data and rules, then one section per pack from `nls`, `xerox-star`, `lisa` and `mac-classic` through `win2`, `nextstep`, `win31`, `win95`, `macos9`, `cde`, `aqua`, `winxp` and `vista`. The packs after them are in [the later retro packs](packs-retro-later.md).

## Windows 1.0 in its default colours — `shared/packs/win1/` (R-PACK-020)

The light appearance follows the screenshot SRC-18#image1, its colours at the standard EGA levels
(`#ffff55` for the capture's `#fcfc54`, and so on: the period palette, R-PACK-031). Every colour is a token,
so the dark appearance keeps the CGA-style monochrome inversion by giving the new tokens black or white.

| Part | Rule | Tokens (light) |
|---|---|---|
| Desktop | `Desktop`'s background `repeating-conic-gradient(desktop 0 25%, desktop-dither 0 50%) 0 0 / 2px 2px`, a one-pixel checkerboard | `desktop` `#5555ff`, `desktop-dither` `#55ffff` |
| Icon area | the same checkerboard on `IconArea` | `icon-area` `#55ffff`, `icon-area-dither` `#55ff55` |
| Captions | `Window` headers and the frame's `window` chrome (in dark an inactive window's title is black in its white field, `caption-inactive-fg` `#000000`, #235): `caption-bg` under two `conic-gradient(at 1px 1px, …)` layers tiled at 2 × 2 px (positions `0 0` and `1px 1px`), one black and one white dot per tile, so the rows alternate; `.variant(.inactive)` resets the image (plain blue); `.mkd-card__titles` and `.mkd-chrome__title` on `caption-title-bg` | `caption-bg`, `caption-inactive-bg` `#5555ff`; `caption-fg` white; `caption-title-bg` black; `caption-dot-dark` black, `caption-dot-light` white |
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

`win1/pack.css` includes `_partials/win-ega.css`, the 94 rules it shares with `win2` (menu commands, check
boxes and radio buttons, cards, edit controls and list boxes, sliders and the Write ruler, message boxes, the
MS-DOS Executive's drive icons and file names, Write's page, most of the period rules above); the pack keeps
its tiled windows, captions, desktop and icon area, yellow menu bar, push buttons, group boxes, scroll-bar
tracks and dialog frame, and 21 rules identical to `win2`'s that one of its earlier rules ties with (#245,
[Repository layout](../repository.md)).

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
| Icons | `DesktopIcon` (label) | the period glyphs (`document`, `folder`, `printer`, `inbasket`, `outbasket`, `filedrawer`, `directory`, `calculator`, `recordfile`, `graphics`, `mail`, `user`, `check`: 16 × 16 pixel art, one path of one-point rects each); a label whose glyph is a document, record file, graphics or folder (`:has(svg[data-icon$=…])`) becomes the pictogram itself, a 56 × 68 paper box with its name written inside: the document's folded corner a `clip-path` and a diagonal gradient, the record file's grid a band of gradients, the folder's tab a `::before`; the name inside, 10 points high in a 50-point line, wraps between its words
(`overflow-wrap: break-word` splits a word only when no line could hold it, so "Customers" stays whole, #251); the
others keep the picture above a name box. `.selected()` inverts; `.disabled()` is the ghost of an opened icon, paper without an outline |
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
A labeled value may shrink (`min-width: 0`) and a segmented row wraps, so the Paragraph Properties sheet is whole
in wide letters too (R-PACK-008.C14, #235).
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

**Alerts and text fields (#259).** The Lisa's and the classic Mac's alerts have no title (`title:` is an alias of `message`), so in `Alert("Heads up", message: …)` the message wins and the first argument is dropped with a warning (R-EVAL-004.C15). `TextField`'s params are `["text", "placeholder"]`: `TextField("Email", text: "ana.lima@example.com")` shows the text and keeps the name as the placeholder and the field's accessible name, where before the name replaced the text; the patterns `sign-in`, `settings` and `wizard` and the `Sheet` sample now show their fields' values. The reference sample is declared as `TextField("Text")`.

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

The alerts and text fields follow the same binding as `lisa`'s (#259, above).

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

`win2/pack.css` includes `_partials/win-ega.css` with `win1` (#245): the controls both draw alike are
there, and the table's frames, captions, desktop, menu bar, buttons, dialog frames and scroll-bar tracks stay
in the pack.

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
section. Since #237 its Application Kit rules are the partial `shared/packs/_partials/next-appkit.css`, which [`openstep`](packs-retro-later.md#openstep-42-sharedpacksopenstep-r-pack-050) imports too; the module `OpenStep` moved to that pack. Tests: IT-75, IT-77, IT-78.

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
former Program Manager section. Since #237 its Application Kit rules are the partial `shared/packs/_partials/next-appkit.css`, which [`openstep`](packs-retro-later.md#openstep-42-sharedpacksopenstep-r-pack-050) imports too; the module `OpenStep` moved to that pack. Tests: IT-75, IT-77, IT-78.

An icon's name breaks only between words (`word-break: normal`), its box at least 76 points and as wide as its longest
word (R-PACK-008.C24, #235).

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

In dark the glyphs' black (`path[fill="#000000"]`) is drawn in the token `glyph-ink`, `#808080`, so the
outlines still show on the black faces (R-PACK-008.C27, #235).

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

`winxp/pack.css` includes `_partials/win-button.css` with `vista`: the push button and the 69 other rules the two
draw alike (dialog screens, caption buttons, check boxes and option buttons, tabs, fields, progress and track
bars, message boxes, balloons, switches, toasts, messages and the Windows logo's mask; #247). It keeps its Luna
frames, faces and colours, and 17 rules identical to `vista`'s that one of its earlier rules ties with
([Repository layout](../repository.md)); 1053 lines.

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

`vista/pack.css` includes `_partials/win-button.css` with `winxp` (70 rules, #247; the mask `--mkd-windows-logo` is
set there). It keeps its Aero glass, faces and colours, and the 17 identical rules one of its earlier rules ties
with; 1105 lines.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.205 | 2026-12-16 | Split from [Packs](packs.md) by audit: its sections kept as they were; the history of their changes is in the revision history of that page |
| 0.3.228 | 2026-12-18 | Audit: `nextstep`'s Application Kit rules named as the shared partial `next-appkit.css`, `openstep` linked (#237) |
| 0.3.229 | 2026-12-18 | `win1`'s dark inactive title, `xerox-star`'s sheet, `win31`'s icon names breaking between words, `win95`'s dark glyph black as `glyph-ink` (#235) |
| 0.3.233 | 2026-12-18 | `win1` and `win2` share 94 rules through `_partials/win-ega.css` (#245) |
| 0.3.235 | 2026-12-18 | `winxp` and `vista` share 69 more rules through `_partials/win-button.css` (now 70); renders unchanged (R-PACK-018.C9, #247) |
| 0.3.243 | 2026-12-21 | `xerox-star`'s names inside the pictograms break between words, at 10 points (#251) |
| 0.3.246 | 2026-12-21 | `lisa`'s and `mac-classic`'s `TextField` take `text:` beside a first argument, which becomes the placeholder; their alerts drop a first argument beside `message:` with a warning (R-EVAL-004.C14, C15, #259) |
