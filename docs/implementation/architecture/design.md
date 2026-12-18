---
title: Design documents and the design session
impl_version: 0.3.236
status: draft
updated: 2026-12-18
page_id: IMPL.DESIGN
---

# Design documents and the design session

Realizes **A-WEB-4** (the design document and session module) over M-EDIT-1, M-EDIT-2 and M-EDIT-3;
implements R-EDIT-005 (reading, validating and writing `.mkdesign`) and R-EDIT-006 C1 to C6, C9, C10
and C12 to C18 (the session and its notifications) (#24), and C19, the `delete` command (#27). The DOM
events of the design-tool components (R-EDIT-006 C7, C8, C11) come with the components, the designer
finishing them ([The designer element](designer.md)); the session's history (R-EDIT-007, #34) is on
[Undo and redo history](undo.md); the inspector's model (`inspect`, `setField`, … in `inspect.ts`, R-TOOL-007.C15, #35) and `diagnosticsOf(name, code)` are on [The inspector element](inspector.md), the selection commands (`duplicate`, `copy`, `cut`, `paste`, `moveUp`, `moveDown`, `selectRange`, `toggleSelected`; R-EDIT-008, #36) are on [Commands on the selection](commands.md), as are wrap, unwrap, convert and extract component and the command list `commands` / `run` (R-EDIT-009, #37).


Drag and drop (R-TOOL-005, #30): `insert(code, parent, index)`, `move(nodes, parent, index)` and the drop API `childrenOf`, `isContainer`, `dropPosition`, `checkDrop`, `drop` (R-EDIT-006.C20, C21); see [Drag and drop](drag-drop.md).

## Data flow

```mermaid
flowchart LR
  text[".mkdesign text"] --> rd["readDesign<br/>parseOrdered + Validator"]
  rd -- "{errors}" --> host[host]
  rd -- "{document}" --> s[DesignSession]
  s -- "parseTree / reparse" --> trees["tree per mockup<br/>(last valid)"]
  s -- "check + mockupOptions" --> diags[diagnostics per mockup]
  tools[design tools / host] -- "apply(op) · setCode · select · hover · setActive" --> s
  s -- "edit(tree, op)" --> e[edit API]
  s -- "{kind, detail}" --> l[listeners]
  s -- "session.document" --> wr[writeDesign] --> text
```

## Modules

| File | What it holds |
|---|---|
| `typescript/src/design.ts` | the subpath entry `mockitdown/design` (`dist/design.js`, `package.json` `exports["./design"]`) |
| `typescript/src/design/index.ts` | the module's exports |
| `typescript/src/design/json.ts` | `parseOrdered` (JSON text to plain values over the reader skeleton `core/json-reader.ts`, the read order of each object's keys kept in a `WeakMap`), `keysOf`, `stringify` and `writeObject` (the layout of `JSON.stringify(v, null, 2)`, known keys first), `JsonSyntaxError` |
| `typescript/src/design/document.ts` | `readDesign`, `writeDesign`, `newDesign`, `findMockup`, `mockupPack`, `mockupOptions`, the types `DesignDocument`, `DesignMockup`, `DesignSection`, `DesignView`, `DesignError`, and the key orders `DOCUMENT_KEYS`, `MOCKUP_KEYS`, `SECTION_KEYS`, `VIEW_KEYS` |
| `typescript/src/design/session.ts` | `DesignSession`, `DesignNotification`, `DESIGN_EVENTS`, and the re-exports of the public types and constants of `session-types.ts`; the reading API, the selection, the hover, the edit operations (`apply`, `delete`, `insert`, `move`, `setText`, the private `applyOp`, `editable`, `commit`, `afterCodeChange`), the commands' methods, with `commands`, `commandChoices` and `run` delegating to `session-commands.ts`, and the hosts it hands to `session-commands.ts`, `mockup-ops.ts`, `section-ops.ts` and `history.ts`; it is the only caller of the modules below, so it stays the single owner of every editing rule (A-WEB-5.K2) |
| `typescript/src/design/session-types.ts` | the session's types and constants: the public ones `session.ts` re-exports (`ChangeKind`, `DesignNotification`, `DesignNotificationKind`, `DesignListener`, `DESIGN_EVENTS`, `DragSource`, `DropPosition`, `DropZone`, `DropCheck`, `CutResult`, `CommandName`, `DesignCommand`, `CommandArgs`, `WRAP_DEFAULT`, `Refused`, `HistoryOptions`, `COALESCE_MS`, `HISTORY_LIMIT`, `DesignSessionOptions`, `FrameMeasure`) and the internal ones, not exported from `mockitdown/design` (`COMMANDS`, `ELEMENT_NAME`, `COMPONENT_NAME`, `TRANSPARENT`, the command plans `TextStep`, `OpOf`, `SelectAfter`, `CommandPlan`, and the history's `StepKind`, `Snapshot`, `Place`, `Step`, `MockupStep`, `SectionsSnapshot`, `SectionStep`, `Pending`, `MockupState`); type imports only, so it loads nothing at run time |
| `typescript/src/design/session-helpers.ts` | the session's pure helpers, not exported from `mockitdown/design`: `diff` (the text diff as a list of edits), `sameSnapshot`, `siblingGroup`, `insertedNode`, `holderOf`, `article`, `collectDeclarations`, `freeNames`, `notPlaced`, `usedIdentifiers`, `freshIdentifiers`, `pastedViews`, `sentence`, `sameList`, `sameDiagnostics`, and the selection rules `rangeSelection` (Shift-click), `toggledSelection` (Cmd/Ctrl-click) and `afterDelete` (the selection after `delete`) |
| `typescript/src/design/command-plans.ts` | the command planners `DesignSession` calls, pure functions over its read-only `PlanContext` (`selection`, `isContainer`) returning a `CommandPlan` or an `EditRefusal`: `selectedNodes`, `placedSelection`, `rulesFor`, `packElement`, `planDuplicate`, `planPaste`, `planMove` (which returns an unchanged `EditResult` at the edge), `planWrap`, `planUnwrap`, `planConvert`, `checkExtractSelection`, `planExtract`, `accepts`, and `selectionCommands`, which commands on the selection `commands` enables ([Commands on the selection](commands.md)); not exported from `mockitdown/design` |
| `typescript/src/design/session-commands.ts` (#164) | the command layer, functions of the `CommandHost` the session provides (`session`, its public members as `CommandSession`; `editable`, `commit`, `notify`): `listCommands` (behind `commands`), `commandChoices`, `runCommand` (behind `run`, returning a `CommandResult`), `runPlan`, which plans a command and applies it through the private `applyOps`, and the private `commandContext` (the active mockup's name, its tree while its code parses, its pack) that the first two share ([Commands on the selection](commands.md)); not exported from `mockitdown/design` |
| `typescript/src/design/history.ts` | `History`, the undo history `DesignSession` owns (steps, cursor, coalescing, limit), restoring through the session's `HistoryHost` ([Undo and redo history](undo.md)); not exported from `mockitdown/design` |
| `typescript/src/design/mockup-ops.ts` | `MockupStates` (each mockup's last valid tree and diagnostics: `of`, `reparse`, `updateDiagnostics`, `check`), `frameBox`, and the mockup operations as functions of the `MockupHost` the session provides: `setCode`, `setOptions`, `moveMockup`, `renameMockup`, `newMockup`, `duplicateMockup`, `deleteMockup` (through the private `addMockup`), `setName`, and the history's `snapshot` and `restore` ([Frames on the canvas](frames.md), [Mockups](mockups.md)); not exported from `mockitdown/design` |
| `typescript/src/design/section-ops.ts` | `Sections`, the sections and the current section the session holds (`list`, `currentIndex`, `add`, `setCurrent`, `remove`, `move`, `resize`, `rename`, `restore`, through its `SectionHost`), and `saveView(doc, active, view?)` ([Sections and the saved view](sections.md)); not exported from `mockitdown/design` |
| `typescript/src/design/drop-checks.ts` | the drag-and-drop checks, pure functions of a tree: `childrenIn`, `containerIn`, `dropPositionIn`, `checkDropIn` ([Drag and drop](drag-drop.md)); not exported from `mockitdown/design` |
| `typescript/src/design/text-diff.ts` | `singleDiff(a, b)`, the single edit between the common prefix and suffix of two texts (null when equal), shared by the session's `diff` and `CodeSync` ([Two-way editing](two-way-editing.md)) |
| `typescript/src/design/platforms.ts` (#198) | the platforms of a pack (R-PACK-047.C9, C11, C12), pure: the rules of an entry (`entriesOf`, `entryFor`, `platformOf`, `elementsOn`), the platform a mockup is on (`platformFor`, `mockupPlatform`, `mockupDevice`, `screenDevice`) and the choice of a pack (`packChoices`, `readPackChoice`, `choosePack`, `packChoiceValue`); see [The inspector](inspector.md) |
| `typescript/src/design/sections.ts` | the sections' rules and `documentView` ([Sections and the saved view](sections.md)) |

The module imports only the core (`core/api`, `core/assets`, `core/diagnostics`, `core/packs/registry`,
`core/syntax/edit`, `core/syntax/tree`), never `elements/`, so it runs in Node and in a desktop shell's
main process (A-WEB-4.K1, R-EDIT-005.C1).

## Reading and writing

- **Key order.** `JSON.parse` loses the order of keys that look like array indices (`"2"` comes first
  in a JavaScript object). `parseOrdered` is a small RFC 8259 parser (the skeleton `core/json-reader.ts` it shares with `parseJson`, with hooks of its own: messages and `JsonSyntaxError`, numbers, strings decoded by `JSON.parse` on
  their slice; `__proto__` defined as an own key; a repeated key keeps its first place and its last value,
  as `JSON.parse` does) that records each object's key order. `keysOf(obj)` gives the recorded keys still
  present, then keys a host added (R-EDIT-005.C15).
- **Writing.** `writeDesign` writes the document with `writeObject(document, "", DOCUMENT_KEYS, …)`:
  known keys first in their M-EDIT-1 order, then the rest in `keysOf` order; `sections`, `mockups` and
  `view` have writers of their own with `SECTION_KEYS`, `MOCKUP_KEYS` and `VIEW_KEYS`; `defaults`,
  `options` and unknown values keep their own order. Strings go through `JSON.stringify`, so code with
  tabs, CRLF and control characters round-trips exactly (C7). The result ends with one line feed (C5).
- **Validation.** `readDesign` checks, in document order, `format`, `version`, `name`, `defaults`,
  `imports`, each section, `mockups` and each mockup (name, duplicates, `x`, `y`, `options`, `code`) and
  `view`, collecting every problem (C12 to C14). Text that is not JSON gives one problem at path `""`
  (`not valid JSON: expected a string key at line 6, column 1`).
- **Pack and options.** `mockupPack` is the mockup's string `options.pack`, else the string
  `defaults.pack`, else `base`; `mockupOptions` spreads `defaults`, then `options`, then sets `pack` (C8, C9).

## The session

`new DesignSession(document, {renderOptions})` holds the live document object (changed in place, so
the read order of every object is kept) and, per mockup, a `MockupState`: the code its tree and
diagnostics were made from, its last valid `SyntaxTree` and its diagnostics. A state is made when a
mockup is first needed; one whose mockup's code was changed outside the session is re-parsed silently.

| Request | What happens | Notifications |
|---|---|---|
| `apply(op)` | `edit(tree, op)` on the active mockup's tree; code and tree replaced; refused when the code does not parse | `change` (kind `code`), `insert` for an insert op (the outermost new node), `select`/`hover` when they lost a node, `diagnostics` when changed |
| `setCode(name, code)` | one edit between the common prefix and suffix; `reparse` from the last valid tree (ids kept), the tree kept when the code does not parse | `change`, then as above |
| `setOptions(name, options)`, `moveMockup(name, x, y)` | options replaced (null removes them); position set | `change` of kind `options` or `move`, no edits; `diagnostics` after options |
| `select(ids)`, `hover(id)` | ids of the active mockup's tree; siblings share a parent node, else the struct or top level they stand in | `select`, `hover` |
| `setActive(name)` | selection and hover cleared | `active`, then `select`, `hover` when they were set |
| `firstText(node)`, `setText(node, text)` | the first positional argument as a plain string, or null; `setArgument` of position 0 to the escaped literal (R-TOOL-006.C4), nothing for the same text, refused without a first text | one `change`; the editor's inline field ([New elements](new-elements.md)) |
| `insert(code, parent?)` | `insert` of one view as the last child of `parent`, by default the first selected node, else at the end of the top level (`parent: null`, R-EDIT-006.C20); the inserted node becomes the selection | `change`, `insert`, then `select` of the new node; the gallery's Add ([The gallery element](gallery-element.md)) |
| `delete()` | `remove` of the selection (R-EDIT-006.C19); the next selection is the statement after the last removed node in its body (`bodySiblings`), else the one before, else the parent, else none; refused when nothing is selected | `change`, then one `select` with the new selection, `hover` and `diagnostics` as for `apply` |

Every row that changes the document is one step of the undo history ([Undo and redo history](undo.md)).
A request that changes nothing notifies nothing; a refused one returns `{error}` (an edit refusal also
its `diagnostics`). Diagnostics are `check(code, {...renderOptions, ...mockupOptions})` when packs are
loaded into the core (`assetsLoaded()` or a registered pack), else the syntax diagnostics of `parseTree`;
an unknown pack's `MockitdownError` becomes its diagnostic. `DESIGN_EVENTS` maps the five kinds the
components dispatch to `mockitdown-select`, `-change`, `-insert`, `-rename` and `-diagnostics`.

## Key symbols

| Symbol | Notes |
|---|---|
| `readDesign(text)` | `{document}` or `{errors: [{path, message}]}` |
| `writeDesign(document)` | the JSON text, two-space indent, final line feed |
| `newDesign(name)`, `findMockup`, `mockupPack`, `mockupOptions` | R-EDIT-005 C8 to C10 |
| `DesignSession` | `document`, `active`, `selection`, `hovered`, `mockup`, `code`, `options`, `tree`, `diagnostics`, `nodeFor`, `subscribe`, `apply`, `insert`, `delete`, `setCode`, `setOptions`, `moveMockup`, `select`, `hover`, `setActive`, `undo`, `redo`, `canUndo`, `canRedo`, `selectRange`, `toggleSelected`, `copy`, `cut`, `duplicate`, `paste`, `moveUp`, `moveDown`, `wrap`, `unwrap`, `convert`, `extractComponent`, `commands`, `run` ([Commands on the selection](commands.md)) (every changing request takes a last `{coalesce}` argument; see [Undo and redo history](undo.md)) |
| `DesignNotification` | `{kind, detail}`, the details of R-EDIT-006.C5 |
| `parseOrdered`, `keysOf`, `writeObject` | internal (`design/json.ts`) |

## Tests

`typescript/tests/unit/design.test.ts` (R-EDIT-005 TC-1 to TC-3) over the hand-written fixtures of
`typescript/tests/fixtures/design/` and `malformed/expected.json`, and
`typescript/tests/unit/design-session.test.ts` (R-EDIT-006 TC-1): IT-52. Both import
`mockitdown/design` through the package's own subpath export. See [Testing](../testing.md).

## Debugging

- A document that does not round-trip: `writeDesign(readDesign(text).document)` against `text` with
  `diff`; a difference in key order means the object was rebuilt by the host (spread or `JSON.parse`),
  which loses the recorded order of index-like keys.
- A selection lost after typing: compare the edit `setCode` computed (`change.detail.edits`) with the
  node's `nameSpan` in the last valid tree; a name inside the changed text gets a new id.
- No diagnostics beyond syntax errors: the core has no packs loaded (`loadSharedAssets()` or
  `loadAssetsFromUrl()` first).

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.40 | 2026-11-28 | Page written: `mockitdown/design`, the ordered JSON reader and writer, validation, the session and its notifications (#24) |
| 0.3.41 | 2026-11-28 | The first component, `mockitdown-editor`, joins a session (C11) and dispatches the events of a session of its own (C7, C8); see [The editor element](editor.md) (#25) |
| 0.3.42 | 2026-11-28 | `mockitdown-outline` joins a session and dispatches the events of a session of its own (C7, C8, C11); see [The outline element](outline.md) (#26) |
| 0.3.43 | 2026-11-28 | `session.delete()` (R-EDIT-006.C19) and `applyOp(op, select)`; the designer dispatches the events of its session once each and components inside it join it (C7, C8, C11); see [The designer element](designer.md) (#27) |
| 0.3.45 | 2026-11-28 | `session.insert(code, parent?)` (R-EDIT-006.C20), `applyOp(op, "inserted")`; the gallery joins a session as the other components do (#29) |
| 0.3.46 | 2026-11-28 | `insert` index, `move`, the drop API (#30) |
| 0.3.47 | 2026-11-28 | `firstText(node)` and `setText(node, text)` (R-TOOL-006.C4) (#31) |
| 0.3.50 | 2026-11-28 | The undo history: `undo`, `redo`, `canUndo`, `canRedo`, `{coalesce}` on every changing request (R-EDIT-007, #34) |
| 0.3.51 | 2026-11-28 | `diagnosticsOf(name, code)`; the inspector's model `inspect.ts` exported from `mockitdown/design` (R-TOOL-007, #35) |
| 0.3.52 | 2026-11-28 | The selection commands and multi-select; see [Commands on the selection](commands.md) (R-EDIT-008, #36) |
| 0.3.53 | 2026-11-28 | Wrap, unwrap, convert, extract component, `commands` and `run`; see [Commands on the selection](commands.md) (R-EDIT-009, #37) |
| 0.3.60 | 2026-11-28 | `design/sections.ts` (the section rules and `documentView`); the session's section commands, their `SectionStep` and the `change` kind `sections`, and `saveView`; see [Sections and the saved view](sections.md) (R-TOOL-014, #44) |
| 0.3.70 | 2026-11-28 | `session.ts` split, part 1 of 4: its types and constants in `session-types.ts`, its pure helpers in `session-helpers.ts`, the text diff it shared with `code-sync.ts` in `text-diff.ts`; `session.ts` (1600 lines, was 2026) keeps `DesignSession` and re-exports every name it exported, so `mockitdown/design` is unchanged; no new module imports `session.ts` (#91) |
| 0.3.71 | 2026-11-28 | `session.ts` split, part 2 of 4: the command planners in `command-plans.ts` (pure, reading the session through `PlanContext`); `session.ts` (1421 lines, was 1600) keeps `run`, `runPlan`, `applyOps`, the history and the notifications; exports unchanged, and `command-plans.ts` does not import `session.ts` (#92) |
| 0.3.72 | 2026-11-28 | `session.ts` split, part 3 of 4: the undo history in `history.ts` (`History`, restoring through `HistoryHost`); `session.ts` (1365 lines, was 1421) keeps `undo`, `redo`, `canUndo`, `canRedo`, the restoring and the notifications; exports unchanged, and `history.ts` does not import `session.ts` (#93) |
| 0.3.73 | 2026-11-28 | `session.ts` split, part 4 of 4: the mockup operations and each mockup's state in `mockup-ops.ts` (`MockupStates`, through `MockupHost`), the sections in `section-ops.ts` (`Sections`, through `SectionHost`, and `saveView`), the drag-and-drop checks in `drop-checks.ts`, the duplicate, paste and move planners and `selectionCommands` in `command-plans.ts`, the selection rules in `session-helpers.ts`; `session.ts` (795 lines, was 1365) keeps the public API and calls them; exports unchanged, and no module imports `session.ts` back; `impl_version` corrected (#94) |
| 0.3.153 | 2026-12-14 | The command layer in `session-commands.ts` (`listCommands`, `commandChoices`, `runCommand`, `runPlan`, `applyOps`, through `CommandHost`); `session.ts` (729 lines, was 809) keeps every public method; exports and behaviour unchanged, and `session-commands.ts` does not import `session.ts` (#164) |
| 0.3.196 | 2026-12-16 | `platforms.ts`: the platform of a mockup and the choice of a pack by platform (R-PACK-047.C9, C11, C12, #198) |
| 0.3.236 | 2026-12-18 | `parseOrdered` reads through the reader skeleton `core/json-reader.ts` it shares with `parseJson`; its strings, numbers, key order, messages and `JsonSyntaxError` are its hooks; exports, messages and positions unchanged (#249) |
