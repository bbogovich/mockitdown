---
id: TC-1
title: Templates and the picker
verifies: [C1, C2, C3, C4, C5, C6, C7, C8, C9]
---

1. Unit test: `templatesFor` on a hand-written index of five entries — two shared, one omitting `nls`,
   one naming `gsos` in `packs`, one with a `variants` entry for `win1` — gives for `gsos` the gsos entry
   then the shared ones in order; for `nls` leaves out the omitted one; for `win1` gives the variant's
   `file`.
2. Browser test on `pages/designer-demo.html`: the Mockups tab's Add button opens the picker with Blank
   focused and the sample's pack's templates after it; Down moves to Sign-in form and the preview shows
   it; Enter adds a mockup named as R-TOOL-012.C8 says, whose code is `shared/patterns/sign-in.mockitdown`'s,
   active and selected on the canvas, and one undo removes it.
3. The Commands menu's New Mockup and `designer.run('newMockup')` open the same picker; Esc closes it and
   adds nothing; `designer.run('newMockup', {code: "Text(\"x\")"})` adds at once.
4. With `templates-href` naming a missing file the picker offers only Blank and shows the reason; choosing
   Blank adds `VStack {}`. With the index back and a template's file missing, choosing that template keeps
   the picker open with the reason and adds nothing.
5. Without a listener a standalone outline's Add button adds a blank mockup (R-TOOL-002.C16).

6. The keys: Up from Blank wraps to the last template, Home and End go to the ends, `kan` finds Kanban
   board, Tab goes round Cancel, Create and the focused template, and Create and a double-click add the
   focused one; Cancel, a click beside the picker, a click outside the designer and Preview mode close it
   with nothing added, and Cmd/Ctrl+Z and Delete pressed in it change nothing.
7. With a `swiftui` mockup active the pack's own examples come before the shared ones, in a list that
   scrolls inside the designer's box; the Mac app's template gives its mockup the options `pack`, `device`,
   `menubar` and `app`; the index is requested once for two openings. A host's `templates` replace the
   index, which is then not requested.

Tests: `typescript/tests/unit/templates.test.ts` (step 1, the options, the index's problems, the title
search) and `typescript/tests/browser/templates.spec.mjs` (steps 2 to 7, Chromium).

The platform (#198): `tests/unit/designer-platforms.test.ts` and `tests/browser/designer-platforms.spec.mjs` (IT-107): with a
macOS mockup active, Blank is previewed and added with `device: desktop`; a template of the pack's own,
or of the host's, that names a device keeps it. The shared layouts that name the desktop (#214): each of the six is added with
`device: tablet` beside an iPhone or iPad mockup of `swiftui`, `desktop` beside a Mac one, the platform's only form beside a watch,
headset or TV one, and `desktop` in `mui`, which has no platforms; where two platforms of a pack have the device, `platform` names
the active mockup's. In the browser Chat beside an iPhone mockup is previewed and added on an iPad.
