---
id: R-CLI-006.CR-2
target: R-CLI-006
kind: correction
version: 0.25.10
date: 2026-12-14
issue: "#168"
summary: "as built (#168): the watch form — the title under the time (C2), the examples' ids with the swiftui- prefix (C10), the places of C11 named, darkForms (C12), formVariants and the labelled wheel (C13), .verticalPage (C14); R-PACK-002 reads darkForms and formVariants; packs --json gives devices; TC-1 and TC-2 name the watch's tests"
from: f6558c270429
to: 24fd2e493b9f
---

## Clauses

@ C1 edit
~ `mockitdown packs` MUST list every known pack except the hidden ones (R-PACK-010.C1), one line each with its id, name, element count and import modules; with `--json`, an array of objects with `id`, `name`, `framework`, `version`, `modules`, `device`, `elements` [-(count)-]{+(count), `own_elements` (names)+} and [-`own_elements`-]{+`devices`+} [-(names).-]{+(the device forms the pack offers, R-DEV-011.C11).+}

## Files

(none)
