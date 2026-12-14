---
id: R-PACK-034.CR-3
target: R-PACK-034
kind: revision
version: 0.24.0
date: 2026-12-14
issue: 154
summary: "approximate the design system's token values with the pack's own (#154, #155: the developer's answer)"
from: c06ce38a61c4
to: d0f9f3812864
---

## Clauses

@ C1 edit
~ The pack `slds` MUST imitate the Salesforce Lightning Design System 2 (SLDS 2) with its Cosmos theme, as Lightning Experience shows it, with `framework` naming "Salesforce Lightning Design System 2 · Cosmos [-theme,-]{+theme+} [-global styling hooks",-]{+(approximated)",+} `version` "2", the import modules `SLDS` and `Lightning`, and MUST be listed in the Web group after `prime` (R-PACK-008.C1, C9).
@ C3 replace
- Its light tokens MUST take their values from SLDS 2's global styling hooks (`--slds-g-color-*`, `--slds-g-spacing-*`, `--slds-g-radius-*`, `--slds-g-font-*`) as the design system publishes them for the Cosmos theme (`slds2.theme.cosmos.css` of `@salesforce-ux/design-system-2` 2.264.2) — at least the brand blue, the surface and container colours, the borders, the text colours, the error, warning and success colours, the radii and the shadow — and its dark tokens the values SLDS 2 publishes for its dark mode where it publishes them, else a derived dark set that keeps the same roles; each value MUST be recorded as built with the hook it comes from, and a value no hook gives (the browser frame's, the terminal's, the map's and the callout's colours, the glyph on an object tile) MUST be recorded as such. Text MUST use `"Salesforce Sans"` first with system sans-serif fallbacks; the font is not bundled (ADR-16.C1).
+ Its light and dark tokens MUST approximate the look of SLDS 2's Cosmos theme with values of the pack's own (ADR-26.D5) — at least the brand blue, the surface and container colours, the borders, the text colours, the error, warning and success colours, the radii and the shadow. Every value MUST be the pack's own choice: a colour computed from the pack's few base hues by the rule recorded on its implementation page, a size from the pack's own scale. A colour MUST NOT equal the one SLDS 2 gives the same role, except pure white, pure black and transparent; a plain size that any design system uses (a 4-point step, a 1-point border) MAY be the same. The pack's files, its tests and its pages MUST NOT name a styling hook (`--slds-g-*`), and no table maps its values to SLDS 2's. Text and controls MUST keep the contrast WCAG 2.2 AA asks for (4.5:1 for text, 3:1 for large text and for a control's outline) in light and dark, except where disabled. Text MUST use `"Salesforce Sans"` first with system sans-serif fallbacks; the font is not bundled (ADR-16.C1).
@ V1 edit
~ The pack's elements render without a diagnostic, its reference page and gallery entry exist, its record page is recognisably Lightning Experience in {+colours of its own close to +}SLDS 2's Cosmos [-colours,-]{+theme,+} its icons are SLDS's unmodified files with their attribution, and its logo and notice are present.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -30 +30,4 @@
    the breadcrumb, the picture placeholders and the stepper have the colours and shape of C10 (C10).
+7. `SldsPackTests`: the pack's colours are those its rule gives from its base hues; text on each surface and the
+   outline of each control reach C3's contrast in light and dark; no file of the pack, its examples or its reference
+   names a styling hook (`--slds-g-`) (C3).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -9,3 +9,5 @@
 and screenshots of Lightning Experience in the Cosmos theme, and confirm that the colours, the page shell,
-the components and the examples are recognisable; record any difference in the issue as a finding (fixed in
+the components and the examples are recognisable (close, not equal: C3); record any difference in the issue as a finding (fixed in
 the same issue, or a follow-up bug citing the clause).
+The issue that sets or changes the colours also compares each with the original's for the same role, outside the
+repository, and records only that none is equal (C3).
--- a/prose.md
+++ b/prose.md
@@ -3,4 +3,4 @@
 **Rationale.** SLDS is the design system of Salesforce's Lightning Experience; SLDS 2, with its Cosmos theme,
-moves its styling to global styling hooks (`--slds-g-*` CSS custom properties), which map one for one onto a
-pack's tokens. Mockups of Salesforce applications and of apps built on the platform need its page shell
+moves its styling to global styling hooks (`--slds-g-*` CSS custom properties), which name the
+same roles as a pack's tokens. Mockups of Salesforce applications and of apps built on the platform need its page shell
 (global header and navigation bar), its record pages and its list views; those are the pack's examples.
@@ -9,8 +9,9 @@
 `@salesforce-ux/icons` 10.18.1): the pack copies the ones it needs unchanged, with the licence's attribution beside
-them, and a test keeps the copied files byte-identical to the originals. The token values are the styling hooks'. As
-found while building (#140): BSD 3-Clause covers SLDS 1 (`@salesforce-ux/design-system`); the packages that publish the
-SLDS 2 hooks (`@salesforce-ux/design-system-2`, `@salesforce-ux/design-tokens`) ship Salesforce's Terms of Use
-instead. No file of theirs is copied, only the values are used; whether ADR-26.D2 stands on that is asked on #140.
+them, and a test keeps the copied files byte-identical to the originals. The token values are the pack's own
+approximations (ADR-26.D5): the packages that publish the SLDS 2 hooks ship Salesforce's Terms of Use, not the BSD
+licence of SLDS 1, and the developer chose on 2026-12-14 (#154) to approximate them.
 
-**The values and their hooks** are listed on the implementation page *Salesforce Lightning (slds)*.
+**The values** and the rule that makes them are on the implementation page *Salesforce Lightning (slds)*. The
+comparison with SLDS 2 that C3 needs is made once, while building, and only its result is recorded: a list of the
+originals in a test would publish them again.
 
```
