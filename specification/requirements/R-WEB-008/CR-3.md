---
id: R-WEB-008.CR-3
target: R-WEB-008
kind: correction
version: 0.19.2
date: 2026-11-29
issue: 130
summary: "as built (#130): C6 names the help page's fifteen section ids in order, the parts overview and the Commands menu as their own sections; C11 (new) screenshots in pages/help/ with alt text; TC-2 the ids, the table's data-command rows, images loaded"
from: a5a93c403bfe
to: aea963f60957
---

## Clauses

@ C6 edit
~ The TypeScript project MUST include the help page `pages/designer-help.html`, using `pages/chrome.css`, with a link back to the demo and one section, each with an [-`id`,-]{+`id` and an `h2`, in this order,+} for: the [-canvas-]{+designer's+} [-(panning,-]{+parts+} [-zooming,-]{+(`parts`);+} the [-minimap);-]{+canvas, its panning, zooming and minimap (`canvas`);+} mockups and [-frames-]{+frames,+} [-(new,-]{+new,+} duplicate, delete, rename, [-move);-]{+move+} [-sections-]{+(`mockups`);+} [-(new,-]{+sections, new,+} delete, rename, move, resize, the current [-section);-]{+section+} [-selecting-]{+(`sections`);+} [-(click,-]{+selecting, by click,+} range and toggle selection, the [-outline,-]{+outline and+} the [-breadcrumb);-]{+breadcrumb (`selecting`);+} editing [-(the-]{+in+} [-inspector's-]{+the inspector, its+} arguments, variant and state, modifiers, identity and the mockup's [-options;-]{+options+} [-delete;-]{+(`inspector`); editing the structure, delete, duplicate, cut, copy, paste, move,+} wrap, unwrap, convert and [-extract);-]{+extract (`editing`);+} adding elements from the [-gallery-]{+gallery,+} [-(search,-]{+search,+} Add, dragging onto the canvas or the outline, the first-text [-field);-]{+field (`gallery`);+} the[- code view; commands and shortcuts (the-] Commands menu and the right-click [-menu,-]{+menu+} [-R-TOOL-003.C19);-]{+with their inline prompt, R-TOOL-003.C19-C22 (`commands-menu`); commands and shortcuts (`commands`);+} undo and [-redo;-]{+redo+} [-Preview;-]{+(`undo`);+} [-diagnostics;-]{+Preview (`preview`); the code view (`code-view`); diagnostics (`diagnostics`);+} and saving [-work-]{+work,+} [-(the-]{+the+} browser [-keeps-]{+keeping+} edits, Save, Open, [-Reset).-]{+Reset (`saving`).+}
@ C11 insert after C10
+ The help page MAY illustrate its topics with screenshots of the demo kept in `pages/help/`, each image with an `alt` text.

## Files

```diff
--- a/TC-2.md
+++ b/TC-2.md
@@ -3,3 +3,3 @@
 title: The help page and its command table
-verifies: [C6, C7, C8]
+verifies: [C6, C7, C8, C11]
 ---
@@ -7,6 +7,7 @@
 Browser test (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-2") on `pages/designer-help.html`:
-the page has a link to `designer-demo.html` and a section with an `id` for each topic of C6 (the list of
-ids written by hand in the test); its command table's rows equal, in order, the label and shortcut of
+the page loads `chrome.css` and has a link to `designer-demo.html`; its sections with an `id` are, in order,
+the fifteen ids of C6 (`parts` … `saving`, written by hand in the test), each with an `h2`; its command table's
+rows (`#commands tbody tr`, `data-command` the name) equal, in order, the label and shortcut of
 every entry of a `DesignSession`'s `commands` ("—" where there is none); the page makes no request
-outside the served folders. Pressing Help in the demo opens the help page, and following its link back
-shows the visitor's edit made before (C6, C7, C8).
+outside the served folders, and every image has loaded and has an `alt` text (C11). Pressing Help in the demo opens the help page, and following its link back
+shows the visitor's edit made before (C6, C7, C8, C11).
--- a/prose.md
+++ b/prose.md
@@ -5,3 +5,5 @@
 every part of the tools; its command table is checked against the session's own command list, so it
-cannot fall behind the commands. The Pages workflow assembles both pages at `/designer/` exactly as it
+cannot fall behind the commands. It is written for someone who has never used the tools, opens
+with an annotated screenshot of the designer's parts, and shows the Commands menu, its inline prompt and a
+gallery drag as screenshots of the demo. The Pages workflow assembles both pages at `/designer/` exactly as it
 assembles the gallery at `/gallery/`.
```
