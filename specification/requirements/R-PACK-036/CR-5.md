---
id: R-PACK-036.CR-5
target: R-PACK-036
kind: correction
version: 0.31.5
date: 2026-12-21
issue: "#258"
summary: "as built (#258): C12's notice names XRX Brandco LLC as the owner of Xerox, as Xerox's website terms state it, and says Alto is not on Xerox's current trademark list; the pack page cites both Xerox pages"
from: 6549d6a9dd3e
to: 8c849a1f8191
---

## Clauses

@ C12 edit
~ No logo MUST be drawn, since the Alto's software showed none (ADR-16), and the pack MUST declare the `trademarks` notice "Xerox [-and-]{+is a trademark of XRX Brandco LLC. The+} Alto [-are-]{+was+} [-trademarks-]{+a computer+} of Xerox [-Corporation."-]{+Corporation; Xerox's current trademark list does not include Alto.", naming the owner as Xerox's website terms state it, and the pack page MUST cite the Xerox pages it was checked on+} (R-PACK-008.C11, C13).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -20,3 +20,3 @@
 4. `XeroxAltoPackTests` checks `xerox-alto-desktop`'s index entry (`packs: ["xerox-alto"]`, device `desktop`, chrome `none`, title
-   starting as C9 says), the parts C9 names, and no colour written in the pattern; no logo glyph or mask in the pack; the notice "Xerox and Alto are trademarks of Xerox Corporation." (C9, C12).
+   starting as C9 says), the parts C9 names, and no colour written in the pattern; no logo glyph or mask in the pack; the notice "Xerox is a trademark of XRX Brandco LLC. The Alto was a computer of Xerox Corporation; Xerox's current trademark list does not include Alto.", and the pack page citing Xerox's website terms (C9, C12).
 5. `period.spec.mjs` and `test_period.py` run for `xerox-alto`: a shared example shown in the pack paints only black and
```
