---
title: The designer element
impl_version: 0.3.213
status: draft
updated: 2026-12-16
page_id: IMPL.DESIGNER
---

# The designer element

Realizes **A-WEB-5** (P1 for `mockitdown-designer` and `pages/designer.html`, K1, K2) and implements
**R-TOOL-003** (#27): `<mockitdown-designer>`, the composite designer that owns a design session and lays
out [the outline](outline.md), [the gallery](gallery-element.md) (a placeholder until #29), [the editable view](editor.md), a properties
placeholder, a toolbar and a status bar. It finishes R-EDIT-006 C7, C8 and C11 (the designer's own event
dispatch, and components joining a designer's session) and adds the session's `delete` command
(R-EDIT-006.C19, see [Design documents and the design session](design.md)).

## Files

| File (`typescript/`) | What |
|---|---|
| `src/elements/designer.ts` | `DesignerElement`, `DESIGNER_TAG`, `DESIGNER_ATTRIBUTES` (`mode`, `docked`, `import-base`, `asset-base`, `help-href`, `templates-href`), `DESIGNER_MODES`, `DESIGNER_SLOTS`, `PREVIEW_APPEARANCES`, `designerMode(value)`, `DesignOpenError`, and, re-exported from `designer-layout.ts`, `DEFAULT_LAYOUT`, `PANEL_MIN` (120), `PANEL_MAX` (640) and the `DesignerLayout` types; the session, `open`, `run`, the slots, the modes and the event dispatch |
| `src/elements/designer-css.ts` (#98) | `DESIGNER_CSS`, the designer's shadow-root style sheet, specific to the designer, and `designerHtml(modes, appearances)`, its shadow-root markup |
| `src/elements/designer-layout.ts` (#98) | `DesignerLayout`, `DesignerLayoutUpdate`, `DEFAULT_LAYOUT`, `PANEL_MIN`, `PANEL_MAX`, `clampPanel`, `copyLayout`, `updateLayout(layout, value, column)`, `makeResizable(edge, host)` through `ResizeHost` (`layout`, `update`), `drawLayout(parts, root, layout, preview)`; the left column's split (#137): `PANE_MIN` (80), `EDGE` (5), `clampSplit(split, height)`, `shownSplit(split, height)`, `makeSplitResizable(edge, column, host)`, `drawSplitValue(edge, column, split)`; the private `dragEdge(edge, begin)` both resizers share |
| `src/elements/designer-keys.ts` (#98) | `DesignerKeys`: `onKey(e)` forwarding the keys to the session; `copy()`, `cut()` and `pasteLast()` for the commands menu (#132); the private `#toClipboard`, `#paste` and `#copied`, through `KeysHost` (`session`, `previewing`, `diagnosticsOpen`, `problems`, `closeDiagnostics`, `history`) |
| `src/elements/designer-commands.ts` (#132) | `DesignerCommands`, the commands menu and its inline prompt, through `CommandsHost` (`element`, `root`, `session`, `previewing`, `run`, `copy`, `cut`, `paste`): `open(x, y, returnFocus)`, `close(refocus)`, `isOpen`, `onContextMenu(e)`, `onKey(e)`; `PROMPTED_COMMANDS`, `shortcutText(shortcut, mac)`, `isMac()` |
| `src/elements/designer-templates.ts` (#138) | `DesignerTemplates`, the template picker of a new mockup; see [New mockups from templates](templates.md) |
| `src/elements/designer-toolbar.ts` (#98) | the toolbar and the status bar drawn as functions of the parts and the session, changing nothing: `zoomLabel`, `drawStatus` (with the private `breadcrumb`), `drawHistory`, `drawZoom`, `drawPreviewList`, `markPreview`, `drawAppearance`, `drawHelp` (#129) |
| `src/design/session.ts` | `DesignSession.delete()`; `apply` and `delete` share `applyOp(op, select?)` |
| `src/core/syntax/edit.ts` | `bodySiblings(tree, node)`: the statements of the body a node stands in (used by `delete`) |
| `src/elements/define.ts` | `ELEMENT_TAGS` and `defineElements()` now include `mockitdown-designer`, defined before the editor and the outline |
| `scripts/serve.mjs` | serves `.mkdesign` as `application/json` |
| `pages/designer.html`, `pages/designer-sample.mkdesign` | "Designer element": the sample document (Sign in on mui/phone, Inbox on base/fit with a comment, a `let`, a `ForEach` and the button in a card in a list; unknown keys at the document and mockup levels) and an event log |
| `tests/browser/designer.spec.mjs`, `tests/browser/fixtures/designer-deleted.mkdesign` | IT-55 (Playwright); the hand-written document after the delete |
| `tests/browser/designer-commands-menu.spec.mjs` (#132) | IT-80 (Playwright): R-TOOL-003.TC-4 |
| `tests/browser/designer-split.spec.mjs` (#137) | IT-55 (Playwright): R-TOOL-003.TC-5 |

## Use

```html
<mockitdown-designer id="d" style="height: 40rem"></mockitdown-designer>
<script type="module">
  import { writeDesign } from "mockitdown/design";
  await d.open(text);                              // DesignOpenError with .errors when invalid
  d.addEventListener("mockitdown-change", (e) => markEdited(e.detail.edits));
  d.layout = { right: { collapsed: true } };
  d.mode = "preview";
  save(writeDesign(d.toJSON()));
</script>
```

## How it works

```mermaid
flowchart TD
  O["open(json) · document = …"] --> RD["readDesign(text)"]
  RD -- errors --> X["DesignOpenError (current session kept)"]
  RD -- document --> NS["new DesignSession(document)"]
  NS --> RJ["#rejoin: shadow editor/outline and package components inside read .session<br/>#giveSlotted: slotted elements get .session"]
  NS -- notifications --> N["#notified"]
  N --> ST["#drawState: name, pack, device, diagnostic count, breadcrumb"]
  N --> PV["Preview: #drawPreviewList; the canvas (preview attribute) shows every mockup read-only"]
  N --> EV["dispatch mockitdown-select, -change, -insert, -rename, -diagnostics"]
  K["keydown Delete/Backspace<br/>(path through a joined editor or outline)"] --> DEL["session.delete()"]
```

- **Shadow DOM** (C2, C4): a grid of toolbar, main and status rows. The main row's
  `grid-template-columns` is written from `layout`: `240px 5px minmax(0,1fr) 5px 260px`, the 5 px
  columns being the resizers (`role="separator"`). Each panel's default content sits inside its named
  `<slot>`, so a slotted element replaces it. The left column holds the `outline` slot (a
  `mockitdown-outline`) above the `gallery` slot (a `mockitdown-gallery`, R-TOOL-003.C16 as built in #29, which also takes `import-base` and counts in `rendered`), the centre the `view` slot (a
  `mockitdown-canvas` holding the `mockitdown-editor`, #41, see [The canvas](canvas.md)), the code view (a `mockitdown-code`, #38, editable since #39) and, in Preview, the list of mockups, the right column the `inspector` slot
  (a `mockitdown-inspector`, #35, which joins the session like the gallery and, since #234, counts in `rendered`: the
  Mockup tab's pack choices are drawn in their groups by then, R-TOOL-003.C17).
- **Session** (C1, C5, R-EDIT-006.C11): the constructor makes a session over an empty document; `open`
  makes a new one per document. The canvas, the editor, the outline, the gallery, the inspector and the diagnostics list find it themselves (`findDesignerSession`
  in `session-link.ts` walks up through the shadow host); after `open` the designer reads `session` on each of them, which
  re-attaches them. Slotted elements are given it (`el.session = designer.session`) on `slotchange` and
  `open`, after `customElements.whenDefined` for an element not defined yet. Joined components never
  dispatch; the designer dispatches each notification of its session once (R-EDIT-006.C7, C8), so a
  change made through an outline outside the designer that was given its session is heard once too.
- **Delete** (C11): a `keydown` listener on the host (`DesignerKeys.onKey`, `designer-keys.ts`) sees Delete and Backspace from inside the shadow
  roots; when the composed path passes through an editor or outline on the designer's session (and not
  through a text field, and not in Preview), it calls `session.delete()`. The session picks the next
  selection with `bodySiblings` and applies the remove with it, so the host hears one `change` and one
  `select`.
- **Layout** (C3, `designer-layout.ts`): pointer capture on a resizer; the size is clamped to 120–640 px. Left and Right on a
  focused resizer move it by 16 px. The toolbar's Outline and Properties buttons (`aria-pressed`) toggle
  `collapsed`. `layout` returns a copy; setting it merges the parts given.
- **The left column's split** (C23, C24, #137, `designer-layout.ts`): the column is a flex column of the
  outline, the resizer (part `split-resizer`, 5 px, its middle pixel drawn) and the gallery.
  `drawLayout` writes `layout.left.split` to the column's `--mkd-designer-split`, and the style sheet
  gives the outline that `flex-grow` and the gallery the rest, each with a `min-height` of 80 px or, in
  a column too low for both, half of it; so the panes follow the column's height without a script and
  the split stays as it was asked for. `updateLayout` clamps a split that is set to the height measured
  then (`clampSplit`), only to 0 to 1 while there is none or too little. A drag and Up and Down start
  from `shownSplit`, the share the style sheet shows, and do nothing without room for both panes. A
  `ResizeObserver` on the column redraws only the `aria-value*` percentages (`drawSplitValue`). The
  pointer is captured and the press's default prevented, so no text is selected.
- **Modes** (C8-C10, C15): `mode` reads the attribute through `designerMode` (unknown → `design`) and the
  setter writes the normalised value. Design and Preview show the canvas (R-TOOL-011.C9, #41); Preview
  hides the side panels, the resizers and the toggles, sets the canvas's `preview` attribute (every
  frame a `mockitdown-mockup` carrying the fence options among `mockupOptions` as attributes and the code
  through its `code` property) and shows a list of buttons beside it, each revealing its frame
  (`canvas.reveal`). The appearance toggle sets the canvas's `appearance` attribute, which overrides
  `appearance` on every preview while a button is pressed (pressing it again restores each mockup's own);
  leaving Preview removes it. The toolbar's zoom control (part `zoom`, a `select` of the zoom steps and
  Fit, with a hidden first option showing a zoom between steps) follows `mockitdown-view`. Code
  mode shows the active mockup's code and diagnostics in a `mockitdown-code` (R-TOOL-003.C15) joined to
  the session by a `CodeSync`, editable (R-TOOL-009, #39); with `docked` the same code view sits below the
  view in Design mode (part `dock` toggles it), and the inspector's `mockitdown-edit-in-code` switches
  to Code mode and reveals the span. See [Two-way editing](two-way-editing.md).
- **Help link** (C18, #129): `helpHref` reads the `help-href` attribute (`""` without one) and its
  setter writes it. `#drawHelp` (`drawHelp`, `designer-toolbar.ts`) runs from the constructor and on
  each change of the attribute: with a non-empty address it appends an `a.mkd-designer__help`
  (`part="help"`, text Help) as the last child of the toolbar slot's default content, made once and
  given the new `href`; with an empty one it removes it. A slotted toolbar replaces it with the rest of
  the toolbar. The demo page sets it to `designer-help.html` (see [The designer demo](designer-demo.md)).
- **Commands menu** (C19-C22, #132, `designer-commands.ts`): the toolbar's Commands button (part
  `commands`, `aria-haspopup="menu"`, `aria-expanded`, hidden in Preview) opens the menu below it; the
  designer's `contextmenu` listener opens it at the pointer when the composed path passes through a
  canvas, editor or outline on its session (not a text field, not Preview), after selecting the node
  under the pointer — the editor's innermost `data-mkd-derived`/`data-mkd-node` element through
  `session.nodeFor`, an outline row's `node`, or another frame's mockup made active — unless it is
  already selected; Shift+F10 and the ContextMenu key (the designer's `keydown`, before `DesignerKeys`)
  open it below the outline's first selected row or the editor's first `selection` outline, and the
  `contextmenu` the key may fire within 500 ms is only suppressed. Each opening redraws one `menuitem`
  per `session.commands` entry (`data-command`, parts `command-item`, `command-label`,
  `command-shortcut`, `aria-keyshortcuts`, `aria-disabled`) with a separator between the selection,
  mockup, section and history groups, places the menu (absolute in the host, moved left or up to stay in
  the window, at most the window's height, scrolling) and focuses the first enabled entry. Keys inside
  the menu are handled there and stop propagating. A `pointerdown` outside (capture, on the window),
  Esc, Tab and a mode change (`#drawMode`) close it and focus the element that had the focus before; a
  `focusout` to outside the designer closes it without moving the focus. Running an entry closes the
  menu first, then calls the designer's `copy`, `cut`, `pasteLast` (its last copy, else the
  clipboard) or `designer.run(name)` (New Section opens the canvas's name field). Wrap, Convert and
  Extract open the prompt (part `command-prompt`, a `role="dialog"` with a labelled `input`, part
  `command-field`, a `datalist` and the `command-error` alert) in the menu's place, prefilled and
  suggesting `session.commandChoices(name)` (R-EDIT-009.C13); Enter runs `designer.run(name, {name})`
  and shows a refusal's `error`, Esc cancels. The field takes the focus before the menu hides.
- **Toolbar and status** (C10, C12): `#drawState` (`drawStatus`, `designer-toolbar.ts`) after `active`, `select`, `change`, `diagnostics` and
  `rename`: the active mockup's name, `mockupPack`, the device it is drawn at (`mockupDevice`); a mockup on a platform shows the platform's name
  (`mockupPlatform`, #198), on one line (`-webkit-line-clamp`) with the whole name in the tooltip,
  `N diagnostics` from `session.diagnostics`, and one crumb button per view node from the top level to
  the first selected node.

## Debugging

- `npm run serve`, open `http://127.0.0.1:8173/pages/designer.html`. In the console:
  `designer.session.selection`, `designer.layout`, `writeDesign(designer.toJSON())` (import
  `/dist/design.js`); the page logs every event the designer dispatches.
- Two events per action: a component inside joined its own session instead of the designer's (it was
  upgraded before the designer existed and not re-joined); `designer.shadowRoot.querySelector("mockitdown-editor").session === designer.session`.
- Delete does nothing: the focus is not in the outline or the view, nothing is selected, the mode is
  Preview, or the mockup's code does not parse (`session.delete()` returns the refusal).
- Panel sizes look wrong: read `designer.layout` and the main grid's `gridTemplateColumns`; for the
  split, `--mkd-designer-split` on `.mkd-designer__left` and the column's height (below 165 px the panes
  are equally high whatever the split).
- The commands menu does not open on a right-click: the target is not in a canvas, editor or outline on
  the designer's session, it is a text field, or the mode is Preview. An entry is greyed out: read
  `designer.session.commands` for its `enabled`; a prompt offers nothing: `session.commandChoices(name)`.
- In Playwright, clicking an `aria-disabled` menu entry needs `{force: true}`.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.43 | 2026-11-28 | Page written: `mockitdown-designer`, layout, slots, modes, Delete through `session.delete()`, the designer test page, IT-55 (#27) |
| 0.3.45 | 2026-11-28 | The gallery panel holds `mockitdown-gallery`, which joins the session and takes `import-base` (R-TOOL-003.C16); see [The gallery element](gallery-element.md) (#29) |
| 0.3.50 | 2026-11-28 | Undo and Redo in the toolbar (parts `undo`, `redo`, enabled by `canUndo` and `canRedo`, disabled in Preview), Cmd/Ctrl+Z, Shift+Cmd/Ctrl+Z and Ctrl+Y outside text fields (R-EDIT-007.C10); see [Undo and redo history](undo.md) (#34) |
| 0.3.51 | 2026-11-28 | The properties panel holds `mockitdown-inspector` instead of the placeholder, joined like the other components; see [The inspector element](inspector.md) (#35) |
| 0.3.52 | 2026-11-28 | Cmd/Ctrl+D, X, C, V and Alt+Up/Down with the focus in the outline or the view, the clipboard as `text/plain` with a fallback to the last copy (R-EDIT-008.C9, C14); see [Commands on the selection](commands.md) (#36) |
| 0.3.53 | 2026-11-28 | Cmd/Ctrl+G wraps the selection in a `VStack` and Shift+Cmd/Ctrl+G unwraps it, with the focus in the outline or the view (R-EDIT-009.C9); see [Commands on the selection](commands.md) (#37) |
| 0.3.54 | 2026-11-28 | Code mode shows the active mockup in a read-only `mockitdown-code` with its diagnostics, `#drawCode` setting `value` and `diagnostics` (R-TOOL-003.C15); see [The code view element](code-view.md) (#38) |
| 0.3.55 | 2026-11-28 | Code mode editable through `CodeSync`, the Dock code toggle (`docked`, part `dock`), `codeView`, Edit in code, the status bar's first error (part `status-message`); the centre a flex column whose view and preview scroll on their own; see [Two-way editing](two-way-editing.md) (#39) |
| 0.3.56 | 2026-11-28 | The status bar's count is a button (part `diagnostics`, `aria-expanded`) opening `mockitdown-diagnostics` above the status bar (part `problems`, `diagnosticsOpen`), Esc closes it, `mockitdown-reveal` shown in the dock or in Code mode (R-TOOL-010.C4, C6, C9; R-TOOL-003.C12); see [The diagnostics list](diagnostics-list.md) (#40) |
| 0.3.57 | 2026-11-28 | The view is a `mockitdown-canvas` holding the editor (`canvas`), Preview mode on the canvas with its list revealing frames, the zoom control (part `zoom`); see [The canvas](canvas.md) (#41) |
| 0.3.60 | 2026-11-28 | `toJSON()` writes the canvas's zoom and position and the active mockup to the document's `view` through `session.saveView` when they differ from those it opened with (R-TOOL-014.C4-C6); see [Sections and the saved view](sections.md) (#44) |
| 0.3.65 | 2026-11-28 | The components find its session through the shared `findDesignerSession` (`session-link.ts`) (#89) |
| 0.3.77 | 2026-11-28 | `elements/designer.ts` split: the style sheet and the markup into `designer-css.ts`, the layout and the resizers into `designer-layout.ts`, the keys and the clipboard into `designer-keys.ts`, the toolbar and the status bar into `designer-toolbar.ts`; designer.ts 563 lines (was 911), behaviour unchanged (#98) |
| 0.3.86 | 2026-11-28 | The Help link: `help-href`, `helpHref`, `drawHelp`, part `help` (R-TOOL-003.C18); see [The designer demo](designer-demo.md) (#129) |
| 0.3.89 | 2026-11-29 | The commands menu: `designer-commands.ts` (`DesignerCommands`), the Commands button (part `commands`), the right-click, Shift+F10 and ContextMenu menu on the canvas and the outline, the inline prompt (parts `command-menu`, `command-prompt`, `command-error`), `DesignerKeys.copy`, `cut`, `pasteLast`, IT-80 (R-TOOL-003.C19-C22; #132) |
| 0.3.134 | 2026-12-14 | The resizable split between the outline and the gallery: part `split-resizer`, `layout.left.split`, half by default instead of three fifths (R-TOOL-003.C2, C3, C23, C24; #137) |
| 0.3.135 | 2026-12-14 | New Mockup opens the template picker: `templates-href`, `templates`, `run("newMockup")`; see [New mockups from templates](templates.md) (#138) |
| 0.3.196 | 2026-12-16 | The toolbar names the mockup's platform, on one line (R-TOOL-003.C10, #198) |
| 0.3.213 | 2026-12-16 | `rendered` waits for the inspector too, so a page that waits for the designer sees the pack choices in their groups (R-TOOL-003.C17, R-PACK-047.C9, #234) |
