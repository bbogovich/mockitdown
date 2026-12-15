---
id: R-PACK-040.CR-2
target: R-PACK-040
kind: revision
version: 0.25.14
date: 2026-12-14
issue: 172
summary: "as built (#172): the running desktop and the mimics; C13 grouped forms as System Settings, C14 labelled pop-ups, labelsHidden, check boxes and struct rows, C15 readable text; TC-2 names its tests"
from: 74e211ec33c9
to: 2752f0b25205
---

## Clauses

@ C13 insert after C12
+ In the pack a `Form` with `.formStyle(.grouped)` MUST be drawn as a System Settings pane: each section a rounded box on the window background under its title, its rows divided by hairlines, each row's label leading and its control (switch, slider, pop-up button, stepper) trailing; a source list's sections without a title MUST stand apart by a gap.
@ C14 insert after C13
+ In the pack a labelled pop-up button in a row MUST show its label before it, sized to its choice unless given a width; `.labelsHidden()` MUST hide a pop-up button's, date picker's, text field's or toggle's label; a check box MUST stand beside its label; and a row of a `List` that is a view of its own (a struct) MUST show the selection when `.selected()` is given to it.
@ C15 insert after C14
+ Text in the pack's examples MUST keep at least 3:1 contrast against its ground in light and dark, except placeholders, the greyed title and toolbar of a window behind and text the mockup colours itself; to that end the tertiary text is 45 % black (42 % white in dark), a source list's section titles 48 % black, and the success colour light #248a3d (Apple's increased-contrast green).

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: The pack's examples
-verifies: [C7]
+verifies: [C7, C13, C14, C15]
 ---
@@ -9 +9,13 @@
 renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
+
+As built (#172): `AppKitClassicPackTests` (`python/tests/test_appkit_classic.py`: `test_own_examples`, `test_running_example`,
+`test_application_mimics`, `test_site_page_nav_and_roadmap`) checks the five entries, their imports and rendering without
+a diagnostic in both appearances, one active window each, and the page showing the first two; `SystemExamplesTests`
+(`test_retro_packs.py`) holds the pack to R-PACK-008.C10. The browser test "TC-2: appkit-classic shows the desktop, the
+running applications, Mail, Xcode and System Settings…" (`typescript/tests/browser/appkit-classic.spec.mjs`, also in
+wider letters) renders the gallery in light and dark: no diagnostic on any example, the own examples 1280 × 800 without
+overflow, every window inside the screen below the menu bar with exactly one active and in front, Mail's three columns
+under one toolbar, Xcode's navigator, editor and inspector left to right, System Settings' sidebar with sliders,
+pop-up buttons and switches trailing (C13), nothing fetched, and every text of every example at least 3:1 (C15).
+C14 is seen in `data-table`, `dashboard`, `settings` and `appkit-running` (TC-M1).
+
--- a/prose.md
+++ b/prose.md
@@ -17 +17,12 @@
 before; it now selects this one (R-EVAL-011.C3).
+
+**As built (#172).** `appkit-running` puts TextEdit (its format bar of pop-up buttons with `.labelsHidden()`, a letter in
+an `NSTextView` filling the window) in front of Music's library and a Finder window. `appkit-mail` draws the message list
+with a struct of its own per row, so a row's `.selected()` now selects it. `appkit-xcode` uses `CodeEditor` for the
+editor with its tabs, `NSPathControl` as the jump bar and `NSInspector` for the File inspector. `appkit-settings` needed
+System Settings' look for a grouped `Form` and twenty pane icons, drawn anew as coloured rounded squares
+(`appkit.settings.wifi`, `.bluetooth`, `.network`, …). Looking at every shared example in both appearances showed
+pop-up labels above their controls and check boxes far from their labels, now laid out as macOS does, and some text
+too faint to read: macOS's tertiary label (26 % black) and system green as text; the pack draws them darker (C15).
+The menu bar clock keeps the two spaces between the date and the time (`white-space: pre` in `mac-desktop.css`).
+
```
