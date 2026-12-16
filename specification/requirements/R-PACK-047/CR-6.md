---
id: R-PACK-047.CR-6
target: R-PACK-047
kind: correction
version: 0.26.20
date: 2026-12-16
issue: "#212"
summary: "as built (#212): the Mac's date field, radio buttons, switch, alert and smaller controls at desktop and wide; a phone's columns form has its button among the controls; a platform's Reference page names its own version"
from: 656300037861
to: bf0a94fdb64f
---

## Clauses

@ C6 edit
~ The Reference section MUST have one page and one menu entry per platform, in the platform's group, the page listing the elements available on that platform, those available on no other platform first, with its devices, {+the version it imitates (the framework's name and that platform's own version, no other platform's), +}and every mockup drawn with that `platform`; the default platform's page keeps the address `reference/<pack>.md`, another's is `reference/<pack>-<platform>.md`. Each page MUST link to the pack's other platforms and say that all share one import.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -13,3 +13,3 @@
 4. `gen_reference.py --check` passes; `index.json` and the Reference menu list one entry per platform in its group; each page
-   lists exactly the elements available there, in the order of C6, and links to the others.
+   lists exactly the elements available there, in the order of C6, names its own platform's version alone, and links to the others.
 5. `mockitdown packs` lists the pack once with its platforms. The conformance corpus holds cases for C4 and both variants match.
```
