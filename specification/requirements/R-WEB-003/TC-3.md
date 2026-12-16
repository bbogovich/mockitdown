---
id: TC-3
title: The server's content type for .mockitdown and its refusal of other methods
verifies: [C7, C8]
---

Recorded by the audit follow-up of issue #210; no test was added for it, because the clauses are tested already. `typescript/tests/unit/serve.test.ts` starts the server on a free port: "pages, modules, pack stylesheets, JSON and .mockitdown with their content types" asserts `text/plain; charset=utf-8` for a `.mockitdown` file (C7), and "methods other than GET and HEAD are 405" asserts the status (C8).
