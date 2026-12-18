---
id: R-TOOL-015
title: New mockups from templates
status: active
version: 0.26.21
rev: 3
page: WEB.5
slot: reqs
order: 5
hash: b8a9b655014f
source: [SRC-27]
realizes: [F-20]
requires: [R-TOOL-012, R-TOOL-013, R-TOOL-003, R-WEB-004]
constrained_by: [A-WEB-5]
refs: [A-WEB-5, F-20, R-EDIT-007, R-EDIT-008, R-PACK-047, R-TOOL-002, R-TOOL-003, R-TOOL-012, R-WEB-004]
pins: [specification@0.30.3]
---

C1: `mockitdown/design` MUST offer `templatesFor(entries, pack)`, using no DOM, that gives the entries of a patterns index (`shared/patterns/index.json`'s `patterns`) shown for `pack` as R-WEB-004.C14, C33 and C34 give them: the entries naming `pack` in `packs` first, then the shared ones without `packs`, each group in index order, those whose `omit` names `pack` left out, and each one's `file` its variant for `pack` when `variants` names one; the gallery page's `pages/patterns.js` MUST use it rather than a copy of the rule.
C2: The designer MUST take the attribute `templates-href`, the address of a patterns index whose `file` entries are resolved against it, and the property `templates`, an array of `{id, title, code, options}` that, when set, MUST be offered instead of the index; Blank staying first; the index MUST be fetched once, when the picker first opens, and again only after `templates-href` changed or at the next opening after a failure; a failed fetch or an unreadable index MUST leave only Blank offered, with the reason shown in the picker (`part="template-error"`); without both the picker MUST offer only Blank and show no reason.
C3: The picker's pack MUST be the active mockup's `pack` option, else the document's default pack, else `base`; its templates MUST be Blank (`VStack {}`, no options) first, then the entries `templatesFor(entries, pack)` gives, each showing its `title`.
C4: The Add button of the Mockups list (R-TOOL-002.C16), the Commands menu's New Mockup (R-TOOL-003.C22) and `designer.run('newMockup')` without a `code` argument MUST open the template picker (`part="template-picker"`, `role="dialog"`, `aria-modal="true"`, labelled "New mockup"), centred over the view, outside Preview mode; `designer.run('newMockup', {code, options})` and `session.run('newMockup')`, with or without `{code, options}`, MUST still add a mockup at once without the picker; `designer.run('newMockup')` MUST return `{picker: true}`, or an `error` in Preview mode, and a change of mode, of the document or of the templates MUST close an open picker.
C5: The picker MUST list its templates as a `listbox` (`part="template-list"`, each `option` with `part="template"` and `data-template` its `id`, Blank's id `blank`) and show the focused template rendered read-only beside the list (`part="template-preview"`, a `mockitdown-mockup` in the picker's pack with the template's options); it MUST open with Blank focused, Up and Down moving the focus (wrapping), Home and End to the first and last, typed characters searching the titles (one that starts with them, else one with a word that does, case ignored), Enter or a double-click choosing the focused template, a Create button (`part="template-create"`) choosing it too, and Esc, a Cancel button or a click outside the picker closing it with nothing added, the focus returned to where it was.
C6: Choosing a template MUST read its file (relative to `templates-href`) and add it through `session.newMockup(code, options)` (R-TOOL-012.C11) as one undo step, named and placed as R-TOOL-012.C8 says and made active, its options the entry's `device`, `chrome`, `menubar`, `app` and `windowed` (R-WEB-004.C14), or a host template's `options`, and, when the picker's pack is not the document's default pack, `pack`, Blank included, and, for a template that names no device in its options or its code, the default device of the platform of the active mockup (R-PACK-047.C11) where the new mockup would otherwise be on another; with a mockup on a platform active, a shared entry's `device` MUST be the one R-PACK-047.C7 draws it with on that platform, an entry naming the pack in `packs` and a host template keeping theirs, and `platform` MUST be written where the device is one the active mockup's platform shares with the platform the new mockup would otherwise be on; a file that cannot be read MUST keep the picker open with the reason shown in `template-error` and add nothing.
C7: The picker's markup and behaviour MUST be held in a module of the designer's elements (`designer-templates.ts`) that does not import the designer element, the rules of C1 and C3 in `mockitdown/design` (A-WEB-5.K2).
C8: The open picker MUST keep the keyboard: Tab and Shift+Tab MUST move only between the focused template, Cancel and Create, and no key pressed in it MUST reach the designer's shortcuts (R-EDIT-007.C10, R-EDIT-008).
C9: The picker MUST lie inside the designer's box, its list scrolling on its own and showing each title whole, the list above the preview when the picker is narrower than 560 CSS pixels, and the preview MUST be scaled down to show the whole mockup.
V1: Choosing the Sign-in form template from the Add button adds a mockup whose code is the sign-in pattern's, in the active mockup's pack, and makes it active; one undo removes it (F-20.AC10).
V2: A pack that omits a shared pattern (nls) is not offered it, and a pack with a variant of it is offered the variant's file.
