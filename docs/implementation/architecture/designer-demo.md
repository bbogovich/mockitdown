---
title: The designer demo
impl_version: 0.3.135
status: draft
updated: 2026-12-14
page_id: IMPL.DESIGNERDEMO
---

# The designer demo

Implements **R-WEB-008** C1-C5 and C8 (#129): `pages/designer-demo.html`, the complete
[designer element](designer.md) on a sample design document, filling the window below a slim top bar
with Open, Save and Reset, the visitor's work kept in their own browser. It sets the designer's
`help-href` (R-TOOL-003.C18) to `designer-help.html`, the help page (C6, C7, #130, see
[below](#the-help-page)); C9 and C10 (#131): the Pages workflow publishes both at
`https://bbogovich.github.io/mockitdown/designer/` ([below](#published-at-designer)), the second header
tab of both sites.

## Files

| File (`typescript/`) | What |
|---|---|
| `pages/designer-demo.html` | "Designer demo": the top bar (`pages/chrome.css`, `.bar`: brand, a hint, the `role="alert"` paragraph, a hidden file field accepting `.mkdesign,.json`, the Open, Save and Reset buttons), `<mockitdown-designer id="designer" help-href="designer-help.html">`, and the page script |
| `pages/designer-demo.mkdesign` | the sample "Trailhead", written exactly as `writeDesign` writes it (see below) |
| `pages/designer-help.html` | "Designer help": the help page, static HTML on `pages/chrome.css` with its own `<style>` (see [The help page](#the-help-page)) |
| `pages/help/*.png` | the help page's four screenshots of the demo in Chromium: `designer-parts.png` (1280 × 708, the whole designer), `commands-menu.png`, `command-prompt.png`, `gallery-drag.png` |
| `tests/browser/designer-demo.spec.mjs` | IT-79 (Playwright): R-WEB-008.TC-1 and TC-2 |

`pages/designer.html` and `pages/designer-sample.mkdesign`, the designer's test page and sample
(R-TOOL-003.C14), are unchanged.

## The sample

| Section | Mockup | Pack, device | Shows |
|---|---|---|---|
| Phone app | Sign in | `swiftui`, phone | a form: `TextField`, `SecureField`, `Toggle`, two `Button`s in a `NavigationStack` |
| Phone app | Trails | `swiftui`, phone | `let trails = [(…), …]` and `ForEach(trails) { name, distance, level in Row(…) }` |
| Web console | Dashboard (active) | `mui`, 760 × 640 | `struct StatTile: View` used three times, a `BarChart` in a `Card` |
| Web console | Team settings | `base` (the document's default), 480 × 640 | `Card`s of `Toggle`s, a `Picker` and a `TextField`, Cancel and Save |

The frames sit 160 canvas units below their section's top so that the frame labels clear the section
labels, and the document's `view` (zoom 0.35 at −60, −80) shows both sections at once. The file is
`writeDesign(readDesign(text))` byte for byte, so `writeDesign(designer.toJSON())` of the unedited
sample equals it (the tests compare against the file).

## How it works

```mermaid
flowchart TD
  L["load"] --> R{"localStorage['mockitdown.designer-demo']<br/>(guarded read)"}
  R -- "text that opens" --> O["designer.open(stored)"]
  R -- "none, unreadable or refused" --> S["designer.open(sample)"]
  C["mockitdown-change"] --> T["timer 300 ms"] --> W["store(): writeDesign(designer.toJSON()) → setItem (guarded)"]
  H["pagehide, a save pending"] --> W
  OP["Open: file field → file.text()"] --> OK{"designer.open"}
  OK -- resolves --> W2["alert cleared · store()"]
  OK -- "DesignOpenError" --> A["alert: '<file> did not open: <reason>' · document kept"]
  SV["Save"] --> B["Blob(writeDesign(toJSON())) → a[download=design.mkdesign]"]
  RS["Reset"] --> CF{"confirm()"} -- yes --> S2["designer.open(sample) · removeItem"]
```

- **Storage** (C3): `storage()` reads `window.localStorage` inside `try`, so a browser that throws on
  the property (blocked storage, some private modes) gives `null`; `readStored`, `writeStored` and
  `clearStored` wrap each call too, so a full quota only loses the save. Without storage the demo works
  and keeps nothing.
- **Saving** (C3): each `mockitdown-change` restarts a 300 ms timer; `store()` writes
  `writeDesign(designer.toJSON())`. `toJSON()` also writes the canvas's zoom, position and active mockup
  into `view` when they changed (R-TOOL-014.C4), so the visitor comes back to where they were once they
  have edited something. Open stores at once; `pagehide` flushes a pending save.
- **Open** (C4): the Open button clicks the hidden file field; the field is cleared before reading, so
  the same file can be chosen twice. A refused document leaves the session as it was
  (R-TOOL-003.C5) and names the file and the `DesignOpenError` message in the alert.
- **Save** (C4): an object URL of the written document, downloaded through a temporary
  `a[download="design.mkdesign"]`, revoked a second later.
- **Reset** (C4): `confirm("Discard your changes and reopen the sample?")`; on yes the pending save is
  cancelled, the sample opened and the key removed.
- **Layout** (C1): `chrome.css` gives the bar `height: var(--bar)` (3.25 rem, border included); the
  page makes it `position: static`, hides the body's overflow and gives the designer
  `height: calc(100dvh - var(--bar))`. The hint hides below 900 px.
- **Requests** (C8): `../dist/mockitdown.js`, `../dist/design.js`, `chrome.css`,
  `designer-demo.mkdesign`, and the packs' and shared files the components load from `../dist/`;
  nothing from another origin.
- `window.designerDemo` becomes `"ready"` once the document is open, the buttons wired and the designer
  rendered; the tests wait for it.

## The help page

`pages/designer-help.html` (R-WEB-008.C6-C8, F-22.C5, C6) is written for a first-time visitor: what each
part is for, then how to use it, every instruction tried on the demo in Chromium. A top bar (brand, "Back
to the designer"), a sticky table of contents (hidden below 860 px) and one `<section id>` per topic, in
this order, each with an `h2`:

| `id` | Topic (C6) |
|---|---|
| `parts` | the designer's parts: `help/designer-parts.png` with eight numbered marks (`.annotated .mark`, positioned in % of the image) and their legend |
| `canvas` | panning, zooming, the minimap |
| `mockups` | the active mockup; move, rename; the Add button, New, Duplicate and Delete Mockup; starting from a template, `help/template-picker.png`; the mockup's options |
| `sections` | New Section and its name field, move, resize, rename, the current section, Delete Section |
| `selecting` | click, parent and child, Alt-click, Shift- and Cmd/Ctrl-click, the outline's keys, the breadcrumb, derived rows |
| `inspector` | editing: arguments, variant and state, modifiers, identity, invalid values, Edit in code |
| `editing` | editing: delete, duplicate, cut, copy, paste, move, wrap, unwrap, convert, extract |
| `gallery` | search, Hidden here, Add, dragging onto the canvas or the outline, the first-text field; `help/gallery-drag.png` |
| `commands-menu` | the Commands button, right-click, Shift+F10, keyboard, the inline prompt; `help/commands-menu.png`, `help/command-prompt.png` |
| `commands` | the command table (C7) |
| `undo` | undo and redo |
| `preview` | Preview |
| `code-view` | Code mode and Dock code |
| `diagnostics` | the status bar's count and list |
| `saving` | the browser's copy, Save, Open, Reset |

- **The command table** (C7): `#commands table tbody`, one `tr[data-command=<name>]` per entry of
  `session.commands` (`COMMANDS`, `design/session-types.ts`) in its order: the label, the shortcut as
  the session gives it in a `kbd` (`Mod+D`, `Alt+ArrowUp`; "—" for none), and what the command does. The
  text above the table says `Mod` is ⌘ on a Mac and Ctrl elsewhere. A row starting the mockup, section
  and history groups has `class="group-start"` (a thicker rule), as the menu's separators. TC-2 compares
  the rows with the demo's `session.commands`, so a command added to `COMMANDS` fails it until the
  table has its row.
- **Appearance**: a small inline script sets `data-appearance` on `<html>` from
  `prefers-color-scheme` and follows its changes; `chrome.css` holds both palettes.
- **Requests** (C8): `chrome.css` and the four PNGs in `pages/help/`, nothing else (no module, no
  package file). The images load eagerly, so the test sees them complete.
- **Screenshots**: taken with Playwright from the demo at 1280 × 760, device scale 1, the bar cut off;
  to retake them, serve the pages, reproduce the states the captions name (the Dashboard's Export
  button selected; a right-click on it; Extract Component… on "Trail activity"; the Text card dragged
  into Team settings' Notifications card) and clip `page.screenshot`. Move the marks of
  `designer-parts.png` when the layout changes.

## Published at /designer/

`scripts/assemble-gallery.mjs --designer public/designer` (`assembleDesigner`) copies `pages/`, `dist/`
and `shared/reference/`, `shared/patterns/` in the development server's layout, as for the gallery, and
writes an `index.html` sending `/designer/` to `pages/designer-demo.html` by a meta refresh and a link
(R-WEB-008.C9). `pages.yml` runs it after `npm run build`, on both branches, and the step *Test the
published site* opens `/designer/` (IT-26, TC-3): `designerDemo` `ready`, `rendered`, the sample's four
mockups, no error diagnostic on the active mockup, Help opening `designer-help.html` with its images, no
failed request and none outside `/designer/` (C10). Both sites' nav has
`Designer: https://bbogovich.github.io/mockitdown/designer/` second, after User guide
([Build and publish](../build-publish.md#header-tabs)). The published demo keeps its own
`localStorage` copy per origin, under the same key as on the development server.

## Debugging

- `npm run serve`, open `http://127.0.0.1:8173/pages/designer-demo.html`. In the console:
  `localStorage.getItem("mockitdown.designer-demo")`; `localStorage.removeItem(…)` and reload to start
  from the sample without the Reset dialog.
- An edit not kept: the change must reach the designer as `mockitdown-change` (a canvas pan alone is
  not an edit) and the page must stay open 300 ms, or be hidden (`pagehide`).
- The sample changed but the tests say it differs from `writeDesign`: regenerate the file through
  `writeDesign(readDesign(text).document)` (import `dist/design.js` in Node).

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.86 | 2026-11-28 | Page written: `pages/designer-demo.html`, the sample `designer-demo.mkdesign`, storage, Open, Save and Reset, IT-79 (#129) |
| 0.3.90 | 2026-11-29 | The help page: `pages/designer-help.html`, its sections, the command table and the screenshots in `pages/help/`; IT-79 TC-2 (#130) |
| 0.3.91 | 2026-11-29 | Published at /designer/: `assembleDesigner`, `pages.yml`, the published check (IT-26, R-WEB-008.TC-3); the Designer header tab (#131) |
| 0.3.135 | 2026-12-14 | `templates-href` names `../shared/patterns/index.json`; the help explains Add and the templates (R-WEB-008.C6, C12; #138) |
