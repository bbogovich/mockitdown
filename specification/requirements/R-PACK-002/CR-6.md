---
id: R-PACK-002.CR-6
target: R-PACK-002
kind: revision
version: 0.25.18
date: 2026-12-15
issue: 176
summary: "as built (#176): C1 and C12 the key formIdioms, an idiom drawn at the device's own form (null); TC-1 names its test"
from: 2e6092dc14f5
to: f2714df398a3
---

## Clauses

@ C1 edit
~ The pack registry MUST read these `pack.json` keys, all optional except as stated: `id` (default: the directory name), `name` (default: the id), `framework`, `version`, `extends`, `modules`, `device`, `chrome`, `tokens`, `elements`, `modifiers`, `fonts`, `sizes`, `icons`, `hidden` (R-PACK-010), `attrs` (R-PACK-011), `glyphs` and `period` (R-PACK-031), `trademarks` (R-PACK-008.C11), `darkForms` and `formVariants` (R-DEV-011.C12, C13), `idioms`, `idiom`, {+`formIdioms`, +}`variantNames` and `windowToolbar` (C12 to C14); other keys MUST be ignored.
@ C12 edit
~ `idioms` MUST map an idiom to the device form a screen in it is drawn as, inside the device's own frame, size and [-chrome,-]{+chrome+} [-and-]{+(`null`: the device's own form),+} `idiom` MUST name the default [-one;-]{+one and `formIdioms` MUST map a device form to the idiom it defaults to instead;+} the screen MUST be drawn in the idiom its root view's `idiom` attribute names (set by a pack modifier), the frame's `data-device` naming the form drawn and `data-idiom` the idiom; [-both-]{+all three+} MUST be [-inherited.-]{+inherited, a child's `formIdioms` adding to its parent's.+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -18,2 +18,5 @@
 the `windowToolbar` element (C14). Catalyst's own use: `python/tests/test_catalyst.py`.
+`PackJsonKeyTests.test_form_idioms`: an idiom mapped to `null` draws at the device's own form, `formIdioms` chooses
+the idiom per form and is inherited and extended, and the root's modifier still overrides it (C12). Ionic's own use:
+`python/tests/test_ionic.py`.
 `TrademarkTests.test_the_key_is_read_and_inherited` (and `typescript/tests/unit/packs.test.ts`, "the trademarks
```
