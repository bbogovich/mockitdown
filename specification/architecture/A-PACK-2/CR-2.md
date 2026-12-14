---
id: A-PACK-2.CR-2
target: A-PACK-2
kind: clarification
version: 0.24.6
date: 2026-12-14
summary: "as built (audit 2026-12-14): packs up to R-PACK-039"
from: ea4a154de6c9
to: 4ef57f0973eb
---

## Clauses

@ P1 edit
~ provides: one directory per shipped pack (R-PACK-008, R-PACK-019 to [-R-PACK-029),-]{+R-PACK-039),+} each with `pack.json` and `pack.css` (`mockitdown/packs/<id>/`), the `pack.css` copies resolved from the stylesheet partials they include (R-PACK-018)

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -3 +3,3 @@
 **At 0.11.0 (SRC-18#answers, question 1).** P1 no longer lists the first eight packs only: it provides every shipped pack.
+
+**As built (audit 2026-12-14).** The directory holds 54 packs, 50 listed and 4 hidden (R-PACK-010); the packs of #140 to #151, R-PACK-033 to R-PACK-039, are among them. `pack.css` copies resolve partials, among them `own-palette.css` (R-PACK-018).
```
