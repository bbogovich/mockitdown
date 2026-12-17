**Requirement.** OPENSTEP pack: the final, colour release of NeXTSTEP (F-3.C8, SRC-34#reading).

**Why a pack of its own.** Each version of a system with a look of its own is its own Retro pack, and the
`nextstep` pack's period (R-PACK-008.C23) degrades every colour to the MegaPixel display's four greys. The
colour release keeps NeXTSTEP's window frames, menus and controls but shows icons, pictures and documents
in colour, so the new pack shares the stylesheet of `nextstep` through a partial and differs in its
tokens, icons and period.

**Verification.** TC-1 (automated: definition, element structure against `nextstep`, rendering, generated
reference and gallery, conformance, colour present in icons and examples, the import module, the History's
checks), TC-M1 (visual comparison with screenshots of OPENSTEP 4.2 on a colour display).

**As built (#237).** The label is "OPENSTEP 4.2 (1997)": the release notes of OPENSTEP 4.2 carry Apple's
copyright of 1997 and were online by January 1997, and the release shipped in June 1997. The greys are those
of `nextstep`; the named colours are the fractions `NSColor` gives in NeXT's Application Kit reference, and
the workspace background, the Dock tile's shading and the icons' colours were measured in colour screenshots
of OPENSTEP 4.2. The pack page names every colour's source and what the sources leave open. The check mark,
the two arrows, Reply, Forward and Lotus Improv's icon stay black: the first five are button glyphs, and no
source shows Improv's icon in colour. The pack lists one module, `OpenStep`: imports are matched in any case and two names differing only in case would collide, so `import OPENSTEP` reaches the same pack.
