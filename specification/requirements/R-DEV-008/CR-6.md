---
id: R-DEV-008.CR-6
target: R-DEV-008
kind: correction
version: 0.30.4
date: 2026-12-18
issue: "#235"
summary: "as built (#235): a dialog's buttons inside its panel at any width; a button's badge over its corner with a ring; list-detail's last column kept on small screens; Star's property sheet whole; win31 names broken between words; win95's dark icon outlines; win1's dark inactive title; one source per History footnote label"
from: 5ac24827134a
to: 9049b94ebc61
---

## Clauses

@ C11 insert after C10
+ A dialog or alert MUST hold its parts in every frame, whatever its width: its title, its message, its fields and every one of its buttons MUST lie inside its panel, the buttons wrapping onto a further row, or giving way, when one row is too narrow for them.

## Files

```diff
--- /dev/null
+++ b/TC-3.md
@@ -0,0 +1,10 @@
+---
+id: TC-3
+title: A three-button alert in a narrow frame
+verifies: [C11]
+---
+
+Browser test (`typescript/tests/browser/gallery-render.spec.mjs`, "R-DEV-008 TC-3"): `Alert` with a title, a message, an
+icon and the three buttons "Don't Save", "Cancel" and "Save" in a 320 × 400 frame without chrome, in every shipped pack:
+`geometry.mjs` finds the title, the message and every button inside the dialog's panel. The check is part of every
+`inspectMockups` run, so the gallery's samples and examples are held to it too.
```
