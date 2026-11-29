---
id: TC-2
title: Operating-system examples
verifies: [C10, C12, C14, C15, C16, C17, C18, C19]
---

Automated, grown by each pack issue that builds a system's examples:

1. `python/tests/test_retro_packs.py` (`SystemExamplesTests`): for every operating-system pack of C12
   whose examples are built, `shared/patterns/index.json` has at least two entries whose `packs` name the
   pack — one whose id ends in `-desktop`, one whose id ends in `-running` (the desktop with
   applications running) — and at least two application mimics among the pack's entries; each file
   exists, imports no module other than the pack's, and renders without an error diagnostic (C10). The
   test's list of built packs is C12's list once every pack is built (C12).
2. The pack's example-site page (`python/examples/site/docs/<group>/<pack>.md`) holds a mockup with the
   `-desktop` example's body and one with the `-running` example's body (C10).
3. The gallery's every-pack test (R-WEB-004.TC-1) renders them for the pack (C10).
4. `xerox-star` (C14, C15): `python/tests/test_retro_packs.py` (`XeroxStarPackTests`): the pack's own
   examples are, in index order, `xerox-star-desktop`, `xerox-star-running` and `xerox-star-records`, each
   with `packs: ["xerox-star"]`, device `desktop`, chrome `none`, a title starting "Xerox Star: " (the
   mimics naming the document editor and records processing), the parts C14 names, no colour but black
   and white, no waste basket, rendering light and dark without a diagnostic; the conformance case
   `xerox-star-screen` renders the desktop; the period of C15, its pictograms drawn by `DesktopIcon`, no
   token colour but black and white outside the chart series, the charts filtered; no shared pattern
   omits the pack or gives it a variant; no `trademarks` and no logo glyph; the example-site page holds
   both desktops' bodies. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: xerox-star …"),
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
   and controls of C15 for the pack (C14, C15).
5. `lisa` (C16, C17): `python/tests/test_retro_packs.py` (`LisaPackTests`): the pack's own examples are,
   in index order, `lisa-desktop`, `lisa-running` and `lisa-draw`, each with `packs: ["lisa"]`, device
   `desktop`, chrome `none`, a title starting "Lisa Office System: " (the mimics naming LisaWrite and
   LisaCalc, and LisaDraw), the parts C16 names, no colour but black and white, no Apple menu, rendering
   light and dark without a diagnostic; `lisa-running` draws the `lisa:appleLogo` glyph twice; the
   conformance case `lisa-screen` renders the desktop; the screen is 720 × 364; the period of C17 with
   its own icons, `Image(systemName: "apple.logo")` drawing `lisa:appleLogo`, the shortcut's Apple key a
   `mask` of SVG in the stylesheet, `MenuItem`'s sample a shortcut letter, `DesktopIcon` offering `clock`,
   no token colour but black and white outside the chart series, the charts filtered; the notice of C16;
   no shared pattern omits the pack or gives it a variant; the example-site page holds both desktops'
   bodies. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: lisa …"), light and dark: each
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
6. `mac-classic` (C18, C19): `python/tests/test_retro_packs.py` (`MacClassicPackTests`): the pack's own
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
   or gives it a variant; the example-site page holds both desktops' bodies.
   `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: mac-classic …"), light and dark: each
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

Manual: the pack's issue compares the examples side by side with the reference screenshots its own
requirement's TC-M1 names (C10); for `xerox-star`, which has none, the 8010's bit-mapped screen dump and
the photograph of its screen on the Xerox Star pages the GUI timeline of SRC-18#refs links to, with the
shared calendar, chat and dashboard (R-PACK-031.TC-M1) (C14, C15); for `lisa`, which has none either,
the Lisa Office System 1.0 tour and the Office System 3.1 screen dumps on the Lisa pages the GUI
timeline of SRC-18#refs links to, with the same shared examples (C16, C17); for `mac-classic`, which has
none either, the System 1.1 screenshots (the Finder, MacWrite, MacPaint) on the Macintosh pages the same
timeline links to, with the same shared examples (C18, C19).
