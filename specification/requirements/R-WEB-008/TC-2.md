---
id: TC-2
title: The help page and its command table
verifies: [C6, C7, C8]
---

Browser test (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-2") on `pages/designer-help.html`:
the page has a link to `designer-demo.html` and a section with an `id` for each topic of C6 (the list of
ids written by hand in the test); its command table's rows equal, in order, the label and shortcut of
every entry of a `DesignSession`'s `commands` ("—" where there is none); the page makes no request
outside the served folders. Pressing Help in the demo opens the help page, and following its link back
shows the visitor's edit made before (C6, C7, C8).
