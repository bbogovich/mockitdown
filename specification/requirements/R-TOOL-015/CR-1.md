---
id: R-TOOL-015.CR-1
target: R-TOOL-015
kind: revision
version: 0.20.0
date: 2026-11-29
issue: "#136"
summary: "designer drag selection, the left column's split and new mockups from templates (#136, #137, #138; SRC-27)"
from: 188ec0d55ec1
to: 886870fdbdf9
---

## Clauses

@ meta.source
- ~
+ [SRC-27]
@ meta.realizes
- ~
+ [F-20]
@ meta.requires
- ~
+ [R-TOOL-012, R-TOOL-013, R-TOOL-003, R-WEB-004]
@ meta.constrained_by
- ~
+ [A-WEB-5]
@ C1 replace
- TODO — one obligation per clause, RFC 2119 keyword.
+ `mockitdown/design` MUST offer `templatesFor(entries, pack)`, using no DOM, that gives the entries of a patterns index (`shared/patterns/index.json`'s `patterns`) shown for `pack` as R-WEB-004.C14, C33 and C34 give them: the entries naming `pack` in `packs` first, then the shared ones without `packs`, each group in index order, those whose `omit` names `pack` left out, and each one's `file` its variant for `pack` when `variants` names one; the gallery page's `pages/patterns.js` MUST use it rather than a copy of the rule.
@ C2 insert after C1
+ The designer MUST take the attribute `templates-href`, the address of a patterns index whose `file` entries are resolved against it, and the property `templates`, an array of `{id, title, code, options}` that, when set, MUST be offered instead of the index; the index MUST be fetched once, when the picker first opens, and a failed fetch or an unreadable index MUST leave only Blank offered, with the reason shown in the picker (`part="template-error"`).
@ C3 insert after C2
+ The picker's pack MUST be the active mockup's `pack` option, else the document's default pack, else `base`; its templates MUST be Blank (`VStack {}`, no options) first, then the entries `templatesFor(entries, pack)` gives, each showing its `title`.
@ C4 insert after C3
+ The Add button of the Mockups list (R-TOOL-002.C16), the Commands menu's New Mockup (R-TOOL-003.C22) and `designer.run('newMockup')` without a `code` argument MUST open the template picker (`part="template-picker"`, `role="dialog"`, `aria-modal="true"`, labelled "New mockup"), centred over the view, outside Preview mode; `designer.run('newMockup', {code})` and `session.run('newMockup')` MUST still add a mockup at once without the picker.
@ C5 insert after C4
+ The picker MUST list its templates as a `listbox` (`part="template-list"`, each `option` with `part="template"` and `data-template` its `id`, Blank's id `blank`) and show the focused template rendered read-only beside the list (`part="template-preview"`, a `mockitdown-mockup` in the picker's pack with the template's options); it MUST open with Blank focused, Up and Down moving the focus (wrapping), Home and End to the first and last, typed characters searching the titles, Enter or a double-click choosing the focused template, a Create button (`part="template-create"`) choosing it too, and Esc, a Cancel button or a click outside the picker closing it with nothing added, the focus returned to where it was.
@ C6 insert after C5
+ Choosing a template MUST read its file (relative to `templates-href`) and add it through `session.newMockup(code, options)` (R-TOOL-012.C11) as one undo step, named and placed as R-TOOL-012.C8 says and made active, its options the entry's `device` and `chrome` and, when the picker's pack is not the document's default pack, `pack`; a file that cannot be read MUST keep the picker open with the reason shown in `template-error` and add nothing.
@ C7 insert after C6
+ The picker's markup and behaviour MUST be held in a module of the designer's elements (`designer-templates.ts`) that does not import the designer element, the rules of C1 and C3 in `mockitdown/design` (A-WEB-5.K2).
@ V1 replace
- TODO — what fails if C1 is violated.
+ Choosing the Sign-in form template from the Add button adds a mockup whose code is the sign-in pattern's, in the active mockup's pack, and makes it active; one undo removes it (F-20.AC10).
@ V2 insert after V1
+ A pack that omits a shared pattern (nls) is not offered it, and a pack with a variant of it is offered the variant's file.

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,19 @@
+---
+id: TC-1
+title: Templates and the picker
+verifies: [C1, C2, C3, C4, C5, C6, C7]
+---
+
+1. Unit test: `templatesFor` on a hand-written index of five entries — two shared, one omitting `nls`,
+   one naming `gsos` in `packs`, one with a `variants` entry for `win1` — gives for `gsos` the gsos entry
+   then the shared ones in order; for `nls` leaves out the omitted one; for `win1` gives the variant's
+   `file`.
+2. Browser test on `pages/designer-demo.html`: the Mockups tab's Add button opens the picker with Blank
+   focused and the sample's pack's templates after it; Down moves to Sign-in form and the preview shows
+   it; Enter adds a mockup named as R-TOOL-012.C8 says, whose code is `shared/patterns/sign-in.mockitdown`'s,
+   active and selected on the canvas, and one undo removes it.
+3. The Commands menu's New Mockup and `designer.run('newMockup')` open the same picker; Esc closes it and
+   adds nothing; `designer.run('newMockup', {code: "Text(\"x\")"})` adds at once.
+4. With `templates-href` naming a missing file the picker offers only Blank and shows the reason; choosing
+   Blank adds `VStack {}`.
+5. Without a listener a standalone outline's Add button adds a blank mockup (R-TOOL-002.C16).
--- a/prose.md
+++ b/prose.md
@@ -1,5 +1,16 @@
-**Requirement.** TODO
+**Requirement.** A new mockup starts from a template of a common app layout rather than an empty stack:
+the Add button in the Mockups list, the Commands menu's New Mockup and `designer.run('newMockup')` open a
+picker of the example patterns the gallery shows for the active mockup's pack, with Blank first.
 
-**Rationale.** TODO
+**Rationale.** The developer found adding a mockup non-obvious, and "rarely would someone want to start
+completely from scratch" (SRC-27#templates). The gallery's example patterns already are the prebuilt layouts
+— sign-in, settings, dashboard, list and detail, mail, chat, calendar, kanban, data table, product page,
+wizard, and each operating-system pack's own desktops and applications — and already know which packs
+show which (R-WEB-004.C14, C33, C34; ADR-25), so the picker reuses that rule (`templatesFor`) rather than a
+second list. The session's `newMockup` keeps adding a blank mockup at once, so hosts without the picker and
+the tests that call it are unchanged; only the designer's own entry points open the picker. The templates
+are fetched from an address the host names (`templates-href`), as the gallery page fetches them, so the
+package does not bundle the patterns.
 
-**Verification.** TODO
+**Verification.** TC-1: unit tests of `templatesFor` against a hand-written index (order, `packs`, `omit`,
+`variants`) and browser tests of the picker on `pages/designer-demo.html`.
```
