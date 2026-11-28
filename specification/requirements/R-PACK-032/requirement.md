---
id: R-PACK-032
title: NLS faithful to the 1968 demonstration
status: active
version: 0.16.0
rev: 0
page: PACK.5
slot: reqs
order: 999
source: [SRC-23]
realizes: [F-3]
constrained_by: [A-PACK-2]
decisions: [ADR-25]
requires: [R-PACK-031]
hash: c54bc1d8c2cc
---

C1: The `nls` pack MUST draw every element it offers, its own and the inherited core vocabulary, as something the 1968 oN-Line System display could show: light characters and line drawings on its dark television field in a single colour at its brightness levels, the bug, statement numbers, bracketed command words and the video inset; a core element the system had no form for (an image, a picture avatar, a chart's colours, a switch, a slider, a progress ring) MUST be drawn as text or line drawing in that style.
C2: The `nls` pack's `period` (R-PACK-031.C1) MUST give a palette of the field colour, the character colour and its intensified level for each appearance, map every core icon to a bracketed command word or to `"text"`, and set `imagery` to `placeholder`.
C3: Every shared pattern of `shared/patterns/index.json` MUST name `nls` in its `omit` (R-PACK-031.C6), so the gallery offers no shared example for `nls`.
C4: The gallery MUST show, for `nls`, the screens of the 1968 demonstration as the example site's NLS page draws them, each a pattern of `shared/patterns/` whose entry names only `nls`: `nls-shopping-list` (a structured file with the bug and a link), `nls-three-views` (one file under three view specifications), `nls-jump-link` (following a link into a second display area), `nls-mid-command` (the feedback line while a command is composed on the keyset), `nls-shared-screen` (two users and two bugs on one display), `nls-route-map` (a line-drawn route map), `nls-structure-diagram` (the file's structure as a diagram) and `nls-video-session` (the camera picture superimposed on the display).
C5: Besides the screens of C4, the pack's full desktop (R-PACK-008.C10) MUST be the pattern `nls-desktop` — the whole display with its feedback line, one display area and no command in progress — and its desktop with running applications MUST be `nls-running` — a collaborative session of split display areas with the partner's bug and the video inset; both name only `nls`.
C6: The `nls` pack's example-site page MUST show each example of C4 and no mockup drawing anything outside C1.
V1: The `calendar` pattern offered for `nls`, or an `nls` element sample showing a coloured swatch or a raster image, fails TC-1.
