---
id: TC-2
title: Numbers that are not lengths, and the page stylesheet
verifies: [C3, C4]
---

Automated by `python/tests/test_clause_gaps.py` `StylesheetTests` (`test_a_number_in_an_identifier_a_colour_or_another_unit_is_left_alone`, `test_the_page_stylesheet_is_not_rewritten`) and by "R-DEV-004 TC-2" in `typescript/tests/unit/clause-gaps.test.ts`: `.w16px`, `--gap-16px`, `#16px`, `16rem`, `10vh` and `16.5em` are left as they are, `16px` becomes `calc(16 * var(--u))`, and the assembled stylesheet begins with `shared/css/page.css` byte for byte.
