**Context.** ADR-16 as revised (SRC-23) has packs draw the real logos and icons of the systems they imitate.
Design systems publish their artwork under their own licences, which differ: SLDS licenses its icons under
CC BY-ND 4.0, and the Atlassian Design System limits its use to Atlassian add-ons (SRC-28#licences).

**Decision.** Check the licence first and follow it: copy SLDS's icons unchanged with attribution, draw
the Atlassian pack's artwork anew, and give both packs colours and sizes of their own that approximate the
originals (the developer's answer of 2026-12-14 to #154 and #155: "approximate"). Both packs carry trademark notices.

**Consequences.** `slds` ships a folder of unmodified icon files and an attribution file that must travel with
them (also in the Python package's copy of `shared/`). `atlassian`'s icons are the pack's own drawings and are
checked by eye. The same check precedes any future pack built on a vendor's design system.
