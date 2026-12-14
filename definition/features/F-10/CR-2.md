---
id: F-10.CR-2
target: F-10
kind: additive
version: 0.24.0
date: 2026-12-14
summary: "watchOS, visionOS and tvOS device forms of the SwiftUI pack (SRC-31): C7, AC5"
from: dc570284548a
to: 657e54940d29
---

## Clauses

@ meta.source
- [SRC-2, SRC-3, SRC-9]
+ [SRC-2, SRC-3, SRC-9, SRC-31]
@ C7 insert after AC4
+ A pack can add device forms of its own; the SwiftUI pack adds an Apple Watch, a visionOS window and an Apple TV screen, each in its platform's chrome, with the same elements drawn as that platform draws them (platters, glass and ornaments, the focused item).
@ AC5 insert after C7
+ The same SwiftUI source renders at `watch`, `vision` and `tv` in watchOS, visionOS and tvOS form, and those three are offered only for packs that define them.

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -9 +9,4 @@
 desktop mockup can show it, with one menu dropped down.
+
+**Watch, headset and television (SRC-31).** SwiftUI has one vocabulary for all of Apple's platforms, so these are device forms
+of its pack rather than packs of their own.
```
