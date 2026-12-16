---
id: R-TOOL-007.CR-7
target: R-TOOL-007
kind: correction
version: 0.26.17
date: 2026-12-16
issue: "#198"
summary: "as built (#198): the designer offers a pack once per platform; what a choice writes, and what it narrows"
from: ac1075a221f0
to: 16448cd26410
---

## Clauses

@ C10 edit
~ When nothing is selected, the inspector MUST show a Mockup tab that shows the active mockup's name and edits its pack, device, width, height, appearance, title, caption and Elements table option, each edit one undo step with the change kind `options` coalesced with the key `mockup:<name>:<option>`, renaming the mockup being left to the canvas [-(R-TOOL-012.C3).-]{+(R-TOOL-012.C3); the pack's choices MUST be those of R-PACK-047.C9 under their groups' headings, the hidden packs left out (R-PACK-010.C1) unless the mockup is in one, and one list sorted by name when the groups cannot be read.+}

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -14 +14,5 @@
 for `Text("Inbox")`.
+
+The pack's choices (C10, #198): `tests/unit/designer-platforms.test.ts` and `tests/browser/designer-platforms.spec.mjs`
+(IT-107): an `optgroup` per group with SwiftUI for macOS under Desktop, the field's label and the keyboard, and the list
+sorted by name when `index.json` is missing.
--- a/prose.md
+++ b/prose.md
@@ -33 +33,7 @@
 mode and reveals the span. A host composing its own tools can handle the same event.
+
+**As built (#198).** The pack is chosen by platform: the list has the groups of the pack gallery's menu, and a framework on
+several systems stands under each with the platform's name (R-PACK-047.C9). The choice's value is the pack's id, or
+`<pack>/<platform>`, which `setOption(session, "pack", …)` accepts as well; it is never written to the mockup, whose options
+get the pack and the platform's default device in one undo step (R-PACK-047.C11). Removing the field's value removes the
+pack alone.
```
