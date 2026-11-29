---
id: R-IMP-004.CR-2
target: R-IMP-004
kind: correction
version: 0.19.14
date: 2026-11-29
issue: 77
summary: "as built (#77): TC-1 automated in test_libraries.py and libraries.test.ts"
from: a9708a1c5f9a
to: 4c9d4c7c60e1
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,2 +6,2 @@
 
-Two files imported `as UI` both declaring `Card`: one warning of C1, the later `Card` is used; `acme/cards` and `contoso/cards` both declaring `Card` load with no diagnostic (C4); a block-local `Card` replaces the imported ones silently (C2); a struct `Text` replaces the pack's `Text` (C3). Automated in `python/tests/test_imports.py` and mirrored in the TypeScript unit tests.
+Two files imported `as UI` both declaring `Card`: one warning of C1, the later `Card` is used; `acme/cards` and `contoso/cards` both declaring `Card` load with no diagnostic (C4); a block-local `Card` replaces the imported ones silently (C2); a struct `Text` replaces the pack's `Text` (C3). Automated in `python/tests/test_libraries.py` (`PrecedenceTests`) and mirrored in `typescript/tests/unit/libraries.test.ts`; within one library the later `Card` is also reached unqualified, and a block-local `Card` is what a library struct's plain `Card()` calls too (R-IMP-007.C5).
```
