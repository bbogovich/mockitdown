---
requirement: R-PACK-054
title: OS/2 Warp 4 pack
status: implemented
version: 0.31.1
date: 2026-12-21
issue: 258
---

# R-PACK-054 — OS/2 Warp 4 pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.31.1 | 2026-12-21 | implemented | #258 | The WarpCenter's find and search glyphs stroke the magnifier in var(--mkd-ink), not #000000, so in dark it reads on the grey WarpCenter (contrast was 1.59, TC-M1 of #254); light unchanged; retro-os2.spec.mjs checks the 16 px magnifier's contrast in both appearances; long lines wrapped | [Packs: the later retro packs](../narrative/architecture/packs-retro-later.md), [Testing](../narrative/testing.md) |
| 0.31.1 | 2026-12-20 | implemented | #254 | The os2 pack, OS/2 Warp 4 with the Workplace Shell (1996: IBM's press release of 25 September 1996, 'IBM today announced the availability of OS/2 Warp 4'): pack.json with modules OS2, WorkplaceShell, PresentationManager, label OS/2 Warp 4 (1996), in Retro after cde and before openstep; 800 x 600 desktop window, 1024 x 768 wide and tablet, 640 x 480 screen and phone (GUIdebook's screenshots) with chrome none; colours measured in GUIdebook's screenshots (panel #cfcfcf, frame #828282, focused title #2800aa, unfocused #828282, selection #0000aa, desktop #0000ff to #0000aa to #000055, seven notebook tab colours), greys turned round in dark with the blues and the light text kept; 32 elements and 53 glyphs of its own (Desktop, DesktopObject, WarpCenter and its WarpButton, WindowList, WarpCenterButton, DriveMonitor, WarpCenterClock; Window, Folder, IconView, TreeView, DetailsView; Notebook, NotebookPage; the PM controls by name; OS2Window), three title buttons read as close, hide and maximise, font stand-in, colour period with text icons; notice from IBM's 2008 trademark list, no logo; no partial (no related pack); examples os2-desktop, os2-running, os2-drives; pack page with sizes, colours and sources, Reference page, os2-screen and pack-os2 cases (971); History timeline row and the section OS/2 and the Workplace Shell on the mainstream desktop page; test_retro_os2.py, retro-os2.spec.mjs and the os2 line of period.spec.mjs (TC-1); TC-M1 by hand | [Packs: the later retro packs](../narrative/architecture/packs-retro-later.md), [Testing](../narrative/testing.md), [Conformance corpus](../narrative/conformance.md) |
