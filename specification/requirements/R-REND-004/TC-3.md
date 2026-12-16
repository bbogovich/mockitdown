---
id: TC-3
title: Colours that are not accepted; background content
verifies: [C7, C9]
---

Automated by the conformance cases `lang-colour-not-accepted` (C7: `"red;background:url(x)"` and `"zzz"` emit no style, `#336699` does) and `overlay-background-content` (C9: `.background { … }` content stands in `mkd-overlay-host__under`, before `__base`), both variants, and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_colour_that_is_not_accepted_emits_no_style` and `test_background_content_stands_under_the_base`.
