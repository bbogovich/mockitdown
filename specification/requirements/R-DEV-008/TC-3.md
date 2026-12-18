---
id: TC-3
title: A three-button alert in a narrow frame
verifies: [C11]
---

Browser test (`typescript/tests/browser/gallery-render.spec.mjs`, "R-DEV-008 TC-3"): `Alert` with a title, a message, an
icon and the three buttons "Don't Save", "Cancel" and "Save" in a 320 × 400 frame without chrome, in every shipped pack:
`geometry.mjs` finds the title, the message and every button inside the dialog's panel. The check is part of every
`inspectMockups` run, so the gallery's samples and examples are held to it too.
