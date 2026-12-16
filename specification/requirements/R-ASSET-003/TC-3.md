---
id: TC-3
title: Embedding off and one read per file
verifies: [C4, C5]
---

Automated by `python/tests/test_clause_gaps.py` `AssetResolverTests`: `test_with_embedding_off_a_local_reference_is_returned_as_written` (C4: a reference to a file that does not exist is returned as written and gives no diagnostic, with the resolver directly and through `RenderOptions(embed_assets=False)`; with embedding on the same reference gives an `asset` warning) and `test_each_file_is_read_once_per_rendering` (C5: three references to one file, written two ways, read it once).
