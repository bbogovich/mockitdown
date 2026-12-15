---
id: R-PACK-002.CR-5
target: R-PACK-002
kind: revision
version: 0.25.15
date: 2026-12-14
issue: 173
summary: "as built (#173): C1 and C12 to C14 the keys idioms, idiom, variantNames and windowToolbar; C9 a size null drops the parent's form; TC-1 names their test"
from: b4dd25897f6d
to: 2e6092dc14f5
---

## Clauses

@ C1 edit
~ The pack registry MUST read these `pack.json` keys, all optional except as stated: `id` (default: the directory name), `name` (default: the id), `framework`, `version`, `extends`, `modules`, `device`, `chrome`, `tokens`, `elements`, `modifiers`, `fonts`, `sizes`, `icons`, `hidden` (R-PACK-010), `attrs` (R-PACK-011), `glyphs` and `period` (R-PACK-031), `trademarks` (R-PACK-008.C11), `darkForms` and `formVariants` (R-DEV-011.C12, [-C13);-]{+C13), `idioms`, `idiom`, `variantNames` and `windowToolbar` (C12 to C14);+} other keys MUST be ignored.
@ C9 edit
~ `sizes` MUST map device forms to `[width, height]` in logical points, overriding the default device [-sizes.-]{+sizes; `null` MUST drop a form the parent offers as its own.+}
@ C12 insert after C10
+ `idioms` MUST map an idiom to the device form a screen in it is drawn as, inside the device's own frame, size and chrome, and `idiom` MUST name the default one; the screen MUST be drawn in the idiom its root view's `idiom` attribute names (set by a pack modifier), the frame's `data-device` naming the form drawn and `data-idiom` the idiom; both MUST be inherited.
@ C13 insert after C12
+ `variantNames` MUST map an element name to `{written variant: drawn variant}`, renaming the element's variant before it is drawn; a child's entry for an element MUST replace the parent's entry for it.
@ C14 insert after C13
+ `windowToolbar` MUST name an element with which the macOS title bar unifies with the root's toolbar row only when the screen's first view is that element, the title bar consuming it; a screen of such a pack that does not begin with it MUST get no toolbar row in its title bar, while a pack without `windowToolbar` lets the root decide (R-DEV-010.C2); it MUST be inherited.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: pack.json keys
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12, C13, C14]
 ---
@@ -13,2 +13,7 @@
 sizes (V1).
+`PackJsonKeyTests.test_idioms_variant_names_and_window_toolbar`: a size `null` drops the parent's form (C9); `idioms`,
+`idiom` and `windowToolbar` are inherited, a screen is drawn in the idiom its root's modifier names (`data-idiom`,
+`data-device` the form drawn) and an unknown idiom warns and draws the default (C12); a child's `variantNames` entry
+replaces its parent's and renames the written variant (C13); the title bar unifies only when the screen begins with
+the `windowToolbar` element (C14). Catalyst's own use: `python/tests/test_catalyst.py`.
 `TrademarkTests.test_the_key_is_read_and_inherited` (and `typescript/tests/unit/packs.test.ts`, "the trademarks
```
