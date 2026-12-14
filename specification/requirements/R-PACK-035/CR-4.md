---
id: R-PACK-035.CR-4
target: R-PACK-035
kind: correction
version: 0.24.2
date: 2026-12-14
issue: 155
summary: "as built (#155): named colours take the ink tokens in both appearances, a rating the star token, accent text the link token; the outline of a button, a segmented control or a stepper may be faint; TC-1 steps 7 and 8, the rendered contrast"
from: 28ec68d1e4c7
to: f114b61c969b
---

## Clauses

@ C3 edit
~ Its light and dark tokens MUST approximate the look of ADS's light and dark themes with values of the pack's own (ADR-26.D5) — at least the brand and selected blues, the neutral surfaces and their raised and overlay elevations, the text and subtle text, the borders, and the danger, warning, success, discovery and information accents. Every value MUST be the pack's own choice: a colour computed from the pack's few base hues by the rule recorded on its implementation page, a size from the pack's own scale. A colour MUST NOT equal the one ADS gives the same role, except pure white, pure black and transparent; a plain size that any design system uses (a 4-point step, a 1-point border) MAY be the same. The pack's files, its tests and its pages MUST NOT name an ADS token (`color.background.*` and the like), and no table maps its values to ADS's. Text and controls MUST keep the contrast WCAG 2.2 AA asks for (4.5:1 for text, 3:1 for large [-text-]{+text, for the outline of a field, a checkbox and a radio button,+} and for a [-control's-]{+status+} [-outline)-]{+icon)+} in light and dark, except where [-disabled.-]{+disabled; the outline of a button, a segmented control or a stepper MAY be fainter, as ADS draws it, because its label or icon shows the control.+} No ADS package or token file is read (ADR-26.D3). Text MUST use `"Atlassian Sans"` first, then `"Charlie Text"`, then system sans-serif fallbacks; fonts are not bundled (ADR-16.C1).
@ C10 edit
~ The gallery MUST show the pack's own examples before the shared ones (R-WEB-004.C33), each a pattern of `shared/patterns/` with `"packs": ["atlassian"]`, device `desktop` and chrome `browser`: `atlassian-board` (a Jira-like Scrum board: the top navigation, the project's side navigation, the board's header with sprint, filters and avatars, and columns To do, In progress, In review and Done holding issue cards), `atlassian-page` (a Confluence-like page: the top navigation, the space's side navigation with its page tree and the page selected in it, breadcrumbs and the page's actions, then in a centred column the page title, byline, headings, an information panel, a ruled table, a comment with its reply and the field for a new one) and `atlassian-issue` (a Jira-like issue view: the issue's key at the end of its breadcrumbs, its summary, description, child work items and activity with comments, beside its status button over the details panel of assignee, reporter, labels, priority, parent, due date, sprint and story points); application content is invented (ADR-16.C2), and the example site's Atlassian page MUST show `atlassian-board` and `atlassian-page`. Every shared example MUST render in `atlassian` without a diagnostic, its controls in ADS's style, with no variant or [-omission.-]{+omission; in both appearances a text, label or button in a named colour MUST take the pack's ink token of that hue, and a rating's stars the star token, because the palette's shades are made for areas; text in the accent colour MUST take the link token unless the author tinted it, so that they keep C3's contrast.+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -30,4 +30,8 @@
    examples' comments have C13's avatar, line of author and time, and dotted actions (C10, C13).
-7. `AtlassianPackTests`: the pack's colours are those its rule gives from its base hues; text on each surface and the
-   outline of each control reach C3's contrast in light and dark; no file of the pack, its examples or its reference
+7. `AtlassianPackTests` (with `own_colours.py`): the pack's colours and shadows are those its rule (`tools/pack_colours.py`)
+   gives from its base hues, and its stylesheet and glyphs hold no other colour but white and the logos'; text on each
+   surface, the outline of each field and box and each status icon reach C3's contrast in light and dark; no file of the
+   pack, its examples, its tests or its reference
    names an ADS token (`color.text.`, `color.background.`, `color.border.`, `color.icon.`, `elevation.surface.`) (C3).
+8. `web-packs.spec.mjs` (the third test "TC-1: atlassian …"), light and dark: every text of every element and of the fifteen
+   examples, as rendered, has 4.5:1 with the ground behind it, large text 3:1, disabled parts excepted (C3, C10).
```
