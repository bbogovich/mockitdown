---
id: TC-2
title: The Installation steps build a page
verifies: [C2, C3]
---

`python/tests/test_examples.py` (with Zensical installed): `InstallationBuildTests` writes the Installation page's first-site configuration (its first `yaml` block with `markdown_extensions:`) as `mkdocs.yml` and its first page (the ```` ````markdown ```` listing holding a `mockitdown` fence) as `docs/index.md` into a temporary directory, runs `zensical build` and finds exactly one `mkd-figure`, no `mkd-error` and the page stylesheet in `site/index.html` (C2). `typescript/tests/browser/installation.spec.mjs` serves the page's first `html` block holding a `<mockitdown-mockup>` as `/my-site/index.html` and the built `typescript/dist/` as `/my-site/dist/` (a Playwright route standing for the reader's folder), and finds one `mockitdown-mockup` rendered with a figure, no error box, no diagnostic and no page error (C3).
