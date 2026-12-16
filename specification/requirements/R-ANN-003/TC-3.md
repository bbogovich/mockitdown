---
id: TC-3
title: The callout of a component of several views
verifies: [C1, C2]
---

Automated by the conformance case `annotate-component-views` and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_a_callout_on_a_component_of_two_views_is_drawn_once`: the callout is drawn once, anchored to the first view's own element, which carries the `data-deco` mark; the second view carries neither.
