---
id: R-PACK-002.CR-7
target: R-PACK-002
kind: correction
version: 0.26.13
date: 2026-12-15
issue: "#193"
summary: "as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform"
from: f2714df398a3
to: 02d1a33f994a
---

## Clauses

@ C1 edit
~ The pack registry MUST read these `pack.json` keys, all optional except as stated: `id` (default: the directory name), `name` (default: the id), `framework`, `version`, `extends`, `modules`, `device`, `chrome`, `tokens`, `elements`, `modifiers`, `fonts`, `sizes`, `icons`, `hidden` (R-PACK-010), `attrs` (R-PACK-011), `glyphs` and `period` (R-PACK-031), `trademarks` (R-PACK-008.C11), `darkForms` and `formVariants` (R-DEV-011.C12, C13), `idioms`, `idiom`, `formIdioms`, `variantNames` and `windowToolbar` (C12 to [-C14);-]{+C14), `platforms` (R-PACK-047.C1);+} other keys MUST be ignored.

## Files

(none)
