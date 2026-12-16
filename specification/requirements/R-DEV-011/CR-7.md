---
id: R-DEV-011.CR-7
target: R-DEV-011
kind: correction
version: 0.26.9
date: 2026-12-15
issue: "#204"
summary: "as built (#204): the test cases name the spec files the browser tests moved to (forms-watch, -vision, -tv; modern-packs-fluent, -apple, -android, -gtk, -plasma)"
from: 0b848cdfb1c9
to: 3795bac3eb6c
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -19,3 +19,3 @@
 1 to 3 in the TypeScript variant, the designer's choices for `swiftui` and `mui`); step 4 for the watch in
-`typescript/tests/browser/forms.spec.mjs` (TC-1.4: platters, capsule, toggle, wheel and type size on black in light
+`typescript/tests/browser/forms-watch.spec.mjs` (TC-1.4: platters, capsule, toggle, wheel and type size on black in light
 and dark; vertical pages beside the Digital Crown). Conformance cases `device-swiftui-watch`,
@@ -24,3 +24,3 @@
 
-The watch closer to watchOS 26 (#184): `typescript/tests/browser/forms.spec.mjs` (TC-1.4, one test each: the prominent
+The watch closer to watchOS 26 (#184): `typescript/tests/browser/forms-watch.spec.mjs` (TC-1.4, one test each: the prominent
 Button, C24; the back button and the toolbar's circles, C25; the container background, C26; the page indicator, C27; the
@@ -35,3 +35,3 @@
 bottom toolbar (C15), the vision frame dark in both appearances (C12)) and `typescript/tests/unit/forms.test.ts` (the
-same in the TypeScript variant); step 4 for visionOS in `typescript/tests/browser/forms.spec.mjs` (TC-1.4: the glass
+same in the TypeScript variant); step 4 for visionOS in `typescript/tests/browser/forms-vision.spec.mjs` (TC-1.4: the glass
 window and white text in light and dark, a Button raised glass, a TextField and a list's rows recessed glass, the
@@ -45,3 +45,3 @@
 `typescript/tests/unit/forms.test.ts` (the same in the TypeScript variant, the safe-area padding of the `tvos`
-chrome); step 4 for the TV in `typescript/tests/browser/forms.spec.mjs` (TC-1.4: in light and dark the TV's ground,
+chrome); step 4 for the TV in `typescript/tests/browser/forms-tv.spec.mjs` (TC-1.4: in light and dark the TV's ground,
 Body 29 and the title in Title 3, a list's rows separate rounded rows on a fill without separators, the Toggle
@@ -53,3 +53,3 @@
 
-The TV against Apple's pictures (#191): `typescript/tests/browser/forms.spec.mjs` (TC-1.4, one test each: an app's wide
+The TV against Apple's pictures (#191): `typescript/tests/browser/forms-tv.spec.mjs` (TC-1.4, one test each: an app's wide
 artwork, its ground from edge to edge and its glyph whole, C22; the wallpaper, the top row and the focused app's name in
--- a/TC-2.md
+++ b/TC-2.md
@@ -12,3 +12,3 @@
 
-The watch (#168): `typescript/tests/browser/forms.spec.mjs` (TC-2.1: the time and the title under it, the
+The watch (#168): `typescript/tests/browser/forms-watch.spec.mjs` (TC-2.1: the time and the title under it, the
 208 × 248 content box, the case and crown outside it, no request; TC-2.2: the two watch examples after the present
@@ -17,3 +17,3 @@
 
-visionOS (#169): `typescript/tests/browser/forms.spec.mjs` (TC-2.1: the 1280 × 720 content box at full size and
+visionOS (#169): `typescript/tests/browser/forms-vision.spec.mjs` (TC-2.1: the 1280 × 720 content box at full size and
 scaled down in a narrow column, the large corner radius, the drawn room around the window on every side and not cut
@@ -24,3 +24,3 @@
 
-tvOS (#170): `typescript/tests/browser/forms.spec.mjs` (TC-2.1 for `tvos` (C4): the 1920 × 1080 content box at full
+tvOS (#170): `typescript/tests/browser/forms-tv.spec.mjs` (TC-2.1 for `tvos` (C4): the 1920 × 1080 content box at full
 size and scaled down in a narrow column, the screen filling the frame without a window, corners or chrome markup, the
```
