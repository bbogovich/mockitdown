**Requirement.** The gallery's address opens a short home page rather than the pack gallery itself. It
explains the gallery, names the renderer, shows how to use the library in a project, links to the
releases, and ends with links to the science-fiction easter eggs.

**Rationale.** SRC-18#gallery: a reader arriving from the documentation's Gallery tab needs to know what
they are looking at and how to use what they see; the easter eggs are rewards for readers who read to
the end, so their links sit at the end of the page, generated from the index so the page never falls
behind the packs.

A missing reference file or an empty `hidden` list degrades the section rather than the page (C10, C11).

Installing (C4) follows `typescript/README.md`: no TypeScript release has been made, so the page sends the reader to the build and names a release only as the same archive, where one is listed (#221).

**Verification.** TC-1.


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
