---
id: R-PACK-019.CR-9
target: R-PACK-019
kind: editorial
version: 0.23.1
date: 2026-12-14
issue: 152
summary: "test cases name the retro-pack test files split by pack: test_retro_<pack>.py, retro-<pack>.spec.mjs, retro_helpers.py (#152)"
from: af0a67b01f1f
to: 25b6e7b74d1f
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -9,3 +9,3 @@
 
-1. `python/tests/test_retro_packs.py` (one test class per pack): `amiga`'s `pack.json` has the
+1. `python/tests/test_retro_amiga.py` (`AmigaPackTests`): `amiga`'s `pack.json` has the
    `framework`, `version` and import modules of C1, the default device, size and chrome of C2, the
@@ -17,3 +17,3 @@
    its group at the place C1 names (R-PACK-008.TC-1 step 6) (C1, C9).
-3. `typescript/tests/browser/retro-packs.spec.mjs` renders the pack's gallery example and its element
+3. `typescript/tests/browser/retro-amiga.spec.mjs` renders the pack's gallery example and its element
    samples and asserts, through computed styles and element geometry: the Workbench screen's background is `rgb(0, 85, 170)`; the screen title bar is white with blue text; the active
@@ -26,3 +26,3 @@
    and renders in the Examples tab without a diagnostic (C9).
-6. `python/tests/test_retro_packs.py` (`AmigaPackTests`): the pack's own examples are, in index order,
+6. `python/tests/test_retro_amiga.py` (`AmigaPackTests`): the pack's own examples are, in index order,
    `amiga-desktop`, `amiga-running`, `amiga-paint` and `amiga-basic`, each with `packs: ["amiga"]`, device
@@ -34,3 +34,3 @@
    (C4, C9, C11).
-7. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-1: amiga shows the desktop, applications running, a
+7. `typescript/tests/browser/retro-amiga.spec.mjs` (test "TC-1: amiga shows the desktop, applications running, a
    paint program and a BASIC interpreter …"): each of the four examples fills the 640 × 512 screen, blue under
--- a/TC-2.md
+++ b/TC-2.md
@@ -8,3 +8,3 @@
 
-1. `python/tests/test_retro_packs.py` (`AmigaPackTests`): the window-part tokens of C3 with the title and menu items
+1. `python/tests/test_retro_amiga.py` (`AmigaPackTests`): the window-part tokens of C3 with the title and menu items
    `#0055aa` and the highlight `#ff8800` on `#000000`, in both appearances; `test_period`: the palette is the four
@@ -24,3 +24,3 @@
    pending (C3, C5, C6, C11, C12, C13).
-2. `typescript/tests/browser/retro-packs.spec.mjs` (test "TC-2: amiga …"), light and dark: both desktops are the
+2. `typescript/tests/browser/retro-amiga.spec.mjs` (test "TC-2: amiga …"), light and dark: both desktops are the
    whole 640 × 512 screen; every icon draws a shown `amiga:` glyph at least 32 points wide, the disks, RAM disk,
```
