---
id: R-TOOL-002.CR-7
target: R-TOOL-002
kind: correction
version: 0.23.11
date: 2026-12-14
issue: 138
summary: "as built (#138): the Add button stays in view above the list, its part add-mockup, and its test case TC-3 (C15, C16)"
from: 682593a57835
to: ad2857bf8e5e
---

## Clauses

@ C15 edit
~ The outline MUST expose the properties `rows` (every row in document order) and `rendered` (a promise that resolves once the rows are up to date), the shadow parts `tabs`, `tab`, `tree`, `row`, `twisty`, `link`, `name`, `label`, `chip`, [-`mockups`-]{+`mockups`, `mockup`+} and [-`mockup`,-]{+`add-mockup`,+} and the custom properties `--mkd-outline-selected-background` and `--mkd-outline-hover-background` for the row colours.
@ C16 edit
~ Outside Preview mode the Mockups tab MUST show an Add button (`part="add-mockup"`, accessible name "Add mockup", a `+` and the text Add) above the [-list;-]{+list, staying in view while the list scrolls;+} activating it MUST dispatch a cancelable `mockitdown-new-mockup` event (bubbling, composed) and, when no listener cancels it, run `session.run('newMockup')`, adding a blank mockup (R-TOOL-012.C11); the designer cancels it and opens its template picker instead (R-TOOL-015.C4).

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,15 @@
+---
+id: TC-3
+title: The Mockups tab's Add button
+verifies: [C8, C15, C16]
+---
+
+Browser tests (Chromium, `typescript/tests/browser/templates.spec.mjs`, "R-TOOL-002.C16: the Add button stays
+in view …" and "TC-1 step 5: a standalone outline's Add …"):
+
+1. On `pages/designer-demo.html` with twenty more mockups and the outline at its lowest (80 CSS pixels),
+   the Mockups tab shows the Add button inside the pane above a list that scrolls, before and after the
+   list is scrolled to its end.
+2. A standalone outline over an empty document: Add dispatches `mockitdown-new-mockup`, bubbling, composed
+   and cancelable, from the outline, and adds `Mockup 1` with the code `VStack {}`; when a listener cancels
+   the event it adds nothing.
--- a/prose.md
+++ b/prose.md
@@ -23 +23,6 @@
 reaches them.
+
+**As built (#138).** The Mockups tab begins with an Add button. The outline only announces the wish to add
+(`mockitdown-new-mockup`): alone it adds a blank mockup, in the designer the template picker opens
+(R-TOOL-015). The button stays above the list, which scrolls by itself, and a mockup that becomes active is
+scrolled into view in it, so that a new one at the end of a long list is seen.
```
