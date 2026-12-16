---
id: R-CLI-002.CR-5
target: R-CLI-002
kind: correction
version: 0.26.13
date: 2026-12-15
issue: "#193"
summary: "as built (#193): platforms of a pack, the platform option, its diagnostic, and the reference data and menus per platform"
from: edda6118907c
to: b270e1b98084
---

## Clauses

@ C1 edit
~ `render` and `check` MUST accept `--pack`, `--default-pack` (default `base`), `--device`,{+ `--platform`,+} `--appearance` (one of the four), `--width`, `--height`, `--chrome`, `--title`, `--windowed`, `--menubar [MENU]` (the bare flag drawing the bar with no menu open), `--app`, `--elements`, `-I/--import` (repeatable), `-A/--asset-path` (repeatable), `-P/--pack-path` (repeatable) and `--no-embed`, with the meaning of the corresponding render option.

## Files

(none)
