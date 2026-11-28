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
<!-- file: TC-1.md -->
---
id: TC-1
title: NLS shows only the 1968 system
verifies: [C1, C2, C3, C4, C5, C6]
---

1. `python/tests/test_retro_packs.py` (`NlsPackTests`): the `nls` period block has a palette of field,
   character and intensified colours per appearance, no icon mapped to a glyph, and `imagery`
   `placeholder` (C2); every shared entry of `shared/patterns/index.json` omits `nls` (C3); the ten
   `nls-` entries of C4 and C5 exist, name only `nls` and render without a diagnostic (C4, C5); every
   element sample of `shared/reference/nls.json` renders without an `img`, a coloured swatch or a
   gradient (C1).
2. `typescript/tests/browser/period.spec.mjs` (R-PACK-031.TC-1) for `nls`: every example and sample paints
   only palette colours (C1, C2); `typescript/tests/browser/gallery-examples.spec.mjs`: the `nls`
   Examples tab lists exactly the `nls-` examples (C3, C4).
3. The example-site build: `python/examples/site/docs/retro/nls.md` shows each example of C4 (C6).

Manual: compare `nls-desktop`, `nls-running` and `nls-route-map` with stills of the 1968 demonstration
(Doug Engelbart Institute, "The Mother of All Demos") (C1, C5).
<!-- file: prose.md -->
**Requirement.** The NLS was a 1968 timesharing system whose screen was a monochrome television picture
of text and line drawings. The pack draws only that (C1, C2), offers none of the shared examples (C3),
and instead shows the screens of the 1968 demonstration the example site already documents (C4): its
"desktop" is the bare display and its "running applications" the shared-screen video session (C5).

**Rationale.** SRC-23: "the mockups should not render anything that would not have been possible under
the original system (which is majority of examples)", and "examples covering the 1968 demo interfaces
should be included (as in the main docs)".

**Verification.** TC-1.
