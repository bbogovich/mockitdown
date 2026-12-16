---
id: TC-2
title: A file imported again under another library name
verifies: [C9]
---

Automated by `python/tests/test_clause_gaps.py` `LibraryJoinTests.test_a_file_imported_again_under_another_name_joins_that_library_without_loading_again` (the file is loaded once, `acme.Card()` and `Co.Card()` both render) and by "R-IMP-007 TC-2" in `typescript/tests/unit/clause-gaps.test.ts` (the same sources, no diagnostic).
