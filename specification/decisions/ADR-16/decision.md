---
id: ADR-16
title: Retro packs imitate the real systems with their logos; easter-egg packs are original homages
status: active
version: 0.21.0
rev: 5
page: ADR.2
slot: decisions
order: 999
source: [SRC-5, SRC-23]
constrains: [R-PACK-008, R-PACK-010]
hash: 4b0268ee576d
refs: [ADR-5, R-PACK-008]
---

D1: Retro packs (Macintosh System 1–6, Lisa, Mac OS 9, Apple IIgs GS/OS, Xerox Star, Windows 2.x, Windows 3.1.1, Windows XP, Windows Vista, Solaris CDE and the others of R-PACK-008) imitate the look of historical systems with system fonts and CSS, and draw the systems' real logos and icons (the Apple logo, the Windows logos, the Amiga key) rather than neutral glyphs, as design libraries for Figma and Sketch do (SRC-23#logos).
D2: Science-fiction packs (lcars, phosphor, hologram) are hidden easter eggs and original homages to screen-design genres: no franchise names, logos, ship or character names or copied screens.
D3: Every pack that draws a trademarked logo or icon declares a trademark notice naming the owners (R-PACK-008.C11), shown on its gallery page and its example-site page.
D4: Logos and icons are drawn in the repository as inline SVG or CSS in the pack's own files under `shared/packs/<pack>/`, never fetched from the network at run time and never copied as bitmaps.
D5: The modern operating-system packs of R-PACK-008.C12 (`swiftui`, `android`, `fluent`, `gtk`, `kde-plasma`) draw their systems' real logos and icons in the same way (D3, D4) when they show the system itself; they declare no period, and their own artwork is added under names of their own, so their framework controls and the shared examples look as before (R-PACK-008.C38).
O1: rejected: bundling period fonts or bitmaps — licensing and offline-build constraints (ADR-5).
O2: rejected (SRC-23): neutral glyphs in place of trademarked logos (the former D1) — mockups of real-world applications must look like the real system.
O3: rejected: loading logos from a vendor's site or a CDN at render time — breaks offline builds and the static-file rule (ADR-5).
C1: Fidelity is limited by the fonts installed on the reader's machine.
C2: Example content stays invented (names, files, messages); only the system's own artwork is real.
