---
id: TC-2
title: Retro and handheld system examples
verifies: [C10]
---

Automated, grown by each pack issue of C8 and by the `gsos` examples issue:

1. `python/tests/test_retro_packs.py` (`SystemExamplesTests`): for `gsos` and every built pack of C8,
   `shared/patterns/index.json` has at least three entries whose `packs` name the pack — one whose id ends
   in `-desktop` and at least two application mimics — each file exists, imports no module other than the
   pack's, and renders without an error diagnostic (C10).
2. The gallery's every-pack test (R-WEB-004.TC-1) renders them for the pack (C10).

Manual: the pack's issue compares the examples side by side with the reference screenshots its own
requirement's TC-M1 names (C10).
