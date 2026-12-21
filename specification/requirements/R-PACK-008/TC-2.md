---
id: TC-2
title: Operating-system examples
verifies: [C10, C12, C14, C15, C16, C17, C18, C19, C20, C21, C22, C23, C24, C25, C26, C27, C28, C29, C30, C31, C32, C33, C34, C35, C36, C37, C38, C39, C40, C41, C42, C44, C45, C46, C47, C48, C49]
---

Automated, grown by each pack issue that builds a system's examples:

1. `python/tests/test_retro_packs.py` (`SystemExamplesTests`): for every operating-system pack of C12
   whose examples are built, `shared/patterns/index.json` has at least two entries whose `packs` name the
   pack — one whose id ends in `-desktop`, one whose id ends in `-running` (the desktop with
   applications running) — and at least two application mimics among the pack's entries; each file
   exists, imports no module other than the pack's, and renders without an error diagnostic (C10). The
   test's list of built packs is C12's list (C12). A pack whose full desktop is built
   ahead of its other examples (`DESKTOP_ONLY`; none since #151 built `news`'s) has its `-desktop` entry, imports only its own
   modules and renders without an error diagnostic (C10).
2. The pack's example-site page (`python/examples/site/docs/<group>/<pack>.md`) holds a mockup with the
   `-desktop` example's body and one with the `-running` example's body (C10).
3. The gallery's every-pack test (R-WEB-004.TC-1) renders them for the pack (C10).
4. `xerox-star` (C14, C15): `python/tests/test_retro_xerox_star.py` (`XeroxStarPackTests`): the pack's own
   examples are, in index order, `xerox-star-desktop`, `xerox-star-running` and `xerox-star-records`, each
   with `packs: ["xerox-star"]`, device `desktop`, chrome `none`, a title starting "Xerox Star: " (the
   mimics naming the document editor and records processing), the parts C14 names, no colour but black
   and white, no waste basket, rendering light and dark without a diagnostic; the conformance case
   `xerox-star-screen` renders the desktop; the period of C15, its pictograms drawn by `DesktopIcon`, no
   token colour but black and white outside the chart series, the charts filtered; no shared pattern
   omits the pack or gives it a variant; no `trademarks` and no logo glyph; the example-site page holds
   both desktops' bodies. `typescript/tests/browser/retro-xerox-star.spec.mjs` (test "TC-2: xerox-star …"),
   light and dark: each example's frame is 1024 × 808 with the message line across its top; the
   application windows lie inside the screen, below the message line and left of every icon, and never
   overlap one another; every window and sheet header is a repeating line gradient of black and white,
   its name in a box of the paper colour outlined in ink centred on the window, its commands below the
   name and `?` first; every icon is right of the screen's middle and draws a `xerox-star:` glyph,
   documents, record files and folders hold their names inside; a ghost is paper on paper, a selected
   icon ink; no text says trash or waste; the desktop has the one window Projects (`?`, Close), the
   running example Q3 Report above Customers with the Paragraph Properties sheet (`?`, Done, Cancel,
   Defaults) and a dithered chart, the records example Customers above its record with the Filter
   Options sheet. `period.spec.mjs` (R-PACK-031.TC-1 steps 2 and 3) checks the palette, icons, pictures
   and controls of C15 for the pack. `retro-xerox-star.spec.mjs` (test "TC-2: the Paragraph Properties sheet …"), in the
   pack's letters and in wider ones: every field and choice of the running example's property sheet lies inside the
   sheet (C14, C15). `retro-xerox-star.spec.mjs` (test "TC-2: names inside the xerox-star pictograms …") draws each of the
   three examples alone: in the pack's letters no word of a name inside a document's, record file's or folder's pictogram
   is broken across lines ("Customers", "Blank Document"), and in those and in wider letters no part of an icon lies
   outside it; `XeroxStarPackTests` finds the pictogram name wrapping with `overflow-wrap: break-word`, not
   `anywhere` (C14).
5. `lisa` (C16, C17): `python/tests/test_retro_lisa.py` (`LisaPackTests`): the pack's own examples are,
   in index order, `lisa-desktop`, `lisa-running` and `lisa-draw`, each with `packs: ["lisa"]`, device
   `desktop`, chrome `none`, a title starting "Lisa Office System: " (the mimics naming LisaWrite and
   LisaCalc, and LisaDraw), the parts C16 names, no colour but black and white, no Apple menu, rendering
   light and dark without a diagnostic; `lisa-running` draws the `lisa:appleLogo` glyph twice; the
   conformance case `lisa-screen` renders the desktop; the screen is 720 × 364; the period of C17 with
   its own icons, `Image(systemName: "apple.logo")` drawing `lisa:appleLogo`, the shortcut's Apple key a
   `mask` of SVG in the stylesheet, `MenuItem`'s sample a shortcut letter, `DesktopIcon` offering `clock`,
   no token colour but black and white outside the chart series, the charts filtered; the notice of C16;
   no shared pattern omits the pack or gives it a variant but a compact one (C47); the example-site page holds both desktops'
   bodies. `typescript/tests/browser/retro-lisa.spec.mjs` (test "TC-2: lisa …"), light and dark: each
   example's frame is 720 × 364 with the menu bar across its top, File/Print its first menu; the desktop
   is a repeating conic gradient (the 50 % dither); at least five icons stand within 80 points of the
   screen's bottom, an opened one paper on paper without a drawing; every window lies inside the screen,
   below the menu bar and above the icons, its title centred; exactly one is active, its title ink with
   paper text over a striped gradient, the others' titles paper with ink text; the desktop's menus are
   File/Print, Edit, View and Disk and its one window Profile; the running example's menus are LisaWrite's,
   Sales Forecast inactive behind Sales Memo, both icons opened, two Apple logos and a worksheet of at
   least 40 cells; the drawing's menus end with Arrangement, Lines and Shades, its one window Office Plan
   with at least nine tools and the canvas, the one shortcut D drawn after an ink Apple key masked from
   SVG. `period.spec.mjs` checks the palette, icons, pictures and controls of C17 for the pack (C16, C17).
6. `mac-classic` (C18, C19): `python/tests/test_retro_mac_classic.py` (`MacClassicPackTests`): the pack's own
   examples are, in index order, `mac-classic-desktop`, `mac-classic-running`, `mac-classic-paint` and
   `mac-classic-hypercard`, each with `packs: ["mac-classic"]`, device `desktop`, chrome `none`, a title
   starting "Macintosh System 6: " (the mimics naming MacWrite and MacPaint, MacPaint, and HyperCard), the
   parts C18 names, no colour but black and white, a menu bar starting with the Apple menu, rendering light
   and dark without a diagnostic; the conformance case `mac-classic-screen` renders the desktop; the screen
   is 512 × 342; the period of C19 with its own icons, `Image(systemName: "apple.logo")` drawing
   `mac-classic:appleLogo`, the Apple menu's title a `mask` of SVG in the stylesheet, `AppleMenu`'s doc no
   longer naming a neutral glyph, `Ruler`, `MultiFinderIcon`, `StackIcon` and `CardArrow` with samples and
   `DesktopIcon` offering `stack`, no token colour but black and white outside the chart series, the dark
   `desktop` token the 50 % dither, the charts filtered; the notice of C18; no shared pattern omits the pack
   or gives it a variant but a compact one (C47); the example-site page holds both desktops' bodies.
   `typescript/tests/browser/retro-mac-classic.spec.mjs` (test "TC-2: mac-classic …"), light and dark: each
   example's frame is 512 × 342 with the menu bar across its top, File its first menu after the Apple menu,
   whose title at the left is an ink (paper when pulled down) box at least 11 × 13 masked by SVG; every
   window lies inside the screen below the menu bar; the desktop and running examples are a repeating conic
   gradient (the 50 % dither) with the Hard Disk at the top and the Trash at the bottom of the right edge and
   exactly one active window with a striped title bar; the desktop's menus are File, Edit, View and Special,
   the Apple menu pulled down with About the Finder… and the eight desk accessories, its one window Hard Disk
   with the System Folder, MacWrite, MacPaint and HyperCard and the disk's icon opened; the running
   example's menus are MacWrite's, Harbour inactive behind Letter to Ana, the MultiFinder icon at the menu
   bar's right end, a ruler and a canvas; MacPaint's menus end with Goodies, Font, FontSize and Style, its
   one active window Harbour with twenty tools and the canvas; HyperCard's menus are File, Edit and Go, with
   Home, at least eight stacks and two arrows. `period.spec.mjs` checks the palette, icons, pictures and
   controls of C19 for the pack (C18, C19).

7. `win2` (C20, C21): `python/tests/test_retro_win2.py` (`Win2PackTests`): the pack's own examples are, in
   index order, `win2-desktop`, `win2-running` and `win2-pagemaker`, each with `packs: ["win2"]`, device
   `desktop`, chrome `none`, a title starting "Windows 2: " (the mimics naming Microsoft Excel and Write, and
   PageMaker), the parts C20 names, no colour but the sixteen EGA colours, exactly one active window,
   rendering light and dark without a diagnostic; the conformance case `win2-screen` renders the desktop;
   the screen is 640 × 480; the light tokens of C20; the period of C21 with its own icons and no `icons`
   aliases left, `DialogIcon("exclamation")` drawing `win2:exclamation`, every token colour of both
   appearances one of the sixteen, the dark desktop and map colours its own; `ClockFace`, `SizeBox` and
   `Worksheet` with samples; no `trademarks` and no logo glyph; no shared pattern omits the pack or gives it
   a variant but a compact one (C47); the example-site page holds both desktops' bodies. `typescript/tests/browser/retro-win2.spec.mjs`
   (test "TC-2: win2 …"), light and dark: each example's frame is 640 × 480; the desktop light cyan (black
   in dark); every window lies inside the screen with a dithered frame (a repeating conic gradient), its
   title in a black (white in dark) box with white (black) text and its arrow boxes masked from SVG, the
   caption light blue when active and white otherwise, the menu bar light cyan; exactly one window is
   active and drawn on top of the others; every iconised application draws a `win2:` glyph and shows no
   name; the desktop's windows are Clock behind MS-DOS Executive (File, View, Special; drives A, B and C,
   C reversed; the path C:\WINDOWS; at least fourteen files; the clock face) with the Calendar and Cardfile
   icons; the running example's are Write - REPORT.WRI behind Microsoft Excel - SALES.XLS with their menus,
   at least sixty cells, one active cell, the reference E6, the status line Page 1 reversed, a dithered
   scroll-bar shaft and the MS-DOS Executive and Paint icons; PageMaker's one window has its seven menus and
   eight tools; the `PopupMenu` sample's chosen command is light red with white text on a light cyan menu
   (white with black text on black in dark). `period.spec.mjs` checks the palette, icons, pictures and
   controls of C21 for the pack (C20, C21).

