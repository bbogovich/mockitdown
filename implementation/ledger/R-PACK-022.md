---
requirement: R-PACK-022
title: Atari ST GEM pack
status: implemented
version: 0.31.6
date: 2026-12-21
issue: 251
---

# R-PACK-022 — Atari ST GEM pack

<!-- written by `vio-docs ledger record`; never edit -->

| Version | Date | Status | Issue | Change in the code | Pages |
|---|---|---|---|---|---|
| 0.31.6 | 2026-12-21 | implemented | #251 | C7 as built: Alert's params are ["title"], so Alert("Weather", message: …) shows the title as the first line beside the icon and the message under it (the first argument used to replace the message); the alert's header left-aligned in the grid's text column; test_retro_gem.py and retro-gem.spec.mjs | [Packs: the later retro packs](../narrative/architecture/packs-retro-later.md), [Testing](../narrative/testing.md) |
| 0.26.22 | 2026-12-16 | implemented | #200 | the pack shows the compact variant of admin-console (#200) | [Packs](../narrative/architecture/packs.md), [The pack gallery](../narrative/architecture/gallery.md) |
| 0.12.12 | 2026-11-29 | implemented | #67 | the gem pack: GEM Desktop of TOS 1.04 in medium resolution (640 x 400 points, 1 x 2 pixels), four-colour light and black-and-white dark tokens, 20 elements over existing roles, ten 32 x 32 bitmap glyphs drawn 64 points tall (drawers, trash, folder, program, document, alert icons, check, the Atari logo), mover, close, full and size boxes, scroll bars, menus with dithered disabled items, dialogs, the item selector, the Control Panel, Desktop Info; period with no shared example omitted; examples gem-desktop (gem-screen), gem-running (1st Word Plus style with the Control Panel), gem-basic (GFA BASIC 3 style); example-site page retro/gem.md; tests IT-75, IT-77, IT-78 | [Packs](../narrative/architecture/packs.md), [Testing](../narrative/testing.md) |
