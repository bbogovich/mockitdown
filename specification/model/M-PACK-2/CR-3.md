---
id: M-PACK-2.CR-3
target: M-PACK-2
kind: correction
version: 0.26.13
date: 2026-12-15
issue: "#193"
summary: "as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform"
from: f22cbb851d20
to: 6f4de78512d0
---

## Clauses

@ F9 insert after F8
+ platforms: list — the platforms it is available on, all when empty; read only by what presents the pack (R-PACK-047.C2, C3)
@ F10 insert after F9
+ variant_platforms: dict — variant → the platforms it is available on, for those not on all the element is (`variantPlatforms`)

## Files

(none)
