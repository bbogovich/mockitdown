---
id: ADR-26.CR-1
target: ADR-26
kind: revision
version: 0.24.0
date: 2026-12-14
issue: 154
summary: "approximate the design system's token values with the pack's own (#154, #155: the developer's answer)"
from: cb570edb7728
to: 83ae37031e70
---

## Clauses

@ D2 edit
~ `slds` copies the SLDS icons it maps byte for byte from the Salesforce icon set (CC BY-ND 4.0, SRC-28#licences) into `shared/packs/slds/icons/`, unchanged — colour and size are applied by the stylesheet when the icon is drawn, never by editing the file — and ships the licence's attribution (`shared/packs/slds/icons/LICENSE.md`: the work, Salesforce, Inc. as licensor, the licence and its URL, and the statement that the files are unmodified) beside them; its [-stylesheet-]{+token+} [-takes-]{+values are the pack's own approximations (D5), because the packages that publish+} SLDS 2's [-published-]{+styling+} [-styling-hook-]{+hooks+} [-values-]{+(`@salesforce-ux/design-system-2`+} [-(BSD-]{+2.264.2, `@salesforce-ux/design-tokens` 4.1.0, checked 2026-12-14) ship Salesforce's Terms of Use, and BSD+} 3-Clause [-code)-]{+covers+} [-as-]{+SLDS+} [-token-]{+1+} [-values without copying SLDS's CSS files.-]{+only.+}
@ D3 edit
~ `atlassian` copies no file of the Atlassian Design System — no icon, logo, token or component source — because ADS's licence (https://atlassian.design/license, checked 2026-11-29) limits use to Atlassian add-ons and forbids distribution and derivative works, although its npm packages declare Apache-2.0; the pack's icons and logos are drawn anew in the repository in ADS's visual style, and its token values are the [-colours, sizes and spacings ADS documents, written as the -]pack's own [-tokens.-]{+approximations (D5), because the licence counts the documentation as part of ADS (read again 2026-12-14).+}
@ D5 insert after D4
+ Where a design system's terms do not clearly allow its token values to be redistributed, a pack uses values of its own that approximate the look: a palette built in the repository by a rule of its own (a few hues chosen by eye, shades computed from them), sizes from the pack's own scale, and token names of its own; it names no token of the system and publishes no table that maps its values to the system's.
@ O4 insert after O3
+ rejected: keeping the published SLDS 2 and documented ADS values and recording their terms — the developer chose approximation on 2026-12-14 (#154, #155).
@ O5 insert after O4
+ rejected: SLDS 1's BSD-licensed values for `slds` — the pack would no longer look like SLDS 2.
@ C3 insert after C2
+ `slds` and `atlassian` differ slightly in colour from the products they imitate; R-PACK-034.TC-M1 and R-PACK-035.TC-M1 judge them recognisable, not equal.

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -4,4 +4,5 @@
 
-**Decision.** Check the licence first and follow it: copy SLDS's icons unchanged with attribution, and draw
-the Atlassian pack's artwork anew. Both packs carry trademark notices.
+**Decision.** Check the licence first and follow it: copy SLDS's icons unchanged with attribution, draw
+the Atlassian pack's artwork anew, and give both packs colours and sizes of their own that approximate the
+originals (the developer's answer of 2026-12-14 to #154 and #155: "approximate"). Both packs carry trademark notices.
 
```
