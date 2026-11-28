---
id: ADR-16.CR-4
target: ADR-16
kind: revision
version: 0.16.0
date: 2026-11-28
issue: "#105"
summary: "SRC-23 (#105): faithful operating-system examples — full desktop and running applications, degrading by pack period rules (ADR-25, R-PACK-031), NLS limited to the 1968 system (R-PACK-032), real logos with trademark notices (ADR-16 revised), whole-screen frames keep the device size (R-DEV-001.C4)"
from: 6822d528d75f
to: 795fae6ac36c
---

## Clauses

@ meta.title
- Retro and easter-egg packs are original homages
+ Retro packs imitate the real systems with their logos; easter-egg packs are original homages
@ meta.source
- [SRC-5]
+ [SRC-5, SRC-23]
@ D1 edit
~ Retro packs (Macintosh System 1–6, Lisa, Mac OS 9, Apple IIgs GS/OS, Xerox Star, Windows 2.x, Windows 3.1.1, Windows XP, Windows Vista, Solaris [-CDE)-]{+CDE and the others of R-PACK-008)+} imitate the look of historical systems with system fonts and [-CSS only, invented application content-]{+CSS,+} and {+draw the systems' real logos and icons (the Apple logo, the Windows logos, the Amiga key) rather than +}neutral [-glyphs-]{+glyphs,+} [-in-]{+as+} [-place-]{+design+} [-of-]{+libraries+} [-trademarked-]{+for+} [-logos.-]{+Figma and Sketch do (SRC-23#logos).+}
@ D3 insert after D2
+ Every pack that draws a trademarked logo or icon declares a trademark notice naming the owners (R-PACK-008.C11), shown on its gallery page and its example-site page.
@ D4 insert after D3
+ Logos and icons are drawn in the repository as inline SVG or CSS in the pack's own files under `shared/packs/<pack>/`, never fetched from the network at run time and never copied as bitmaps.
@ O2 insert after O1
+ rejected (SRC-23): neutral glyphs in place of trademarked logos (the former D1) — mockups of real-world applications must look like the real system.
@ O3 insert after O2
+ rejected: loading logos from a vendor's site or a CDN at render time — breaks offline builds and the static-file rule (ADR-5).
@ C2 insert after C1
+ Example content stays invented (names, files, messages); only the system's own artwork is real.

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -12 +12,8 @@
 **Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).
+
+
+**Revised at SRC-23.** The developer reversed the neutral-glyph rule: the library exists to design mockups of
+real-world applications, and design libraries for Figma and Sketch use the real logos and icons, so the
+packs do too (D1), with a trademark notice (D3). The artwork is drawn in the repository as SVG or CSS (D4),
+so builds stay offline and nothing is fetched at run time. Application content in the examples remains
+invented (C2). The science-fiction easter eggs keep D2: they are homages to genres, not real products.
```
