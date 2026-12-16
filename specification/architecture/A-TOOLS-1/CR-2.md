---
id: A-TOOLS-1.CR-2
target: A-TOOLS-1
kind: correction
version: 0.26.10
date: 2026-12-15
issue: "#207"
summary: "as built (#207): the five icon generators share python/tools/icon_partial.py"
from: b535ad790030
to: 3a0514d8b1a5
---

## Clauses

@ P1 edit
~ provides: the Python scripts of `python/tools/`, each run from `python/` and each, but `snapshot.py` and `gen_catalogue.py`, with a `--check` that exits 1 when what it writes is out of date: `sync_shared.py` (the package copy of `shared/`, R-REPO-002, R-PACK-018), `gen_reference.py` (the reference pages and `shared/reference/*.json`, R-PACK-012), `gen_conformance.py` (the conformance corpus, R-REPO-004), `gen_role_catalogue.py` (the role catalogue fixture), `gen_slds_icons.py` (the `slds-icons.css` partial, R-PACK-034.C7), {+`gen_fluent_web_icons.py`, `gen_ionic_icons.py`, `gen_lucide_icons.py` and `gen_tabler_icons.py` (the icon partials of their packs), +}`pack_colours.py` (the colours of the packs whose colours are their own, R-PACK-034.C3, R-PACK-035.C3), `gen_catalogue.py` (the pack tables of the specification's catalogue page) and `snapshot.py` (a screenshot of a mockup in headless Chrome, not part of the package)
@ P6 insert after P5
+ provides: `icon_partial.py`, a module the five icon generators import and nothing runs, which holds what they share: `data_uri`, the check of each file against the SHA-256 of `SOURCES.json`, the partial's header and rules, the copy of an unpacked package (`--import`) and the `--check` / write command line; each generator keeps its package record, attribution, name tables and the file naming of a drawing

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -1,3 +1,5 @@
-The tools keep what is generated in step with what is written by hand: the package copy of `shared/`, the reference pages, the conformance corpus, the role catalogue fixture, the SLDS icon partial and the own colours of two packs. `gen_conformance.py` was split into the runner and a package of case modules by topic (#153), and the retro packs' tests into one file per pack over `retro_helpers.py` (#152); neither changed what is produced or verified. The tests of the pack colours and of the retro packs are the test cases of R-PACK-031 and R-PACK-034 to R-PACK-039.
+The tools keep what is generated in step with what is written by hand: the package copy of `shared/`, the reference pages, the conformance corpus, the role catalogue fixture, the icon partials of the SLDS, fluent-web, ionic, chakra and mantine packs and the own colours of two packs. `gen_conformance.py` was split into the runner and a package of case modules by topic (#153), and the retro packs' tests into one file per pack over `retro_helpers.py` (#152); neither changed what is produced or verified. The tests of the pack colours and of the retro packs are the test cases of R-PACK-031 and R-PACK-034 to R-PACK-039.
 
 The ordered lists of packs stood in four test files and `gen_reference.py` until #165; a new pack is now listed in `pack_groups.py` alone. The trademark sets of `test_pack_registry.py` stay beside their test, so that each logo is reviewed by hand.
+
+The five icon generators carried copies of the same machinery until #207; it is `icon_partial.py` now, so a change to the percent-encoding of a `data:` URI or to the check is made once. The partials they write did not change by a byte.
```
