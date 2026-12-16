---
id: TC-3
title: The import cache follows the file's modification time
verifies: [C3]
---

Automated by `python/tests/test_clause_gaps.py` `ImportCacheTests.test_a_changed_file_is_parsed_again_and_an_unchanged_one_is_not`: a component file rendered twice is parsed once; after it is rewritten with a later modification time it is parsed again and the new text renders. The cache is the Python variant's; the TypeScript variant registers its files by name and has none (the clause says MAY).
