---
id: R-REPO-003.CR-9
target: R-REPO-003
kind: correction
version: 0.17.3
date: 2026-11-28
issue: 107
summary: "as built (#107): C6 the reference JSON carries trademarks (notice or null); TC-3 checks it"
from: 7726b89f704b
to: c04fa29842f2
---

## Clauses

@ C6 edit
~ Each `shared/reference/<pack>.json` MUST be an object with `id`, `name`, `framework`, `version`, `modules`, `device`, `chrome`, `group` (its Reference menu [-group)-]{+group), `trademarks` (the pack's notice, R-PACK-008.C11, or null)+} and `elements`, the elements in Reference page order (own elements, then inherited core elements, each by name).

## Files

```diff
--- a/TC-3.md
+++ b/TC-3.md
@@ -6,2 +6,2 @@
 
-Automated by `python/tests/test_shared.py` (`ReferenceJsonTests`): `index.json` lists the groups, and every pack it names has a `<pack>.json` with its id and elements carrying exactly the keys of C7; `python/tests/test_examples.py` runs `gen_reference.py --check`.
+Automated by `python/tests/test_shared.py` (`ReferenceJsonTests`): `index.json` lists the groups, and every pack it names has a `<pack>.json` with its id and elements carrying exactly the keys of C7, and `mac-classic.json` and `winxp.json` carry their `trademarks` notice where `base.json` and `lcars.json` have null (C6); `python/tests/test_examples.py` runs `gen_reference.py --check`.
```
