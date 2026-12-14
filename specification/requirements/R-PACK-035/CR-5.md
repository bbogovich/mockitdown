---
id: R-PACK-035.CR-5
target: R-PACK-035
kind: correction
version: 0.24.3
date: 2026-12-14
issue: 158
summary: "as built (#158): the screen may cut the empty padding below the work item where a wider font wraps its summary (TC-1)"
from: f114b61c969b
to: c63c2a3c14c0
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -28,4 +28,7 @@
    key with the story's mark, its summary, child work items and activity left of the status button and the details panel,
-   whose values line up; neither overflows its screen; every comment, those of `product-page` too, has no bubble, and the
-   examples' comments have C13's avatar, line of author and time, and dotted actions (C10, C13).
+   whose values line up; neither is wider than its screen, and the
+   screen's lower edge cuts off no more than the empty padding below the content, as where a wider font wraps the summary;
+   every comment, those of `product-page` too, has no bubble, and the
+   examples' comments have C13's avatar, line of author and time, and dotted actions. The test runs a second time in a Linux reader's wider
+   letters (R-WEB-005.C7), with the same result (C10, C13).
 7. `AtlassianPackTests` (with `own_colours.py`): the pack's colours and shadows are those its rule (`tools/pack_colours.py`)
```
