---
id: R-IMP-003.CR-2
target: R-IMP-003
kind: correction
version: 0.19.14
date: 2026-11-29
issue: 77
summary: "as built (#77): TC-1 imports ./b so that b shares a's library (R-IMP-007.C1)"
from: d1216904ab4a
to: 450b542729a1
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,5 +6,5 @@
 
-Python unit tests `python/tests/test_imports.py` `NestedImportTests`: `lib/a` importing `b` resolves it
-beside `a`; both files' structs are available, and for a struct both declare, `b`'s is taken first and
-`a`'s replaces it with the R-IMP-004.C1 warning (C1). Files `a` and `b` importing each other both load,
+Python unit tests `python/tests/test_imports.py` `NestedImportTests`: `lib/a` importing `./b` resolves it
+beside `a`, in `a`'s library `lib` (R-IMP-007.C1); both files' structs are available, and for a struct both
+declare, `b`'s is taken first and `a`'s replaces it with the R-IMP-004.C1 warning (C1). Files `a` and `b` importing each other both load,
 with no diagnostic (C2, V1). A file imported by the block, by a nested import and again as
```
