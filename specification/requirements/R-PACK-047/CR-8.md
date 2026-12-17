---
id: R-PACK-047.CR-8
target: R-PACK-047
kind: correction
version: 0.27.6
date: 2026-12-16
issue: "#234"
summary: "as built (#234): the designer's rendered also waits for its gallery and its inspector, whose pack choices are drawn once the packs and the pack index are both read; TC-2 and TC-6 name the test of the index read before the packs"
from: e9a57f2b4b7c
to: a10ab882bff7
---

## Clauses

(none)

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -25,2 +25,3 @@
 keyboard; an element the platform lacks kept, and added by name; a Blank mockup on the active one's platform; the flat
-list without the index; the toolbar's pack on one line in a narrow window).
+list without the index; every choice in its group when the index is read before the packs, #234; the toolbar's pack
+on one line in a narrow window).
```
