---
id: TC-3
title: Behaviour-only modifiers
verifies: [C5]
---

Automated by the conformance case `lang-modifiers-behaviour-only` (both variants) and by `python/tests/test_clause_gaps.py` `ConformanceClauseTests.test_behaviour_only_modifiers_are_ignored_silently`: `Text("Plain").accessibilityHint("x").animation(.easeIn).allowsTightening(true).onTapGesture { }` renders as plain text with no diagnostic.
