---
id: SRC-24
title: "Prompt: a Designer header tab with a running demo of the design tools and a help screen"
recorded: 2026-11-28
---

The developer's prompt of 2026-11-28, verbatim.

<a id="prompt"></a>

> When editor web components are ready, second tab after Demo should be added to the main site called "Designer" with a running demo of the design tools.  It needs a help screen to understand how to use the design tools as well.

<a id="reading"></a>

How it is read (recorded with the change, 2026-11-28):

- **Ready** (`#ready`): the editing components are built (F-19, F-20, F-21: issues #20–#46, #88, #90),
  so the condition holds now and the work is queued now.
- **Main site and tab** (`#tab`): the published site's header tabs, which both the documentation site and
  the example site show (F-14.C5, R-PACK-012.C6). "Demo" is the first tab's current name; issue #79 renames
  it User guide. The Designer tab goes directly after the first tab, whatever it is called, and before
  Gallery.
- **Running demo** (`#demo`): the full designer (`mockitdown-designer`: canvas, outline, inspector,
  gallery, code view, commands) running in the browser on a sample design document, at its own address
  `/designer/` beside `/gallery/`, filling the window, served as static files with the built package —
  no server code and no third-party script.
- **Visitor's work** (`#work`): edits are kept only in the visitor's own browser (local storage) and
  restored on return; Reset brings back the sample; Open and Save load and download a `.mkdesign` file.
- **Help screen** (`#help`): a page beside the demo, opened from a Help button in the designer's toolbar,
  explaining every part of the design tools — canvas, mockups and frames, sections, selecting and
  editing, adding from the gallery, the inspector, code, commands and shortcuts, undo, Preview,
  diagnostics, and saving work. The Help button is a feature of the designer element (a `help-href`
  attribute), so any application embedding the designer can link its own help.
