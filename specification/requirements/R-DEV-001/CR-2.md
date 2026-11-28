---
id: R-DEV-001.CR-2
target: R-DEV-001
kind: revision
version: 0.16.0
date: 2026-11-28
issue: "#105"
summary: "SRC-23 (#105): faithful operating-system examples — full desktop and running applications, degrading by pack period rules (ADR-25, R-PACK-031), NLS limited to the 1968 system (R-PACK-032), real logos with trademark notices (ADR-16 revised), whole-screen frames keep the device size (R-DEV-001.C4)"
from: 856fa9bae9e8
to: 0f29a5328ef4
---

## Clauses

@ meta.source
- [SRC-2, SRC-3]
+ [SRC-2, SRC-3, SRC-23]
@ C4 insert after C3
+ A frame drawn with chrome `none` MUST give its content exactly the device size of C1 and C2 (its client width and height equal the size); a bezel, border or shadow a pack draws around such a frame MUST lie outside that size (an outline or box-shadow), never inside it.

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,13 @@
+---
+id: TC-2
+title: Whole-screen frames keep the device size
+verifies: [C4]
+---
+
+`typescript/tests/browser/devices.spec.mjs` (new): for every shipped pack (hidden packs included) and
+every device form its `chrome` map draws as `none`, render `Text("x")` on that device and assert the
+frame's `clientWidth` × `clientHeight` equal the pack's size for the device (C2), or the base size (C1)
+when the pack sizes it not. Expected values by hand for `amiga` desktop 640 × 512, `nls` desktop
+880 × 660, `lisa` desktop 720 × 364, `mac-classic` desktop 512 × 342, `nextstep` screen 1120 × 832,
+`macos9` screen 800 × 600, `aqua` screen 1024 × 768, `gtk` phone 360 × 760 and `gsos` screen 640 × 400.
+It fails before the fix for every pack but `gsos` (C4).
--- a/prose.md
+++ b/prose.md
@@ -2 +2,5 @@
 iPad-class tablet, a laptop and a wide desktop window. Packs adjust them to their platform.
+
+
+**The whole screen (C4).** A retro pack's `screen` or `desktop` device is the system's resolution, so
+the frame's content keeps every point of it; the bezel is drawn outside, as `gsos` does (R-PACK-021.C14).
```
