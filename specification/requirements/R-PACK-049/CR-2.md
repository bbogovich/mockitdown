---
id: R-PACK-049.CR-2
target: R-PACK-049
kind: correction
version: 0.30.4
date: 2026-12-18
issue: "#235"
summary: "as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label"
from: 58608eab1d19
to: 567c493011cf
---

## Clauses

@ C5 edit
~ Each History page MUST end with a section headed Sources in which its footnotes are listed, and every footnote MUST be referenced and every reference [-defined.-]{+defined; a footnote label MUST name the same source on every History page that uses it.+}

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -8,3 +8,4 @@
    definition is referenced; every definition holds an absolute `https` URL and a date in the form
-   `checked YYYY-MM-DD`; the page's last level-two heading is Sources and the footnotes follow it.
+   `checked YYYY-MM-DD`; the page's last level-two heading is Sources and the footnotes follow it; a label defined on several pages
+   holds the same addresses on each (`test_a_footnote_label_names_one_source_on_every_page`).
 2. No paragraph of a History page that states a year (four digits from 1940 to the present) lacks a footnote reference.
```
