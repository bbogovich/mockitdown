---
title: New mockups from templates
impl_version: 0.3.200
status: draft
updated: 2026-12-16
page_id: IMPL.TEMPLATES
---

# New mockups from templates

Realizes **A-WEB-5** (K1, K2) and implements **R-TOOL-015**, with R-TOOL-002.C16 (the Add button),
R-TOOL-003.C22 (New Mockup in the Commands menu) and R-WEB-008.C12 (#138): a new mockup of
[the designer](designer.md) starts from Blank or from one of the example patterns the
[gallery page](gallery.md) shows for the active mockup's pack.

## Files

| File (`typescript/`) | What |
|---|---|
| `src/design/templates.ts` | the rules, without DOM or fetching: `TemplateEntry`, `DesignTemplate`, `BLANK_TEMPLATE`, `templateShown`, `templateSource`, `templatesFor(entries, pack)`, `readTemplateIndex(text)`, `templatePack(document, active)`, `pickerTemplates(entries, pack, platform)`, `newMockupOptions(document, pack, template, platform, code)`, `templatePlatform(session, active)`, `examplesOn(patterns, reference, platform)` with `ExampleReference` (the gallery page's: each example with the device it is drawn with on the platform, [The pack gallery](gallery.md#one-entry-per-platform)), `findTemplate(titles, typed, from)`; exported by `mockitdown/design` |
| `src/elements/designer-templates.ts` | `DesignerTemplates`, the picker, through `TemplatesHost` (`element`, `root`, `centre`, `canvas`, `session`, `previewing`): `open()`, `close(refocus)`, `isOpen`, `templates`, `forget()`; its markup `TEMPLATES_HTML` and style sheet `TEMPLATES_CSS`, which `designer-css.ts` puts in the designer's shadow root |
| `src/elements/rendering.ts` | `naturalWidth(root)` and `optionAttributes(options)`, moved out of `canvas.ts`: the width of a rendering and a mockup's options as attributes, for the canvas's frames and the preview |
| `src/elements/designer.ts` | the `templates-href` attribute, the `templates` property, `run("newMockup")`, the listener for `mockitdown-new-mockup` |
| `src/elements/outline.ts` | the Add button (part `add-mockup`), `NEW_MOCKUP_EVENT`, `#addMockup` |
| `src/design/session.ts` | `run("newMockup", {code, options})` passes both to `newMockup` |
| `pages/patterns.js` | re-exports the three rules as `patternShown`, `patternFile`, `patternsFor` for the gallery page |
| `tests/unit/templates.test.ts`, `tests/browser/templates.spec.mjs` | IT-85 |

## Data flow

```mermaid
flowchart TD
  A["outline: Add"] -- "mockitdown-new-mockup (cancelled)" --> O["DesignerTemplates.open"]
  C["Commands menu: New Mockup"] --> R["designer.run('newMockup')"] --> O
  R -- "{code, options}" --> S["session.newMockup"]
  O --> P["templatePack: the active mockup's pack"]
  H["templates-href, read once"] --> I["readTemplateIndex"] --> L["pickerTemplates(entries, pack, platform)"]
  T["designer.templates"] --> L2["Blank + the host's"]
  P --> L --> V["listbox, Blank focused"]
  L2 --> V
  V -- "focus, 90 ms" --> M["mockitdown-mockup, fitted"]
  V -- "Enter · double-click · Create" --> F["the file's text"] --> N["newMockupOptions"] --> S
```

## How it works

- **Opening.** The picker shows at once with Blank and what is already read; the index's templates are
  appended below Blank when they arrive, so the focused option is never replaced. A failed read is not
  kept: the next opening tries again. `#opening` counts openings and closings, and what was awaited for an
  earlier one is dropped.
- **The focus.** The options take the real focus (roving `tabindex`); `focusin` makes an option the
  selected one and starts the preview. All keys stop at the picker, so Cmd/Ctrl+Z or Delete pressed in it
  do not reach `DesignerKeys`. Closing gives the focus back to where it was, or to the canvas when that
  element is gone (a row of the Mockups list, redrawn when a mockup is added).
- **The backdrop** is a sibling of the dialog, not its parent: a press begun in the dialog and released
  outside it would otherwise be a click on the backdrop. A press outside the designer closes the picker too.
- **The preview** is a new `mockitdown-mockup` per template with the attributes the canvas would give the
  mockup (the document's defaults, then the template's options), `inert`, as wide as `naturalWidth` says
  and scaled to its pane. Its `mockitdown-diagnostics` event is stopped in the picker, since a host would take it for
  one of the design's.
- **The platform** (#198): a template that names no device, in its options or its code, gets the default device of the
  active mockup's platform where the new mockup would otherwise be on another one, so Blank beside a Mac mockup is a
  Mac mockup. The list of templates is the pack's, not narrowed.
- **A shared template's device** (#214): on the active mockup's platform `pickerTemplates` gives a shared entry the
  device the gallery draws it with there, by the same function (`exampleDevice`) and the pack's own widths: Chat, which
  names `desktop`, is added on `tablet` beside an iPhone mockup. Where that is the platform's default form the entry gets
  no device, and the rule above puts it on the platform. The pack's own entries and a host's `templates` keep their
  device. Where two platforms of a pack have the device, `newMockupOptions` writes `platform`; no shipped pack needs it.
- **Adding** is one `session.newMockup`, so one undo step; the picker closes only when it succeeded.

## Debugging

- Only Blank is offered and no reason is shown: the designer has neither `templates-href` nor `templates`.
- HTTP 404 in the picker: `templates-href` is resolved against the page, each `file` against the index.
- A template looks unlike the gallery's example: compare the options of `pickerTemplates` with the entry;
  only `device`, `chrome`, `menubar`, `app` and `windowed` are passed on.

Tested in Chromium only; Firefox and Safari are untested.

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.3.135 | 2026-12-14 | Page written: the template picker, `design/templates.ts`, the Add button, IT-85 (#138) |
| 0.3.196 | 2026-12-16 | A new mockup joins the active one's platform: `templatePlatform`, `newMockupOptions` (R-TOOL-015.C6, #198) |
| 0.3.198 | 2026-12-16 | `examplesOn` gives a shared example the platform's widest form where the platform lacks the device it names (#211) |
| 0.3.200 | 2026-12-16 | A shared template that names a device the active mockup's platform lacks is added on that platform: `pickerTemplates(entries, pack, platform)` (R-TOOL-015.C6, #214) |
