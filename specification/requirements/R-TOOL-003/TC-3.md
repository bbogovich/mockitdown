---
id: TC-3
title: The Help link
verifies: [C18]
---

Browser test (`typescript/tests/browser/designer.spec.mjs`, "TC-3") on `pages/designer.html`: the
toolbar has no `help` part; setting `help-href="designer-help.html"` adds one link, the toolbar's last
item, with the text Help and that `href`, and `helpHref` reads it back; setting `helpHref = ""` removes
the link again.
