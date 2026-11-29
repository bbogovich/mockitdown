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
