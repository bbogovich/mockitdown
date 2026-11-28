---
id: R-PACK-012.CR-6
target: R-PACK-012
kind: revision
version: 0.17.0
date: 2026-11-28
issue: 129
summary: "SRC-24 (#129): a Designer header tab after the first tab, with the designer demo and its help page (F-22, R-WEB-008): C6 seven top-level sections, Designer second, TC-1"
from: d3213e1b9602
to: 951b1e78f123
---

## Clauses

@ meta.source
- [SRC-6, SRC-7, SRC-17]
+ [SRC-6, SRC-7, SRC-17, SRC-24]
@ C6 edit
~ Both published sites (documentation and example site) MUST enable header tabs and list the same [-six-]{+seven+} top-level sections in the order User guide,{+ Designer,+} Gallery, Definition, Specification, Implementation, Reference; a section built elsewhere (by the other site,{+ the designer demo at `/designer/`, R-WEB-008.C9,+} or the pack gallery at `/gallery/`, R-WEB-004.C27) is a link to its published URL.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -7,5 +7,6 @@
 Python test (`test_site_nav.py`): the top-level `nav` entries of `python/examples/site/mkdocs.yml` are
-User guide, Gallery, Definition, Specification, Implementation and Reference in that order, Gallery being the
-absolute URL `https://bbogovich.github.io/mockitdown/gallery/`, with `navigation.tabs` and
+User guide, Designer, Gallery, Definition, Specification, Implementation and Reference in that order, Designer
+being the absolute URL `https://bbogovich.github.io/mockitdown/designer/` and Gallery
+`https://bbogovich.github.io/mockitdown/gallery/`, with `navigation.tabs` and
 `navigation.tabs.sticky` enabled. The published-site test of the Pages workflow (R-WEB-004.TC-9, step 5)
-checks the same six tabs, in order, in the built pages of both sites.
+checks the same seven tabs, in order, in the built pages of both sites.
```
