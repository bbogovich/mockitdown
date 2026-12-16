---
id: TC-3
title: No network, no script, lengths in px
verifies: [C4, C5]
---

Automated by `python/tests/test_clause_gaps.py` `PackAndWorkflowFileTests`: `test_pack_css_writes_lengths_in_px` (no `rem`, `vw`, `vh`, `vmin`, `vmax` or absolute unit other than `pt` in any `shared/packs/*/pack.css`; `em` is allowed for type relative to the font) and `test_pack_css_imports_nothing_from_the_network_and_needs_no_script` (no `@import` of a URL, no `http(s)://` other than the SVG namespace, no `javascript:`, `<script` or `expression(`; an `@import` of a local partial is not a network import).
