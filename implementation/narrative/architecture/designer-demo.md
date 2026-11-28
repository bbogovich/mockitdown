---
title: The designer demo
impl_version: 0.3.86
status: draft
updated: 2026-11-28
page_id: IMPL.DESIGNERDEMO
---

# The designer demo

Implements **R-WEB-008** C1-C5 and C8 (#129): `pages/designer-demo.html`, the complete
[designer element](designer.md) on a sample design document, filling the window below a slim top bar
with Open, Save and Reset, the visitor's work kept in their own browser. It sets the designer's
`help-href` (R-TOOL-003.C18) to `designer-help.html`; the help page itself is #130, and publishing the
demo at `/designer/` is #131.

## Files

| File (`typescript/`) | What |
|---|---|
| `pages/designer-demo.html` | "Designer demo": the top bar (`pages/chrome.css`, `.bar`: brand, a hint, the `role="alert"` paragraph, a hidden file field accepting `.mkdesign,.json`, the Open, Save and Reset buttons), `<mockitdown-designer id="designer" help-href="designer-help.html">`, and the page script |
| `pages/designer-demo.mkdesign` | the sample "Trailhead", written exactly as `writeDesign` writes it (see below) |
| `tests/browser/designer-demo.spec.mjs` | IT-79 (Playwright): R-WEB-008.TC-1 |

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
