---
id: TC-2
title: The mockitdown-library element
verifies: [C5, C7, C8, C9, C10, C11, C12]
---

Browser test (Chromium): a page with `<mockitdown-library name="cards">` holding a `<script type="text/mockitdown">` that declares `Pill`, followed by a `mockitdown-mockup` importing `#cards`, renders the pill; the library element renders nothing, and with the attribute `source` renders a code listing; a mockup element placed before the library element reports the C4 error of R-IMP-008. A later library element of the same name replaces it for the mockups after it with the C5 warning on the library element; changing a library element's code re-renders the mockup after it (C11); a library element with a syntax error reports it, and so does the mockup importing it (C7, C10). Automated in `typescript/tests/browser/library.spec.mjs`. The unit tests `typescript/tests/unit/page-libraries.test.ts` call the TypeScript `render` with `libraries` (C9) with the cases of TC-1 6, `checkLibrary` (C7) and `libraryHtml` (C2).
