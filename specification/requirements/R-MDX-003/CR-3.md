---
id: R-MDX-003.CR-3
target: R-MDX-003
kind: correction
version: 0.19.15
date: 2026-11-29
issue: 78
summary: "as built (#78): the fence error of a library name that is not an identifier (C6); TC-1 names its tests"
from: c8acf9a03b8b
to: ba8ec43f4427
---

## Clauses

@ C6 edit
~ If `library` is not an identifier (a letter or `_`, then letters, digits or `_`), then the fence MUST report [-a-]{+the+} fence error [-naming-]{+"fence+} [-it-]{+option library='x' is not an identifier"+} and render the block as a mockup (R-IMP-008).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,2 +6,2 @@
 
-A fence with `library="cards"` is accepted by the validator with no fence error (C1); `library="my-cards"` produces the fence error naming `library` and the block renders as a mockup (C6). Automated in `python/tests/`.
+A fence with `library="cards"` is accepted by the validator with no fence error (C1); `library="my-cards"` produces the fence error naming `library` and the block renders as a mockup (C6). Automated in `python/tests/test_markdown_ext.py` `LibraryAttributeTests`.
```
