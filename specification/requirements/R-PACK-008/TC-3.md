---
id: TC-3
title: Trademark notices
verifies: [C11]
---

1. `python/tests/test_pack_registry.py`: every pack whose `pack.css` or `pack.json` draws a logo
   (an element or icon whose name says `logo`, `AppleMenu`, `StartButton`, `StartOrb` or the Amiga key)
   declares a non-empty `trademarks` string naming an owner (C11).
2. `typescript/tests/browser/gallery-*.spec.mjs` (R-WEB-004.TC-12): the gallery shows the notice in the
   pack's facts for `mac-classic` and `winxp`, and no notice for `base` (C11).
3. The example-site build: the page of each pack with a notice ends with it (C11).
