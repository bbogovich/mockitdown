---
id: R-PACK-050.CR-2
target: R-PACK-050
kind: correction
version: 0.29.2
date: 2026-12-17
issue: "#237"
summary: "as built (#237): C1 names one import module, OpenStep, matched in any case so import OPENSTEP selects it too; two names differing only in case collide"
from: 5c733588b239
to: 164b0e605004
---

## Clauses

@ C1 edit
~ The pack `openstep` MUST imitate OPENSTEP 4.2 for Mach, the final release of the NeXTSTEP line, on a colour display, with `framework` naming it, `version` "OPENSTEP 4.2", the import [-modules-]{+module+} [-`OPENSTEP`-]{+`OpenStep`,+} [-and-]{+which+} [-`OpenStep`-]{+an+} [-(which-]{+import+} [-the-]{+matches in any case, so that `import OPENSTEP` selects it too (the+} `nextstep` pack no longer [-accepts;-]{+accepts it;+} it keeps `NeXTSTEP` and `AppKitNeXT`), and the menu label "OPENSTEP 4.2 (<year>)" with the year of its release confirmed at a primary source; it MUST stand in the Retro group in its year's place (R-PACK-008.C9, R-PACK-012.C9).

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -18,2 +18,2 @@
 the two arrows, Reply, Forward and Lotus Improv's icon stay black: the first five are button glyphs, and no
-source shows Improv's icon in colour.
+source shows Improv's icon in colour. The pack lists one module, `OpenStep`: imports are matched in any case and two names differing only in case would collide, so `import OPENSTEP` reaches the same pack.
```
