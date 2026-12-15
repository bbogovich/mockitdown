---
id: R-DEV-011.CR-4
target: R-DEV-011
kind: revision
version: 0.25.25
date: 2026-12-15
issue: 184
summary: "as built (#184): the watch form closer to Apple's watchOS 26 pictures: the page shown gives the title (C2), prominent buttons (C24), glass circles for back and toolbar (C25), the container background (C26), the page indicator's track (C27), the collapsed split view (C28), gauges and the infograph face (C29)"
from: b4f16b13dcf1
to: 979fd594c77c
---

## Clauses

@ C2 edit
~ `watchos` chrome MUST draw, on the black ground of the display with its rounded corners, the time at the top trailing corner and the navigation title {+of the page shown +}under it in the accent colour, as watchOS 26 draws them, inside the `watch` [-size;-]{+size, a title too long for the row ending in an ellipsis;+} the case and the Digital Crown MUST lie outside that size (R-DEV-001.C4).
@ C24 insert after C23
+ At `watch`, a `Button` of style `.borderedProminent` or `.glassProminent` MUST be a capsule filled with its tint, the pack's green when no `.tint(…)` applies, its text black on a light tint and white on a dark one; in a `List` it MUST stand without a platter; with the role `.destructive` it MUST be filled with the danger colour.
@ C25 insert after C24
+ At `watch`, the back button and the items of the toolbar MUST be drawn as Liquid Glass circles 35 points in diameter, 15 points from the display's side and 18 from its top, in the leading and trailing corners, an item with an icon showing only its icon; items of the bottom bar MUST stand in the bottom corners, the middle one of three 46 points; the time and title MUST stand trailing beside a leading circle and centred when there is a trailing one.
@ C26 insert after C25
+ At `watch`, `.containerBackground(_:for:)` on the page shown MUST tint the whole display behind the content with its colour as a gradient darkening downwards, platters and buttons translucent over it; without it the display MUST stay black. In the other forms the modifier MUST be accepted and drawn as nothing.
@ C27 insert after C26
+ At `watch`, the page indicator's dots MUST be 6 points, the selected one white; when the page shown scrolls (a `List`, `Form` or `ScrollView`), the selected one MUST be a track 21 points tall in the other dots' grey with a white thumb at its top.
@ C28 insert after C27
+ At `watch`, a `NavigationSplitView` MUST be drawn as its sidebar alone in a navigation stack, the sidebar's title in the status row and its rows as platters.
@ C29 insert after C28
+ At `watch`, a `Gauge` in a `Complication` MUST be drawn without the family's disc: `.accessoryCircular` as an open arc with a marker at the value, `.accessoryCircularCapacity` as a ring over a darker track, a linear style as a bar, and in a `.corner` complication of an infograph face as an arc along the dial; its colours MUST be its `.tint(…)`, a `Gradient(colors:)` running along the arc. `WatchFace` MUST have the variants `modular` (the large time, drawn when none is given) and `infograph` (an analogue dial with hands at the face's time, up to four circular complications on it and four in the corners).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The three forms, automated
-verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C23]
+verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C23, C24, C25, C26, C27, C28, C29]
 ---
@@ -23,2 +23,8 @@
 `present-tabview-verticalpage`.
+
+The watch closer to watchOS 26 (#184): `typescript/tests/browser/forms.spec.mjs` (TC-1.4, one test each: the prominent
+Button, C24; the back button and the toolbar's circles, C25; the container background, C26; the page indicator, C27; the
+collapsed split view, C28; gauges in complications and the two faces, C29; a long title, C2) and the markup in both
+variants' unit tests (`test_the_title_and_background_of_the_page_shown`, `test_gauges_and_hands_only_at_watch`).
+Conformance cases `chrome-swiftui-watch-split`, `chrome-swiftui-watch-selected-tab`, `chrome-swiftui-watch-gauges`.
 
--- a/prose.md
+++ b/prose.md
@@ -60 +60,17 @@
 to it, and only the focused app is named (C22).
+
+As built (#184): the watch brought closer to the HIG's watchOS 26 pictures (buttons, toolbars, split views, page controls,
+pickers and complications; they are 364 pixels wide for the display's 208 points). The toolbar's circles are 35 points,
+as the pictures measure. The time and the title are 17 points, 15 from the trailing side, and the content starts 60
+points down under them. A stack without padding of its own stands 15 points from the sides, where the pictures' buttons
+stand. Green is the prominent default because the pictures fill the primary button with it, while the title keeps the
+accent. Apple writes the display's tint with `.containerBackground(.blue.gradient, for: .navigation)`; black stays the
+default, as in most of the pictures, and the title is white on a tint. The HIG says a split view shows its list or a
+detail full screen; a mockup shows the list, and a detail is written as a `NavigationStack(back: true)` of its own.
+The root `TabView`'s selected page gives the title and the tint. The pictures show no long title, so the ellipsis is
+drawn from knowledge of watchOS, not from a picture.
+
+The renderer gives a gauge its value and its gradient's colours as custom properties at `watch` alone, so every other form
+keeps its markup; a `WatchFace` or `Complication` drawn in another form looks as before. CSS cannot bend text: the
+corner's text is straight, turned to the dial. A `.primaryAction` item is a circle in the trailing corner, where watchOS
+hides it above the scrolling content.
```
