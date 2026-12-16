---
id: TC-2
title: Names of a pack's icon set and their aliases
verifies: [C7]
---

Automated by the conformance case `image-pack-glyph-alias` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_an_icon_name_of_a_pack_has_aliases`: with `import atlassian`, `Icon("calendar")`, `Icon("event")` and `Icon("calendar.today")` all draw the pack's `atlassian:calendar`.
