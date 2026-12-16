---
id: R-DIAG-003.CR-4
target: R-DIAG-003
kind: correction
version: 0.26.13
date: 2026-12-15
issue: "#193"
summary: "as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform"
from: 888698cbf33c
to: d617bcb7787b
---

## Clauses

@ C1 edit
~ Diagnostics MUST use these codes: `syntax` (lexing or parsing), `empty` (no views), `directive` (unknown directive), `pack` (pack selection or loading), `import` (component files), `unknown` (unknown element, view or name), `view` (an expression that is not a view), `foreach`, `recursion`, `argument` (struct arguments, and labelled arguments an element does not understand), `struct` (struct without body), `modifier` (unknown modifier, invalid class name), `value` (value evaluation), `role` (pack element with an unknown role), `icon`, `asset`, `device`, `appearance`, `chrome`, `chart` (a chart with no [-data) and-]{+data),+} `fence` (fence [-attributes).-]{+attributes) and `platform` (a platform the pack does not name, R-PACK-047.C4).+}

## Files

(none)
