---
id: R-TOOL-015.CR-1
target: R-TOOL-015
kind: correction
version: 0.23.11
date: 2026-12-14
issue: 138
summary: "as built (#138): a template keeps all its entry's rendering options, Blank takes the picker's pack, a failed index is tried again; the picker's keys and size (C8, C9)"
from: c00366688bbc
to: d757a4beee09
---

## Clauses

@ C2 edit
~ The designer MUST take the attribute `templates-href`, the address of a patterns index whose `file` entries are resolved against it, and the property `templates`, an array of `{id, title, code, options}` that, when set, MUST be offered instead of the index; {+Blank staying first; +}the index MUST be fetched once, when the picker first opens, and{+ again only after `templates-href` changed or at the next opening after a failure;+} a failed fetch or an unreadable index MUST leave only Blank offered, with the reason shown in the picker [-(`part="template-error"`).-]{+(`part="template-error"`); without both the picker MUST offer only Blank and show no reason.+}
@ C4 edit
~ The Add button of the Mockups list (R-TOOL-002.C16), the Commands menu's New Mockup (R-TOOL-003.C22) and `designer.run('newMockup')` without a `code` argument MUST open the template picker (`part="template-picker"`, `role="dialog"`, `aria-modal="true"`, labelled "New mockup"), centred over the view, outside Preview mode; `designer.run('newMockup', [-{code})`-]{+{code, options})`+} and [-`session.run('newMockup')`-]{+`session.run('newMockup')`, with or without `{code, options}`,+} MUST still add a mockup at once without the {+picker; `designer.run('newMockup')` MUST return `{picker: true}`, or an `error` in Preview mode, and a change of mode, of the document or of the templates MUST close an open +}picker.
@ C5 edit
~ The picker MUST list its templates as a `listbox` (`part="template-list"`, each `option` with `part="template"` and `data-template` its `id`, Blank's id `blank`) and show the focused template rendered read-only beside the list (`part="template-preview"`, a `mockitdown-mockup` in the picker's pack with the template's options); it MUST open with Blank focused, Up and Down moving the focus (wrapping), Home and End to the first and last, typed characters searching the [-titles,-]{+titles (one that starts with them, else one with a word that does, case ignored),+} Enter or a double-click choosing the focused template, a Create button (`part="template-create"`) choosing it too, and Esc, a Cancel button or a click outside the picker closing it with nothing added, the focus returned to where it was.
@ C6 edit
~ Choosing a template MUST read its file (relative to `templates-href`) and add it through `session.newMockup(code, options)` (R-TOOL-012.C11) as one undo step, named and placed as R-TOOL-012.C8 says and made active, its options the entry's [-`device`-]{+`device`, `chrome`, `menubar`, `app`+} and [-`chrome`-]{+`windowed` (R-WEB-004.C14), or a host template's `options`,+} and, when the picker's pack is not the document's default pack, [-`pack`;-]{+`pack`, Blank included;+} a file that cannot be read MUST keep the picker open with the reason shown in `template-error` and add nothing.
@ C8 insert after C7
+ The open picker MUST keep the keyboard: Tab and Shift+Tab MUST move only between the focused template, Cancel and Create, and no key pressed in it MUST reach the designer's shortcuts (R-EDIT-007.C10, R-EDIT-008).
@ C9 insert after C8
+ The picker MUST lie inside the designer's box, its list scrolling on its own and showing each title whole, the list above the preview when the picker is narrower than 560 CSS pixels, and the preview MUST be scaled down to show the whole mockup.

## Files

```diff
--- a/TC-1.md
+++ b/TC-1.md
@@ -3,3 +3,3 @@
 title: Templates and the picker
-verifies: [C1, C2, C3, C4, C5, C6, C7]
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9]
 ---
@@ -17,3 +17,16 @@
 4. With `templates-href` naming a missing file the picker offers only Blank and shows the reason; choosing
-   Blank adds `VStack {}`.
+   Blank adds `VStack {}`. With the index back and a template's file missing, choosing that template keeps
+   the picker open with the reason and adds nothing.
 5. Without a listener a standalone outline's Add button adds a blank mockup (R-TOOL-002.C16).
+
+6. The keys: Up from Blank wraps to the last template, Home and End go to the ends, `kan` finds Kanban
+   board, Tab goes round Cancel, Create and the focused template, and Create and a double-click add the
+   focused one; Cancel, a click beside the picker, a click outside the designer and Preview mode close it
+   with nothing added, and Cmd/Ctrl+Z and Delete pressed in it change nothing.
+7. With a `swiftui` mockup active the pack's own examples come before the shared ones, in a list that
+   scrolls inside the designer's box; the Mac app's template gives its mockup the options `pack`, `device`,
+   `menubar` and `app`; the index is requested once for two openings. A host's `templates` replace the
+   index, which is then not requested.
+
+Tests: `typescript/tests/unit/templates.test.ts` (step 1, the options, the index's problems, the title
+search) and `typescript/tests/browser/templates.spec.mjs` (steps 2 to 7, Chromium).
--- a/prose.md
+++ b/prose.md
@@ -16 +16,10 @@
 `variants`) and browser tests of the picker on `pages/designer-demo.html`.
+
+**As built (#138).** The rules are in `design/templates.ts`, which the gallery page's `patterns.js` re-exports
+under its own names. A template keeps every rendering option the gallery passes from its entry, not only
+`device` and `chrome`: the Mac app of `swiftui` shows its menu bar only with `menubar` and `app`. Blank is
+added in the picker's pack too, since the picker is the active mockup's. A failed index is tried again at the
+next opening, so a lost connection does not cost the templates until a reload. The titles of the system
+examples run to several lines (the longest has 190 characters); they wrap rather than being cut, and the
+full-screen examples are scaled into the preview, which is drawn once the focus has rested on a template
+for 90 ms, so that a held arrow key stays quick.
```
