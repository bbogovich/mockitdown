---
id: R-PACK-025.CR-8
target: R-PACK-025
kind: correction
version: 0.27.7
date: 2026-12-16
issue: "#227"
summary: "as built (#227): TC-1 step 1 places beos after win95, then cde and macos9 in year order (R-PACK-012.C9), as the Retro menu is again"
from: 2ae8df179776
to: 7bfa65d40b03
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -19,3 +19,3 @@
    `BButton(…).defaultButton()` renders `data-variant="default"`; the stylesheet holds the parts of C3 to C7; the
-   pack is placed after `win95` and before `macos9` (C1–C8).
+   pack is placed after `win95`, followed by `cde` and `macos9` in year order (R-PACK-012.C9) (C1–C8).
 2. `test_packs.py` (every element renders), `gen_reference.py --check` (declared samples render without a
```
