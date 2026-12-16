---
id: TC-3
title: A callout on a component of several views
verifies: [C4]
---

Automated by the conformance case `annotate-component-views` (`shared/conformance/`, run by both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_callout_on_a_component_of_two_views_is_drawn_once`: `Pair().callout(1)`, where `Pair` has two views, draws the callout once, on the first view's own element (`anchor-name`, `data-deco`), and not on the second.
