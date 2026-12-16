---
id: R-DEV-011.CR-8
target: R-DEV-011
kind: correction
version: 0.26.14
date: 2026-12-15
issue: "#194"
summary: "as built (#194): one gallery entry per platform of a pack, its address, examples and snippet; visionOS ornaments and .columns forms at fit"
from: 3795bac3eb6c
to: 8954eeb12c11
---

## Clauses

@ C10 edit
~ The gallery MUST show for `swiftui`, [-after-]{+each on the entry of+} its [-present-]{+platform+} [-examples,-]{+(R-PACK-047.C7),+} two per form, each a pattern with `"packs": ["swiftui"]` and its device: `swiftui-watch-face` (a watch face with complications) and `swiftui-watch-workout` (a workout app's metrics), `swiftui-vision-browser` (a photo library with a tab ornament and a toolbar ornament) and `swiftui-vision-home` (the Home View's circular app icons in rows), `swiftui-tv-home` (the Home Screen with its top shelf and app rows) and `swiftui-tv-player-library` (a film library of shelves with one poster focused); content is invented (ADR-16.C2), and the example site's SwiftUI page MUST show one of each form.
@ C11 edit
~ Every place that lists the device forms of a pack (the command line's help, `mockitdown packs --json`'s `devices`, the attribute's documentation, each pack's Reference page and `shared/reference/<pack>.json`, the gallery's [-facts-]{+facts, which on a platform's entry list that platform's of them,+} and the designer's Device choices) MUST take the forms from the pack — the default forms, then the pack's own `sizes` keys, then `fit` — so `watch`, `vision` and `tv` are offered for `swiftui` and not for a pack that does not define them.
@ C31 insert after C30
+ In a `fit` figure drawn as `vision`, which has no window, the tab bar, the bottom toolbar and an `Ornament` MUST stand in the flow, whole inside the figure: the tab bar before its page, the toolbar after its content.
@ C32 insert after C31
+ At `tv`, a `Form` of style `.columns` MUST keep its two columns, labels beside controls, without the platters of a list's rows.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: Chrome and examples of the three forms
-verifies: [C2, C3, C4, C10, C16, C20, C21, C22, C23]
+verifies: [C2, C3, C4, C10, C16, C20, C21, C22, C23, C31, C32]
 ---
@@ -8,9 +8,12 @@
    window bar and the room lie outside it, and nothing is requested from the network (C2, C3).
-2. The gallery's `swiftui` Examples tab lists the six examples of C10 after the present ones, each rendering without a
+2. The Examples tab of `swiftui`'s watchOS, visionOS and tvOS entries lists the two examples of C10 for that platform, each rendering without a
    diagnostic and without overflow in light and dark; the example site's page shows one of each form; the
    conformance corpus holds one case per form (C10).
+3. On the visionOS entry the tab bar and the `Ornament` of the `fit` samples are whole inside their figures (C31); on the
+   tvOS entry a `.columns` form has its labels beside its controls, inside the figure (C32):
+   `typescript/tests/browser/gallery-platforms.spec.mjs`.
 
 The watch (#168): `typescript/tests/browser/forms-watch.spec.mjs` (TC-2.1: the time and the title under it, the
-208 × 248 content box, the case and crown outside it, no request; TC-2.2: the two watch examples after the present
-ones, without a diagnostic, overflow or view outside the screen in light and dark) and
+208 × 248 content box, the case and crown outside it, no request; TC-2.2: the two watch examples on the watchOS
+entry, without a diagnostic, overflow or view outside the screen in light and dark) and
 `python/tests/test_swiftui_forms.py` (the example site's Apple Watch section; the corpus's watch cases).
@@ -20,3 +23,3 @@
 by the column, the window bar centred below the window with the close button leading it, no request; TC-2.2: the two
-visionOS examples after the watch's, without a diagnostic, overflow or view outside the window but for the
+visionOS examples on the visionOS entry, without a diagnostic, overflow or view outside the window but for the
 ornaments, in light and dark; the Home View without glass or window bar, its icons round in staggered rows, C16) and
@@ -26,3 +29,3 @@
 size and scaled down in a narrow column, the screen filling the frame without a window, corners or chrome markup, the
-bezel drawn outside within the column, no request; TC-2.2: the two tvOS examples after the visionOS ones, without
+bezel drawn outside within the column, no request; TC-2.2: the two tvOS examples on the tvOS entry, without
 problems, each with one focused view, every view inside the screen in light and dark but for a shelf running on past
--- a/prose.md
+++ b/prose.md
@@ -85 +85,5 @@
 words, and a mockup in another language gives its own (C18).
+
+As built (#194): the gallery's visionOS and tvOS entries draw every sample at `fit` in the platform's form, which showed two
+faults. The ornaments were placed against a window a `fit` figure does not have, and were cut off (C31); the rows' layout
+broke the grid of a `.columns` form, at the `tv` device too (C32).
```
