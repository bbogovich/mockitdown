---
id: R-EVAL-003.CR-4
target: R-EVAL-003
kind: correction
version: 0.19.14
date: 2026-11-29
issue: 77
summary: "as built (#77): C9 a loaded library is not a dotted name's first part; TC-3 the dotted and library cases, as tested"
from: 6f4828f542de
to: f6103cdf65df
---

## Clauses

@ C9 edit
~ When a call's callee is a dotted name `A.B` (or `A.B.C`) whose parts all begin with an uppercase letter and whose first part is neither a variable in [-scope-]{+scope,+} nor `Color`,{+ nor a loaded library (R-IMP-007.C4),+} the evaluator MUST resolve the call as C1 resolves the joined name (`AB`), so that `Badge.Ribbon(…)` calls the element `BadgeRibbon`.

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -3,5 +3,5 @@
 title: Qualified components in resolution order
-verifies: [C1]
+verifies: [C1, C9]
 ---
 
-With library `acme` declaring `Card` and the pack also having a `Card` element, `acme.Card()` instantiates the struct, `Card()` instantiates the struct (unique), and a block-local `Card` wins over both for `Card()` but not for `acme.Card()`. Automated in `python/tests/` and the TypeScript unit tests.
+With library `acme` declaring `Card` and the pack also having a `Card` element, `acme.Card()` instantiates the struct, `Card()` instantiates the struct (unique), and a block-local `Card` wins over both for `Card()` but not for `acme.Card()`. In pack `antd`, a loaded library `Badge` makes `Badge.Ribbon()` its struct `Ribbon`, or the R-IMP-007.C4 error "library 'Badge' has no component 'Ribbon'" when it has none, while without the library `Badge.Ribbon("New")` stays the dotted element (C9). Automated in `python/tests/test_libraries.py` (`QualifiedResolutionOrderTests`) and `typescript/tests/unit/libraries.test.ts`.
```
