---
id: TC-7
title: The open shadow root; a boolean attribute with an empty value
verifies: [C4, C10]
---

C4 is automated by "the element renders into an open shadow root holding the stylesheet and the rendered HTML (C4)" in `typescript/tests/browser/mockup.spec.mjs` (`shadowRoot.mode` is `open`, it holds a stylesheet and the rendered figure). C10 is exercised by "boolean attributes: present without a value means true; unknown attributes are ignored" in the same file: `elements` and `source` present with an empty value switch the table and the source on.
