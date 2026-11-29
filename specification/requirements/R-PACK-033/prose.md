**Requirement.** SGI IRIX pack (F-3.C13, SRC-26).

**Rationale.** IRIX 6.5 with the IRIX Interactive Desktop (the Indigo Magic desktop under its 6.5 name) is
the look SGI workstations are remembered by: the Toolchest, the vector desktop icons, 4Dwm's windows and
SGI's Motif with the thumbwheel. The plain 4Dwm and Motif desktop of IRIX 4 is the alternative; it was not
chosen because it has no Toolchest or desktop icons and is hard to tell apart from the `cde` pack
(SRC-26#version). The pack follows every rule of the operating-system packs: its own full desktop and the
desktop with running applications, application mimics, period rules (ADR-25, R-PACK-031), the real logo
with a trademark notice (ADR-16 as revised), and a screen exactly its device size (R-DEV-001.C4).

The colour values of C3 are taken from the reference screenshots when the pack is built and recorded as
built, rather than fixed here from memory. As built (#133) they are the default
scheme's khaki active frame, grey inactive one, blue desktop and grey Motif panels, read from the GUI Gallery's
screenshots. The trademark notice names Hewlett Packard Enterprise, which holds SGI's marks: they passed to
Silicon Graphics International with SGI's assets in 2009 and to Hewlett Packard Enterprise when it acquired that
company in 2016. The import module is `SGIMotif`, not `Motif`, which already selects the `cde` pack.

Built in two issues: #133 the pack and `irix-desktop` (C1–C8, C10–C12 and C9's first example), #134
`irix-running` and the application mimics (the rest of C9). The examples' application content (a build in
winterm, the hardware inventory of an Octane, a week's notes in jot, System Manager's hardware tasks) is invented
in the style of the period (R-PACK-031.C7); the System Manager's colours were read from the reference's About This
System screenshot.

**Verification.** TC-1 (automated: definition, tokens, rendering, generated reference and gallery,
period, logo and notice, conformance, key colours and parts), TC-M1 (visual comparison with the real
system).
