---
id: R-TOOL-015.CR-2
target: R-TOOL-015
kind: correction
version: 0.26.17
date: 2026-12-16
issue: "#198"
summary: "as built (#198): the designer offers a pack once per platform; what a choice writes, and what it narrows"
from: d757a4beee09
to: c2cc3c2bce31
---

## Clauses

@ C6 edit
~ Choosing a template MUST read its file (relative to `templates-href`) and add it through `session.newMockup(code, options)` (R-TOOL-012.C11) as one undo step, named and placed as R-TOOL-012.C8 says and made active, its options the entry's `device`, `chrome`, `menubar`, `app` and `windowed` (R-WEB-004.C14), or a host template's `options`, and, when the picker's pack is not the document's default pack, `pack`, Blank [-included;-]{+included, and, for a template that names no device in its options or its code, the default device of the platform of the active mockup (R-PACK-047.C11) where the new mockup would otherwise be on another;+} a file that cannot be read MUST keep the picker open with the reason shown in `template-error` and add nothing.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -32 +32,4 @@
 search) and `typescript/tests/browser/templates.spec.mjs` (steps 2 to 7, Chromium).
+
+The platform (#198): `tests/unit/designer-platforms.test.ts` and `tests/browser/designer-platforms.spec.mjs` (IT-107): with a
+macOS mockup active, Blank is previewed and added with `device: desktop`; a template that names a device keeps it.
--- a/prose.md
+++ b/prose.md
@@ -25 +25,4 @@
 for 90 ms, so that a held arrow key stays quick.
+
+**As built (#198).** Beside a Mac mockup of `swiftui` a Blank one is a Mac mockup too, since the picker's pack is then SwiftUI
+for macOS. The list of templates is not narrowed: a template that names a device brings its platform with it.
```
