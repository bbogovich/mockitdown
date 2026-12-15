---
id: R-PACK-003.CR-3
target: R-PACK-003
kind: revision
version: 0.25.15
date: 2026-12-14
issue: 173
summary: "as built (#173): C7 a figure carries the class of every pack in its lineage below the root, so a child's figures take its parent's scoped rules; TC-1 names the test"
from: 6a58c8608b1a
to: 1831d833feb9
---

## Clauses

@ C7 edit
~ The pack's lineage MUST be the chain from the root pack to the pack, [-and -]the stylesheet for a pack MUST include every pack in its lineage, root [-first.-]{+first, and a figure MUST carry the class `mkd-pack-<id>` of every pack in its lineage below the root, root first (only its own for a pack extending the root), so that each one's scoped rules apply.+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -12,2 +12,4 @@
 `own_elements` holds only the pack's own definitions (C6); the lineage is base, fluent, the pack, and its stylesheet
-holds base, then Fluent, then its own CSS before its own token rules (C7, V1).
+holds base, then Fluent, then its own CSS before its own token rules (C7, V1). `python/tests/test_catalyst.py` `test_inherits_swiftui`: a `catalyst`
+figure carries `mkd-pack-swiftui mkd-pack-catalyst`, and the conformance corpus holds every other pack's figure with
+its own class only (C7).
```
