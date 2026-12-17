---
id: R-PACK-034.CR-5
target: R-PACK-034
kind: correction
version: 0.27.4
date: 2026-12-16
issue: "#222"
summary: "as built (#222): the handheld packs stand in the Retro Mobile group and the Web packs where their names put them (R-PACK-012.C9, C10)"
from: fe6ba53a489d
to: c9573ce65cf4
---

## Clauses

@ C1 edit
~ The pack `slds` MUST imitate the Salesforce Lightning Design System 2 (SLDS 2) with its Cosmos theme, as Lightning Experience shows it, with `framework` naming "Salesforce Lightning Design System 2 · Cosmos theme (approximated)", `version` "2", the import modules `SLDS` and `Lightning`, and MUST be listed in the Web group [-after-]{+where+} [-`prime`-]{+its name puts it+} (R-PACK-008.C1, [-C9).-]{+C9; R-PACK-012.C9).+}
@ C11 edit
~ The example site MUST have a page for the pack in the Web [-section-]{+section,+} [-after-]{+where+} [-PrimeVue,-]{+its name puts it (R-PACK-012.C9),+} and the reference page and `shared/reference/slds.json` MUST be generated (R-PACK-012).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -11,4 +11,4 @@
 2. `test_packs.py` (every element renders), `gen_reference.py --check`, `test_no_duplicated_css_runs` and the
-   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group directly after
-   `prime` (R-PACK-008.TC-1) and the example site has its page (C6, C9, C11).
+   gallery's every-pack test (R-WEB-004.TC-1) pass with the pack; it is listed in the Web group where its name
+   puts it (R-PACK-008.TC-1, R-PACK-012.TC-3) and the example site has its page (C6, C9, C11).
 3. `SldsIconTests`: every file in `shared/packs/slds/icons/` is listed in `icons/SOURCES.json` with its path in
```
