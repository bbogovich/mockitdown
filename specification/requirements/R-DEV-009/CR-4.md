---
id: R-DEV-009.CR-4
target: R-DEV-009
kind: correction
version: 0.27.1
date: 2026-12-16
issue: "#216"
summary: "as built (#216): page dots at the bottom of the pages, a date picker style on a container, a CommandMenu's shortcuts, a Mac ControlGroup, Accordion, List selection, grouped-form rows and GroupBox button, catalyst's colour well and spinner, scatter points by x, a Color view by its parts, the badge of a text button in riscos"
from: 5a4f455f4031
to: c198fd698212
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -7 +7,4 @@
 Python and TypeScript render tests (conformance cases added to `shared/conformance/`): V1 source; assert the bar's items in order, the clock text, the open File menu's rows, shortcut glyphs, separator, disabled row and submenu chevron. Also: the option's spellings (`true`, empty, a title, `@Screen`, fence, CLI, element attribute) and the app name's defaults; `CommandGroup` replacing, before and after; `.open()` on a menu and on a submenu (cascading); a title naming no menu and an unknown placement warn with code `chrome`.
+
+`python/tests/test_swiftui_mac_details.py` `MenuShortcuts` and the conformance case `swiftui-menu-keys`: the items of an open
+`CommandMenu` show their shortcuts, ⌘B and ⇧⌘I, and an item without one none (C7).
--- a/prose.md
+++ b/prose.md
@@ -23 +23,4 @@
 **Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
+
+**Shortcuts in a `CommandMenu` (#216).** An open `CommandMenu` drew its buttons without their `.keyboardShortcut`; its items now
+show the glyphs as the menu bar's other menus do (C7, unchanged).
```
