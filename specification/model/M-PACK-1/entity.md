---
id: M-PACK-1
title: Pack
status: active
version: 0.26.16
rev: 5
page: MODEL.1
slot: entities
order: 6
level: entity
hash: 96db7da7413f
refs: [M-PACK-2, R-DEV-011, R-PACK-002, R-PACK-008, R-PACK-010, R-PACK-011, R-PACK-031, R-PACK-047]
---

F1: id: str · key — the identifier used in fences and directories
F2: name: str — display name
F3: framework: str — the imitated framework
F4: version: str — the framework version followed
F5: parent: Pack · optional — the extended pack
F6: modules: list — names accepted by `import <Module>`
F7: device: str — default device form
F8: chrome: dict — device form → chrome kind
F9: tokens: dict — `light`/`dark` → token name → CSS value (merged with ancestors)
F10: elements: dict — element name → definition (merged with ancestors)
F11: modifiers: dict — modifier name → attribute mapping (merged)
F12: fonts: dict — font alias → canonical style (own only; looked up through the lineage)
F13: sizes: dict — device form → (width, height) (merged)
F14: icons: dict — icon name → glyph name (merged)
F15: own_elements: list — element names defined by this pack itself
F16: attrs: dict — argument label → the attribute it stands for, applied to every element's labelled arguments (merged; R-PACK-011)
F17: glyphs: dict — icon name → SVG markup in a 16 × 16 box, the pack's own icons (merged; R-PACK-031)
F18: period: dict · optional — the period rules of an operating-system pack, the pack's own or its parent's (R-PACK-031.C1)
F19: trademarks: str — the trademark notice, the pack's own or its parent's, empty for none (R-PACK-008.C11)
F20: hidden: bool — true for a pack left out of listings, not inherited (R-PACK-010)
F21: dark_forms: list — device forms drawn dark in both appearances, the parent's when the pack names none (`darkForms`, R-DEV-011.C12)
F22: form_variants: dict — device form → element → variant as written → variant drawn, merged per form (`formVariants`, R-DEV-011.C13)
F23: variant_names: dict — element → variant as written → variant drawn, a child's entry replacing its parent's (`variantNames`, R-PACK-002.C13)
F24: idioms: dict — idiom → the device form a screen in it is drawn as; idiom: str — the default idiom; form_idioms: dict — device form → the idiom drawn there; all three inherited (R-PACK-002.C12)
F25: window_toolbar: str — the element that, first in a screen, gives the macOS title bar its toolbar row, inherited (R-PACK-002.C14)
F26: platforms: list — the platforms the pack is presented for, the default first: id, name, group, devices (the default first) and the inherited elements left out (`omits`), what the pack imitates on it (`version`, empty for the pack's own), the samples of its own for elements that need one (`samples`, element → source; read by the Reference's generator, in the Python package's registry alone), and whether the gallery offers the shared examples on it (`shared_examples`, true unless `sharedExamples` is false); not inherited (R-PACK-047.C1, C2)
R1: parent: → M-PACK-1 (0..1) — inheritance
R2: elements: → M-PACK-2 (0..*) — element definitions
I1: The lineage MUST be acyclic and end at a pack with no parent.
