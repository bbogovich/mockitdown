**Requirement.** A new mockup starts from a template of a common app layout rather than an empty stack:
the Add button in the Mockups list, the Commands menu's New Mockup and `designer.run('newMockup')` open a
picker of the example patterns the gallery shows for the active mockup's pack, with Blank first.

**Rationale.** The developer found adding a mockup non-obvious, and "rarely would someone want to start
completely from scratch" (SRC-27#templates). The gallery's example patterns already are the prebuilt layouts
— sign-in, settings, dashboard, list and detail, mail, chat, calendar, kanban, data table, product page,
wizard, and each operating-system pack's own desktops and applications — and already know which packs
show which (R-WEB-004.C14, C33, C34; ADR-25), so the picker reuses that rule (`templatesFor`) rather than a
second list. The session's `newMockup` keeps adding a blank mockup at once, so hosts without the picker and
the tests that call it are unchanged; only the designer's own entry points open the picker. The templates
are fetched from an address the host names (`templates-href`), as the gallery page fetches them, so the
package does not bundle the patterns.

**Verification.** TC-1: unit tests of `templatesFor` against a hand-written index (order, `packs`, `omit`,
`variants`) and browser tests of the picker on `pages/designer-demo.html`.

**As built (#138).** The rules are in `design/templates.ts`, which the gallery page's `patterns.js` re-exports
under its own names. A template keeps every rendering option the gallery passes from its entry, not only
`device` and `chrome`: the Mac app of `swiftui` shows its menu bar only with `menubar` and `app`. Blank is
added in the picker's pack too, since the picker is the active mockup's. A failed index is tried again at the
next opening, so a lost connection does not cost the templates until a reload. The titles of the system
examples run to several lines (the longest has 190 characters); they wrap rather than being cut, and the
full-screen examples are scaled into the preview, which is drawn once the focus has rested on a template
for 90 ms, so that a held arrow key stays quick.

**As built (#198).** Beside a Mac mockup of `swiftui` a Blank one is a Mac mockup too, since the picker's pack is then SwiftUI
for macOS. The list of templates is not narrowed: a template of the pack's own that names a device brings its platform with it.

**As built (#214).** The shared wide layouts (mail client, admin console, Kanban board, chat, product page, calendar)
name the desktop, which made a Mac mockup of them beside an iPhone or iPad one. They now follow the gallery's rule
(R-PACK-047.C7): an iPad beside a mockup for iOS or iPadOS, the platform's own form beside one for the watch, the headset
or the TV, the desktop beside a Mac mockup. The preview shows the same. Packs without platforms are as they were.
