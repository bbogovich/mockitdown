---
id: TC-2
title: The help page and its command table
verifies: [C6, C7, C8, C11]
---

Browser test (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-2") on `pages/designer-help.html`:
the page loads `chrome.css` and has a link to `designer-demo.html`; its sections with an `id` are, in order,
the fifteen ids of C6 (`parts` … `saving`, written by hand in the test), each with an `h2`; its command table's
rows (`#commands tbody tr`, `data-command` the name) equal, in order, the label and shortcut of
every entry of a `DesignSession`'s `commands` ("—" where there is none); the page makes no request
outside the served folders, and every image has loaded and has an `alt` text (C11). Pressing Help in the demo opens the help page, and following its link back
shows the visitor's edit made before (C6, C7, C8, C11).
