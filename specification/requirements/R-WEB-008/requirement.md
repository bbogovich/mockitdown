---
id: R-WEB-008
title: Designer demo and help pages
status: active
version: 0.18.0
rev: 2
page: WEB.2
slot: reqs
order: 5
hash: a5a93c403bfe
source: [SRC-24, SRC-25]
realizes: [F-22]
requires: [R-TOOL-003, R-WEB-003, R-WEB-004]
refs: [R-TOOL-003, R-WEB-004]
---

C1: The TypeScript project MUST include the designer demo page `pages/designer-demo.html`, which opens a `mockitdown-designer` on the sample design document `pages/designer-demo.mkdesign`, below a top bar using `pages/chrome.css`, the designer filling the rest of the window's height (`100dvh` less the bar) at every window width.
C2: The sample `pages/designer-demo.mkdesign` MUST hold at least four mockups in at least two sections, in at least two packs, among them a `struct` component used in two places, a `ForEach` over data and a form with text fields and a button, and MUST open with no error diagnostic; it is separate from the test sample `pages/designer-sample.mkdesign` (R-TOOL-003.C14), which stays unchanged.
C3: The demo MUST save `writeDesign(designer.toJSON())` to `localStorage` under the key `mockitdown.designer-demo` within 500 ms after each `mockitdown-change`, at once after Open opens a file, and when the page is hidden with a save pending; on load it MUST open the stored document when there is one and it opens without throwing, else the sample; every storage access MUST be guarded so that the demo works, without keeping edits, when storage is unavailable.
C4: The top bar MUST hold the buttons Open, Save and Reset: Open MUST read a file chosen in a file field accepting `.mkdesign` and `.json` and open it, showing the reason in an element with `role="alert"` in the bar and keeping the current document when it does not open; Save MUST download the current document as `design.mkdesign`; Reset MUST, after the visitor confirms, remove the stored document and open the sample.
C5: The demo MUST set the designer's `help-href` (R-TOOL-003.C18) to `designer-help.html`.
C6: The TypeScript project MUST include the help page `pages/designer-help.html`, using `pages/chrome.css`, with a link back to the demo and one section, each with an `id`, for: the canvas (panning, zooming, the minimap); mockups and frames (new, duplicate, delete, rename, move); sections (new, delete, rename, move, resize, the current section); selecting (click, range and toggle selection, the outline, the breadcrumb); editing (the inspector's arguments, variant and state, modifiers, identity and the mockup's options; delete; wrap, unwrap, convert and extract); adding elements from the gallery (search, Add, dragging onto the canvas or the outline, the first-text field); the code view; commands and shortcuts (the Commands menu and the right-click menu, R-TOOL-003.C19); undo and redo; Preview; diagnostics; and saving work (the browser keeps edits, Save, Open, Reset).
C7: The commands section of the help page MUST hold a table with one row per entry of the designer session's `commands`, in that order, giving its label and its shortcut as the session reports it ("—" for none).
C8: The demo and help pages MUST make no request outside the folder that holds them and the built package beside it, and load no third-party script.
C9: The Pages workflow MUST publish the demo at `/designer/` in the development server's layout (`designer/pages/`, `designer/dist/`, `designer/shared/`), assembled by `scripts/assemble-gallery.mjs` (or a script beside it) after `npm run build`, with `/designer/index.html` redirecting to `pages/designer-demo.html` by a meta refresh and a link.
C10: The published-site check of the Pages workflow (R-WEB-004.C31) MUST also open `/designer/`, and fail when the designer's `rendered` does not resolve, when a request fails, when the active mockup has an error diagnostic, or when `designer-help.html` does not load.
V1: Opening `/designer/` on the published site shows the sample in the designer; dragging a card onto a mockup, reloading, and finding the card still there; pressing Help and coming back finds it too.
