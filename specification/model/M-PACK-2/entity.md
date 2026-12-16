---
id: M-PACK-2
title: ElementDef
status: active
version: 0.26.13
rev: 3
page: MODEL.1
slot: entities
order: 7
level: entity
hash: 6f4de78512d0
refs: [R-PACK-016, R-PACK-017, R-PACK-047]
---

F1: name: str · key — the element name
F2: role: str — the render role
F3: params: list — attribute names of positional arguments, in order
F4: defaults: dict — attribute values applied before the call's arguments
F5: variants: list — documented values of `variant`
F6: doc: str — one line of usage
F7: rules: dict · optional — `{accepts, widens}`, narrowing its role's rule for this element, widened only by the roles `widens` lists (R-PACK-016.C5)
F8: types: dict · optional — parameter name → type, adding to or overriding its role's `params` (R-PACK-017.C3)
F9: platforms: list — the platforms it is available on, all when empty; read only by what presents the pack (R-PACK-047.C2, C3)
F10: variant_platforms: dict — variant → the platforms it is available on, for those not on all the element is (`variantPlatforms`)
I1: The role MUST be one of the renderer's roles.
