---
id: R-PACK-042.CR-2
target: R-PACK-042
kind: correction
version: 0.25.17
date: 2026-12-14
issue: 175
summary: "as built (#175): C3 the shared calendar's selected day and a stat's fall chosen for AA (brand text colour, palette red); TC-2 names its tests"
from: f09799f87424
to: 46decbc8d879
---

## Clauses

@ C3 edit
~ Its tokens MUST be Fluent UI's web light and web dark themes (neutral, brand and status colours, radii of 2, 4, 6 and 8 points, the six shadows, the type ramp with a 14-point body in the Segoe UI stack), taken from `@fluentui/tokens`; the modifier `.theme(.teams)` on the screen (or `FluentProvider(theme: .teams)`) MUST switch to the Teams light or dark theme, its brand ramp and its neutrals, as tokens `teams-*` the stylesheet puts in place of the web ones. A pack-wide contrast of WCAG 2.2 AA (4.5:1 for text, 3:1 for large text) MUST hold in light and dark, except where the kit itself falls short, which the implementation page then records (Fluent's dark red text on the dark surface, 4.2:1; the away presence's yellow in light and the busy presence's red in dark, below 3:1 though told apart by their icons' shapes); the colours the kit does not set (annotation callouts, a chart's text on its slices, the Office applications' [-colours)-]{+colours, and in the shared views the kit has no component for, a calendar's selected day heading and a stat's fall, drawn in the brand's text colour and the palette's red text)+} MUST be chosen to keep AA.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -9 +9,11 @@
 renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.
+
+Automated in `typescript/tests/browser/fluent-web.spec.mjs` ("TC-2", twice: the fonts of the machine and wide letters):
+the order, no diagnostic, every figure in the pack and its primary buttons in the brand fill, no text cut and no
+scrolling in the three own examples, the Office add-in's Word title bar and mark, ribbon, the sheet 24 points below the
+ribbon on the canvas and the task pane from the ribbon to the window's foot and edge, the administration page's drawer,
+breadcrumb, two message bars, toolbar and five users with their presence, every example's text at AA (the contrast
+helper, nothing skipped) and nothing fetched; and in `python/tests/test_fluent_web.py` (`test_own_examples`,
+`test_office_page_on_its_canvas`, `test_shared_views_readable_in_dark`, `test_site_page_and_roadmap`): each own
+example's parts and clean render in both appearances, the rules behind them, and the example site page with the first
+two.
--- a/prose.md
+++ b/prose.md
@@ -6,2 +6,2 @@
 
-Built in two issues: the pack with `fluent-web-teams-tab`, then the other examples and the shared ones.
+Built in two issues: the pack with `fluent-web-teams-tab` (#174), then the Office add-in, the administration page and the shared examples looked at in light, dark and wide letters (#175).
```
