---
id: R-PACK-052
title: Apple II DeskTop pack
status: active
version: 0.30.2
rev: 1
page: PACK.5
slot: reqs
order: 999
source: [SRC-36]
realizes: [F-3]
constrained_by: [A-PACK-2]
requires: [R-PACK-008, R-PACK-013, R-PACK-018, R-PACK-031, R-PACK-049]
hash: 4c716aba0fbe
refs: [ADR-16, R-PACK-008, R-PACK-012, R-PACK-031, R-PACK-049, R-REPO-004]
---

C1: The pack `apple2-desktop` MUST imitate Apple II DeskTop 1.1, the desktop Apple shipped for the enhanced Apple IIe and the Apple IIc from MouseDesk by Version Soft, with `framework` naming it and MouseDesk, `version` "Apple II DeskTop 1.1", the import modules `AppleIIDeskTop`, `MouseDesk` and `A2Desktop`, and the menu label "Apple II DeskTop (1986)", the year of its About box ("Copyright Apple Computer Inc., 1986 … November 26, 1986 Version 1.1") and of the Apple IIgs System Disk User's Guide (© 1986) that documents it, MouseDesk's own 1985 stated apart on the pack page; it MUST stand in the Retro group in its year's place, after `news` and before `win2` (R-PACK-008.C9, R-PACK-012.C9).
C2: Its default device MUST be the Apple II's double-high-resolution screen of 560 × 192 pixels drawn at the aspect ratio of the period's monitor (each pixel taller than wide; as built: 560 × 384 points, each row of dots drawn twice, as GUIdebook's screenshots are, each dot on a 4:3 monitor about 2.2 times taller than wide, as the pack page works out), and its `screen` device the same screen with the desktop (as built: every device form the same 560 × 384 screen, chrome `none`); both stated on the pack page with their source (the Apple IIe Technical Reference Manual, "560 by 192, in black and white").
C3: Its light tokens MUST draw black on white as DeskTop 1.1 did on a monochrome monitor; its dark tokens the inverted screen, and the pack page MUST say DeskTop had no dark mode; the pack MUST NOT invent colour where DeskTop 1.1 showed none.
C4: The pack MUST draw the desktop: the menu bar with the Apple menu and the File, View, Special, Startup and Selector menus as DeskTop 1.1 named them (confirmed at a source), the volume icons of the disks at the right, the Trash, and windows with their title bars (the active one striped, an inactive one plain), close and size boxes, the counts of items, of K in the disk and of K available under the title, and icon and list views; its menus (with the open-apple key's letters at the right, written ⌘ in a pattern), alerts, dialogs and controls in DeskTop's own forms, with its letters drawn in a font stand-in (a narrow sans-serif), not a copied font, as the other bitmap-era packs do.
C5: The pack MUST declare its period (R-PACK-031): one bit per pixel, the pack's own glyphs for the icons DeskTop showed (disk volumes by kind, folders, ProDOS files by type, applications, the Trash), other icons as their words, and pictures dithered to black and white; every shared example of `shared/patterns/` MUST render in the pack in its own forms without a diagnostic and without being cut off at the screen's right edge, also in wider letters (as built: `admin-console` in its shorter variant `admin-console-compact`; three columns side by side get a narrower sidebar and list).
C6: The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["apple2-desktop"]`, device `screen`, chrome `none` and a title starting "Apple II DeskTop: ": `apple2-desktop-desktop`, the desktop with volumes, the Trash and a disk's window open; `apple2-desktop-running`, the desktop with a menu pulled down and a dialog of a desk accessory or a copy in progress; and one mimic of a well-known application or desk accessory that came with or ran from DeskTop (as built: `apple2-desktop-calculator`, the Calculator desk accessory over the desktop), every file and figure invented; the conformance corpus MUST hold a case `apple2-desktop-screen` generated from `apple2-desktop-desktop` (R-REPO-004.C2).
C7: The pack MUST draw the Apple logo of the menu bar as its own one-bit glyph (ADR-16) and declare the notice "Apple, the Apple logo, Apple II, Apple IIe, Apple IIc and ProDOS are trademarks of Apple Inc." (R-PACK-008.C11).
C8: The pack MUST have its page, Reference page and gallery entry like every Retro pack; the History MUST give it a timeline row on the overview and a passage on the era page (as built: the section "Apple II DeskTop and MouseDesk" of the personal computers page, between NeWS and Windows 2) that tells of DeskTop, MouseDesk and the mouse on the Apple II beside `gsos` and `geos`, with a mockup in the pack, footnoted facts and the links of R-PACK-049.C2, C8 and C10.
V1: Every element and every shared example renders in `apple2-desktop` without a diagnostic; the pack's examples, reference page, gallery entry and conformance case are generated; it stands in its year's place in the Retro group; `import MouseDesk` selects it; and the History's checks pass with its timeline row and passage.
