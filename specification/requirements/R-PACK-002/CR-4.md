---
id: R-PACK-002.CR-4
target: R-PACK-002
kind: correction
version: 0.25.10
date: 2026-12-14
issue: "#168"
summary: "as built (#168): the watch form — the title under the time (C2), the examples' ids with the swiftui- prefix (C10), the places of C11 named, darkForms (C12), formVariants and the labelled wheel (C13), .verticalPage (C14); R-PACK-002 reads darkForms and formVariants; packs --json gives devices; TC-1 and TC-2 name the watch's tests"
from: 5fed905a3f2a
to: b4dd25897f6d
---

## Clauses

@ C1 edit
~ The pack registry MUST read these `pack.json` keys, all optional except as stated: `id` (default: the directory name), `name` (default: the id), `framework`, `version`, `extends`, `modules`, `device`, `chrome`, `tokens`, `elements`, `modifiers`, `fonts`, `sizes`, `icons`, `hidden` (R-PACK-010), `attrs` (R-PACK-011), `glyphs` and `period` (R-PACK-031), `trademarks` [-(R-PACK-008.C11);-]{+(R-PACK-008.C11), `darkForms` and `formVariants` (R-DEV-011.C12, C13);+} other keys MUST be ignored.

## Files

(none)
