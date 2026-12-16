---
id: R-TOOL-004.CR-8
target: R-TOOL-004
kind: correction
version: 0.26.17
date: 2026-12-16
issue: "#198"
summary: "as built (#198): the designer offers a pack once per platform; what a choice writes, and what it narrows"
from: e532bb21162a
to: d3dbc48e7268
---

## Clauses

@ C1 edit
~ The package MUST define the custom element `mockitdown-gallery`, which lists the elements of the active mockup's pack (the pack its edit-mode evaluation selects) — the pack's own elements first, then the inherited core vocabulary — grouped by the category of their role (R-PACK-016.C1) in the order frames, bars, layouts, collections, content, overlays and [-annotations.-]{+annotations; in a pack with platforms, only the elements available on the platform of the mockup (R-PACK-047.C9, C11).+}
@ C3 edit
~ Each element MUST be shown as a card with its name and a live preview, a `mockitdown-mockup` of its sample with `device="fit"` in the mockup's pack, {+with the `platform` of the mockup and the sample the platform has where its pack has platforms, +}created only when the card comes within 200 CSS pixels of the gallery's visible part and kept while the pack is shown.
@ C11 edit
~ The gallery MUST expose `add(name)`, which inserts as Add does, {+an element the mockup's platform lacks too, +}`state` (the mockup, pack,{+ platform,+} parent element, the cards before the search and the hidden elements by reason) and `rendered`, a promise that resolves after the next rebuild and never rejects.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: Data, search and components
-verifies: [C2, C4, C5]
+verifies: [C1, C2, C3, C4, C5, C11]
 ---
@@ -16 +16,5 @@
 before the inherited ones.
+
+The platform (#198): `tests/unit/designer-platforms.test.ts` and `tests/browser/designer-platforms.spec.mjs` (IT-107): on
+SwiftUI for macOS `UtilityWindow` is listed, on iOS it is not, in the cards and in Hidden here; the previews carry
+`platform`; `add` inserts an element the platform lacks.
--- a/prose.md
+++ b/prose.md
@@ -21 +21,5 @@
 listed by the structs the edit-mode evaluation knows (`evaluate(…).structs`), declared or imported.
+
+**As built (#198).** In a pack with platforms the gallery lists what the mockup's platform has, drawn as that platform draws
+it: a Mac mockup is offered Mac windows and push buttons, a watch mockup the watch's lists. An element of another platform is
+in neither the cards nor Hidden here, whose reasons are about the selection.
```