8. `gsos`, which has its own requirement: R-PACK-021.TC-2 checks its examples (R-PACK-021.C15) and period
   (R-PACK-021.C16), the Apple logo it draws and its notice (C10, C11, C12).
9. `amiga`, which has its own requirement: R-PACK-019.TC-1 and TC-2 check its examples (R-PACK-019.C9, C11),
   period (R-PACK-019.C12), its own icons and the Amiga key it draws, and its notice (C10, C11, C12).
10. `nextstep` (C22, C23): `python/tests/test_retro_nextstep.py` (`NextstepPackTests`): the pack's own examples are,
   in index order, `nextstep-desktop`, `nextstep-running` and `nextstep-improv`, each with `packs: ["nextstep"]`,
   device `screen`, chrome `none`, a title starting "NeXTSTEP 3.3: " (the mimics naming Mail and Edit, and Lotus
   Improv), the parts C22 names, no colour but the four greys, exactly one key window, rendering light and dark
   without a diagnostic; the conformance case `nextstep-screen` renders the desktop; the screen is 1120 × 832; the
   period of C23 with its own icons, `DockTile("Mail", icon: "Mail")` drawing `nextstep:mail`, every token colour of
   both appearances one of the four greys, the light desktop, face, key and inactive titles and selection of C22,
   the dark desktop black and its map, menu and callout colours its own; `CategoryTile` (role `chip`, variant
   `category`) with a sample; the logo of C22 (`DockTile(icon: "Workspace")` drawing `nextstep:nextLogo`, the
   stylesheet's `--mkd-next-logo` SVG mask and logo token) and the notice; no shared pattern omits the pack or gives
   it a variant but a compact one (C47); the example-site page holds both desktops' bodies. `typescript/tests/browser/retro-nextstep.spec.mjs`
   (test "TC-2: nextstep …"), light and dark: each example's frame is 1120 × 832, the workspace dark grey (black in
   dark); the main menu's top-left corner at the screen's, its last items Hide and Quit (Log Out in the Workspace);
   the Dock's top and right edges at the screen's, its first tile the NeXT logo masked from SVG in black at least 48
   points wide, its last the Recycler at the screen's foot, every tile a `nextstep:` icon; every window inside the
   screen and left of the Dock, the key window's title black with white text (white with black in dark) and the
   others' light grey with black (dark grey with white), exactly one key window, on top; the desktop's Workspace menu
   and its ten items, its one window File Viewer with the available space, at least three shelf icons, two path
   icons and three browser columns, one docked application running; Mail's menu and the torn-off Message menu,
   north-quay.rtf behind the key Active.mbox, at least five messages, two miniwindows at the screen's foot, the Mail
   and Edit tiles without the ellipsis; Improv's menu, Sales Plan: Chart behind the key Sales Plan: Worksheet, the
   tiles Product, Year and Quarter, at least five rows and a chart. `period.spec.mjs` checks the palette, icons,
   pictures and controls of C23 for the pack (C22, C23).

