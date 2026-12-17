---
id: R-PACK-049.CR-1
target: R-PACK-049
kind: correction
version: 0.27.5
date: 2026-12-16
issue: "#223"
summary: "as built (#223): the header tabs are eight, History after Gallery on both sites; the History's checks cover the pages written so far, the timeline leaves out the Core and Wireframe packs, which imitate no system, and links an era section once its page exists"
from: bab4791a439e
to: 58608eab1d19
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -7,5 +7,6 @@
 1. Python test (`test_history.py`): the example site's menu has a History tab after Gallery whose entries are the
-   nine pages of C1 in that order, and each file exists.
-2. The timeline table of `history/index.md` names every shipped, non-hidden pack outside the Web group, with a year,
-   a link to an existing section of an era page and a link to the pack page.
+   pages of C1 written so far, in that order, and no other page is in `docs/history/`; once all nine exist, all nine.
+2. The timeline table of `history/index.md` names every shipped, non-hidden pack outside the
+   Core, Wireframe and Web groups (`base` and `sketch` imitate no system) once, with a year, a link to an existing
+   section of its era page once that page is written, and a link to the pack page.
 3. Every era section about a system with a pack contains a `mockitdown` block in that pack and a link to the pack page.
```
