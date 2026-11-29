---
id: R-MDX-002.CR-4
target: R-MDX-002
kind: correction
version: 0.19.12
date: 2026-11-29
issue: 75
summary: "as built (#75): C6 writes the given directories as JSON strings; TC-1 automated in test_markdown_ext.py ImportMapOptionTests"
from: baf20c5046d4
to: 128625e7d932
---

## Clauses

@ C6 edit
~ If the option `import_paths` is given, then the Markdown extension MUST fail configuration with "mockitdown: import_paths was replaced by imports; write imports: {\"\": [<the given directories>]}", the given directories filled [-in.-]{+in as JSON strings separated by ", " (`{"": ["docs/mockups"]}`).+}

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,2 +6,2 @@
 
-Python unit tests on the extension's configuration: with no options the effective import map is `{"": "docs"}` and `import "shared/kpi"` is looked up as `docs/shared/kpi` (C1); `import_paths: [docs/mockups]` raises at `markdown.Markdown(...)` with the exact message of C6 naming `docs/mockups`; `imports: {"a/": 3}` and `imports: [docs]` raise with the message of C7; `imports: {"shared/": "docs/mockups/shared/", "": ["docs", "lib"]}` is accepted. Automated in `python/tests/` by the issue that implements it.
+Python unit tests on the extension's configuration: with no options the effective import map is `{"": "docs"}` and `import "shared/kpi"` is looked up as `docs/shared/kpi` (C1); `import_paths: [docs/mockups]` raises at `markdown.Markdown(...)` with the exact message of C6 naming `docs/mockups`; `imports: {"a/": 3}`, `imports: [docs]`, a list holding a number and a key that is not a string raise with the message of C7; `imports: {"shared/": "docs/mockups/shared/", "": ["docs", "lib"]}` is accepted and reaches the render options unchanged. Automated in `python/tests/test_markdown_ext.py` `ImportMapOptionTests`.
```
