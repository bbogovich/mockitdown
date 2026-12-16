The composite editor of SRC-13 (callouts 1–6) and the walking skeleton the MockItDown Designer's
desktop shell embeds first (SRC-16 D32–D34): open a document, select, delete, hear about the change, get
the document back.

```html
<mockitdown-designer id="d"></mockitdown-designer>
<script type="module">
  import "mockitdown";
  const d = document.getElementById("d");
  await d.open(await (await fetch("mail.mkdesign")).text());
  d.addEventListener("mockitdown-change", () => markEdited());
  save(JSON.stringify(d.toJSON(), null, 2));   // or writeDesign(d.toJSON())
</script>
```

`open` starts a new session over the document, so a host that kept `designer.session` reads it again
after each `open`; the components inside the designer re-join the new one. An invalid document rejects
with a `DesignOpenError` whose `errors` list every problem `readDesign` found:

```js
try { await d.open(text); } catch (e) { showProblems(e.errors); }   // [{path: "version", message: …}]
d.layout = { right: { collapsed: true } };                          // sizes and collapsed states, in part
d.mode = "preview";                                                  // design, preview or code
```

The gallery panel holds the gallery element (R-TOOL-004, #29); until the inspector exists, the properties
panel holds a placeholder. Delete is the
session's `delete` command (R-EDIT-006.C19), so the host hears one `mockitdown-change` and then one
`mockitdown-select` for the node selected after it.

A host can replace any panel through its slot, for example to put its own inspector on the right; the
replacement joins the designer's session. Code mode shows the active mockup in a `mockitdown-code` (R-TOOL-008), with its diagnostics in the gutter, edited through two-way editing (R-TOOL-009, #39); undo
and the toolbar's Undo and Redo buttons with the history (R-EDIT-007); the zoom control with the canvas
(R-TOOL-011).

Re-checked at 0.10.3 together with the items it cites or is cited by (specification audit, #51): the citations are still accurate and no obligation changed.

**Re-checked at specification 0.10.7.** Its prerequisites were re-checked after the renderer split (#48, #49) and the gallery spec split (#50) without any change to an obligation; neither is this item changed.

**Re-checked at 0.11.0.** Its cited items R-TOOL-001, R-TOOL-002 changed with SRC-18 (all packs recorded, stylesheet partials, gallery home page and easter eggs, TypeScript release builds, new packs); no obligation of this item changed.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.

## The commands menu (C19–C22)

The designer offers every session command itself, so no command depends on the host having menus
(SRC-25): the Commands button in the toolbar and a right-click in the canvas or the outline open the same
menu, built from `session.commands` each time it opens, so its order, labels, shortcuts and enabled states
are always the session's. Commands that need a name ask for it in a small inline prompt rather than a
dialog; New Section reuses the inline name field the canvas already has. A host may still add its own
menus through `designer.run`.

**As built (#132).** The menu lives in its own module, `designer-commands.ts`, beside the designer's
keys, layout and toolbar. Its entries come in four groups — the selection commands, the mockup
commands, the section commands, undo and redo — with a separator between them. A disabled entry stays in
the menu and does nothing when activated. The menu opens with its top-left corner at the pointer (below
the Commands button, below the selected row or outline for the keyboard) and turns to the left or
upwards where the window has no room. Right-clicking another mockup's frame makes that mockup active.
The prompt is prefilled and filled with suggestions from `session.commandChoices` (R-EDIT-009.C13).
Paste from the menu takes the text the designer copied last before the clipboard, so that it works
without the browser's clipboard permission. The sample's Inbox is in the base pack, where `Row` is an
element, so V2 extracts into the prefilled `Component1`.

## The left column's split (C23, C24)

```js
d.layout = { left: { split: 0.25 } };   // the outline a quarter, the gallery the rest
d.layout.left.split;                    // 0.25, or the nearest share that leaves both 80 px
```

**As built (#137).** The line between the outline and the gallery is a third resizer beside those of the
side panels. The split is what was asked for, not what fits at the moment: in a window made lower
the panes stop at 80 pixels, and at the old height the old split is back, so a host that saves `layout`
does not lose it to a small window. A layout saved before the split existed has no `split` and leaves it
as it is. A split of 2 set on a hidden column reads 1 until it is moved or set again.

**As built (#198).** The toolbar names the platform, "SwiftUI for macOS" rather than `swiftui` (C10). Such a name is longer
than a pack's id, so it keeps to one line and is cut with an ellipsis when the toolbar has no room.
