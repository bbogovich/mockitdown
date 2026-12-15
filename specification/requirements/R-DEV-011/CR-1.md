---
id: R-DEV-011.CR-1
target: R-DEV-011
kind: correction
version: 0.25.10
date: 2026-12-14
issue: "#168"
summary: "as built (#168): the watch form — the title under the time (C2), the examples' ids with the swiftui- prefix (C10), the places of C11 named, darkForms (C12), formVariants and the labelled wheel (C13), .verticalPage (C14); R-PACK-002 reads darkForms and formVariants; packs --json gives devices; TC-1 and TC-2 name the watch's tests"
from: 05e259417652
to: 27f476af340d
---

## Clauses

@ C2 edit
~ `watchos` chrome MUST draw, on the black ground of the display with its rounded corners, the time at the top trailing corner and the navigation title [-leading-]{+under+} [-beside-]{+it+} [-it,-]{+in the accent colour, as watchOS 26 draws them,+} inside the `watch` size; the case and the Digital Crown MUST lie outside that size (R-DEV-001.C4).
@ C10 edit
~ The gallery MUST show for `swiftui`, after its present examples, two per form, each a pattern with `"packs": ["swiftui"]` and its device: [-`watch-face`-]{+`swiftui-watch-face`+} (a watch face with complications) and [-`watch-workout`-]{+`swiftui-watch-workout`+} (a workout app's metrics), [-`vision-browser`-]{+`swiftui-vision-browser`+} (a photo library with a tab ornament and a toolbar ornament) and [-`vision-home`-]{+`swiftui-vision-home`+} (the Home View's circular app icons in rows), [-`tv-home`-]{+`swiftui-tv-home`+} (the Home Screen with its top shelf and app rows) and [-`tv-player-library`-]{+`swiftui-tv-player-library`+} (a film library of shelves with one poster focused); content is invented (ADR-16.C2), and the example site's SwiftUI page MUST show one of each form.
@ C11 edit
~ Every place that lists the device forms of a pack (the command line's help, {+`mockitdown packs --json`'s `devices`, +}the attribute's documentation, {+each pack's Reference page and `shared/reference/<pack>.json`, +}the [-gallery-]{+gallery's facts+} and the [-designer)-]{+designer's Device choices)+} MUST take the forms from the [-pack,-]{+pack — the default forms, then the pack's own `sizes` keys, then `fit` —+} so `watch`, `vision` and `tv` are offered for `swiftui` and not for a pack that does not define them.
@ C12 insert after C11
+ A pack's `darkForms` MUST list the device forms drawn dark in both appearances: the stylesheet MUST give a frame of such a form, in that pack's scope, `color-scheme: dark` and the pack's dark tokens whatever its `appearance`; `swiftui` lists `watch`. A pack without `darkForms` MUST take its parent's.
@ C13 insert after C12
+ A pack's `formVariants` MUST map a device form to elements and, for each, a written variant to the variant drawn at that form; `swiftui` draws a `Picker` of style `.menu` or `.automatic` as `.wheel` at `watch`, and a wheel drawn so carries its label. A child's `formVariants` MUST be merged over its parent's per form.
@ C14 insert after C13
+ `.tabViewStyle(.verticalPage)` MUST be a variant of `TabView` in `swiftui`, drawn as pages with the vertical page indicator of C5 at `watch`.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The three forms, automated
-verifies: [C1, C4, C5, C6, C7, C8, C9, C11]
+verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14]
 ---
@@ -15 +15,9 @@
    area; a toolbar ornament overlaps the window's bottom edge and is not clipped (C4, C5, C6, C7).
+
+The watch (#168): `python/tests/test_swiftui_forms.py` (steps 1 to 3 for every form, and the watch's chrome
+markup, the labelled wheel and the dark watch rule of C12 to C14) and `typescript/tests/unit/forms.test.ts` (steps
+1 to 3 in the TypeScript variant, the designer's choices for `swiftui` and `mui`); step 4 for the watch in
+`typescript/tests/browser/forms.spec.mjs` (TC-1.4: platters, capsule, toggle, wheel and type size on black in light
+and dark; vertical pages beside the Digital Crown). Conformance cases `device-swiftui-watch`,
+`chrome-swiftui-watch-tabs`, `chrome-swiftui-watch-face`, `chrome-watchos`, `diag-unknown-device-pack`,
+`present-tabview-verticalpage`.
--- a/TC-2.md
+++ b/TC-2.md
@@ -11 +11,6 @@
    conformance corpus holds one case per form (C10).
+
+The watch (#168): `typescript/tests/browser/forms.spec.mjs` (TC-2.1: the time and the title under it, the
+208 × 248 content box, the case and crown outside it, no request; TC-2.2: the two watch examples after the present
+ones, without a diagnostic, overflow or view outside the screen in light and dark) and
+`python/tests/test_swiftui_forms.py` (the example site's Apple Watch section; the corpus's watch cases).
--- a/prose.md
+++ b/prose.md
@@ -12 +12,12 @@
 Built in three issues, one per platform; the first adds what all three need (C1, C9, C11).
+
+As built (#168): the watch form. The status corner follows the HIG's watchOS 26 pictures, the time trailing and the
+navigation title under it in blue (C2 said beside it); the clock reads 10:09, Apple's own picture time. The case,
+the Digital Crown and the side button are a chrome part, `mkd-chrome--case`, drawn around the display outside the
+watch size. Text takes the HIG's watchOS sizes at the 46 mm watch's default Dynamic Type size (xLarge: Body and
+Headline 17, Title3 20, Title2 30, Title1 38, Large Title 40, Caption 16, Caption2 15, Footnote 14). The watch is
+dark in both appearances through the pack's new `darkForms` key (C12), and the Picker a wheel through `formVariants`
+(C13): watchOS has no pop-up menus, and its wheel carries its label as a green tag on the frame, as the HIG's picker
+picture does. The vertical pages of a TabView are written `.tabViewStyle(.verticalPage)`, as in SwiftUI (C14). The
+examples' ids carry the `swiftui-` prefix, as every pack's own examples do (`swiftui-ipad-desktop`), so C10 names
+them so. A form not built yet (`vision`, `tv`) is offered and draws without chrome in the iOS style until its issue.
```
