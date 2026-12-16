---
id: R-REND-013
title: Rows without overlap
status: active
version: 0.15.2
rev: 4
page: REND.1
slot: reqs
order: 999
source: [SRC-9, SRC-22]
realizes: [F-8]
constrained_by: [A-REND-1]
hash: 6d7c464b7d6a
pins: [specification@0.26.26]
---

C1: In an `HStack`, toolbar, control group or form row, a child that is not text MUST NOT be laid out narrower than its min-content width.
C2: Text that lacks room in a row MUST wrap within its own box, or truncate with an ellipsis when it has `.lineLimit(1)`; it MUST NOT paint over a sibling.
C3: A labelled control (toggle, picker, stepper, slider, date picker, gauge with label) MUST keep its label and its control in separate, non-overlapping boxes at any width the frame allows.
C4: A message bubble MUST wrap its text inside the bubble, the bubble no wider than 75% of its container and no wider than its text needs.
V1: In every shipped pack, the browser test finds no two intersecting boxes among a row's children for each element sample and variant (at the natural `fit` width and inside a 320-point phone frame), and `MessageBubble` with a 40-word text keeps every line inside the bubble.
C5: A pack MAY overlap adjacent children of a row on purpose with a negative leading margin (the joined segments of a control group, stacked avatars); such an overlap is not one that C1–C3 forbid.
C6: Text in a row MUST NOT be laid out narrower than its longest word: it wraps only between words, and breaks inside a word only when that word alone is wider than the row's frame.
C7: When a row's children do not all fit on one line, the row MUST wrap the children that do not fit onto further lines, in order, inside its container, instead of shrinking text below its longest word or painting a child outside the frame; text and a `VStack` without a `Spacer` or filler count at their longest word, any other child at its natural width, and a row whose children fit so MUST lay out on one line as before (a `Spacer` takes free room only after the text has its natural width). A row with a frame height MAY keep one line.
