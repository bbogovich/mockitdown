---
id: R-DEV-011.CR-2
target: R-DEV-011
kind: correction
version: 0.25.11
date: 2026-12-14
issue: 169
summary: "as built (#169): the visionOS form — a root TabView and the bottom toolbar (.bottomBar too) as ornaments (C6), swiftui's darkForms lists vision (C12), .bottomOrnament drawn as .bottomBar in every form (C15), the Home View at vision (C16); TC-1, TC-2 and TC-M1 name the vision tests and clauses"
from: 27f476af340d
to: 449c9ce5fe61
---

## Clauses

@ C6 edit
~ At `vision`, they MUST take visionOS's forms: controls as recessed or raised glass with white vibrant text in both appearances, a {+root +}`TabView` as the vertical tab bar ornament outside the window's leading edge, [-a-]{+the+} [-`.toolbar(placement:-]{+bottom+} [-.bottomOrnament)`-]{+toolbar+} [-item-]{+(`.toolbar` items of placement `.bottomOrnament` or `.bottomBar`)+} as an ornament overlapping the window's bottom edge, and a `NavigationSplitView` with its sidebar on darker glass.
@ C12 edit
~ A pack's `darkForms` MUST list the device forms drawn dark in both appearances: the stylesheet MUST give a frame of such a form, in that pack's scope, `color-scheme: dark` and the pack's dark tokens whatever its `appearance`; `swiftui` lists [-`watch`.-]{+`watch` and `vision`.+} A pack without `darkForms` MUST take its parent's.
@ C15 insert after C14
+ The toolbar placement `.bottomOrnament` MUST be drawn as `.bottomBar` is, in every device form.
@ C16 insert after C15
+ At `vision`, a `HomeScreen` MUST be drawn as visionOS's Home View: without the glass window and the window bar, its `AppIcon`s round, in rows each offset from the one before.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The three forms, automated
-verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14]
+verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15]
 ---
@@ -23 +23,10 @@
 `present-tabview-verticalpage`.
+
+visionOS (#169): `python/tests/test_swiftui_forms.py` (`VisionElements`: Ornament and VolumeView with their samples in
+every form, step 3; `VisionForm`: the room before the screen and the window bar after it, `.bottomOrnament` in the
+bottom toolbar (C15), the vision frame dark in both appearances (C12)) and `typescript/tests/unit/forms.test.ts` (the
+same in the TypeScript variant); step 4 for visionOS in `typescript/tests/browser/forms.spec.mjs` (TC-1.4: the glass
+window and white text in light and dark, a Button raised glass, a TextField and a list's rows recessed glass, the
+tab bar ornament outside the leading edge, the bottom ornament overlapping the bottom edge and not clipped, the
+split view's sidebar darker than its detail). Conformance cases `device-swiftui-vision`,
+`chrome-swiftui-vision-split`, `chrome-swiftui-vision-home`, `chrome-swiftui-vision-ornaments`.
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: Chrome and examples of the three forms
-verifies: [C2, C3, C10]
+verifies: [C2, C3, C10, C16]
 ---
@@ -16 +16,8 @@
 `python/tests/test_swiftui_forms.py` (the example site's Apple Watch section; the corpus's watch cases).
+
+visionOS (#169): `typescript/tests/browser/forms.spec.mjs` (TC-2.1: the 1280 × 720 content box at full size and
+scaled down in a narrow column, the large corner radius, the drawn room around the window on every side and not cut
+by the column, the window bar centred below the window with the close button leading it, no request; TC-2.2: the two
+visionOS examples after the watch's, without a diagnostic, overflow or view outside the window but for the
+ornaments, in light and dark; the Home View without glass or window bar, its icons round in staggered rows, C16) and
+`python/tests/test_swiftui_forms.py` (the example site's Apple Vision Pro section; the corpus's vision cases).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -3,3 +3,3 @@
 title: The three forms look like Apple's platforms
-verifies: [C2, C3, C5, C6, C7, C10]
+verifies: [C2, C3, C5, C6, C7, C10, C16]
 ---
--- a/prose.md
+++ b/prose.md
@@ -23 +23,20 @@
 them so. A form not built yet (`vision`, `tv`) is offered and draws without chrome in the iOS style until its issue.
+
+As built (#169): the visionOS form. The frame is the window: its content box has the vision size and its glass, a
+translucent warm grey blurring what is behind it, is the frame's `::after`; the room is a chrome part,
+`mkd-chrome--room`, drawn behind the glass and around it (150 points at the leading side for the tab bar, 120 at the
+trailing side, 70 above, 140 below for the bottom ornament and the window bar), and the close button and the window
+bar are a part below the window, `mkd-chrome--windowbar`, moved down below a bottom ornament. The `swiftui` pack draws
+the room as a living room in its stylesheet (`--mkd-vision-room`, an SVG drawn anew); another pack using `visionos`
+chrome gets a plain room of gradients. Dark appearance is the same room in the evening and slightly darker glass. The
+window is in `darkForms` (C12), so its text is white in both appearances. Raised glass is white at 16 % (buttons,
+the selected row, toolbar circles), recessed glass black at 14 % with an inner shadow (text and search fields, a
+list's rows, the segmented control's track); a toolbar button with a symbol shows the symbol alone, as visionOS
+toolbars do. Text takes visionOS's sizes at the default size (Large Title 29 bold, Title 26, Title 2 22, Title 3 19,
+Body and Headline 17, Callout 16, Subheadline 15, Footnote 13, Caption 12, Caption 2 11). The ornaments are positioned
+against the window and the containers between are static, so the window's clipping does not cut them. visionOS
+draws `.bottomBar` items as a bottom ornament too, so both placements are drawn alike (C6, C15); on other forms
+`.bottomOrnament` is a bottom bar. `Ornament` takes the edge as its variant (`.bottom`, the default, `.top`,
+`.leading`, `.trailing`) and is a glass capsule in the flow outside a visionOS window; `VolumeView` is the framed
+placeholder this requirement allows: a glass box on a glowing baseplate with its title. The Home View (C16) is
+written with `HomeScreen` and `HomeGrid`, as the iPhone's and iPad's are.
```
