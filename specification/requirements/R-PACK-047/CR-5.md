---
id: R-PACK-047.CR-5
target: R-PACK-047
kind: correction
version: 0.26.19
date: 2026-12-16
issue: "#211"
summary: "as built (#211): a shared example that names a device the platform lacks is drawn on the platform's widest form, SwiftUI for iOS and iPadOS on an iPad"
from: 60a6ad78987e
to: 656300037861
---

## Clauses

@ C7 edit
~ The gallery's side panel MUST list one entry per platform in the platform's group, and selecting one MUST show that platform's name and devices, the elements available on it in the order of C6 with the variants available there, drawn with that `platform`, and the pack's own examples whose device is one of the platform's, then, unless its `sharedExamples` is false, the shared [-examples,-]{+examples;+} [-on-]{+a+} [-its-]{+shared+} [-default-]{+example that names a+} device [-where-]{+the+} [-it-]{+platform+} does not have {+is drawn on +}the [-one-]{+platform's+} [-they-]{+widest+} [-name.-]{+device form where the named device is wider than the platform's default one, else on that default one, the widths being those of the pack's device forms.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -12,5 +12,7 @@
 Steps 1 and 2 (#194): `typescript/tests/unit/gallery-platforms.test.ts` (the entry an address opens; each platform's
-elements in its Reference page's order, variants, samples and examples) and
+elements in its Reference page's order, variants, samples and examples; the device of a shared example the platform lacks,
+by the forms' widths, #211) and
 `typescript/tests/browser/gallery-platforms.spec.mjs` (SwiftUI for macOS in the Desktop group with Mac elements, variants
-and examples first; every platform in its group, one entry marked; the shared examples on iOS's default device; the
+and examples first; every platform in its group, one entry marked; on iOS the six desktop layouts on `tablet`, with no part
+running out sideways, and the other shared examples on `phone`, the source naming the device (#211); the
 address, reload and Back; the menu of a narrow window). Every entry without a diagnostic: `gallery-packs.spec.mjs`.
--- a/prose.md
+++ b/prose.md
@@ -29 +29,12 @@
 renders and is edited as before (C3). The choices of a variant and of a device are not narrowed either.
+
+As built (#211): a shared example on a platform without its device. The six complex layouts name `device: "desktop"`. #194
+drew them on the iPhone for iOS and iPadOS, where they were cramped and cut. The named device says how much room a layout
+needs, so a platform without it offers the most it has:
+
+| Named by the example | On SwiftUI for iOS and iPadOS | On SwiftUI for macOS |
+|---|---|---|
+| `desktop` (`mail-client`, `kanban-board`, …) | `tablet`, the widest of its forms | `desktop` |
+| none (`sign-in`, `wizard`, …) | the default device, `phone` | the default device, `desktop` |
+
+The platform does not name its wide form: the widths of the pack's forms already say it, so a new platform needs no new key.
```
