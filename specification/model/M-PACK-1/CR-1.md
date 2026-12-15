---
id: M-PACK-1.CR-1
target: M-PACK-1
kind: clarification
version: 0.26.7
date: 2026-12-15
issue: "#199"
summary: "audit (#199): test cases backfilled for clauses the suites already verify; as built: pack counts, M-PACK-1 fields, gallery element count"
from: 5d492c0eeec9
to: 2fb21e41e1c2
---

## Clauses

@ F16 insert after F15
+ attrs: dict — argument label → the attribute it stands for, applied to every element's labelled arguments (merged; R-PACK-011)
@ F17 insert after F16
+ glyphs: dict — icon name → SVG markup in a 16 × 16 box, the pack's own icons (merged; R-PACK-031)
@ F18 insert after F17
+ period: dict · optional — the period rules of an operating-system pack, the pack's own or its parent's (R-PACK-031.C1)
@ F19 insert after F18
+ trademarks: str — the trademark notice, the pack's own or its parent's, empty for none (R-PACK-008.C11)
@ F20 insert after F19
+ hidden: bool — true for a pack left out of listings, not inherited (R-PACK-010)
@ F21 insert after F20
+ dark_forms: list — device forms drawn dark in both appearances, the parent's when the pack names none (`darkForms`, R-DEV-011.C12)
@ F22 insert after F21
+ form_variants: dict — device form → element → variant as written → variant drawn, merged per form (`formVariants`, R-DEV-011.C13)
@ F23 insert after F22
+ variant_names: dict — element → variant as written → variant drawn, a child's entry replacing its parent's (`variantNames`, R-PACK-002.C13)
@ F24 insert after F23
+ idioms: dict — idiom → the device form a screen in it is drawn as; idiom: str — the default idiom; form_idioms: dict — device form → the idiom drawn there; all three inherited (R-PACK-002.C12)
@ F25 insert after F24
+ window_toolbar: str — the element that, first in a screen, gives the macOS title bar its toolbar row, inherited (R-PACK-002.C14)

## Files

(none)
