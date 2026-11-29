---
id: R-API-003.CR-3
target: R-API-003
kind: correction
version: 0.19.12
date: 2026-11-29
issue: 75
summary: "as built (#75): TC-1 no longer lists imports and import_paths as pending; -I is covered by R-CLI-002.TC-1"
from: d64089f0538b
to: 8598a778dad1
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -8,3 +8,3 @@
 M-OPT-1 with its default and no other — a field a queued issue adds or retires is listed in the test
-with that issue (`imports` #75, `edit` #23, `libraries` #78; `import_paths`, retired by #75); assigning a
+with that issue (`edit` #23, `libraries` #78); assigning a
 field raises `FrozenInstanceError`; `RenderOptions(pack="fluent").with_overrides(device="phone", nope=1)`
@@ -15,2 +15,2 @@
 `--app`, `--elements`, `-A`, `-P`, `--no-embed`) reaches `render` with the corresponding option, and the
-file sets `source_path` (C2). `-I` is covered with R-IMP-002 (#75).
+file sets `source_path` (C2). `-I` is covered by R-CLI-002.TC-1.
```
