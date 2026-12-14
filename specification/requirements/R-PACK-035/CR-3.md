---
id: R-PACK-035.CR-3
target: R-PACK-035
kind: revision
version: 0.24.0
date: 2026-12-14
issue: 155
summary: "approximate the design system's token values with the pack's own (#154, #155: the developer's answer)"
from: f14c8cbd8a8a
to: 28ec68d1e4c7
---

## Clauses

@ C1 edit
~ The pack `atlassian` MUST imitate the Atlassian Design System (ADS) in its current visual refresh — its design tokens, its Atlaskit React components and the refreshed typography and iconography — as Jira and Confluence Cloud show it, with `framework` naming "Atlassian Design System · Atlaskit, [-design-]{+visual+} [-tokens-]{+refresh+} [-(visual refresh)",-]{+(approximated)",+} `version` naming the refresh, the import modules `Atlassian` and `Atlaskit`, and MUST be listed in the Web group after `slds` (R-PACK-008.C1, C9).
@ C3 edit
~ Its light and dark tokens MUST [-take their values from-]{+approximate+} the [-colour,-]{+look+} [-elevation,-]{+of+} [-spacing, radius and typography tokens ADS documents for its-]{+ADS's+} light and dark themes [-(`color.background.*`,-]{+with+} [-`color.text.*`,-]{+values+} [-`color.border.*`,-]{+of+} [-`color.icon.*`,-]{+the+} [-`elevation.surface.*`,-]{+pack's+} [-`space.*`,-]{+own+} [-`radius.*`)-]{+(ADR-26.D5)+} — at least the brand and selected blues, the neutral surfaces and their raised and overlay elevations, the text and subtle text, the borders, and the danger, warning, success, discovery and information [-accents-]{+accents.+} [-—-]{+Every+} [-written-]{+value+} [-as-]{+MUST be+} the pack's own [-tokens-]{+choice:+} [-(ADR-26.D3),-]{+a+} [-each-]{+colour+} [-value-]{+computed from the pack's few base hues by the rule+} recorded [-as-]{+on+} [-built-]{+its+} [-with-]{+implementation page, a size from+} the {+pack's own scale. A colour MUST NOT equal the one ADS gives the same role, except pure white, pure black and transparent; a plain size that any design system uses (a 4-point step, a 1-point border) MAY be the same. The pack's files, its tests and its pages MUST NOT name an ADS +}token{+ (`color.background.*`+} and the [-documentation-]{+like),+} [-page-]{+and+} [-it-]{+no+} [-comes-]{+table+} [-from;-]{+maps its values to ADS's. Text and controls MUST keep the contrast WCAG 2.2 AA asks for (4.5:1 for text, 3:1 for large text and for+} a [-value-]{+control's+} [-ADS's-]{+outline)+} [-public-]{+in+} [-pages do not give (the numbers of its font weights, the callout's, note's, terminal's-]{+light+} and [-map's-]{+dark,+} [-colours,-]{+except+} [-the-]{+where+} [-11-point caption, the button height read off the documentation's own examples) MUST be recorded as the pack's choice.-]{+disabled.+} No ADS package or token file is read (ADR-26.D3). Text MUST use `"Atlassian Sans"` first, then `"Charlie Text"`, then system sans-serif fallbacks; fonts are not bundled (ADR-16.C1).
@ V1 edit
~ The pack's elements render without a diagnostic, its reference page and gallery entry exist, its board is recognisably Jira in {+colours of its own close to +}ADS's [-refreshed colours,-]{+refresh,+} no ADS file is copied, and its logos and notice are present.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -30 +30,4 @@
    examples' comments have C13's avatar, line of author and time, and dotted actions (C10, C13).
+7. `AtlassianPackTests`: the pack's colours are those its rule gives from its base hues; text on each surface and the
+   outline of each control reach C3's contrast in light and dark; no file of the pack, its examples or its reference
+   names an ADS token (`color.text.`, `color.background.`, `color.border.`, `color.icon.`, `elevation.surface.`) (C3).
--- a/TC-M1.md
+++ b/TC-M1.md
@@ -9,3 +9,5 @@
 (https://atlassian.design/components) and screenshots of Jira and Confluence Cloud after the visual refresh,
-and confirm that the colours, the navigation, the components, the icons and the examples are recognisable;
+and confirm that the colours, the navigation, the components, the icons and the examples are recognisable (close, not equal: C3);
 record any difference in the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
+The issue that sets or changes the colours also compares each with the original's for the same role, outside the
+repository, and records only that none is equal (C3).
--- a/prose.md
+++ b/prose.md
@@ -10,4 +10,6 @@
 own licence restricts its use to Atlassian add-ons and forbids distribution and derivative works. mockitdown
-is not an add-on, so the pack copies no ADS file: its icons and logos are drawn anew, and its token values are
-the documented colours and sizes written as the pack's own tokens. Fidelity of the icons is checked by eye
+is not an add-on, so the pack copies no ADS file: its icons and logos are drawn anew, and its token values are its
+own approximations (ADR-26.D5), because the licence may cover the documented values too (the developer's answer of
+2026-12-14 to #155). The comparison with ADS that C3 needs is made once, while building, and only its result is
+recorded: a list of the originals in a test would publish them again. Fidelity of the icons is checked by eye
 (TC-M1).
```
