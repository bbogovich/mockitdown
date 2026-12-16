---
id: R-PACK-007.CR-4
target: R-PACK-007
kind: correction
version: 0.26.26
date: 2026-12-16
issue: "#218"
summary: "audit #218: as built — swiftui's six systems and later examples (R-PACK-008.C1, C39), the markup contract and partials (R-PACK-007.C1-C3), designer choice written <pack>/<platform> (R-PACK-047.C9), swiftui-mac-controls and role families watch and windows (A-PACK-2, A-REND-1); R-PACK-008 move recorded as not safe"
from: e2ef592f6acb
to: e5485847cd92
---

## Clauses

@ C1 edit
~ Every selector in a non-base pack's [-`pack.css`-]{+`pack.css`, after the stylesheet partials it includes are resolved (R-PACK-018),+} MUST start with `.mkd-pack-<id>` (the pack's figure [-class),-]{+class; a partial writes it `.mkd-scope`),+} so a pack's rules never apply outside its own figures.
@ C2 edit
~ A pack's `pack.css` other than [-`base`-]{+`base`, and the partials it includes,+} MUST NOT contain `data-appearance` or `prefers-color-scheme`; appearance MUST be expressed through tokens only.
@ C3 edit
~ Pack CSS MUST select markup only through the markup contract: {+the classes and `data-*` attributes of the figure and its frames (`mkd-frame`, `data-device`, `data-chrome`, `data-fit`, `data-idiom`; R-REND-001), the +}role classes `mkd-<role>`, part classes `mkd-<role>__<part>`, {+modifier classes `mkd-<role>--<modifier>`, `data-el` (R-REND-002), the view attributes of R-REND-003 +}and the{+ role-specific+} `data-*` attributes the [-renderer-]{+role+} [-emits-]{+catalogue+} [-(R-REND-002, R-REND-003).-]{+lists.+}

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -4,2 +4,4 @@
 
+**As built (audit 2026-12-16).** The `swiftui` pack's `pack.css` is now a list of includes of its partials, so C1 and C2 read the stylesheet after they are resolved, and the contract test reads `pack.css` and the partials resolved into it. C3 named only role and part classes; the packs' CSS also selects the frame (`.mkd-frame` and its `data-device`, `data-chrome`, `data-idiom`), modifier classes (`mkd-chrome--window`) and `data-el`, and C3 now lists them.
+
 **Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.
```
