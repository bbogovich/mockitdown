---
id: SRC-22
title: "Feedback: win1 accepted, gsos calendar title, retro examples with a full desktop and app mimics"
recorded: 2026-11-28
---

The developer's feedback of 2026-11-28 on the `win1` (#64) and `gsos` (#65) packs in the gallery, verbatim.

<a id="feedback"></a>

> Windows 1 looks good.  GSOS calendar needs different text placement, text ends up as one column of charactes stacked vertically [Image #1].  Exmples should include a full desktop with finder, plus mimics of some other known apps.

<a id="image1"></a>

**Image #1** (a screenshot, described here; the file was not kept): the shared `calendar` pattern in the
gallery's Examples tab with the `gsos` pack — a GS/OS window with its striped title bar, holding the
calendar's toolbar row: Today, ‹, ›, the title "November 24 – 28, 2026", the Day / Week / Month segmented
control, the search field and the "New event" button. The title is squeezed to one character's width, so
its text runs down the window one character per line; the "New event" button is cut off at the window's
right edge, and the week grid below is clipped.

Measured in Chromium with the shared `calendar` pattern at the `desktop` device of every shipped pack
(2026-11-28): the title collapses to zero width in `gsos`, `win1`, `win2`, `win95`, `macos9` and
`nextstep` (rows of about 600 px), wraps to several lines in `nls`, `aqua` and `vista`, and the row
overflows its frame in `win31`, `mac-classic` and `lisa`. The base stylesheet gives text in a row
`min-width: 0` with `overflow-wrap: break-word`, so when the row's other children (which keep their
min-content width, R-REND-013.C1) take all the room, the title is the only child that shrinks, down to
nothing, and breaks between every character.

"Windows 1 looks good" accepts the `win1` pack and its example as built (#64). "A full desktop with
finder, plus mimics of some other known apps" is read as the expectation for every retro and handheld
pack's gallery examples, not only `gsos`.
