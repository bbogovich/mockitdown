---
id: R-PACK-044.CR-3
target: R-PACK-044
kind: correction
version: 0.27.4
date: 2026-12-16
issue: "#222"
summary: "as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10)"
from: 6aba521440c7
to: 849a46978885
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -11,3 +11,3 @@
 2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the gallery's
-   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group directly after `fluent-web` (R-PACK-008.TC-1), the
+   every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name puts it (R-PACK-008.TC-1, R-PACK-012.TC-3), the
    example site has its page, and the roadmap page no longer lists it.
```
