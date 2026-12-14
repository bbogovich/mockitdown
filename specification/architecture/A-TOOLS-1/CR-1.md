---
id: A-TOOLS-1.CR-1
target: A-TOOLS-1
kind: revision
version: 0.25.3
date: 2026-12-14
issue: 165
summary: "as built (#165): pack_groups.py lists every pack once"
from: 0abbfc7bd9ab
to: b535ad790030
---

## Clauses

@ P5 insert after P4
+ provides: `pack_groups.py`, a module the tools and the tests import and nothing runs, where each listed pack is named once, at its place in its group (`RETRO`, `DESKTOP`, `WEB`, `MOBILE`, `WIREFRAME`), in `DESKTOP` and `MOBILE` with what it imitates (a toolkit, a modern system or a period system); from the groups it derives `KITS`, `MODERN`, `PERIOD`, `SYSTEM_PACKS` and `LISTED`, which `gen_reference.py` orders the menus by and the pack tests check

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -1 +1,3 @@
 The tools keep what is generated in step with what is written by hand: the package copy of `shared/`, the reference pages, the conformance corpus, the role catalogue fixture, the SLDS icon partial and the own colours of two packs. `gen_conformance.py` was split into the runner and a package of case modules by topic (#153), and the retro packs' tests into one file per pack over `retro_helpers.py` (#152); neither changed what is produced or verified. The tests of the pack colours and of the retro packs are the test cases of R-PACK-031 and R-PACK-034 to R-PACK-039.
+
+The ordered lists of packs stood in four test files and `gen_reference.py` until #165; a new pack is now listed in `pack_groups.py` alone. The trademark sets of `test_pack_registry.py` stay beside their test, so that each logo is reviewed by hand.
```
