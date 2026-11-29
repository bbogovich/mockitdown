---
id: R-IMP-008.CR-2
target: R-IMP-008
kind: correction
version: 0.19.15
date: 2026-11-29
issue: 78
summary: "as built (#78): the listing's markup and a comment for nothing visible (C2), the element's redefinition warning at 1:1 (C5), what a library block reports and its log label (C7), the source attribute (C8); new C10 the element's diagnostics, C11 re-rendering on change, C12 a library block's imports resolve as the importing block's; TC-1 and TC-2 name their tests"
from: 30dfe98f1970
to: 2d74aecee562
---

## Clauses

@ C2 edit
~ A library block MUST NOT render a mockup; while its `source` attribute is true it MUST render its source as a code listing, {+`<pre class="mkd-library" data-library="name"><code class="language-swift">…</code></pre>`, +}and otherwise it MUST render [-nothing.-]{+nothing visible (the fence an HTML comment, so that no empty paragraph is left), with the error box of its fence errors (R-MDX-003.C4) above either.+}
@ C5 edit
~ When a later library block on a page has the name of an earlier one, the fence{+ and the library element+} MUST register it in place of the earlier one for the blocks after it and warn "library block '#name' redefined" with code [-`import`.-]{+`import`, located at line 1, column 1 of the later block.+}
@ C7 replace
- A library block's diagnostics MUST be the block's own: logged and, under `strict`, failing the build as for any block (R-MDX-005), and located in the block.
+ A library block's diagnostics MUST be the block's own — its syntax errors, the problems of its own imports (resolved as the block's, `#name` against the library blocks before it), and the warning "top-level views in a library block are ignored" with code `import` at its first top-level statement — logged with the label `library block '#name'` and, under `strict`, failing the build on an error as for any block (R-MDX-005), and located in the block.
@ C8 edit
~ Loading the package entry of the web components MUST define the element `mockitdown-library`, which takes its source as the mockup element does (R-WEB-002.C2) and its name from its `name` attribute, registers it as C1 says for the mockup elements after it in document order, and renders nothing unless it has the attribute [-`source`,-]{+`source` (present without a value, or a true value),+} in which case it renders its source as [-a-]{+the+} code [-listing.-]{+listing of C2.+}
@ C10 insert after C9
+ The library element MUST report its diagnostics as C7 says through its `diagnostics` property and a `mockitdown-diagnostics` event, and a `name` that is not an identifier as the error "library name 'x' is not an identifier" with code `element`, the mockups then not seeing it.
@ C11 insert after C10
+ When a library element's name or source changes, or it is removed, the mockup elements after it MUST render again (the event `mockitdown-library-change`).
@ C12 insert after C11
+ In the importing block, the imports inside a library block MUST resolve as the importing block's own do (its directory and import map; `#name` against the libraries given to it), and its `./` and `../` imports MUST belong to the library block's library (R-IMP-007.C1).

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Library blocks in a site page
-verifies: [C1, C2, C3, C4, C5, C6, C7, C9]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C9, C12]
 ---
@@ -15,2 +15,2 @@
 
-Automated in `python/tests/`.
+Automated in `python/tests/test_page_libraries.py` (`LibraryBlockTests` 1 to 5, `LibrariesOptionTests` 6 with the `#name` library name, a library block importing another (C12) and a syntax error located in `#cards`, `ConformanceCaseTests` the corpus cases `import-page-library` and `diag-import-page-library` against values written by hand); the TypeScript variant renders the same cases (R-REPO-004).
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,5 +3,5 @@
 title: The mockitdown-library element
-verifies: [C8, C9]
+verifies: [C5, C7, C8, C9, C10, C11, C12]
 ---
 
-Browser test (Chromium): a page with `<mockitdown-library name="cards">` holding a `<script type="text/mockitdown">` that declares `Pill`, followed by a `mockitdown-mockup` importing `#cards`, renders the pill; the library element renders nothing, and with the attribute `source` renders a code listing; a mockup element placed before the library element reports the C4 error of R-IMP-008. A unit test calls the TypeScript `render` with `libraries` (C9).
+Browser test (Chromium): a page with `<mockitdown-library name="cards">` holding a `<script type="text/mockitdown">` that declares `Pill`, followed by a `mockitdown-mockup` importing `#cards`, renders the pill; the library element renders nothing, and with the attribute `source` renders a code listing; a mockup element placed before the library element reports the C4 error of R-IMP-008. A later library element of the same name replaces it for the mockups after it with the C5 warning on the library element; changing a library element's code re-renders the mockup after it (C11); a library element with a syntax error reports it, and so does the mockup importing it (C7, C10). Automated in `typescript/tests/browser/library.spec.mjs`. The unit tests `typescript/tests/unit/page-libraries.test.ts` call the TypeScript `render` with `libraries` (C9) with the cases of TC-1 6, `checkLibrary` (C7) and `libraryHtml` (C2).
```
