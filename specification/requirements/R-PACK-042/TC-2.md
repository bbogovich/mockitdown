---
id: TC-2
title: The pack's examples
verifies: [C7]
---

The gallery's Examples tab for the pack lists `fluent-web-teams-tab`, `fluent-web-office-addin` and `fluent-web-admin` before the shared examples, each rendering without a diagnostic
and without overflow in light and dark, also in a Linux reader's wider fonts (`wide-fonts.mjs`); every shared example
renders in the pack without a diagnostic, with its controls in the pack's style and its text readable.

Automated in `typescript/tests/browser/fluent-web.spec.mjs` ("TC-2", twice: the fonts of the machine and wide letters):
the order, no diagnostic, every figure in the pack and its primary buttons in the brand fill, no text cut and no
scrolling in the three own examples, the Office add-in's Word title bar and mark, ribbon, the sheet 24 points below the
ribbon on the canvas and the task pane from the ribbon to the window's foot and edge, the administration page's drawer,
breadcrumb, two message bars, toolbar and five users with their presence, every example's text at AA (the contrast
helper, nothing skipped) and nothing fetched; and in `python/tests/test_fluent_web.py` (`test_own_examples`,
`test_office_page_on_its_canvas`, `test_shared_views_readable_in_dark`, `test_site_page_and_roadmap`): each own
example's parts and clean render in both appearances, the rules behind them, and the example site page with the first
two.
