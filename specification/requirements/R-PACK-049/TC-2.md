---
id: TC-2
title: Citations of the History
verifies: [C4, C5, C6, C7, C11]
---

1. Python test (`test_history.py`): on every History page each footnote reference has a definition and each
   definition is referenced; every definition holds an absolute `https` URL and a date in the form
   `checked YYYY-MM-DD`; the page's last level-two heading is Sources and the footnotes follow it; a label defined on several pages
   holds the same addresses on each (`test_a_footnote_label_names_one_source_on_every_page`).
2. No paragraph of a History page that states a year (four digits from 1940 to the present) lacks a footnote reference.
3. A script in `python/tools/` (run by hand, not in CI, since it needs the network) fetches every cited address and
   lists those that fail, with the page and footnote; its run is reported in the issue that adds or changes a page.
4. Manual (TC-M1, by the issue's builder for each page written): each disputed fact gives each version with its
   source; each claim to be first is qualified; no quotation is longer than one sentence; no encyclopedia is the only
   source of a disputed fact; the page shows no picture other than mockups.
