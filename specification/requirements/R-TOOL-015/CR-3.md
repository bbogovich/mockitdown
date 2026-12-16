---
id: R-TOOL-015.CR-3
target: R-TOOL-015
kind: correction
version: 0.26.21
date: 2026-12-16
issue: "#214"
summary: "as built (#214): a shared template naming a device the active mockup's platform lacks is added on that platform, by the gallery's rule"
from: c2cc3c2bce31
to: b8a9b655014f
---

## Clauses

@ C6 edit
~ Choosing a template MUST read its file (relative to `templates-href`) and add it through `session.newMockup(code, options)` (R-TOOL-012.C11) as one undo step, named and placed as R-TOOL-012.C8 says and made active, its options the entry's `device`, `chrome`, `menubar`, `app` and `windowed` (R-WEB-004.C14), or a host template's `options`, and, when the picker's pack is not the document's default pack, `pack`, Blank included, and, for a template that names no device in its options or its code, the default device of the platform of the active mockup (R-PACK-047.C11) where the new mockup would otherwise be on another; {+with a mockup on a platform active, a shared entry's `device` MUST be the one R-PACK-047.C7 draws it with on that platform, an entry naming the pack in `packs` and a host template keeping theirs, and `platform` MUST be written where the device is one the active mockup's platform shares with the platform the new mockup would otherwise be on; +}a file that cannot be read MUST keep the picker open with the reason shown in `template-error` and add nothing.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -34,2 +34,6 @@
 The platform (#198): `tests/unit/designer-platforms.test.ts` and `tests/browser/designer-platforms.spec.mjs` (IT-107): with a
-macOS mockup active, Blank is previewed and added with `device: desktop`; a template that names a device keeps it.
+macOS mockup active, Blank is previewed and added with `device: desktop`; a template of the pack's own,
+or of the host's, that names a device keeps it. The shared layouts that name the desktop (#214): each of the six is added with
+`device: tablet` beside an iPhone or iPad mockup of `swiftui`, `desktop` beside a Mac one, the platform's only form beside a watch,
+headset or TV one, and `desktop` in `mui`, which has no platforms; where two platforms of a pack have the device, `platform` names
+the active mockup's. In the browser Chat beside an iPhone mockup is previewed and added on an iPad.
--- a/prose.md
+++ b/prose.md
@@ -27,2 +27,7 @@
 **As built (#198).** Beside a Mac mockup of `swiftui` a Blank one is a Mac mockup too, since the picker's pack is then SwiftUI
-for macOS. The list of templates is not narrowed: a template that names a device brings its platform with it.
+for macOS. The list of templates is not narrowed: a template of the pack's own that names a device brings its platform with it.
+
+**As built (#214).** The shared wide layouts (mail client, admin console, Kanban board, chat, product page, calendar)
+name the desktop, which made a Mac mockup of them beside an iPhone or iPad one. They now follow the gallery's rule
+(R-PACK-047.C7): an iPad beside a mockup for iOS or iPadOS, the platform's own form beside one for the watch, the headset
+or the TV, the desktop beside a Mac mockup. The preview shows the same. Packs without platforms are as they were.
```
