---
id: TC-3
title: A line feed in text
verifies: [C3]
---

Automated by the conformance case `lang-text-linefeed` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_line_feed_in_text_is_a_br`: `Text("first\nsecond")` renders `first<br>second`.
