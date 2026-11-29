---
id: R-PACK-030.CR-2
target: R-PACK-030
kind: correction
version: 0.19.17
date: 2026-11-29
issue: 79
summary: "as built (#79): TC-1 with the hand-written option and attribute lists, the four import map blocks sharing vendor/acme/ and the first-site configuration as a subset of the site's; TC-2 with the blocks it extracts and the routed reader folder"
from: bccd78c3473f
to: c3f5a4b52db3
---

## Clauses

(none)

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -6,2 +6,2 @@
 
-`python/tests/test_examples.py`: the first nav section of `python/examples/site/mkdocs.yml` is `User guide` with Home, Installation, Language tour, Custom components first (C1); every key of the extension's configuration schema and every fence attribute of R-MDX-003.C1 appears in the first column of the Installation page's option and attribute tables (C4); the Installation page names `imports`, `-I`, the render option `imports` and `mockitdown-imports` (C5); the Custom components page holds a block with `library=`, an `import "#` in a later block, a qualified call, an `as` import and a struct with a `content` slot, a defaulted and an optional view property (C6); the site configuration has `imports` and no `import_paths` (C8).
+`python/tests/test_examples.py`: the first nav section of `python/examples/site/mkdocs.yml` is `User guide` with Home, Installation, Language tour, Custom components first (C1); every key of the extension's configuration schema (the removed `import_paths` included, listed as removed) and every fence attribute of R-MDX-003.C1, both lists also written by hand in the test and compared with `MockitdownExtension().config` and `FENCE_OPTIONS`, appears in the first column of the Installation page's `Option` and `Attribute` tables (C4); the Installation page has a `yaml` block with `imports:`, a `bash` block with ` -I `, a `python` block with `imports=` and an `html` block with `<script type="mockitdown-imports">`, each holding the same example target `vendor/acme/` (C5); the Custom components page holds a block with `library=`, an `import "#` in a later block, a qualified call, an `as` import and a struct with a `content` slot, a defaulted and an optional view property (C6); the site configuration has `imports` and no `import_paths`, and every line of the Installation page's first-site configuration (its first `yaml` block with `markdown_extensions:`) but `site_name:` is a line of the site's `mkdocs.yml` (C8). The example-site page test counts no figure for a fence shown inside a listing of four or more backticks.
--- a/TC-2.md
+++ b/TC-2.md
@@ -6,2 +6,2 @@
 
-`python/tests/test_examples.py` (with Zensical installed): extracts the Installation page's Python configuration block and first page into a temporary directory, runs `zensical build` and finds a rendered mockup figure in the built page (C2). A browser test serves a temporary directory holding `dist/` and the Installation page's HTML snippet and finds a rendered `mockitdown-mockup` with no diagnostic (C3).
+`python/tests/test_examples.py` (with Zensical installed): `InstallationBuildTests` writes the Installation page's first-site configuration (its first `yaml` block with `markdown_extensions:`) as `mkdocs.yml` and its first page (the ```` ````markdown ```` listing holding a `mockitdown` fence) as `docs/index.md` into a temporary directory, runs `zensical build` and finds exactly one `mkd-figure`, no `mkd-error` and the page stylesheet in `site/index.html` (C2). `typescript/tests/browser/installation.spec.mjs` serves the page's first `html` block holding a `<mockitdown-mockup>` as `/my-site/index.html` and the built `typescript/dist/` as `/my-site/dist/` (a Playwright route standing for the reader's folder), and finds one `mockitdown-mockup` rendered with a figure, no error box, no diagnostic and no page error (C3).
```
