---
id: R-DEV-009.CR-5
target: R-DEV-009
kind: editorial
version: 0.27.2
date: 2026-12-16
issue: "#216"
summary: "as built (#216): the conformance case of a CommandMenu's shortcuts is named swiftui-mac-menu-keys, as a case naming a platform must be"
from: c198fd698212
to: 1db439050cd7
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 
-`python/tests/test_swiftui_mac_details.py` `MenuShortcuts` and the conformance case `swiftui-menu-keys`: the items of an open
+`python/tests/test_swiftui_mac_details.py` `MenuShortcuts` and the conformance case `swiftui-mac-menu-keys`: the items of an open
 `CommandMenu` show their shortcuts, ⌘B and ⇧⌘I, and an item without one none (C7).
```
