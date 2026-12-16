---
requirement: R-PACK-019
title: Amiga Workbench pack
status: implemented
version: 0.26.22
date: 2026-12-16
issue: 200
---

# R-PACK-019 — Amiga Workbench pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.26.22 | 2026-12-16 | implemented | #200 | the pack shows the compact variant of admin-console; of data-table only lisa, mac-classic, win1 and win2 show one (#200; text corrected in #213) | [Packs](../narrative/architecture/packs.md), [The pack gallery](../narrative/architecture/gallery.md) |
| 0.26.22 | 2026-12-16 | implemented | #200 | the pack shows the compact variant of admin-console (win1 also of data-table) (#200) | [Packs](../narrative/architecture/packs.md), [The pack gallery](../narrative/architecture/gallery.md) |
| 0.19.18 | 2026-11-29 | implemented | #115 | amiga faithfulness pass: period (four pens and the alert's red, dither-palette, text fallback), fourteen own 16 x 16 glyphs replacing the icon aliases and CSS icon drawings, the Amiga key masked from SVG, menus complemented (orange on black, items blue), drag-bar lines in title bars, period rules for the shared examples; Calculator keys CE, <- and divide; one active window | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
| 0.15.1 | 2026-11-29 | implemented | #104 | amiga system examples (#104): amiga-desktop (renamed from amiga-workbench-screen, the amiga-screen conformance case), amiga-running (Notepad, Calculator, AmigaShell, Clock), amiga-paint (in the style of Deluxe Paint) and amiga-basic (in the style of AmigaBASIC) in the four pens; example-site page shows both desktops; AmigaPackTests and retro-packs.spec.mjs TC-1 steps 6 and 7 | [Packs](../narrative/architecture/packs.md), [Conformance corpus](../narrative/conformance.md) |
| 0.15.1 | 2026-11-28 | implemented | #105 | C2: the 640 x 512 Workbench screen keeps all its points; the 6-point bezel is an outline outside the frame (#105) | [Styles and assets](../narrative/architecture/styles-assets.md), [Packs](../narrative/architecture/packs.md) |
| 0.15.1 | 2026-11-28 | implemented | #66 | amiga pack (Workbench 1.3): four-colour palette tokens and window-part tokens, Topaz, dark repeating light; 640x512 desktop with chrome none and a window device; WorkbenchScreen with ScreenTitleBar or MenuStrip and Menu, Window (workbench, drawer, tool) with close, depth and sizing gadgets and prop gadgets, Shell, Clock, Preferences, disk/RAM/drawer/tool/project/trashcan icons, MenuItem and CheckMarkItem with the neutral Amiga-key glyph, BoolGadget, StringGadget, PropGadget, Requester and GuruMeditation; declared samples; gallery example amiga-workbench-screen and conformance case amiga-screen; placed after win2 in the Retro group | [Packs](../narrative/architecture/packs.md), [Conformance corpus](../narrative/conformance.md), [Testing](../narrative/testing.md) |
