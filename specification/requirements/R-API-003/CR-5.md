---
id: R-API-003.CR-5
target: R-API-003
kind: correction
version: 0.26.13
date: 2026-12-15
issue: "#193"
summary: "as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform"
from: 6bcfaa2bdce8
to: 32b9865cf3b4
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -13,3 +13,3 @@
 the field of the same name; `mockitdown render` with every rendering flag (`--pack`, `--default-pack`,
-`--device`, `--appearance`, `--width`, `--height`, `--chrome`, `--title`, `--windowed`, `--menubar`,
+`--device`, `--platform`, `--appearance`, `--width`, `--height`, `--chrome`, `--title`, `--windowed`, `--menubar`,
 `--app`, `--elements`, `-A`, `-P`, `--no-embed`) reaches `render` with the corresponding option, and the
```
