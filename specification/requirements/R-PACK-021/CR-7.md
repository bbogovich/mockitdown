---
id: R-PACK-021.CR-7
target: R-PACK-021
kind: revision
version: 0.15.0
date: 2026-11-28
summary: "SRC-22: C12: a second Finder window, and word processor, card stack and paint program mimics"
from: 683d7bb14b64
to: 7e9c8a1ac3df
---

## Clauses

@ meta.source
- [SRC-18]
+ [SRC-18, SRC-22]
@ C12 insert after C11
+ In addition to C10's example, whose Finder desktop MUST also show a second open Finder window in list view (name, size, kind columns) over the first, the gallery MUST show these application mimics, each with `"packs": ["gsos"]`, device `screen` and chrome `none`: `gsos-word-processor` (a word-processor document window in the style of AppleWorks GS: menu bar, ruler with tab stops and a styled letter), `gsos-card-stack` (a card of a stack in the style of HyperCard IIgs: a full-screen card with fields, round-rect and icon buttons and the tools and navigation palettes) and `gsos-paint` (a paint program in the style of Deluxe Paint II: canvas, tool column and the 16-colour palette bar) (R-PACK-008.C10).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The gsos pack, automated
-verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9, C10, C11, C12]
 ---
@@ -20 +20,5 @@
    and renders in the Examples tab without a diagnostic (C10).
+6. `shared/patterns/index.json` lists `gsos-word-processor`, `gsos-card-stack` and `gsos-paint` with
+   `packs: ["gsos"]`, device `screen` and chrome `none`, each rendering without a diagnostic in the Examples
+   tab; the browser test finds two Finder windows in `gsos-finder-desktop`, the front one with a list
+   header of three columns; R-PACK-008.TC-2 passes for `gsos` (C12).
```
