---
id: R-DEV-010.CR-5
target: R-DEV-010
kind: correction
version: 0.26.15
date: 2026-12-15
issue: "#195"
summary: "as built (#195): the Mac's windows, file panels, disclosure rows, sort order and button styles; unstyled buttons, toggles, sheets, tabs and form rows drawn as on a Mac at desktop and wide; a version per platform"
from: 48d93dcaef2f
to: fea86c40e5ce
---

## Clauses

@ C5 edit
~ The `swiftui` pack SHOULD adapt shared elements to the form: `NavigationSplitView` collapses to its sidebar in a `NavigationStack` on a phone; `TabView(.sidebarAdaptable)` shows a sidebar on tablet and desktop; {+any other `TabView` but a `.page` one is a segmented control at the top on desktop and wide; +}`Form` (automatic) uses the grouped style on phone and tablet and the columns style on desktop.
@ C17 insert after C16
+ With `macos` chrome, when the root view is a `TabView` drawn as a segmented control (C5), the title bar MUST be 52 points tall with the title leading after the traffic lights and the tabs centred in the same row.

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -3,3 +3,3 @@
 title: Window chrome of SwiftUI per form
-verifies: [C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16]
+verifies: [C6, C7, C8, C9, C10, C11, C12, C13, C14, C15, C16, C17]
 ---
@@ -15 +15,3 @@
 4. C12: `MacWindowTests.split_column_toolbar_items_in_its_header` and conformance `chrome-split-toolbar`.
+
+5. C17: `typescript/tests/browser/swiftui-mac.spec.mjs`, the tabs of a window at `desktop` and `wide`.
```
