---
id: R-PACK-055.CR-1
target: R-PACK-055
kind: correction
version: 0.31.2
date: 2026-12-20
issue: "#255"
summary: "R-PACK-055 as built (#255): label Xerox GlobalView 2.1 (1996) from Xerox's January 1996 What's New, Release Notes and Installation Guide, after cde and before os2; desktop 800 x 600, wide and tablet 1024 x 768, screen and phone the 1024 x 768 workspace of GVWIN.INI; elements named (MessageArea, DesktopIcon, Window, WindowCommand, sheets, ChoiceButtons, FolderList, PopUpMenu, ScrollBar, DocumentPage); examples globalview-desktop, globalview-running and globalview-mail; notice from Xerox's terms; no partial with xerox-star; TC-1 and TC-M1"
from: 00e70cf1083f
to: 378000ed488c
---

## Clauses

@ C1 edit
~ The pack `globalview` MUST imitate Xerox GlobalView 2.1, the Star's ViewPoint desktop as Xerox shipped it for PCs, with `framework` naming it, `version` "GlobalView 2.1", the import modules `GlobalView` and `ViewPoint`, and the menu label "Xerox GlobalView 2.1 [-(<year>)" with-]{+(1996)",+} the year of [-2.1's-]{+Xerox's+} [-release-]{+"What's+} [-confirmed-]{+new+} [-at-]{+in+} [-a-]{+version+} [-primary-]{+2.1",+} [-source;-]{+Release Notes and Installation Guide, each "January, 1996";+} it MUST stand in the Retro group in its year's place, after `cde` and before {+`os2` and +}`openstep` (R-PACK-008.C9, R-PACK-012.C9).
@ C2 edit
~ Its default device MUST be the 800 × 600 desktop window the other desktop packs use, {+`wide` and `tablet` the 1024 × 768 window, +}and its `screen` [-device-]{+and `phone` devices+} the [-screen-]{+1024 × 768 workspace the Installation Guide's GVWIN.INI gives+} GlobalView 2.1[- filled-] on a PC,{+ with chrome `none`, each+} stated on the pack page with its source.
@ C3 edit
~ The pack MUST draw GlobalView's look as it differs from the original Star: colour (the [-purple-]{+violet+} desktop it showed by default, {+`Workspace` or `Desktop`, +}and its coloured [-icons-]{+icons, `DesktopIcon` in an `IconColumn`,+} and [-windows),-]{+window headers),+} the message area always present across the top of the screen in place of alert [-boxes,-]{+boxes (`MessageArea`, with `FreeDiskPages` and `HelpFolder`),+} a resize box in each corner of a [-window,-]{+window (`Window`),+} the command buttons (such as Save, Apply, Done, Close and Edit) in the window's [-title-]{+header+} [-bar,-]{+(`WindowCommand`),+} property and option [-sheets,-]{+sheets (`PropertySheet`, `OptionSheet`, `PropertyField`, `TextBox`),+} choices drawn as buttons rather than check boxes or radio [-buttons,-]{+buttons (`ChoiceButtons`, `ChoiceButton`, `ColorChoice`), folder contents (`FolderList`, `FolderEntry`), pop-up menus from the header's menu icons (`PopUpMenu`, `MenuCommand`), scroll bars with "−" and "+" (`ScrollBar`),+} and documents that open read-only until Edit is [-pressed;-]{+pressed (`DocumentPage`, `Heading`, `Paragraph`);+} each colour a token names MUST be stated on the pack page with its source, and [-its own-]{+these+} names[- for these forms-] MUST be accepted as element names.
@ C6 edit
~ The pack MUST show three examples of its own (R-PACK-008.C10), each a pattern of `shared/patterns/` with `"packs": ["globalview"]`, device `screen`, chrome `none` and a title starting "Xerox GlobalView 2.1: ": `globalview-desktop`, the GlobalView desktop with its icons and the message area and a folder open; `globalview-running`, a [-document-]{+report+} open for editing {+in a coloured window behind its property sheet, +}beside [-another-]{+a+} [-window,-]{+price list open read-only; and `globalview-mail`, the in-basket's mail in a window beside a Mail Note being written,+} with [-a property sheet over them; and one more mimic of a well-known GlobalView application (a spreadsheet, -]the [-record-]{+Window+} [-files-]{+menu+} [-or-]{+popped+} [-the mail in-basket),-]{+up,+} every document, person and address invented; the conformance corpus MUST hold a case `globalview-screen` generated from `globalview-desktop` (R-REPO-004.C2).
@ C7 replace
- The pack MUST declare the trademark notice for Xerox and GlobalView with their current owner as a source states it (R-PACK-008.C11), and MUST draw no Xerox logo it cannot draw as its own glyph (ADR-16).
+ The pack MUST declare the trademark notice "Xerox is a trademark of XRX Brandco LLC" as Xerox's website terms state it, and that GlobalView was a trademark of Xerox Corporation, as the 1996 manuals state it, and is not on Xerox's current list (R-PACK-008.C11), and MUST draw no Xerox logo (ADR-16).

## Files

```diff
--- /dev/null
+++ b/TC-1.md
@@ -0,0 +1,31 @@
+---
+id: TC-1
+title: The Xerox GlobalView 2.1 pack, its screen and its place
+verifies: [C1, C2, C3, C4, C5, C6, C7, C8]
+---
+
+1. Python test (`test_retro_globalview.py`): the pack's `framework`, `version` "GlobalView 2.1", the modules
+   `GlobalView` and `ViewPoint` and the menu label "Xerox GlobalView 2.1 (1996)"; `import GlobalView` selects
+   `globalview`; the pack stands in the Retro group after `cde` and before `os2` and `openstep`.
+2. The default device is the 800 × 600 desktop window, `wide` and `tablet` the 1024 × 768 window, and the `screen`
+   and `phone` devices the 1024 × 768 screen with chrome `none`.
+3. The light tokens hold the violet desktop, black and white, and the icon and window colours measured in
+   Toastytech's GlobalView 2.1 screenshots; the dark tokens turn every grey round and keep the colours; the period
+   is colour, with the pack's own glyphs for the desktop's icons (in- and out-baskets, file drawers, folders,
+   documents, printers, drives) and other icons as words; the letters are a font stand-in.
+4. The message area with the free disk pages and the Help tab, desktop icons and their colours, the window with its
+   title box, command buttons in the header and a resize box in each corner, property and option sheets with
+   choices as buttons, folder lists, documents, pop-up menus and the scroll bars are elements, each sampled one
+   rendering without a diagnostic; no logo is drawn and the trademark notice is declared.
+5. The three examples `globalview-desktop`, `globalview-running` and `globalview-mail` are shared patterns for
+   `globalview` only, with device `screen`, chrome `none` and a title starting "Xerox GlobalView 2.1: ", rendering
+   without a diagnostic in light and dark; no shared example omits `globalview`; the Reference page, the gallery
+   entry and the conformance case `globalview-screen` are generated; `xerox-star`'s files are unchanged.
+6. The pack page states the release date, the screen sizes, every token colour with its source and that GlobalView
+   had no dark mode; the History's timeline row and its passage "ViewPoint and GlobalView" in the Star's section
+   link to the pack page and back, and `check_history_links.py` passes.
+7. Browser test (`retro-globalview.spec.mjs`): in the gallery, the examples open on the 1024 × 768 screen in light
+   and dark, with the violet desktop, the message area across the top, a window's header in its colour and the
+   commands in it; every shared example renders in the pack without a diagnostic and with nothing past the right
+   edge, also in wider letters (`shared-examples.spec.mjs`); `period.spec.mjs` audits the icons and the pack's own
+   controls.
--- /dev/null
+++ b/TC-M1.md
@@ -0,0 +1,9 @@
+---
+id: TC-M1
+title: The pack looks like Xerox GlobalView 2.1
+verifies: [C2, C3, C4, C5, C6, C7]
+---
+
+Manual, once per issue that builds or changes the pack: open the pack in the gallery (Elements and Examples, light and
+dark, and with the wide letters of R-WEB-005.C7) beside screenshots of GlobalView 2.1 (Toastytech's), and record any
+difference on the issue as a finding (fixed in the same issue, or a follow-up bug citing the clause).
--- a/prose.md
+++ b/prose.md
@@ -8 +8,11 @@
 (visual comparison with screenshots of GlobalView 2.1).
+
+**As built.** Xerox's "What's new in version 2.1", Release Notes and Installation Guide are each dated January
+1996, so the label is "Xerox GlobalView 2.1 (1996)", and the pack stands after `cde` and before `os2`, which IBM
+announced in September 1996. The `screen` is the 1024 × 768 workspace of the Installation Guide's GVWIN.INI. The
+colours are measured in Toastytech's screenshots; the Workspace User Guide's User Profile and Toastytech agree on
+the violet desktop, though one picture of the guide's Workspace option sheet shows "medium gray" chosen, and the
+pack page shows both. The menu icons in a window's header are the pack's own drawings after the guide's words
+("box with three bars", "box with bar on top"). No rule is shared with `xerox-star` in a partial: only five short rules of the two
+stylesheets are the same, and `xerox-star`'s files are unchanged. Xerox's current terms name Xerox a trademark of
+XRX Brandco LLC and no longer list GlobalView.
```
