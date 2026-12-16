---
id: R-PACK-047.CR-4
target: R-PACK-047
kind: correction
version: 0.26.17
date: 2026-12-16
issue: "#198"
summary: "as built (#198): the designer offers a pack once per platform; what a choice writes, and what it narrows"
from: 74d362ffadca
to: 60a6ad78987e
---

## Clauses

@ C11 insert after C10
+ A choice of C9 MUST be one undo step that writes `pack` and `device` to the mockup's own options and no `platform`, except where the pack and the device would mean another platform, when it MUST write `platform` too; a mockup's platform MUST be read from its options and code (its `platform` where that has the mockup's device, else the platform that has the device, else its `platform`, else the pack's default one), so that a mockup saved without `platform` is shown on its platform and saved unchanged.
@ C12 insert after C11
+ Choosing a pack without platforms, or any pack by its id alone, MUST set `pack` and remove from the mockup's own options a `platform` the pack does not name, a `device` other than `fit` the pack has no form for, and the `device` that is the default of the platform left.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: The gallery and the designer, automated
-verifies: [C7, C8, C9]
+verifies: [C7, C8, C9, C11, C12]
 ---
@@ -16 +16,9 @@
 address, reload and Back; the menu of a narrow window). Every entry without a diagnostic: `gallery-packs.spec.mjs`.
+
+Step 3 (#198): `typescript/tests/unit/designer-platforms.test.ts` (the choices in the groups of `index.json`; what a
+choice writes and removes, and its undo; `platform` written only where pack and device would mean another platform; a
+`swiftui` mockup with `device="desktop"` counted as macOS and saved as it was; the elements of the gallery, of Wrap and
+of Convert; the device of a new mockup) and `typescript/tests/browser/designer-platforms.spec.mjs` (in the designer:
+SwiftUI for macOS chosen in the Mockup tab, the gallery's Mac elements drawn with `platform`, undo; the label and the
+keyboard; an element the platform lacks kept, and added by name; a Blank mockup on the active one's platform; the flat
+list without the index; the toolbar's pack on one line in a narrow window).
--- a/prose.md
+++ b/prose.md
@@ -11 +11,19 @@
 if the pack's default changes; links without it keep working. The entry's facts are the platform's, not the pack's.
+
+As built (#198): the designer. Its one place to choose a pack is the inspector's Mockup tab (R-TOOL-007.C10). The pack is
+shown in the toolbar (R-TOOL-003.C10), and it decides what the gallery of elements lists (R-TOOL-004), what Wrap and
+Convert suggest (R-EDIT-009.C13) and what a new mockup starts with (R-TOOL-015.C6); all of them read the platform alike.
+
+| Chosen | The mockup's own options afterwards |
+|---|---|
+| SwiftUI for macOS | `pack: swiftui`, `device: desktop` |
+| SwiftUI for iOS and iPadOS | `pack: swiftui`, `device: phone` |
+| MUI after SwiftUI for macOS | `pack: mui`; the `device: desktop` that came with macOS goes |
+
+The device already says the platform, so `platform` is not written beside it: a second source of the same fact could
+disagree with the first when only the device is changed. It is written only for a pack where two platforms share
+a device. `fit` says no platform, so a mockup with `device: fit` and no `platform` counts as the pack's default one, as it
+is drawn: choosing `fit` after macOS shows SwiftUI for iOS and iPadOS.
+
+The platform narrows only what is offered. An element it lacks, already in the mockup, pasted, typed or added by name,
+renders and is edited as before (C3). The choices of a variant and of a device are not narrowed either.
```
