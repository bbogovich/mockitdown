---
requirement: R-PACK-055
title: Xerox GlobalView pack
status: implemented
version: 0.31.2
date: 2026-12-21
issue: 258
---

# R-PACK-055 — Xerox GlobalView pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.31.2 | 2026-12-21 | implemented | #258 | On purple a DesktopIcon's name is white and its border yellow, as the Outbasket in Toastytech's screenshot and its property sheet (Name Color white, Outline Color yellow); #a000a0 kept; samples for Desktop, IconColumn, FolderEntry, MenuCommand, Heading and Paragraph, so every element has a Reference sample; the pack page records the Outbasket decision and the trademark check of 2026-12-21; tests in test_retro_globalview.py and retro-globalview.spec.mjs | [Packs: the later retro packs](../narrative/architecture/packs-retro-later.md), [Testing](../narrative/testing.md) |
| 0.31.2 | 2026-12-20 | implemented | #255 | The globalview pack, Xerox GlobalView 2.1 for Microsoft Windows (1996: Xerox's What's New 613P01222, Release Notes 613P01232 and Installation Guide 613P01192, each January 1996): pack.json with modules GlobalView, ViewPoint, label Xerox GlobalView 2.1 (1996), in Retro after cde and before os2; 800 x 600 desktop window, 1024 x 768 wide and tablet, 1024 x 768 screen and phone (GVWIN.INI's workspace) with chrome none; colours measured in Toastytech's screenshots (violet workspace #d000d0, white and black, ten icon colours), black, white and the greys turned round in dark with the violet and the colours kept; 24 elements and 27 glyphs of its own (Workspace, MessageArea, FreeDiskPages, HelpFolder, DesktopIcon, IconColumn; Window, WindowCommand, PopUpMenu, MenuCommand, FolderList, FolderEntry, ScrollBar, DocumentPage; PropertySheet, OptionSheet, PropertyField, TextBox, ChoiceButtons, ChoiceButton, ColorChoice), a box in each corner and the commands in the header, font stand-in, colour period with text icons; shared toasts, segmented controls and search fields after R-PACK-031.C5; notice from Xerox's website terms (XRX Brandco LLC), no logo; no partial (six short rules the same as xerox-star's, xerox-star unchanged); examples globalview-desktop, globalview-running, globalview-mail; pack page with sizes, colours, sources and where they differ, Reference page, globalview-screen and pack-globalview cases (975); History timeline row and the section ViewPoint and GlobalView on the research page; test_retro_globalview.py, retro-globalview.spec.mjs and the globalview line of period.spec.mjs (TC-1); TC-M1 by hand | [Packs: the later retro packs](../narrative/architecture/packs-retro-later.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
