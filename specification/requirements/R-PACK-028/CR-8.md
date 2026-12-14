---
id: R-PACK-028.CR-8
target: R-PACK-028
kind: revision
version: 0.25.5
date: 2026-12-14
issue: 159
summary: "as built (#159): the room beside the command bar's names gives way, and a button too wide for its column ends in an ellipsis (C7, C8)"
from: 1eb9c69aadca
to: 44f184028382
---

## Clauses

@ C7 edit
~ The command bar (`CommandBar`, 52 points tall) MUST run along the bottom with New and its up arrow (`NewMenu`) at its left, the menu names (`CommandBarMenu`, opening upwards with its name inverted), the program's buttons (`CommandBarButton`, sunken when selected) and the input-panel button (`InputPanelButton`, the keyboard and its up arrow) at its right; {+in a font wider than Tahoma the 8 points beside New and the menu names MUST give way before a button is cut; +}the input panel (`InputPanel`) MUST stand above the command bar, 160 points tall, its 60 keys in five rows; tabbed forms (`TabControl`) MUST show their tabs at the bottom of the form, above the command bar, the selected tab white and joined to its page, the others grey.
@ C8 edit
~ The pack MUST define at least `PocketPC` (the screen: the navigation bar, the program or the Today screen, the input panel and the command bar), `NavigationBar`, `OkButton`, `StartMenu`, `RecentPrograms`, `TodayScreen`, `TodayItem`, `CommandBar`, `CommandBarMenu`, `NewMenu`, `CommandBarButton`, `InputPanelButton`, `InputPanel`, `TabControl`, `ListView`, `TreeView`, `MessageBox` (a framed box, its title in a blue bar, the icon at the left of the message), `Notification` (a white bubble below the navigation bar pointing up at it), `Button` (a word on grey in a one-pixel black [-frame),-]{+frame, in a `VStack` or a card no wider than it, a longer text ending in an ellipsis),+} `CheckBox`, `RadioButton`, `Edit` (white in a one-pixel black frame; `.variant("document")` a program's borderless document area), `ComboBox` and `DateTimePicker` (the arrow button at the right), `ScrollBar` (upright, the arrow buttons at its ends) and `DayStrip` (Calendar's date and week letters); its icons MUST be the pack's own full-colour glyphs.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -59,3 +59,6 @@
    directly under the navigation bar with the selected day `rgb(10, 36, 106)`, at least sixteen table cells, a
-   pressed view button, and the reminder between the navigation and command bars. `period.spec.mjs` checks
-   `wince` light and dark like every pack with a period (R-PACK-031.TC-1) (C7, C11, C12).
+   pressed view button, and the reminder between the navigation and command bars; in both command bars every item
+   starts where the one before it ends and the input-panel button lies whole inside the bar; the buttons of the shared
+   `sign-in` form lie inside their card's padding, their labels set to end in an ellipsis. The test runs a second time in a
+   Linux reader's wider letters (R-WEB-005.C7), with the same result. `period.spec.mjs` checks
+   `wince` light and dark like every pack with a period (R-PACK-031.TC-1) (C7, C8, C11, C12).
```
