---
id: R-PACK-018.CR-7
target: R-PACK-018
kind: editorial
version: 0.24.6
date: 2026-12-14
summary: "audit 2026-12-14: wording"
from: 4db630dbd3e0
to: 6728126a6be7
---

## Clauses

(none)

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -40,2 +40,2 @@
 
-**As built (audit 2026-12-14).** Besides the platform partials (`android-system`, `apple-system`, `gnome-system`, `plasma-system`, `material3`, `mac-1bit`, `one-bit`, `crt`, `win-button`), `shared/packs/_partials/` holds `own-palette.css`, which `slds` and `atlassian` include (#154, #155): the rules by which text in a named colour takes the ink token of its hue, a rating the star's, and text in the accent colour the link token, so that the packs whose colours are their own (ADR-26.D5, M-PACK-4) keep their contrast; R-PACK-034.C10 and R-PACK-035 state the obligation. `slds-icons.css` is written by `python/tools/gen_slds_icons.py` (A-TOOLS-1).
+**As built (audit 2026-12-14).** Besides the platform partials (`android-system`, `apple-system`, `gnome-system`, `plasma-system`, `material3`, `mac-1bit`, `one-bit`, `crt`, `win-button`), `shared/packs/_partials/` holds `own-palette.css`, which `slds` and `atlassian` include (#154, #155): the rules by which text in a named colour takes the ink token of its hue, a rating the star's, and text in the accent colour the link token, so that the packs whose colours are their own (ADR-26.D5, M-PACK-4) keep their contrast; R-PACK-034.C10 and the matching clause of R-PACK-035 state the obligation. `slds-icons.css` is written by `python/tools/gen_slds_icons.py` (A-TOOLS-1).
```
