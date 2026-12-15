---
id: R-DEV-011.CR-5
target: R-DEV-011
kind: revision
version: 0.26.5
date: 2026-12-15
issue: "#191"
summary: "as built (#191): the TV closer to Apple's pictures: a tab's symbol (C7), a Toggle's own words (C18), wide app artwork (C22), a poster's title always shown (C23), the Home Screen in both appearances and the light on the focused artwork (C30)"
from: 979fd594c77c
to: e07ca7359d81
---

## Clauses

@ C7 edit
~ At `tv`, they MUST take tvOS's forms: a `TabView` as the tab bar at the top centre, 68 points tall with its top edge 46 points from the screen's, [-text-]{+a+} [-only;-]{+tab's symbol, when the source gives one, beside its title;+} a horizontal `ScrollView` as a shelf of cards running on past the screen's trailing edge; a `Button` as a capsule and a `List`'s rows as separate rounded rows on a translucent fill; text in tvOS's type styles (Title 1 76, Title 2 57, Title 3 48, Headline 38, Body 29, Caption 1 25 points); exactly the element carrying the new modifier `.focused()` MUST be drawn focused, raised and enlarged by a tenth, white with dark text where it is a control, with its shadow, and an unfocused one flat.
@ C18 edit
~ At `tv`, a `Toggle` MUST be drawn without a switch, its row reading On or [-Off.-]{+Off, or the text of its `onText` or `offText` when the source gives them.+}
@ C22 edit
~ At `tv`, an `AppIcon` MUST be a 5:3 tile with rounded corners whose name is shown only when it is [-focused.-]{+focused, its artwork's ground running from edge to edge and its glyph whole in the middle; a symbol without artwork of its own MUST be drawn white, four fifths of the tile's height.+}
@ C23 edit
~ `PosterCard` MUST have the variants `poster` (2:3, the default) and `landscape` (16:9), its artwork drawn from its content over a gradient in its tint colour, its title and subtitle {+always shown +}under it.
@ C30 insert after C29
+ At `tv`, the Home Screen's wallpaper, its `HomeDock` and the focused app's name MUST follow the mockup's appearance, and the artwork of a focused `PosterCard` or `AppIcon` MUST be lit from above, an unfocused one not.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: The three forms, automated
-verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C23, C24, C25, C26, C27, C28, C29]
+verifies: [C1, C4, C5, C6, C7, C8, C9, C11, C12, C13, C14, C15, C17, C18, C19, C22, C23, C24, C25, C26, C27, C28, C29, C30]
 ---
@@ -47,4 +47,10 @@
 focused poster's artwork and the focused button a tenth larger, shadowed, the button white with dark text, the
-others flat; the tab bar 68 points tall, 46 points from the top, centred, text only, and every text inside the safe
+others flat; the tab bar 68 points tall, 46 points from the top, centred, a symbol beside a tab's title only where the source gives one, and every text inside the safe
 area, exactly at its inset at the corners). Conformance cases `device-swiftui-tv`, `chrome-swiftui-tv-shelf`,
 `chrome-swiftui-tv-home`, `chrome-tvos`.
+
+The TV against Apple's pictures (#191): `typescript/tests/browser/forms.spec.mjs` (TC-1.4, one test each: an app's wide
+artwork, its ground from edge to edge and its glyph whole, C22; the wallpaper, the top row and the focused app's name in
+both appearances, the name at 4.5:1 or more on every part of the wallpaper, C30; the light on the focused poster and app
+alone, and none on a phone, with every poster's title shown, C23, C30; a Toggle's words, C18) and
+`python/tests/test_swiftui_forms.py` (`test_tv_styles`).
--- a/prose.md
+++ b/prose.md
@@ -48,3 +48,3 @@
 light, near black in dark, both from the pack's `tv-*` tokens. The tab bar's height and place are the HIG's (68
-points, 46 from the top); its tabs are text only, the selected one opaque. The type sizes are the HIG's tvOS text
+points, 46 from the top); the selected tab is opaque. The type sizes are the HIG's tvOS text
 styles (C7); there is no Large Title on tvOS, so `.largeTitle` takes Title 1 and a navigation title is drawn centred
@@ -58,4 +58,3 @@
 Screen is written with `HomeScreen`, a `TopShelf` (full bleed, fading into the wallpaper, C20), a `HomeDock` (the top
-row on its glass shelf, C21) and a `HomeGrid` of five columns; an app's tile is 5:3 and its square artwork is cropped
-to it, and only the focused app is named (C22).
+row on its glass shelf, C21) and a `HomeGrid` of five columns; an app's tile is 5:3, and only the focused app is named (C22).
 
@@ -76 +75,11 @@
 hides it above the scrolling content.
+
+As built (#191): the TV compared with the HIG's tvOS pictures (checked 2026-12-15). An app's artwork is wide, as in the
+pictures of the app icons page: the ground fills the tile and the glyph is not cropped (C22). tvOS's layers, which move
+apart on focus, are not drawn: a mockup stands still. A tab's symbol stands beside its title, as the HIG's search tab
+shows it; its other tab bars are text only, which a tab without `systemImage` stays (C7). A poster's title always shows
+(C23): the HIG's text on lockups says a title may wait for the focus, but its picture of posters shows one under each.
+The HIG describes the focus as elevation and illumination; its pictures show the focused artwork lighter, and the exact
+gradient is drawn anew (C30). No picture of the Home Screen's wallpaper was found: the light and the dark one are drawn
+anew, because the HIG says that tvOS has both appearances. No picture of a toggle was found either: On and Off stay the
+words, and a mockup in another language gives its own (C18).
```
