---
requirement: R-PACK-052
title: Apple II DeskTop pack
status: implemented
version: 0.30.2
date: 2026-12-18
issue: 242
---

# R-PACK-052 — Apple II DeskTop pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.30.2 | 2026-12-18 | implemented | #242 | the rules shared with gsos moved into _partials/apple2-1bit.css; pack.css back to normal formatting, 35 rules of its own | [Packs: the later retro packs](../narrative/architecture/packs-retro-later.md) |
| 0.30.2 | 2026-12-17 | implemented | #240 | The apple2-desktop pack, Apple II DeskTop 1.1 (1986: its About box, Copyright Apple Computer Inc. 1986, Version 1.1 of November 26, 1986, and the Apple IIgs System Disk User's Guide) from MouseDesk by Version Soft (1985), on the enhanced Apple IIe and IIc: pack.json with modules AppleIIDeskTop, MouseDesk, A2Desktop, label Apple II DeskTop (1986), in Retro after news and before win2; double high resolution 560 x 192 drawn at 560 x 384, each row doubled, in every device form, chrome none; black on white, swapped in dark, no other colour; 35 elements and 15 glyphs of its own (menu bar Apple, File, View, Special, Startup, Selector with open-apple letters, disk windows with a striped active title bar, close and size boxes, the line of items and K, icon and name views, volumes down the right and the Trash at the bottom right, dialogs and alerts in the double frame, the Calculator's keys), font stand-in (a narrow sans-serif), period one bit with text icons and dithered pictures; own Apple logo glyph and the notice; examples apple2-desktop-desktop, -running, -calculator and the admin-console-compact variant, narrower three-column splits; pack page with the menus, colours and sources, Reference page, apple2-desktop-screen and pack-apple2-desktop cases (958); History timeline row and the section Apple II DeskTop and MouseDesk on the personal computers page (check_history_links.py 78 of 78); test_retro_apple2_desktop.py, retro-apple2-desktop.spec.mjs and the apple2-desktop line of period.spec.mjs (TC-1); TC-M1 done by hand | [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
