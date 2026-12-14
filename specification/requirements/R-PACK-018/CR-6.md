---
id: R-PACK-018.CR-6
target: R-PACK-018
kind: clarification
version: 0.24.6
date: 2026-12-14
summary: "as built (audit 2026-12-14): the own-palette partial"
from: f4260c0f6c49
to: 4db630dbd3e0
---

## Clauses

(none)

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -39 +39,3 @@
 **Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
+
+**As built (audit 2026-12-14).** Besides the platform partials (`android-system`, `apple-system`, `gnome-system`, `plasma-system`, `material3`, `mac-1bit`, `one-bit`, `crt`, `win-button`), `shared/packs/_partials/` holds `own-palette.css`, which `slds` and `atlassian` include (#154, #155): the rules by which text in a named colour takes the ink token of its hue, a rating the star's, and text in the accent colour the link token, so that the packs whose colours are their own (ADR-26.D5, M-PACK-4) keep their contrast; R-PACK-034.C10 and R-PACK-035 state the obligation. `slds-icons.css` is written by `python/tools/gen_slds_icons.py` (A-TOOLS-1).
```
