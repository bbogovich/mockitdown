---
id: R-PACK-008.CR-7
target: R-PACK-008
kind: revision
version: 0.15.0
date: 2026-11-28
summary: "SRC-22: C10 and TC-2: a full-desktop example and two application mimics for gsos and each pack of C8"
from: 0bf899f462df
to: ddf90fbd04c1
---

## Clauses

@ meta.source
- [SRC-2, SRC-4, SRC-5, SRC-6, SRC-7, SRC-18]
+ [SRC-2, SRC-4, SRC-5, SRC-6, SRC-7, SRC-18, SRC-22]
@ C10 insert after C9
+ The gallery MUST show, for `gsos` and for each pack of C8, at least one full-desktop example — the system's desktop (a handheld's home screen or launcher) with its file manager or launcher window, its menu bar, and its disk or volume icons and Trash where the system has them — and at least two examples mimicking applications that were well known on that system, each a pattern of `shared/patterns/` whose index entry names the pack (R-WEB-004.C14), with neutral glyphs in place of trademarked logos (ADR-16) and the application named descriptively in the entry's title. The pack's own requirement names its examples; `win1` keeps its single example (R-PACK-020.C9), which the developer accepted (SRC-22).

## Files

```diff
--- /dev/null
+++ b/TC-2.md
@@ -0,0 +1,16 @@
+---
+id: TC-2
+title: Retro and handheld system examples
+verifies: [C10]
+---
+
+Automated, grown by each pack issue of C8 and by the `gsos` examples issue:
+
+1. `python/tests/test_retro_packs.py` (`SystemExamplesTests`): for `gsos` and every built pack of C8,
+   `shared/patterns/index.json` has at least three entries whose `packs` name the pack — one whose id ends
+   in `-desktop` and at least two application mimics — each file exists, imports no module other than the
+   pack's, and renders without an error diagnostic (C10).
+2. The gallery's every-pack test (R-WEB-004.TC-1) renders them for the pack (C10).
+
+Manual: the pack's issue compares the examples side by side with the reference screenshots its own
+requirement's TC-M1 names (C10).
```
