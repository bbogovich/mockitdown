---
id: TC-2
title: Operating-system examples
verifies: [C10, C12]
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

Manual: the pack's issue compares the examples side by side with the reference screenshots its own
requirement's TC-M1 names (C10).
