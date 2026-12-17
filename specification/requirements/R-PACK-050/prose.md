**Requirement.** OPENSTEP pack: the final, colour release of NeXTSTEP (F-3.C8, SRC-34#reading).

**Why a pack of its own.** Each version of a system with a look of its own is its own Retro pack, and the
`nextstep` pack's period (R-PACK-008.C23) degrades every colour to the MegaPixel display's four greys. The
colour release keeps NeXTSTEP's window frames, menus and controls but shows icons, pictures and documents
in colour, so the new pack shares the stylesheet of `nextstep` through a partial and differs in its
tokens, icons and period.

**Verification.** TC-1 (automated: definition, element structure against `nextstep`, rendering, generated
reference and gallery, conformance, colour present in icons and examples, the import module, the History's
checks), TC-M1 (visual comparison with screenshots of OPENSTEP 4.2 on a colour display).
