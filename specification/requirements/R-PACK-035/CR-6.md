---
id: R-PACK-035.CR-6
target: R-PACK-035
kind: correction
version: 0.27.4
date: 2026-12-16
issue: "#222"
summary: "as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10)"
from: c63c2a3c14c0
to: 5d98a4b3367e
---

## Clauses

@ C1 edit
~ The pack `atlassian` MUST imitate the Atlassian Design System (ADS) in its current visual refresh — its design tokens, its Atlaskit React components and the refreshed typography and iconography — as Jira and Confluence Cloud show it, with `framework` naming "Atlassian Design System · Atlaskit, visual refresh (approximated)", `version` naming the refresh, the import modules `Atlassian` and `Atlaskit`, and MUST be listed in the Web group [-after-]{+where+} [-`slds`-]{+its name puts it+} (R-PACK-008.C1, [-C9).-]{+C9; R-PACK-012.C9).+}
@ C11 edit
~ The example site MUST have a page for the pack in the Web [-section-]{+section,+} [-after-]{+where+} [-SLDS,-]{+its name puts it (R-PACK-012.C9),+} and the reference page and `shared/reference/atlassian.json` MUST be generated (R-PACK-012).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -11,4 +11,4 @@
 2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the
-   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group directly after
-   `slds` (R-PACK-008.TC-1) and the example site has its page (C6, C9, C11).
+   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name
+   puts it (R-PACK-008.TC-1, R-PACK-012.TC-3) and the example site has its page (C6, C9, C11).
 3. `AtlassianArtworkTests`: `shared/packs/atlassian/` holds only `pack.json` and `pack.css` (no copied icon or
```
