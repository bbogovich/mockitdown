---
id: R-CLI-006.CR-3
target: R-CLI-006
kind: correction
version: 0.26.13
date: 2026-12-15
issue: "#193"
summary: "as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform"
from: 24fd2e493b9f
to: 8e7befcba48c
---

## Clauses

@ C1 edit
~ `mockitdown packs` MUST list every known pack except the hidden ones (R-PACK-010.C1), one line each with its id, name, element count and import [-modules;-]{+modules, and the ids of its platforms when it has any (R-PACK-047.C5);+} with `--json`, an array of objects with `id`, `name`, `framework`, `version`, `modules`, `device`, `elements` (count), `own_elements` [-(names) and-]{+(names),+} `devices` (the device forms the pack offers, [-R-DEV-011.C11).-]{+R-DEV-011.C11) and `platforms` (`id`, `name`, `group` and `devices` of each, empty for none).+}

## Files

(none)
