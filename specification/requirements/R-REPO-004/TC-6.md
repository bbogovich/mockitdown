---
id: TC-6
title: The corpus is the generator's output; the first line of a case is a comment
verifies: [C3, C12]
---

Recorded by the audit follow-up of issue #210; no test was added for it, because the clauses are tested already. C3: `python/tests/test_conformance.py` `test_check_passes` (the files of `shared/conformance/` are what `tools/gen_conformance.py` produces) and `test_every_case_matches`. C12: `typescript/tests/unit/conformance.test.ts` asserts of every case that line 1 of the source is a `//` comment (the generator's `Case.source` always writes the case's `about` there).
