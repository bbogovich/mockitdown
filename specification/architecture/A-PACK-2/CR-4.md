---
id: A-PACK-2.CR-4
target: A-PACK-2
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 5d80d7575f60
to: c72571b574d8
---

## Clauses

@ P1 edit
~ provides: one directory per shipped pack (R-PACK-008, R-PACK-019 to [-R-PACK-039),-]{+R-PACK-046),+} each with `pack.json` and `pack.css` (`mockitdown/packs/<id>/`), the `pack.css` copies resolved from the stylesheet partials they include (R-PACK-018)

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -4,2 +4,2 @@
 
-**As built (audit 2026-12-14).** The directory holds 54 packs, 51 listed and 3 hidden (`hologram`, `lcars`, `phosphor`) (R-PACK-010); the packs of #140 to #151, R-PACK-033 to R-PACK-039, are among them. `pack.css` copies resolve partials, among them `own-palette.css` (R-PACK-018).
+**As built (audit 2026-12-15).** The directory holds 61 packs, 58 listed and 3 hidden (`hologram`, `lcars`, `phosphor`) (R-PACK-010); the packs of #140 to #151 (R-PACK-033 to R-PACK-039) and of #171 to #182 (R-PACK-040 to R-PACK-046: `appkit-classic`, `catalyst`, `fluent-web`, `ionic`, `chakra`, `mantine`, `flutter`) are among them. The largest element list is `flutter`'s, 322. The pack ids are listed once, in `python/tools/pack_groups.py` (R-PACK-008.C9), from which the menus of the Reference and the tests that owe a pack its period, examples and place are derived. `pack.css` copies resolve partials, among them `own-palette.css` (R-PACK-018).
```
