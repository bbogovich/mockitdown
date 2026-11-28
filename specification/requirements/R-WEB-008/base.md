---
id: R-WEB-008
title: Designer demo and help pages
status: active
version: 0.17.0
rev: 0
page: WEB.2
slot: reqs
order: 5
hash: 2a4b1eec09c2
source: [SRC-24]
realizes: [F-22]
requires: [R-TOOL-003, R-WEB-003, R-WEB-004]
refs: [R-PACK-012, R-EDIT-009]
---

C1: The TypeScript project MUST include the designer demo page `pages/designer-demo.html`, which opens a `mockitdown-designer` on the sample design document `pages/designer-demo.mkdesign`, below a top bar using `pages/chrome.css`, the designer filling the rest of the window's height (`100dvh` less the bar) at every window width.
C2: The sample `pages/designer-demo.mkdesign` MUST hold at least four mockups in at least two sections, in at least two packs, among them a `struct` component used in two places, a `ForEach` over data and a form with text fields and a button, and MUST open with no error diagnostic; it is separate from the test sample `pages/designer-sample.mkdesign` (R-TOOL-003.C14), which stays unchanged.
C3: The demo MUST save `writeDesign(designer.toJSON())` to `localStorage` under the key `mockitdown.designer-demo` within 500 ms after each `mockitdown-change`, and on load MUST open the stored document when there is one and it opens without throwing, else the sample; every storage access MUST be guarded so that the demo works, without keeping edits, when storage is unavailable.
C4: The top bar MUST hold the buttons Open, Save and Reset: Open MUST read a file chosen in a file field accepting `.mkdesign` and `.json` and open it, showing the reason in an element with `role="alert"` in the bar and keeping the current document when it does not open; Save MUST download the current document as `design.mkdesign`; Reset MUST, after the visitor confirms, remove the stored document and open the sample.
C5: The demo MUST set the designer's `help-href` (R-TOOL-003.C18) to `designer-help.html`.
C6: The TypeScript project MUST include the help page `pages/designer-help.html`, using `pages/chrome.css`, with a link back to the demo and one section, each with an `id`, for: the canvas (panning, zooming, the minimap); mockups and frames (new, duplicate, delete, rename, move); sections (new, delete, rename, move, resize, the current section); selecting (click, range and toggle selection, the outline, the breadcrumb); editing (the inspector's arguments, variant and state, modifiers, identity and the mockup's options; delete; wrap, unwrap, convert and extract); adding elements from the gallery (search, Add, dragging onto the canvas or the outline, the first-text field); the code view; commands and shortcuts; undo and redo; Preview; diagnostics; and saving work (the browser keeps edits, Save, Open, Reset).
C7: The commands section of the help page MUST hold a table with one row per entry of the designer session's `commands`, in that order, giving its label and its shortcut as the session reports it ("—" for none).
C8: The demo and help pages MUST make no request outside the folder that holds them and the built package beside it, and load no third-party script.
C9: The Pages workflow MUST publish the demo at `/designer/` in the development server's layout (`designer/pages/`, `designer/dist/`, `designer/shared/`), assembled by `scripts/assemble-gallery.mjs` (or a script beside it) after `npm run build`, with `/designer/index.html` redirecting to `pages/designer-demo.html` by a meta refresh and a link.
C10: The published-site check of the Pages workflow (R-WEB-004.C31) MUST also open `/designer/`, and fail when the designer's `rendered` does not resolve, when a request fails, when the active mockup has an error diagnostic, or when `designer-help.html` does not load.
V1: Opening `/designer/` on the published site shows the sample in the designer; dragging a card onto a mockup, reloading, and finding the card still there; pressing Help and coming back finds it too.
<!-- file: TC-1.md -->
---
id: TC-1
title: The demo page on the development server
verifies: [C1, C2, C3, C4, C5, C8]
---

Browser test (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-1") on `pages/designer-demo.html`,
expected values written by hand:

1. The designer's `rendered` resolves; the document has at least four mockups, two sections and two
   packs, a `struct` used twice, a `ForEach` and a form; the active mockup has no error diagnostic; the
   designer's box ends at the bottom of the viewport at 1280 × 720 and at 800 × 600 (C1, C2).
2. No request leaves the served folders and no script comes from another origin (C8).
3. Delete the selected element, wait 600 ms, reload: the element is still gone; the stored text equals
   `writeDesign(designer.toJSON())` (C3).
4. With `localStorage` throwing on access (an init script), the page opens the sample without an error
   (C3).
5. Save downloads `design.mkdesign`, whose text equals the stored document; Reset, confirming the
   dialog, opens the sample and clears the key; Open with the saved file restores the edited document;
   Open with a file of invalid JSON shows the reason in the `alert` and keeps the document (C4).
6. The designer's `help-href` is `designer-help.html` (C5).
<!-- file: TC-2.md -->
---
id: TC-2
title: The help page and its command table
verifies: [C6, C7, C8]
---

Browser test (`typescript/tests/browser/designer-demo.spec.mjs`, "TC-2") on `pages/designer-help.html`:
the page has a link to `designer-demo.html` and a section with an `id` for each topic of C6 (the list of
ids written by hand in the test); its command table's rows equal, in order, the label and shortcut of
every entry of a `DesignSession`'s `commands` ("—" where there is none); the page makes no request
outside the served folders. Pressing Help in the demo opens the help page, and following its link back
shows the visitor's edit made before (C6, C7, C8).
<!-- file: TC-3.md -->
---
id: TC-3
title: Published at /designer/
verifies: [C9, C10]
---

1. A unit test of the assemble script (`typescript/tests/unit/assemble-gallery.test.ts` or beside it)
   assembles into a temporary folder and finds `index.html` redirecting to `pages/designer-demo.html`,
   `pages/designer-demo.html`, `pages/designer-help.html`, `pages/designer-demo.mkdesign` and
   `dist/mockitdown.js` (C9).
2. A unit test reads `.github/workflows/pages.yml` and finds the designer assembled into
   `public/designer` after `npm run build` (C9).
3. The published-site check (`playwright.published.config.mjs`) opens `/designer/`, waits for
   `rendered`, and fails on a failed request, an error diagnostic or a help page that does not load;
   run by the Pages workflow on the push of the issue (C10).
<!-- file: prose.md -->
The designer demo is the published face of the design tools (F-22): `pages/designer-demo.html` runs
the complete `mockitdown-designer` on a sample document chosen to show sections, several packs, a
reusable component, data-driven lists and a form. The visitor's work stays in their own browser
(`localStorage`, never a server), with Open, Save and Reset in the top bar. The help page walks through
every part of the tools; its command table is checked against the session's own command list, so it
cannot fall behind the commands. The Pages workflow assembles both pages at `/designer/` exactly as it
assembles the gallery at `/gallery/`.
