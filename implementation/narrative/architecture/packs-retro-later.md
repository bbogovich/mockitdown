---
title: "Packs: the later retro packs"
impl_version: 0.3.246
status: draft
updated: 2026-12-21
page_id: IMPL.PACKS.RETRO2
---

# Packs: the later retro packs

Part of [Packs](packs.md) (A-PACK-2), continuing [the period and retro packs](packs-retro.md) (which holds the period rules these packs use): one section per pack, from `gsos` and `amiga` through `gem`, `geos`, `riscos`, `beos`, the handhelds, `irix`, `xerox-alto`, `perq`, `visi-on` and `news`, then `openstep`, `psion`, `apple2-desktop`, `qnx-photon`, `os2`, `globalview`, `magic-cap` and `ms-bob`. Realizes R-PACK-019 and R-PACK-021 to R-PACK-029, R-PACK-033, R-PACK-036 to R-PACK-039 and R-PACK-050 to R-PACK-057.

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

**The partial shared with `apple2-desktop` (#242, R-PACK-018.C9).** The rules `apple2-desktop` copied from
this pack are in `shared/packs/_partials/apple2-1bit.css` (204 rules), which both packs `@import`:
the 2 × 1-point frames, windows and their title bars, dialogs and alerts in the double frame, menus,
controls, the volumes and Trash down the right and the period rules above. `gsos/pack.css` (319 lines)
keeps 113 rules of its own: the type size, the zoom box, the Apple logo, the Color-menu colours, the
dithered scroll tracks and desktop, the boot screen, the desk accessories, ruler, palettes and tools.
A desk accessory's window is the variant `nda` here and `da` in `apple2-desktop`; the partial's rules
name both. Three short rules (a selected label's title, a dialog button's minimum width, an icon-only
button holding a word) are restated in each pack because they must come after one of the pack's own.
Every example and element sample of both packs, in both appearances (780 pages), renders identically
before and after.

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
| Dialogs | `Alert` (dialog, `variant: alert`), `Dialog` (`modal`), `ItemSelector` (`selector`, inline, OK and Cancel), `DesktopInfo` (`about`, inline) | a `4px 2px` black frame round a thin inner rule (inset shadows); an alert a grid with its 32-point icon (`exclamation`, `question`, `stop` glyphs) left of the title, message and buttons, the title (`params: ["title"]`, the first argument) left-aligned as the first line of the text, so `Alert("Weather", message: …)` keeps both (#251); the selector's list carries its own scroll bar; the Desktop Info box stacks the title, the `atari-logo` glyph at 48 points, the copyright and OK |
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
folders, applications, discs, the printer, editing, painting, the palette, pictures, the calculator, the bell
(its own glyph `bell`, `alarm` without its red ringing marks, #233), settings, help, chevrons and arrows, minus and plus, the tick and the shapes mapped to them; `text` for the rest
(a picture button grows to hold the word; a badge stands inside any button, beside its picture or its word, #216) and `dither-palette` pictures. The end of `pack.css` draws the shared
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

The first handheld pack: a pack of its own over existing roles, with no renderer change, in the Mobile group after `android` (`tools/pack_groups.py`; its default device `phone` files it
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

`newton/pack.css` includes `_partials/mono-handheld.css` with `palm` and `psion` (#246): the 33 rules the three
draw alike (the screen inside its case, links, checked boxes, the selected table row, slider and progress fills,
dialogs without scrim or close box, the chosen tab, and the example elements in ink and paper). It keeps its
one-point rules and 11 rules identical to theirs that one of its earlier rules ties with ([Repository
layout](../repository.md)).

## Palm OS — `shared/packs/palm/` (R-PACK-027)

The second handheld pack, over existing roles with no renderer change, in the Mobile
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

`palm/pack.css` includes `_partials/mono-handheld.css` (with `psion` and `newton`) and `_partials/mono-handheld-2x.css`
(with `psion`, the rules of a pixel drawn as two points: check boxes, fields, lists and tables, framed bars,
dividers, tooltips, segmented controls, switches, steppers, toasts and sticky notes), 68 rules in all (#246). The
pack keeps its face, silkscreen, buttons, menus, alerts and scroll bars, and 12 rules identical to `psion`'s that
one of its earlier rules ties with ([Repository layout](../repository.md)).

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

**Alert's title (#259).** `Alert`'s params are `["message", "title"]` as in `mui`: `Alert("Heads up", message: …)` titles the 4Dwm frame and keeps the message (R-EVAL-004.C14); before, the first argument replaced the message. `apple2-desktop`'s alert has no title: there the message wins and the first argument is dropped with a warning (C15).

## Xerox Alto — `shared/packs/xerox-alto/` (R-PACK-036)

The Alto's display, 606 × 808 portrait and one bit deep, with the four programs people know it by. Sizes are read from
the GUI Gallery's SALTO screenshots (SRC-29#refs), one Alto pixel a point. The width is the Alto Hardware Manual's
(August 1976, §1.0 and §4.1: "606 points horizontally"); PARC's 1979 report CSL-79-11 counts 608, the 38 sixteen-bit
words of a line of the bitmap, and the pack page and History show both (#251). The dark tokens are a copy of the light ones.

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
`xerox-alto-screen`), `xerox-alto-running` (Bravo), `xerox-alto-executive` and `xerox-alto-smalltalk`. The trademark
notice follows Xerox's website terms (XRX Brandco LLC owns Xerox; no Alto on Xerox's US trademark list), cited on the
pack page (#258). Tests: IT-88.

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

## OPENSTEP 4.2 — `shared/packs/openstep/` (R-PACK-050)

The colour release of the Application Kit, beside the greyscale `nextstep` ([the period and retro packs](packs-retro.md)). The drawing of every element is one shared partial, `shared/packs/_partials/next-appkit.css` (the Application Kit rules moved out of `nextstep/pack.css`), which both packs `@import`; the 456 example and sample renders of `nextstep` are identical before and after (C1, C4). `openstep/pack.css` (24 lines) adds only what colour changed.

| Part | Elements | How it is drawn |
|---|---|---|
| Pack | module `OpenStep` (any case, so `OPENSTEP` too; moved from `nextstep`, which keeps `NeXTSTEP` and `AppKitNeXT`), device `desktop` 640 × 480, `wide` 832 × 624, `screen` 1120 × 832 | label "OPENSTEP 4.2 (1997)"; Retro group, after `cde` and before `macos9` |
| Colour | tokens | Application Kit greys (NSColor lightGray, darkGray), the named colours from NSColor's fractions, the workspace `#555577`; the dark scheme turns the greys round and keeps the colours (C5), by tokens alone |
| The NeXT logo | `DockTile(icon: "Workspace")`, glyph `nextLogo` | the cube with coloured letters, masked, 54 points on a Dock tile (C8) |
| Dock tiles | `DockTile`, `AppIcon` | shaded from `--mkd-tile-top` to `--mkd-tile-bottom`; a selected tile `--mkd-sel` |
| Workspace icons | 28 glyphs of the pack's own, colour SVG, `crispEdges` | every `nextstep` icon but six black button glyphs; no Apple or NeXT artwork |
| File icon | `FileIcon` selected | a white rounded cell with the name on white below |

The period: `palette: truecolor`, `imagery: photo` (no dither), `iconFallback: text`, `period.icons` the same mapping as `nextstep`. Examples `openstep-desktop` (also the conformance case `openstep-screen`), `openstep-running` and `openstep-project-builder`, all device `screen`, chrome `none`; the pack page `python/examples/site/docs/retro/openstep.md` and History's section "OPENSTEP and the purchase of NeXT". Tests: IT-117 (`test_retro_openstep.py`, `retro-openstep.spec.mjs`), IT-75 for `nextstep` reading the partial.

## Psion Series 3a — `shared/packs/psion/` (R-PACK-051)

The Series 3a (Psion PLC, 1993) on SIBO hardware and EPOC16, the first pack of the Retro Mobile group (R-PACK-026.C1, from #239; `magic-cap` is second from #256, then `newton`). Modules `Psion`, `SIBO`, `EPOC16`; device `phone`, every device form 960 × 320 (the 480 × 160 screen at two points a pixel), chrome `none`.

| Part | Elements | How it is drawn |
|---|---|---|
| Palette | tokens | `#000000`, `#595959` (the grey plane, the pack's own) and `#b2b2b2` (the LCD's paper); the dark scheme swaps them (the Series 3a had no dark mode); every one-pixel rule is 2px |
| Case and keys | `PsionScreen` | the case an outline outside the screen; below the screen, outside the device size, the eight application keys System, Data, Word, Agenda, Time, World, Calc, Sheet as icons |
| System screen | `SystemScreen`, `AppColumn`, `AppIcon`, `FileName`, `MoreArrow` | columns of icon, name and files, the running application and open file bold, the highlight bar a rounded black box |
| Status window | `StatusWindow`, `StatusView`, `Drives`, `StatusClock`, `InfoMessage` | down the right edge behind a double rule: name, views with the current one marked, drives, clock and date |
| Menus, dialogs | `MenuBar`, `MenuTitle`, `MenuItem`, `DialogButton`, `ChoiceList`, `TextEditor`, `NumberEditor`, `DateEditor`, `DataForm`, `DataField`, `DayView`, `DiaryPage`, `Slot` | double-framed bar at the top centre with Psion-key marks; dialogs of choice lists between arrow marks, editors and key-cap buttons |
| Glyphs | 17 of the pack's own (the eight keys, `record`, `program`, `file`, `clock`, `diamond`, four arrows) | `period.icons` maps the core icons to them; the small marks are `--ps-*` SVG data URLs in `pack.css` (200 lines, with the partials `mono-handheld.css` and `mono-handheld-2x.css` it shares with `palm` and `newton`, #246) |

The period: greyscale palette of three greys, `imagery: dither-palette`, `iconFallback: text`. Examples `psion-desktop`, `psion-running`, `psion-data`, and the shared `admin-console-short` variant; conformance cases `psion-screen` and `pack-psion` (953 cases); the pack page `python/examples/site/docs/packs/psion.md`; History's section "Psion and the Series 3". The trademark notice names Motorola Solutions (2012). Tests: IT-119 (`test_retro_psion.py`, `retro-psion.spec.mjs`), IT-115 (group place), IT-12 (the fetch limit, [Web development](web-dev.md#loading-assets-in-a-browser)).

## Apple II DeskTop 1.1 — `shared/packs/apple2-desktop/` (R-PACK-052)

Apple's release (1986) of MouseDesk by Version Soft for the enhanced Apple IIe and the IIc; modules `AppleIIDeskTop`, `MouseDesk`, `A2Desktop`. Retro group, after `news`. The 560 × 192 double high resolution screen in black and white is drawn as 560 × 384 with each row doubled (as GUIdebook's screenshots show it), for every device form, chrome `none`: horizontal rules are 2px, vertical 1px (`border-width: 2px 1px`). The rules it shares with `gsos` are in the partial `shared/packs/_partials/apple2-1bit.css`, which both packs `@import` (#242, R-PACK-018.C9; see the `gsos` section above); `pack.css` (140 lines) keeps 35 of its own: the narrow type, the menu bar's and buttons' type, no zoom box, the Apple glyph, the Calculator's keys, the icons and their names, white scroll tracks and three-column splits for its 560 points.

| Part | Elements | How it is drawn |
|---|---|---|
| Colour | tokens `--mkd-ink`, `--mkd-paper` | black on white, swapped in dark, no other colour; selection inverts; the desktop a pattern of dots (`--mkd-desktop`); the bezel an `outline` outside the screen so it keeps all 560 × 384 points |
| Menu bar | `MenuBar`, `AppleMenu`, `Menu`, `MenuItem`, `MenuSeparator` | Apple, File, View, Special, Startup, Selector, with open-apple letters |
| Windows | `Window`, `DiskWindow`, `DeskAccessory`, `InfoBar`, `ScrollArea`, `FileList` | the active title bar striped with the close box at the left and no zoom box; the line of items and K |
| Dialogs, controls | `Dialog`, `Alert`, `Button`, `DefaultButton`, `CheckBox`, `RadioButton`, `TextField`, `ListBox`, `ListItem`, `ProgressBar`, `Separator`, `CalcKey` | the double frame; plain rectangles for buttons; the Calculator's keys |
| Volumes and files | `HardDisk`, `Disk525`, `Disk35`, `RamDisk` down the right, `TrashIcon` bottom right, `Folder`, `SystemFile`, `BasicFile`, `BinaryFile`, `TextFile`, `ApplicationIcon` | 15 glyphs of the pack's own drawn dot by dot, including `appleLogo` |

The period: palette `#000000`, `#ffffff`, `imagery: dither-1bit`, `iconFallback: text`; a narrow sans-serif stands in for DeskTop's letters. Examples `apple2-desktop-desktop`, `apple2-desktop-running`, `apple2-desktop-calculator`; the shared `admin-console` compact variant and narrower three-column splits; conformance cases `apple2-desktop-screen` and `pack-apple2-desktop` (958 cases); the pack page `python/examples/site/docs/retro/apple2-desktop.md` (menus, colours, every source); History's section "Apple II DeskTop and MouseDesk". Tests: IT-120 (`test_retro_apple2_desktop.py`, `retro-apple2-desktop.spec.mjs`; `NewsPackTests` places the pack after `news`).

## QNX 6.2.1 Photon — `shared/packs/qnx-photon/` (R-PACK-053)

The Photon microGUI of QNX Momentics 6.2.1 (QNX Software Systems, 2003); modules `Photon`, `QNX`, `PhotonMicroGUI`; Retro group, after `winxp` and before `vista`. Sizes: `desktop` 800 × 600, `wide`, `tablet` and `screen` 1024 × 768, `phone` 640 × 480 (phgrafx's default); chrome `none`. `pack.css` is 282 lines.

| Part | Elements | How it is drawn |
|---|---|---|
| Colour | tokens | measured in GUIdebook's screenshots: focused title bar `#6695e9` to `#4776ca`, edge `#2a59ad`, text `#000065`; unfocused `#bbcbe3`/`#a4b4cc`; desktop `#b0b2d9`; panels `#d9d9d9`; buttons `#ebebeb` to `#c3c3c3`; outline `#4b4b4b`; selection `#0000a0`; dark turns the greys round and keeps the blue title bars, with own success `#40c040` and danger `#ff6060` |
| Shelf, taskbar | `Desktop`, `Shelf`, `ShelfSection`, `ShelfItem`, `Taskbar`, `LaunchMenu`, `TaskButton`, `TaskbarClock` | the shelf down the right edge, the taskbar along the bottom with its sunken clock |
| Windows | `Window` (pwm), `StatusBar`, `PtWindow` | dark outline round a grey border; window-menu button at the left, minimise and maximise together and close apart (`--ph-btn-*` SVG data URLs) |
| Widgets | `PtMenuBar`, `PtMenuButton`, `PtMenu`, `PtButton`, `PtToggleButton`, `PtText`, `PtList`, `PtComboBox`, `PtScrollbar`, `PtSlider`, `PtProgress`, `PtTree`, `PtDivider`, `PtPanelGroup`, `PtToolbar`, `PtLabel`, `PtSeparator`, `PtAlert`, `PtTerminal` | named as the Photon Widget Reference names them; slanted tabs, crossed check boxes |
| Glyphs | 44 of the pack's own | applications, toolbar actions, alert kinds, arrows; a sans-serif stand-in for the font, no QNX artwork |

The period: `truecolor` palette, `imagery: photo`, `iconFallback: text`. Examples `qnx-photon-desktop`, `qnx-photon-running`, `qnx-photon-file-manager`; conformance cases `qnx-photon-screen`, `pack-qnx-photon` and `pack-qnx-photon-own-1` to `-3` (963 cases); the pack page `python/examples/site/docs/retro/qnx-photon.md`; History's section "QNX and Photon". The trademark notice names BlackBerry Limited. Tests: IT-121 (`test_retro_qnx_photon.py`, `retro-qnx-photon.spec.mjs`), `period.spec.mjs`.

## OS/2 Warp 4 — `shared/packs/os2/` (R-PACK-054)

IBM's OS/2 Warp 4 with its Workplace Shell (1996, from IBM's press release of 25 September 1996); modules `OS2`, `WorkplaceShell`, `PresentationManager`; Retro group, after `cde` and before `openstep`. Sizes: `desktop` 800 × 600, `wide` and `tablet` 1024 × 768 in a window, `screen` and `phone` the 640 × 480 screen of GUIdebook's screenshots with chrome `none`. `pack.css` is 326 lines and imports no partial: no other pack draws Presentation Manager's look (R-PACK-018.C9).

| Part | Elements | How it is drawn |
|---|---|---|
| Colour | tokens | measured in GUIdebook's screenshots: panels `#cfcfcf`, frame `#828282`, focused title bar `#2800aa` with white text, unfocused `#828282` with `#cfcfcf` text, selection `#0000aa`, list selection `#828282`, desktop `#0000ff` to `#0000aa` to `#000055`, the notebook's seven tab colours `tab-1` to `tab-7`; dark turns the greys round and keeps the blues, the title text and the command prompt |
| Desktop, WarpCenter | `Desktop`, `DesktopObject`, `WarpCenter`, `WarpButton`, `WindowList`, `WarpCenterButton`, `DriveMonitor`, `WarpCenterClock` | the WarpCenter 22 points high along the top, its window list a menu that opens downward; objects with their names under them |
| Windows, folders | `Window`, `Folder`, `IconView`, `FolderObject`, `TreeView`, `DetailsView`, `MenuBar`, `Pulldown`, `OS2Window` | a raised frame, the system menu at the left of an 18-point title bar, three title buttons at the right (`--o2-btn-close`, `--o2-btn-hide`, `--o2-btn-max`, SVG data URLs); the tree's plus and minus boxes; the OS/2 window grey on black |
| Notebook | `Notebook`, `NotebookPage` | major tabs along the top, each in its own colour (`var(--mkd-tab-1)` to `-7`), the blue arrow after them; the page's title, its "Page n of m" and the turned corner (`--o2-corner`) |
| Controls | `PushButton`, `CheckBox`, `RadioButton`, `EntryField`, `ListBox`, `ComboBox`, `SpinButton`, `Slider`, `ScrollBar`, `ValueSet`, `StaticText`, `GroupBox`, `MessageBox` | raised and sunken edges as inset shadows (`--o2-raised`, `--o2-sunken`), a toast's raised edge as a border; a search field without a magnifier |
| Glyphs | 53 of the pack's own | desktop objects, folders, drives, WarpCenter buttons, settings objects, alert kinds, arrows; the magnifier of `find` and `search` drawn in `var(--mkd-ink)`, so that it stays a ring and a handle on the dark WarpCenter (#258); a sans-serif stand-in for the font, no IBM or OS/2 artwork |

The period: `truecolor` palette, `imagery: photo`, `iconFallback: text`. Examples `os2-desktop`, `os2-running`, `os2-drives`; conformance cases `os2-screen`, `pack-os2` and `pack-os2-own-1` to `-3` (971 cases); the pack page `python/examples/site/docs/retro/os2.md`, which says which title button is which is the pack's reading; History's section "OS/2 and the Workplace Shell". The trademark notice follows IBM's trademark list of 2008. Tests: IT-124 (`test_retro_os2.py`, `retro-os2.spec.mjs`), `period.spec.mjs`.

## Xerox GlobalView 2.1 — `shared/packs/globalview/` (R-PACK-055)

Xerox GlobalView 2.1 for Microsoft Windows, the Star's ViewPoint desktop in colour on a PC (1996, from Xerox's "What's new in version 2.1", Release Notes and Installation Guide, each January 1996); modules `GlobalView`, `ViewPoint`; Retro group, after `cde` and before `os2`. Sizes: `desktop` 800 × 600, `wide` and `tablet` 1024 × 768 in a window, `screen` and `phone` the 1024 × 768 workspace of the Installation Guide's GVWIN.INI with chrome `none`. `pack.css` is 276 lines and imports no partial: only six short rules are the same as in `xerox-star` (R-PACK-018.C9), whose files are unchanged.

| Part | Elements | How it is drawn |
|---|---|---|
| Colour | tokens | measured in Toastytech's screenshots: the violet workspace `#d000d0` (`desktop`, `gv-violet`), white and black, the icons' colours (`color-red` `#ff0000`, `color-orange` `#ffa800`, `color-green` `#00a800`, `color-blue` `#0000a0`, `color-indigo` `#7f7fd0`, `color-yellow` `#ffff00`, `color-mint` `#7fd07f`, `color-purple` `#a000a0`, `color-pink` `#ff7f7f`, `color-brown` `#605f00`); dark turns black, white and the greys round and keeps the workspace and the colours; the glyphs' white fills follow `--mkd-paper`, except in a coloured icon tile |
| Workspace | `Workspace` (`Desktop`), `MessageArea`, `FreeDiskPages`, `HelpFolder`, `DesktopIcon`, `IconColumn` | the message area 20 points high across the top, white between two black lines, the free disk pages and the Help folder at its right; icons in 65 × 55 tiles with a border of 2, white or in their colour, reversed when selected, a ghost when disabled; on purple the name white and the border yellow, as the Outbasket of Toastytech's screenshots (#258) |
| Windows | `Window`, `WindowCommand`, `PopUpMenu`, `MenuCommand`, `FolderList`, `FolderEntry`, `ScrollBar`, `DocumentPage`, `Heading`, `Paragraph` | a 2-point black border, a box in each corner (`--gv-corner`), the 24-point header in a black-and-white stipple or the icon's colour (`color:`), the title in a white box with rounded corners, the commands as 18-point white buttons with a shadow, the three menu icons at the right (`--gv-menu-clip`, `--gv-menu-window`, `--gv-menu-float`, SVG data URLs drawn after the guide's words); list rows 22 points, the selected one in reverse video; scroll bars 12 wide with "−" and "+" boxes; a document's page in a serif stand-in |
| Sheets | `PropertySheet`, `OptionSheet`, `PropertyField`, `TextBox`, `ChoiceButtons`, `ChoiceButton`, `ColorChoice` | windows with Done, Apply, Cancel and Defaults in the header; choices as buttons, the chosen one in reverse video, no check boxes or radio buttons; check boxes and switches of shared examples as single choice boxes; after R-PACK-031.C5, a shared segmented control as choice boxes to mark (`:not([data-el="ChoiceButtons"])`), a toast framed and centred in the screen, a search field without its magnifier |
| Glyphs | 27 of the pack's own | in- and out-baskets, file drawer, folder, document, directory, printer, PC drive, floppy, wastebasket, record file, spreadsheet, canvas, calculator, mail, user, alert kinds, arrows; a sans-serif stand-in for the font, no Xerox artwork |

The period: `truecolor` palette, `imagery: photo`, `iconFallback: text`. Examples `globalview-desktop`, `globalview-running`, `globalview-mail`; conformance cases `globalview-screen`, `pack-globalview` and `pack-globalview-own-1` and `-2` (975 cases); the pack page `python/examples/site/docs/retro/globalview.md`, which shows where the sources differ on the default background (violet in the User Profile and Toastytech, medium gray in one picture of the guide); History's section "ViewPoint and GlobalView" on the research page. The trademark notice follows Xerox's website terms (XRX Brandco LLC). Tests: IT-125 (`test_retro_globalview.py`, `retro-globalview.spec.mjs`), `period.spec.mjs`.

## Magic Cap 1.0 — `shared/packs/magic-cap/` (R-PACK-056)

General Magic's Magic Cap 1.0 on Sony's Magic Link PIC-1000 (September 1994, from General Magic's annual report for 1996; MacTech's May 1995 article says "last October") and Motorola's Envoy (December 1994); modules `MagicCap`, `GeneralMagic`; Retro Mobile group, after `psion` and before `newton`. Device `phone`, every device form 960 × 640 (the 480 × 320 screen of Sony's PIC-1000 guide at two points a pixel), chrome `none`.

| Part | Elements | How it is drawn |
|---|---|---|
| Palette | tokens | four greys, `#000000`, `#555555`, `#aaaaaa`, `#ffffff`, the pack's own and evenly spaced (the guide gives "4 level gray scale" and no values); the dark scheme turns them round (Magic Cap had no dark mode) |
| Screen | `MagicCapScreen`, `NameBar`, `SceneName`, `Destination`, `ControlBar`, `Tool` | a grid of three rows: the name bar (the circled question mark and the scene's name, the date or status in the middle, the pointing hand and the scene it steps back to at the right), the scene, the control bar of tools in MacTech's order (desk, stamper, magic lamp, tote bag, tool holder, keyboard, trash truck), the selected tool in a white rounded box; a `Drawer`, `LessonBox`, `Window` or dialog laid over the scene in the same grid cell |
| Places | `Desk`, `DeskObject` (`.wall()` → `data-kind="wall"`), `Hallway`, `Door`, `Downtown`, `Building`, `SceneArrow` | the desk a two-row grid, the wall's objects in grey above a black line, the desk top's below with a dark edge; the hallway's doors and downtown's buildings in a row on a floor or street, each name on a framed sign above it; the arrow at a scene's lower corner |
| Drawers and lessons | `Drawer`, `Stamp`, `LessonBox`, `StopButton`, `MagicButton`, `ButtonColumn` | a drawer a grey box with its name on a tab, its stamps in a row in dotted frames, anchored above the control bar under its tool; the lesson box framed with a shadow at the top right, its title in reverse, the stop sign an octagon; buttons with rounded ends and a shadow |
| Cards and messages | `Window`, `NameCard`, `CardField`, `LetterTabs`, `MessageRow`, `PostCard`, `MagicSwitch` | a window with a grey title bar and its close box at the right; a name card with its name over a rule and dotted fields; the letter tabs a row of tabs over a line; message rows on dotted lines; a postcard with its stamp's dashed box and ruled lines; the switch a black pill |
| Glyphs | 25 of the pack's own (the seven tools, the hand, the desk's objects, door, building, postcard, stamps, calculator, four arrows) | `period.icons` maps the core icons to them; the check mark of a shared switch, drawn as a check box, is an SVG data URL in `pack.css` (278 lines, no partial: no built pack shares Magic Cap's look) |

The period: greyscale palette of four greys, `imagery: dither-palette`, `iconFallback: text`. Shared toasts, segmented controls and search fields follow R-PACK-031.C5 in the pack's own forms. Examples `magic-cap-desktop`, `magic-cap-running`, `magic-cap-hallway`; conformance cases `magic-cap-screen`, `pack-magic-cap` and `pack-magic-cap-own-1` to `-3` (980 cases); the pack page `python/examples/site/docs/packs/magic-cap.md`, which shows where the sources differ on the Magic Link's month; History's section "General Magic and Magic Cap" on the handhelds page. The trademark notice names General Magic, Inc. (bankrupt from December 2002) and Icras, Inc. (2000), and no current owner. Tests: IT-126 (`test_retro_magic_cap.py`, `retro-magic-cap.spec.mjs`), IT-115 (group place).

## Microsoft Bob 1.0 — `shared/packs/ms-bob/` (R-PACK-057)

Microsoft Bob 1.0, Microsoft's social interface for Windows 3.1 (1995: general availability 10 March 1995 in Microsoft's support lifecycle, in stores 31 March 1995 in PC World's history); modules `MicrosoftBob`, `Bob`; Retro group, after `irix` and before `win95`. Device `desktop`, every device form Bob's whole 640 × 480 screen (the README of Bob 1.00a, Lineback's screenshots), chrome `none`.

| Part | Elements | How it is drawn |
|---|---|---|
| Colour | tokens | colours of the 216-colour cube Bob's pictures were dithered to (each channel `00`, `31`, `63`, `9c`, `ce` or `ff`), each measured in Lineback's screenshots except three the pack page marks as its own: the family room's orange wall `#ce6331` with its trim, the wooden floor `#ce9c31`, the balloon `#ffffce`, black outlines, the exit sign's dark plate `#630031` with green letters `#00ff00`, the front door `#ce0031`; the dark scheme takes every colour one step down the cube (Bob had no dark mode), except the guide's plate `#310000`, kept so the guide's black outline stays visible |
| Rooms | `Room` (`.names()` → the objects' names shown), `RoomObject` (`.wall()`, `.selected()`), `Ornament` | a room is the wall behind (its upper part) and the floor in front with a trim between, the objects in a row along the floor, `.wall()` ones on the wall; an object a 64-point glyph with its name on a pale tag below when the room is `.names()` (F1 in Bob) or it is selected; ornaments open nothing and have no tag |
| Guide | `Guide`, `GuideBalloon`, `BalloonOption`, `BalloonButton` (`.variant(.cancel)`), `ExitSign` | the guide absolutely placed at the bottom right, the pack's own teapot glyph on a dark plate with rounded upper corners; the balloon pale yellow with a 2-point black outline, round corners and a tail pointing down at the guide, above it in a room and to its left in a program; options with a round gold bullet; OK and Cancel white pills with a green check or a red cross; the exit sign a dark plate in the bottom right corner |
| Programs | `ProgramScreen`, `BalloonBar`, `StyleButton`, `LetterPage`, `CalendarBook`, `BookTabs`, `DayLine`, `AccountBook`, `CheckForm`, `CheckField`, `ShelfButton`, `AddressBook` | a program fills the screen on its wooden backdrop, its picture above (the letter on a framed page, the calendar and the address book as open books with tabs, the checkbook's register and check form) and its balloon of choices below beside the guide, large square style buttons |
| Front door | `FrontDoor`, `DoorKnocker` | the house's clapboard wall, a red panelled door in its frame, a round gold knocker; the guide asks who is knocking |
| Glyphs | 20 of the pack's own (the teapot, letter, calendar, checkbook, address book, household, mailbox, finance, globe, clock, door, window, plant, lamp, picture, bookcase, armchair, knocker, check, cross) | `period.icons` maps the core icons to them; the check and cross of the balloon buttons and a shared switch's check are SVG masks in `pack.css` (275 lines, no partial: no built pack shares Bob's look) |

The period: the 216 colours of the cube as palette, `imagery: dither-palette`, `iconFallback: text`; letters a font stand-in (Times New Roman, Times, Liberation Serif). Shared toasts, segmented controls and search fields follow R-PACK-031.C5 in the pack's own forms (a toast a balloon in the middle of the screen, a segmented control a row of round gold buttons, a search field without its magnifier). Examples `ms-bob-desktop`, `ms-bob-running` (the letter writer), `ms-bob-front-door`; on the 640 × 480 screen the shared `admin-console` is shown as `admin-console-compact` (R-PACK-008.C47); conformance cases `ms-bob-screen`, `pack-ms-bob` and `pack-ms-bob-own-1` and `-2` (984 cases); the pack page `python/examples/site/docs/retro/ms-bob.md`, which shows where the sources differ on the release day (10 or 31 March 1995); History's section "Microsoft Bob and the social interface" on the mainstream desktop page. The guide is Tilly, a teapot of the pack's own, not one of Bob's guides; no smiling face or Microsoft logo is drawn. The trademark notice follows Microsoft's trademark list. Tests: IT-127 (`test_retro_ms_bob.py`, `retro-ms-bob.spec.mjs`), `period.spec.mjs`.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.205 | 2026-12-16 | Split from [Packs](packs.md) by audit: its sections kept as they were; the history of their changes is in the revision history of that page |
| 0.3.209 | 2026-12-16 | `riscos`: a button's badge inside the button, beside a word as beside a picture (R-PACK-024.C14, #216) |
| 0.3.228 | 2026-12-18 | Audit: sections for `openstep`, `psion`, `apple2-desktop` and `qnx-photon` (R-PACK-050 to R-PACK-053, #237, #239 to #241) |
| 0.3.228 | 2026-12-18 | `gsos` and `apple2-desktop` share the partial `apple2-1bit.css`; renders unchanged (R-PACK-018.C9, #242) |
| 0.3.230 | 2026-12-18 | `riscos`: the bell its own glyph, without the red marks of `alarm` (R-PACK-024.C12, #233) |
| 0.3.234 | 2026-12-18 | `palm`, `psion` and `newton` share 33 rules through `_partials/mono-handheld.css`, `palm` and `psion` 35 more through `_partials/mono-handheld-2x.css`; renders unchanged (R-PACK-018.C9, #246) |
| 0.3.238 | 2026-12-20 | `os2`: OS/2 Warp 4 with the Workplace Shell (R-PACK-054, #254) |
| 0.3.239 | 2026-12-20 | `globalview`: Xerox GlobalView 2.1 (R-PACK-055, #255) |
| 0.3.240 | 2026-12-20 | `magic-cap`: General Magic's Magic Cap 1.0 (R-PACK-056, #256) |
| 0.3.241 | 2026-12-20 | `ms-bob`: Microsoft Bob 1.0 (R-PACK-057, #257) |
| 0.3.242 | 2026-12-21 | Leftovers of #254 and #255: `os2`'s magnifier in the ink colour, `globalview`'s purple icons with a white name in a yellow border and samples for its last six elements, `xerox-alto`'s notice naming XRX Brandco LLC (R-PACK-054, R-PACK-055, R-PACK-036, R-PACK-013.C4, #258) |
| 0.3.243 | 2026-12-21 | `gem`'s alert keeps its title and its message; the Alto's width settled from the Hardware Manual (606 shown, 608 stored) (#251) |
| 0.3.246 | 2026-12-21 | `irix`'s `Alert` takes a first argument as its title beside `message:`; `apple2-desktop`'s drops it with a warning (R-EVAL-004.C14, C15, #259) |
