---
id: R-PACK-002
title: pack.json keys
status: active
version: 0.26.13
rev: 7
page: PACK.1
slot: reqs
order: 2
source: [SRC-3]
realizes: [F-3]
constrained_by: [A-PACK-1, M-PACK-1]
decisions: [ADR-4]
reverse_engineered: true
hash: 02d1a33f994a
refs: [R-DEV-006, R-DEV-010, R-DEV-011, R-EVAL-009, R-PACK-004, R-PACK-008, R-PACK-010, R-PACK-011, R-PACK-031, R-PACK-047]
pins: [specification@0.26.25]
---

C1: The pack registry MUST read these `pack.json` keys, all optional except as stated: `id` (default: the directory name), `name` (default: the id), `framework`, `version`, `extends`, `modules`, `device`, `chrome`, `tokens`, `elements`, `modifiers`, `fonts`, `sizes`, `icons`, `hidden` (R-PACK-010), `attrs` (R-PACK-011), `glyphs` and `period` (R-PACK-031), `trademarks` (R-PACK-008.C11), `darkForms` and `formVariants` (R-DEV-011.C12, C13), `idioms`, `idiom`, `formIdioms`, `variantNames` and `windowToolbar` (C12 to C14), `platforms` (R-PACK-047.C1); other keys MUST be ignored.
C11: A pack that declares no `trademarks` notice MUST take its parent's, and a root pack without one MUST have none.
C2: `modules` MUST be a list of module names that `import <Module>` accepts to select the pack.
C3: `device` MUST be the pack's default device form (default: the parent's, and `desktop` for a root pack).
C4: `chrome` MUST map device forms to chrome kinds (R-DEV-006); a form not listed MUST mean `none`.
C5: `tokens` MUST hold `light` and `dark` objects mapping token names to CSS values.
C6: `elements` MUST map element names to element definitions (R-PACK-004).
C7: `modifiers` MUST map modifier names to `{ "attr": <attribute>, "value": <optional fixed value> }` (R-EVAL-009.C2).
C8: `fonts` MUST map font style names written in the source (`.font(.h4)`) to canonical font styles.
C9: `sizes` MUST map device forms to `[width, height]` in logical points, overriding the default device sizes; `null` MUST drop a form the parent offers as its own.
C10: `icons` MUST map icon names to built-in glyph names, consulted before the global icon aliases.
C12: `idioms` MUST map an idiom to the device form a screen in it is drawn as, inside the device's own frame, size and chrome (`null`: the device's own form), `idiom` MUST name the default one and `formIdioms` MUST map a device form to the idiom it defaults to instead; the screen MUST be drawn in the idiom its root view's `idiom` attribute names (set by a pack modifier), the frame's `data-device` naming the form drawn and `data-idiom` the idiom; all three MUST be inherited, a child's `formIdioms` adding to its parent's.
C13: `variantNames` MUST map an element name to `{written variant: drawn variant}`, renaming the element's variant before it is drawn; a child's entry for an element MUST replace the parent's entry for it.
C14: `windowToolbar` MUST name an element with which the macOS title bar unifies with the root's toolbar row only when the screen's first view is that element, the title bar consuming it; a screen of such a pack that does not begin with it MUST get no toolbar row in its title bar, while a pack without `windowToolbar` lets the root decide (R-DEV-010.C2); it MUST be inherited.
V1: A minimal `{"id": "acme", "extends": "mui"}` loads with the Material UI pack's elements, tokens, modifiers, chrome and sizes.