11. `win31` (C24, C25): `python/tests/test_retro_win31.py` (`Win31PackTests`): the pack's own examples are, in
   index order, `win31-desktop`, `win31-running` and `win31-write`, each with `packs: ["win31"]`, device `desktop`,
   chrome `none`, a title starting "Windows 3.1: " (the mimics naming File Manager, Paintbrush and Solitaire, and
   Write), the parts C24 names, no colour but the sixteen of C25, exactly one active window, rendering light and dark
   without a diagnostic; the conformance case `win31-screen` renders the desktop; the screen is 800 × 600; the period
   of C25 with its own icons, `ProgramItem("Write", icon: "Write")` drawing `win31:write`, every glyph filled only
   with palette colours or the current colour, every token colour of both appearances one of the sixteen, the light
   Windows Default colours of C24 (the desktop `#c0c0c0`, the captions, frames, menus, selection, button face and
   Solitaire's green table), the dark desktop black and its map, menu, callout and table colours its own;
   `PaintToolbox`, `PaintTool`, `LineSizeBox`, `PaintPalette`, `PlayingCard` and `WindowsLogo` with samples; the logo
   of C24 (`WindowsLogo()` drawing `win31:windowsLogo`, the stylesheet's `--mkd-windows-logo` SVG mask) and the
   notice; no shared pattern omits the pack or gives it a variant; the example-site page holds both desktops' bodies.
   `typescript/tests/browser/retro-win31.spec.mjs` (test "TC-2: win31 …"), light and dark: each example's frame is
   800 × 600, the desktop light grey (black in dark); every window inside the screen, exactly one active and on top,
   in light its caption navy with white text and the others' white with black text; every minimised application's
   icon a `win31:` icon inside the screen; Program Manager's menus, its one open group Main with its eight programs
   in order drawn as `win31:` icons and the four minimised groups; File Manager, Paintbrush and Solitaire in that
   order, only Solitaire active, their menus, the drives a, b and c, at least twelve files, eighteen `win31:` tools,
   28 palette colours, a face-down card, four empty foundations, at least seven face-up cards and the green table,
   Program Manager minimised; Write behind its About box, the box's texts and the Windows logo masked from SVG,
   32 points wide, painted red, green, blue and yellow. `period.spec.mjs` checks the palette, icons, pictures and
   controls of C25 for the pack. Test "TC-2: win31 icon titles break between words only", in the pack's letters and
   in wider ones: no icon's title breaks inside a word (C24, C25).

12. `win95` (C26, C27): `python/tests/test_retro_win95.py` (`Win95PackTests`): the pack's own examples are, in index
   order, `win95-desktop`, `win95-running` and `win95-paint`, each with `packs: ["win95"]`, device `desktop`, chrome
   `none`, a title starting "Windows 95: " (the mimics naming Explorer, WordPad and Minesweeper, and Paint), the parts
   C26 names, no colour but the twenty of C27, no window active on the desktop and exactly one in the others, a
   taskbar button per window with the active one's pressed, 81 mine cells and two counters, rendering light and dark
   without a diagnostic; the conformance case `win95-screen` renders the desktop; the screen is 800 × 600; the period
   of C27 with its own icons, every icon alias naming one of them, `DesktopIcon("My Computer", systemImage:
   "my.computer")` drawing `win95:computer`, every glyph filled only with palette colours or the current colour, every
   token colour of both appearances and every colour written in the stylesheet one of the twenty, the light Windows
   Standard colours of C26, the dark desktop black and its map, menu, callout, workspace, counter and mine colours its
   own; `MineField`, `MineCell`, `MineCounter`, `FaceButton`, `PaintToolBox`, `PaintTool`, `ColorBox`, `Ruler`,
   `WindowsLogo`, `RichEdit` and `Workspace` with samples; the logo of C26 (`StartButton()` and `WindowsLogo()`
   drawing `win95:windowsLogo`, the stylesheet's `--mkd-windows-logo` SVG mask, the Start menu's banner Windows 95) and
   the notice; no shared pattern omits the pack or gives it a variant; the example-site page holds both desktops'
   bodies and no longer speaks of a neutral glyph. `typescript/tests/browser/retro-win95.spec.mjs` (test "TC-2: win95
   …"), light and dark: each example's frame is 800 × 600, the desktop teal (black in dark), the taskbar 28 points
   high along the screen's whole bottom, face grey (black), with a clock; the Start button first, labelled Start, its
   logo 16 points wide masked from SVG and painted red, green, blue and yellow; every window inside the desktop above
   the taskbar with a `win95:` caption icon, in light its caption navy when active and grey otherwise, the active one
   on top; the taskbar's buttons are the windows' titles in order, each with a `win95:` icon, the active window's
   pressed; the desktop's five icons in order down the left edge drawn as `win95:` icons, My Computer inactive with its
   menus and five `win95:` file icons, every desktop icon's name centred below it and at most 3 points wider at each side,
   the Start button pressed, the banner Windows 95, the seven Start menu items with
   their own icons, the menu at the screen's left above the taskbar and Programs' menu beside it; Exploring - (C:),
   Letter - WordPad and Minesweeper in that order, only Minesweeper active, their menus, the ruler, 81 cells, two
   three-digit counters red on black and the `win95:smiley` face; Paint's one active window with its menus, sixteen
   `win95:` tools, 28 colours and the grey (black) workspace. `period.spec.mjs` checks the palette, icons, pictures
   and controls of C27 for the pack. The test runs a second time in a Linux reader's wider letters (R-WEB-005.C7), with the
   same result. `test_glyph_black_shows_in_dark` and the test "TC-2: win95's glyphs keep their black outlines visible in
   dark": the token `glyph-ink` is black in light and `#808080` in dark, and in dark no glyph's black is drawn black
   (C26, C27).

13. `macos9` (C28, C29): `python/tests/test_retro_macos9.py` (`MacOS9PackTests`): the pack's own examples are, in
   index order, `macos9-desktop`, `macos9-running` and `macos9-quicktime`, each with `packs: ["macos9"]`, device
   `screen`, chrome `none`, a title starting "Mac OS 9: " (the mimics naming AppleWorks and SimpleText, and QuickTime
   Player), the parts C28 names, no colour written but the pack's own tokens, exactly one active window each, the Apple
   menu first and the Application menu naming the frontmost application (Finder, AppleWorks, QuickTime Player),
   rendering light and dark without a diagnostic; the conformance case `macos9-screen` renders the desktop; the screen
   is 800 × 600 with chrome `none`; the period of C29 (`truecolor`, `photo`, text fallback, no magnifier among the
   period icons) with its own icons, every icon alias naming one of them, `Label(…, systemImage: "archivebox")` drawing
   `macos9:hardDisk` and `ApplicationMenu("Finder")` `macos9:finder`; the light desktop `#31427b`, the Platinum greys
   and the six logo stripes; every colour token of the light appearance defined in the dark one, the dark desktop its
   own; no `data-appearance` in the stylesheet; `Ruler`, `MetalWindow`, `RoundButton`, `TimeBar`, `TimeSlider`,
   `AppleMenu` and `ApplicationMenu` with samples; the logo of C28 (`AppleMenu()` and `Image(systemName:
   "apple.logo")` drawing `macos9:appleLogo`, the stylesheet's `--mkd-apple-logo` SVG mask painted with the six logo
   tokens, no neutral glyph) and the notice; no shared pattern omits the pack or gives it a variant but a compact one (C47); the example-site
   page holds both desktops' bodies and no longer speaks of a neutral glyph.
   `typescript/tests/browser/retro-macos9.spec.mjs` (test "TC-2: macos9 …"), light and dark: each example's frame is
   800 × 600, the desktop `#31427b` (`#1c274a` in dark), the menu bar 20 points high across the screen's top, Platinum
   grey in light; the Apple menu first, its logo at least 12 points wide masked from SVG and painted in the six
   stripes; the Application menu last at the right end, naming the frontmost application with a `macos9:` icon; every
   window inside the screen below the menu bar, exactly one active and on top, its title bar pinstriped unless it is
   metal, the inactive ones' plain; Macintosh HD at the top of the right edge, the Trash at its bottom, the Control
   Strip at the bottom left with at least six `macos9:` modules; the Finder's menus, the Apple menu's sixteen items in
   order with their `macos9:` icons and Macintosh HD active; AppleWorks's menus, Read Me inactive behind Letter (WP)
   and the ruler; QuickTime Player's menus, the Movies folder inactive behind the metal Harbour.mov window with its
   gradient, the time slider, at least five round `macos9:` buttons and the movie wider than 300 points.
   `period.spec.mjs` checks the icons, pictures and controls of C29 for the pack (C28, C29).

14. `cde` (C30, C31): `python/tests/test_retro_cde.py` (`CdePackTests`): the pack's own examples are, in index order,
   `cde-desktop`, `cde-running` and `cde-calendar`, each with `packs: ["cde"]`, device `desktop`, chrome `none`, a title
   starting "CDE: " (the mimics naming the Text Editor, the Mailer and the Terminal, and the Calendar and the Style
   Manager), the parts C30 names, no colour written but the pack's own tokens, exactly one active window each, written
   last, the Front Panel's controls in order with four workspace buttons, rendering light and dark without a
   diagnostic; the conformance case `cde-screen` renders the desktop; the screen is 1152 × 900; the period of C31 (the
   light and dark lists, `dither-palette`, text fallback, no magnifier among the period icons) with its own icons,
   every icon alias naming one of them, every glyph filled only with the static colours, `DtIcon(…, icon: "folder")`
   drawing `cde:folder`, `FrontPanelControl(…, icon: "Dtmail")` `cde:mailbox` and `Label(…, systemImage:
   "archivebox")` `cde:homeFolder`; the light colours of C30 and C31; every token of each appearance in its list,
   every colour written in the stylesheet in both, every colour token of base's defined in both appearances, no
   `data-appearance` in the stylesheet; `DtWindowIcon`, `IconPath`, `CalendarMonth`, `CalendarDay`, `SolarisLogo`,
   `FrontPanel` and `WorkspaceSwitch` (four columns) with samples; the logo of C30 (`SolarisLogo()` drawing
   `cde:solarisLogo`, the stylesheet's `--mkd-solaris-logo` SVG mask tiled 113 × 88 over the workspace) and the notice;
   no shared pattern omits the pack or gives it a variant; the example-site page holds both desktops' bodies.
   `typescript/tests/browser/retro-cde.spec.mjs` (test "TC-2: cde …"), light and dark: each example's frame is
   1152 × 900 and the workspace fills it, its colour the backdrop (`#524a8c`, `#2f3437` in dark) under the logo's shadow
   and face, both masked from SVG; the Front Panel along the screen's bottom, centred, its ten controls each a `cde:`
   icon below its arrow, five either side of the switch, whose buttons are One to Four (the workspace buttons' blue with
   white text in light), One current, with the lock, the busy light and Exit; every window inside the screen above the
   Front Panel, in light its frame and title maroon when active and slate otherwise, exactly one active and on top;
   minimised windows `cde:` icons at the screen's left edge; the File Manager's menus, the path's four folders, at least
   ten `cde:` icons on the select colour, the Terminal and Calculator minimised; Terminal and Mailer - Inbox inactive
   behind the Text Editor, their menus, at least five messages, the text on the cream text background, the File
   Manager minimised; the Style Manager inactive behind the Calendar, its menus, a seven-column month of 35 days and
   nine `cde:` settings. `period.spec.mjs` checks the palette, icons, pictures and controls of C31 for the pack (C30,
   C31).


15. `aqua` (C32, C33): `python/tests/test_retro_aqua.py` (`AquaPackTests`): the pack's own examples are, in index order,
   `aqua-desktop`, `aqua-running`, `aqua-itunes` and `aqua-safari`, each with `packs: ["aqua"]`, device `screen`,
   chrome `none`, a title starting "Mac OS X: " (the mimics naming Mail, Safari and iTunes, iTunes, and Safari), the
   parts C32 names, no colour written but the pack's own tokens, exactly one active window each, the Apple menu first
   and the application menu after it naming the frontmost application (Finder, Mail, iTunes, Safari), rendering light
   and dark without a diagnostic; the conformance case `aqua-screen` renders the desktop; the screen is 1024 × 768 with
   chrome `none`, the version Mac OS X 10.2; the period of C33 (`truecolor`, `photo`, text fallback, no magnifier among
   the period icons) with its own icons, every icon alias naming one of them, `Label(…, systemImage: "archivebox")`
   drawing `aqua:hardDisk` and `DockItem("Finder", icon: "finder")` `aqua:finder`; the light desktop and logo colours
   of C33; every colour token of the light appearance defined in the dark one, the dark logo its own; no
   `data-appearance` in the stylesheet; `AppleMenu`, `SourceList`, `SourceItem`, `BookmarksBar` and `Bookmark` with
   samples; the logo of C32 (`AppleMenu()`, `SystemMenu()` and `Image(systemName: "apple.logo")` drawing
   `aqua:appleLogo`, the stylesheet's `--mkd-apple-logo` SVG mask painted with the logo tokens, no neutral orb) and the
   notice; no shared pattern omits the pack or gives it a variant but a compact one (C47); the example-site page holds both desktops' bodies
   and no longer speaks of a neutral bead. `typescript/tests/browser/retro-aqua.spec.mjs` (test "TC-2: aqua …"),
   light and dark: each example's frame is 1024 × 768, the desktop a gradient, the menu bar 22 points high across the
   screen's top; the Apple menu first, its logo at least 13 points wide masked from SVG, painted in the blue gel in light
   and not in dark, white while pulled down; the application menu second, in bold, naming the frontmost application;
   every window inside the screen below the menu bar, exactly one active and on top, its close button red in light,
   the others' not; Macintosh HD (`aqua:hardDisk`) at the top of the right edge; the Dock centred on the screen's
   bottom edge with at least eight items, the Finder first and running, the Trash last, every item an `aqua:` picture
   without a tile; the Finder's menus, the Apple menu's eleven items in order and Macintosh HD active; Mail's menus,
   the two inactive metal windows (iTunes first) behind Mail's active viewer with its drawer and the LCD, the Finder,
   Mail, Safari and iTunes running; iTunes's menus, its active metal window with the previous, pause and next buttons,
   the LCD and the sources Library, Radio and Music Store first, every source an `aqua:` icon; Safari's menus, the
   inactive Untitled TextEdit window behind its active metal window and at least four bookmarks. `period.spec.mjs`
   checks the icons, pictures and controls of C33 for the pack (C32, C33).

16. `winxp` (C34, C35): `python/tests/test_retro_winxp.py` (`WinXPPackTests`): the pack's own examples are, in index order,
   `winxp-desktop`, `winxp-running`, `winxp-media-player`, `winxp-outlook-express` and `winxp-paint`, each with
   `packs: ["winxp"]`, device `desktop`, chrome `none`, a title starting "Windows XP: " (the mimics naming My Computer,
   Windows Media Player and Outlook Express, Windows Media Player, Outlook Express, and Paint), the parts C34 names, no
   colour written but the pack's own tokens (Paint's picture and colour box excepted), as many taskbar buttons as
   windows in the same order, only the active window's pressed (none on the desktop, where the Start menu is open),
   rendering light and dark without a diagnostic; the conformance case `winxp-screen` renders the desktop; the screen is
   800 × 600 with the device `desktop`; the period of C35 (`truecolor`, `photo`, text fallback, no magnifier among the
   period icons) with its own icons, every icon alias naming one of them and drawing it (`Image(systemName:)` of each
   alias), `DesktopIcon("Recycle Bin", systemImage: "recycle.bin")` drawing `winxp:recycleBin`; the light flag, sky and
   hill colours of C34 and C35; every colour token of the light appearance defined in the dark one, the dark sky its own;
   no `data-appearance` in the stylesheet; `WindowsLogo`, `Throbber`, `CascadeMenu`, `GroupHeader`, `FolderBar`,
   `PaneHeader`, `PreviewPane`, `MediaPlayer`, `PlayerTaskList`, `PlayerTask`, `NowPlaying`, `Playlist`, `PlaylistItem`,
   `PlayerStatus`, `TransportBar`, `TransportButton`, `PaintToolBox`, `PaintTool`, `ColorBox` and `Workspace` with their
   roles and samples; the logo of C34 (`StartButton()`, `WindowsLogo()`, `Throbber()` and `BrandGlyph()` drawing
   `winxp:windowsLogo`, the stylesheet's `--mkd-windows-logo` SVG mask painted with the four logo tokens, no neutral
   glyph) and the notice; the desktop's Start menu with both columns, its All Programs cascade drawing the flag at least
   twice and the start button the flag; no shared pattern omits the pack or gives it a variant; the example-site page
   holds both desktops' bodies and no longer speaks of a neutral glyph. `typescript/tests/browser/retro-winxp.spec.mjs`
   (test "TC-2: winxp …"), light and dark: each example's frame is 800 × 600, the desktop a gradient holding the sky and
   hill colours in light and not in dark, the taskbar 30 points high across the screen's bottom with a gradient, the
   clock and the notification area at the right edge; the start button first at the left edge labelled start, its flag
   at least 18 points wide masked from SVG and painted in the four logo colours; every window inside the desktop above
   the taskbar, at most one active and on top, the taskbar buttons the windows' titles in order with the active one's
   pressed and each an own icon; the Recycle Bin (`winxp:recycleBin`) at the bottom right; on the desktop the start
   button pressed, My Computer inactive with its six menus, the throbber's flag, the three task pane sections and the
   three group headers, the Start menu at the screen's left edge down to the taskbar with Internet and E-mail first,
   the ten places and Log Off and Turn Off Computer, each an own icon, and All Programs beside it, Windows Catalog and
   Windows Update first under the flag; running: My Computer and Windows Media Player inactive behind Outlook Express
   with its folder bar and preview; the player's seven tasks with Now Playing chosen, the flag at the list's foot, the
   black Now Playing pane, at least three playlist songs, Ready and the play, stop, previous and next buttons; Outlook
   Express's six menus, nine toolbar buttons with own icons, the folder bar Inbox, own folder icons and the preview;
   Paint's six menus, sixteen own tools and 28 colours. `period.spec.mjs` checks the icons, pictures and controls of C35
   for the pack (C34, C35).

17. `vista` (C36, C37): `python/tests/test_retro_vista.py` (`VistaPackTests`): the pack's own examples are, in index order,
   `vista-desktop`, `vista-running`, `vista-media-player`, `vista-photo-gallery` and `vista-mail`, each with
   `packs: ["vista"]`, device `desktop`, chrome `none`, a title starting "Windows Vista: " (the mimics naming Windows
   Explorer, Windows Media Player and Windows Photo Gallery, Windows Media Player 11, Windows Photo Gallery, and Windows
   Mail), the parts C36 names, no colour written but the pack's own tokens, as many taskbar buttons as windows in the
   same order, only the active window's pressed (none on the desktop, where the Start menu is open), rendering light and
   dark without a diagnostic; the conformance case `vista-screen` renders the desktop; the screen is 1024 × 768 with the
   device `desktop`; the period of C37 (`truecolor`, `photo`, text fallback, no magnifier among the period icons, the
   stylesheet drawing `SearchBox`'s) with its own icons, every icon alias naming one of them and drawing it
   (`Image(systemName:)` of each alias), `DesktopIcon("Recycle Bin", systemImage: "recycle.bin")` drawing
   `vista:recycleBin`; the light flag and aurora colours of C36 and C37; every colour token of the light appearance
   defined in the dark one, the dark aurora its own; no `data-appearance` in the stylesheet; `WindowsLogo`,
   `GroupHeader`, `DriveTile`, `Thumbnail` (its six variants), `SlideShowGadget`, `FeedGadget`, `RefreshButton`,
   `MediaPlayer`, `PlayerTabs`, `PlayerTab`, `TransportBar`, `TransportButton`, `SeekBar`, `Playlist`, `PlaylistItem`,
   `ToolBar`, `ToolBarButton` and `PreviewPane` with their roles and samples; the logo of C36 (`StartOrb()`,
   `StartButton()`, `WindowsLogo()` and `BrandGlyph()` drawing `vista:windowsLogo`, the stylesheet's `--mkd-windows-logo`
   SVG mask painted with the four logo tokens, no neutral glyph) and the notice; the desktop's Start menu with both
   panes and the user's picture, the orb the flag; no shared pattern omits the pack or gives it a variant; the
   example-site page holds both desktops' bodies and no longer speaks of a neutral glyph.
   `typescript/tests/browser/retro-vista.spec.mjs` (test "TC-2: vista …"), light and dark: each example's frame is
   1024 × 768, the desktop a gradient holding the aurora's base and glow in light and not in dark, the taskbar 30 points
   high across the screen's bottom with a gradient, Quick Launch's own icons, the clock and the notification area at the
   right edge; the round orb first at the left edge, its flag at least 18 points wide masked from SVG and painted in the
   four logo colours; the Sidebar at the right edge above the taskbar with the clock, a slide show and View headlines;
   every window inside the desktop left of the Sidebar and above the taskbar, at most one active and on top, the
   taskbar buttons the windows' titles in order with the active one's pressed and each an own icon; the Recycle Bin
   (`vista:recycleBin`) at the top left; on the desktop the orb pressed, Computer inactive with its favorite links, own
   command icons, the two group headers and the two drives, the Start menu at the screen's left edge down to the
   taskbar with the user's picture, Internet and E-mail first, every program an own icon, the thirteen places without
   icons, the power, lock and arrow buttons and Start Search; running: Pictures and Windows Media Player inactive behind
   Windows Photo Gallery, at least six thumbnails drawn as gradients; the player's six tabs with Library chosen, the
   seven transport buttons with the large Pause, at least three songs listed, own tree icons; Windows Photo Gallery's
   eight commands with own icons, own tree icons, at least eight thumbnails and its eight controls; Windows Mail's six
   menus, seven toolbar buttons with own icons, own folder icons and the preview. `period.spec.mjs` checks the icons,
   pictures and controls of C37 for the pack (C36, C37).

18. `fluent` (C38): `python/tests/test_modern_packs.py` (`FluentSystemTests`): the pack's own examples are, in index
   order, `fluent-desktop`, `fluent-running`, `fluent-file-explorer`, `fluent-edge` and `fluent-outlook`, each with
   `packs: ["fluent"]`, device `desktop`, chrome `none`, a title starting "Windows 11: " (the mimics naming File
   Explorer, Microsoft Edge and Outlook), the parts C38 names, no colour written but the pack's own tokens, as many
   taskbar buttons as windows in the same order, only the active window's pressed (none on the desktop, where the
   Start menu is open), rendering light and dark without a diagnostic; the conformance case `fluent-screen` renders
   the desktop; no period and no own screen size; its own colour icons, each alias naming its glyph and drawing it,
   no glyph named like a shared icon, and the shared icons (`folder`, `gear`, `Home`, `Mail` …) still drawn from the
   shared set; the light logo and Bloom colours of C38; every colour token of the light appearance defined in the
   dark one, the dark Bloom its own; no `data-appearance` in the stylesheet; the shell's elements with their roles
   and samples; the logo (`StartButton()` and `WindowsLogo()` drawing `fluent:windowsLogo`, the stylesheet's
   `--mkd-windows-logo` SVG mask painted with the two logo tokens) and the notice; the Start menu with its search,
   sections, at least twelve pinned apps, the account and power; the example-site page holds both desktops' bodies.
   `SystemExamplesTests` lists `fluent` (step 1). `typescript/tests/browser/modern-packs-fluent.spec.mjs` (test "TC-2:
   fluent …"), light and dark: each example's frame is 1280 × 800, the desktop a gradient holding the Bloom's sky and
   deepest blue in light and not in dark, the taskbar 48 points high across the screen's bottom, its apps centred
   with Start first and the search box, the weather at the left, the tray and the clock (time over date) at the
   right edge, the pinned apps own icons; the logo at least 18 points wide masked from SVG and painted in the two
   logo blues; every window inside the desktop above the taskbar, at most one active and on top, the taskbar buttons
   the windows' titles in order with the active one's pressed and its indicator 16 points long (6 otherwise), each an
   own icon; the Recycle Bin (`fluent:recycleBin`) at the top left; on the desktop Start pressed, File Explorer
   inactive on Home, the Start menu centred 8 to 16 points above the taskbar with its search, the sections Pinned,
   Recommended and All, at least twelve pinned apps in rows (Edge first) and four categories, own icons throughout,
   the user's picture and power; running: Microsoft Edge active on the left half (640 × 752), File Explorer and
   Outlook in the right quarters (640 × 376), none with a round corner; File Explorer on This PC with its own tree
   icons and the drives; Microsoft Edge with at least three tabs, the first selected, and the address; Outlook's app
   bar of own icons with Mail chosen and at least five messages (C10, C38).

19. `swiftui` (C39): `python/tests/test_modern_packs.py` (`SwiftUISystemTests`): the pack's own examples are, in index
   order, the four app examples and then the seven of C39, each with its device, chrome, the title's start and the
   names of the apps it shows, importing no module file, rendering light and dark without a diagnostic; the conformance
   cases `swiftui-screen` and `swiftui-home-screen` render the Mac desktop and the iPhone Home Screen; no period;
   `Image(systemName: "apple.logo")`, `Image(systemName: "applelogo")`, `AppleLogo()` and `AppleMenu()` draw
   `swiftui:appleLogo`, and the notice; every other own icon has an alias starting `apple.`, no glyph or alias is named
   like a shared icon, and the shared icons (`folder`, `gear`, `envelope` …) are still drawn from the shared set; the
   three wallpapers are SVG data URLs and nothing else is loaded; the dark appearance defines the shell's colours
   anew; the Mac examples' windows from back to front with only the last active, the Dock's twenty-four items in the
   order of the macOS 26 screenshot with the running apps marked, the Apple logo before the front app's name, the
   external disk; the home screens' widgets, apps and Docks; the iPhone apps under the status bar; the example-site
   page holds the five bodies. `SystemExamplesTests` lists `swiftui` (step 1) with a desktop or home screen of each of
   its systems (`swiftui-mac`, `swiftui-iphone`, `swiftui-ipad`) and running applications on the Mac and the iPhone.
   `typescript/tests/browser/modern-packs-apple.spec.mjs` (test "TC-2: swiftui …"), light and dark: the wallpaper an SVG
   over the whole screen; the menu bar across the top with the Apple logo at the left at least 12 points high, the
   front app's name in bold and the clock at the right; every window between the menu bar and the Dock with corners of
   at least 16 points, the last one alone active and on top; the Dock centred less than 20 points above the bottom
   edge, its twenty-four own icons on one line from the Finder to the Trash; the home screens' wallpaper behind the
   status bar, the widgets inside it, square app icons in four columns on the iPhone and six on the iPad, the docked
   ones in the Dock, the red counts on the icons' top right corners, Search above the iPhone's Dock; the Messages and
   Safari fields inside the screen at its bottom (C10, C39).

20. `android` (C40): `python/tests/test_modern_packs.py` (`AndroidSystemTests`): the pack's own examples are, in index
   order, the five of C40, each on the phone with the pack's own chrome, a title starting "Android: " and naming what it
   shows, importing no module file, rendering light and dark without a diagnostic under the Android status bar; the
   conformance case `android-screen` renders the home screen; no period; `Icon("android")`, `Icon("android.logo")` and
   `AndroidLogo()` draw `android:androidRobot` in `#3ddc84`, and the notice; every other own icon has an alias starting
   `android.`, no glyph or alias is named like a shared icon, and the Material names (`mail`, `phone`, `settings`,
   `restaurant` …) are still drawn from the shared set; the wallpaper and the street map are SVG data URLs and nothing
   else is loaded; every rule of the stylesheet partial names one of the shell's own elements or an own icon; the dark
   appearance defines the shell's and the blue scheme's colours anew; the home screen's five apps, the hotseat's five and
   the search box after them; the overview's cards, Maps before Chrome, and its two actions; the parts of Gmail, Google
   Maps and Messages; the example-site page holds the home screen's and the overview's bodies. `SystemExamplesTests`
   lists `android` (step 1). `typescript/tests/browser/modern-packs-android.spec.mjs` (test "TC-2: android …"), light and dark:
   the wallpaper an SVG on the whole frame under a white status bar; two rows of five round 54-point icons in the same
   columns, only the upper row named; the search box a centred pill below them and above the gesture handle; Chrome's
   card 272 points wide in the middle under its icon, Maps' cut off by the left edge, the actions below; the blue
   scheme's surface, Compose, Start chat and selected tab colours; the map an SVG that only dark filters, its five places
   and the search box inside the screen, the panel over its bottom edge, the three buttons above the panel, directions
   in teal. The test runs
   a second time in a Linux reader's wider letters (R-WEB-005.C7), with the same result (C10, C40).

21. `gtk` (C41): `python/tests/test_modern_packs.py` (`GnomeSystemTests`): the pack's own examples are, in index order,
   the four of C41, each on the `wide` screen without chrome, a title starting "GNOME: " and naming what it shows,
   importing no module file, rendering light and dark without a diagnostic; the conformance case `gtk-screen` renders the
   overview; no period; `gnome`, `gnome.logo` and `GnomeLogo()` draw `gtk:gnomeFoot`, the sole and four toes in the
   current colour, and the notice; no example names the foot; every other own icon has an alias starting `gnome.`, no glyph
   or alias is named like a shared icon, and the freedesktop names (`folder`, `user-home-symbolic`, `user-trash` …) are
   still drawn from the shared set; the wallpaper is an SVG data URL and nothing else is loaded; every rule of the
   stylesheet partial names one of the shell's own elements or an own icon; the shell's colours are those of the
   screenshots in both appearances, and dark defines the windows' and the wallpaper's anew; the dash's six applications,
   the two workspaces, the eight folders and the ten places of Files; Calendar and Files in the backdrop behind Text
   Editor; the parts of Calendar, with 42 days, and of Text Editor; the example-site page holds the overview's and the
   running applications' bodies. `SystemExamplesTests` lists `gtk` (step 1).
   `typescript/tests/browser/modern-packs-gtk.spec.mjs` (test "TC-2: gtk …"), light and dark: the 32-point bar with the clock
   in the middle, black except in the overview, and no foot; the search entry, the first workspace and the dash centred,
   the next workspace smaller and cut off by the right edge; Files' icon over its window's lower edge and in front of it;
   six 64-point icons in the dash and one dot; two rows of four folders; Text Editor alone undimmed and in front; the
   windows' light and dark colours; 42 equal days with today's on Monday the 23rd, and the events inside the window in
   four colours (C10, C41).

22. `kde-plasma` (C42): `python/tests/test_modern_kde_plasma.py` (`PlasmaSystemTests`): the pack's own examples are, in
   index order, the four of C42, each on the `wide` screen without chrome, a title starting "KDE Plasma: " and naming what
   it shows, importing no module file, rendering light and dark without a diagnostic; the conformance case
   `kde-plasma-screen` renders the desktop; no period; the Plasma logo on every example's launcher, the KDE logo for
   `kde.logo` and `KdeLogo()` and on none of them, and the notice; every own icon has an alias starting `kde.`, or
   `plasma.logo`, no glyph or alias is named like a shared icon, and `kde`, `plasma`, `folder`, `user-home`,
   `systemsettings` … are still drawn from the shared set; the wallpaper is an SVG data URL and nothing else is loaded;
   every rule of the stylesheet partial names one of the system's own elements or an own icon; the eight folders and
   twelve places of Dolphin, the eleven categories and six actions of Kickoff; Dolphin and KMail inactive behind Kate,
   and the panel's tasks pinned, running and active; the parts of Kate and of KMail; the example-site page holds the
   desktop's and the running applications' bodies. `SystemExamplesTests` lists `kde-plasma` (step 1).
   `typescript/tests/browser/modern-packs-plasma.spec.mjs` (test "TC-2: kde-plasma …"), light and dark: the panel 44 points high
   and 8 off the edges with the launcher, the five tasks, the tray, the clock and Show Desktop inside it in that order;
   each window inside the screen above the panel, its title in the middle and its title bar's colour that of its state;
   Kickoff 655 × 516 over the panel's left end, its categories inside their list and its applications in four columns;
   the twelve places with Home selected, eight 58-point folders in three columns and the summary at the window's foot;
   Kate in front of Dolphin and KMail; Kate's status bar on one line inside the window under the source; KMail's unread
   messages in blue, the date under the status icon, and the message below the list. The test runs
   a second time in a Linux reader's wider letters (R-WEB-005.C7), with the same result (C10, C42).

23. `android` (C44): `AndroidSystemTests.test_readable_text_colours`: green at 4.5:1 or more on every light surface, and
   the third text colour on every surface, light and dark, in `android` and in `flutter` (#217); `test_readable_inks`: in `android` and `flutter`, light and dark, the ink of each of the thirteen
   named colours on every surface, the label colour on each of the six series, the text on the callout and the place
   labels on the map at 4.5:1 or more. `typescript/tests/browser/android.spec.mjs`, light and dark: every text of every
   gallery example and element sample at AA, text over a drawn wallpaper or a picture not measured (`flutter.spec.mjs` for `flutter`'s, but for the Cupertino texts R-PACK-046's
   tests name); in both packs, text, a label and a plain button in named colours at AA on seven surfaces, while a shape, a
   rating, a symbol alone, an icon button and text on a black ground keep the named colour; the names and shares on six
   series at AA; `AppIcon` and `AtAGlance` white only in a `HomeScreen`, and a `CarouselItem`'s text only over a picture;
   five kinds of disabled button, with red, white and destructive text, drawn as the plain disabled one; in `android` and `flutter`, a filled button with `.foregroundStyle(.red)`, `.accentColor` or `.secondary` is
   outlined on a clear ground, one in white, with a background, disabled or destructive keeps its ground, and the texts
   of those buttons and of an alert with destructive filled, text and tonal buttons are at AA; a sheet's text, field,
   switch, slider, check box and full-width button are 24 points from its sides, its divider and list rows 0, the switch 8 below the field, also for a
   stack given to `.sheet(isPresented:)`, where the author's own padding stays, also in wider letters (C44).

24. The shared examples (C45): `SharedExampleMarkupTests` (`python/tests/test_shapes_charts.py`) and "plots and short
   events" (`typescript/tests/unit/render.test.ts`): a chart's plot names its height, and an event under an hour, but
   not one of a whole hour in a day of ten or twelve, is marked short. `typescript/tests/browser/shared-examples.spec.mjs`
   in every pack showing the example: no chart of `dashboard` and `admin-console` is drawn above 1.3 or below 0.45 times
   its size, and the charts of `dashboard` fill one row of a screen wider than 1100 points; no event of `calendar`
   draws its time over its title or cuts the title's height; at `phone`, `list-detail` shows one column and, like
   `wizard`, neither reaches past the screen nor cuts its content, all four step titles shown, and on the pack's own
   device, in its letters and in wider ones, each column of `list-detail` lies inside the screen; the card of `sign-in`
   stands in the middle at its own device, `desktop` and `phone`. `calendar` and `wizard` also in wider letters.
   In `base`, a limited card follows a leading, trailing or default stack, and a chart with a frame height fills it.

25. The figures of `swiftui` and `win95` (C46): the test "keeps the figures of dashboard and admin-console inside their
   cards …" of `typescript/tests/browser/shared-examples.spec.mjs`, once for each of the two packs as it is and once in
   wider letters: no label, value or change of a `Stat` in `dashboard` (3 cards) and `admin-console` (4 cards) reaches
   into its card's padding, and neither they nor `wizard` reach past the screen or cut their content.

26. The content of `admin-console`, `data-table` and `dashboard` (C47): the test "keep their content in its card and on
   the screen" of `typescript/tests/browser/shared-examples.spec.mjs`, in four parts over every pack showing the
   examples, normal and in wider letters (R-WEB-005.C7, with .06em between them as a margin): no text, control or table reaches past its card or the screen or is cut or
   shortened, and the texts a reader needs are shown. "in swiftui a scroll view goes on under the home indicator and a
   list in a card has no backdrop": `dashboard` and, light and dark, `wizard` on an iPhone.

   "three key figures beside each other on a phone are drawn smaller, two or a figure on a wider screen are not" (C49):
   in `base`, `gtk` and `carbon`, three `Stat`s in an `HStack` and in a `Grid` of three columns, given as a number and as a
   list, at 20 pixels on a phone and at the pack's size at `desktop`; two, two columns and a `VStack` at the pack's size.

27. `vuetify` (C48): `typescript/tests/browser/web-packs.spec.mjs`, "the current page of vuetify's pagination reads on its
   ground": light and dark, the current page's number in the text colour at 4.5:1 or more on its ground.

Manual: the pack's issue compares the examples side by side with the reference screenshots its own
requirement's TC-M1 names (C10); for `xerox-star`, which has none, the 8010's bit-mapped screen dump and
the photograph of its screen on the Xerox Star pages the GUI timeline of SRC-18#refs links to, with the
shared calendar, chat and dashboard (R-PACK-031.TC-M1) (C14, C15); for `lisa`, which has none either,
the Lisa Office System 1.0 tour and the Office System 3.1 screen dumps on the Lisa pages the GUI
timeline of SRC-18#refs links to, with the same shared examples (C16, C17); for `mac-classic`, which has
none either, the System 1.1 screenshots (the Finder, MacWrite, MacPaint) on the Macintosh pages the same
timeline links to, with the same shared examples (C18, C19); for `win2`, which has none either, the
Windows 2.03 screenshots (the MS-DOS Executive, the accessories, a dialog, Notepad, Write with a message
box) on toastytech's Windows 2.03 page in the GUI Gallery, with the same shared examples (C20, C21); for `nextstep`, which has none either, the NeXTSTEP 2.0 screenshots (the desktop, Mail with
Digital Webster, the window list) and the NeXTSTEP 3.3 ones on toastytech's NeXTSTEP pages, with the shared calendar,
chat, dashboard, settings, product page and kanban board (C22, C23); for `win31`, which has none either, the
Windows 3.1 screenshots (the default desktop, Program Manager, File Manager, the accessories, the games and the
logo) on toastytech's Windows 3.1 pages, with the shared calendar, chat, dashboard, settings, product page,
kanban board, sign-in, wizard and mail client (C24, C25); for `win95`, which has none either, the Windows 95
screenshots (the desktop, the Start menu, Explorer, WordPad, Paint, Minesweeper and the logo) on toastytech's
Windows 95 pages, with the same shared examples (C26, C27); for `macos9`, which has none either, the
Mac OS 9.2.2 screenshots (the desktop with About This Computer, the Finder's folders, Sherlock 2 and QuickTime Player)
on toastytech's Mac OS 9.2.2 page, with the same shared examples (C28, C29); for `cde`, which has none either,
the Solaris 8 CDE screenshots (the desktop with the Workspace menu and subpanels, the File Manager with the Icon
Editor, and the Calculator, Calendar and Application Manager) on toastytech's Solaris 8 page, with the same shared
examples (C30, C31); for `aqua`, which has none either, the Mac OS X 10.1 screenshots (the desktop with the Finder's
icon, list and column views, the Dock and the Apple menu's blue gel logo, System Preferences) on toastytech's Mac OS X
pages, with the same shared examples (C32, C33); for `winxp`, which has none either, the Windows XP screenshots (the
default desktop with the Start menu, My Computer with its task pane, Windows Media Player 8) on toastytech's Windows XP
pages, with the same shared examples (C34, C35); for `vista`, which has none either, the Windows Vista screenshots (the
desktop with the Sidebar, the Start menu, Explorer on a folder, Flip 3D) on toastytech's Windows Vista pages, with the
same shared examples (C36, C37); for `fluent`, the Windows 11 desktop screenshot of Wikipedia's Windows 11 article (the
Bloom wallpaper, the Start menu with Pinned, Recent and All, the centred taskbar with Start and search) (C38); for `swiftui`, the macOS Tahoe, iOS 26 and iPadOS 26 screenshots of
Wikipedia's articles (the desktop with the menu bar and the Dock, the two home screens) and its Safari screenshot on
macOS 26 (C39); for `android`, the Android 16, Android 15 and Android 12 (app switcher) screenshots of Wikimedia Commons
and the Gmail, Google Maps and Google Messages screenshots of Wikipedia's articles (C40); for `gtk`, the GNOME 48 on GNOME OS (desktop, overview, application
grid), GNOME Shell, GNOME Files, GNOME Text Editor and GNOME Calendar screenshots and the GNOME logo of Wikimedia Commons
(C41); for `kde-plasma`, the KDE Plasma 6.4.5 (light, dark, application launcher), Dolphin 25.08 and Kate 25.04 and 25.08
screenshots and the KDE logo of Wikimedia Commons, and the screenshot of KMail on apps.kde.org (C42).
