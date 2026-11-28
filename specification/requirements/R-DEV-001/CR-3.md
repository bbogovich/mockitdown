---
id: R-DEV-001.CR-3
target: R-DEV-001
kind: correction
version: 0.17.1
date: 2026-11-28
issue: 105
summary: "as built (#105): TC-2 is a test in devices.spec.mjs, adds base phone and the measured failures; prose says how packs draw the border outside"
from: 0f29a5328ef4
to: 69f6bbc112a1
---

## Clauses

(none)

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,3 +6,3 @@
 
-`typescript/tests/browser/devices.spec.mjs` (new): for every shipped pack (hidden packs included) and
+`typescript/tests/browser/devices.spec.mjs`, test "R-DEV-001 TC-2": for every shipped pack (hidden packs included) and
 every device form its `chrome` map draws as `none`, render `Text("x")` on that device and assert the
@@ -11,3 +11,6 @@
 880 × 660, `lisa` desktop 720 × 364, `mac-classic` desktop 512 × 342, `nextstep` screen 1120 × 832,
-`macos9` screen 800 × 600, `aqua` screen 1024 × 768, `gtk` phone 360 × 760 and `gsos` screen 640 × 400.
-It fails before the fix for every pack but `gsos` (C4).
+`macos9` screen 800 × 600, `aqua` screen 1024 × 768, `gtk` phone 360 × 760, `gsos` screen 640 × 400 and `base` phone 393 × 852; the test also checks
+that this table agrees with the packs' `sizes`.
+Before the fix (#105) it failed for 70 frames (all but `gsos` `screen`): 2 points short
+each way where the base 1-point border applied, 12 for `amiga` and `gsos` `phone`, 20 for `phosphor`,
+24 for `nls`, 6 for the `lisa` dialog (C4).
--- a/prose.md
+++ b/prose.md
@@ -6 +6,5 @@
 the frame's content keeps every point of it; the bezel is drawn outside, as `gsos` does (R-PACK-021.C14).
+The `base` pack draws every chrome-`none` frame's border as a 1-point outline, and a pack with a bezel
+(`amiga`, `gsos`, `nls`, `macos9`, `nextstep`, the Mac partial of `lisa` and `mac-classic`, and the
+easter eggs) draws it as a wider outline with its box-shadow spread by the same width, so a phone
+frame of any pack also measures exactly its device size.
```
