---
id: TC-1
title: Templates and the picker
verifies: [C1, C2, C3, C4, C5, C6, C7]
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
   Blank adds `VStack {}`.
5. Without a listener a standalone outline's Add button adds a blank mockup (R-TOOL-002.C16).
