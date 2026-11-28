---
id: F-3.CR-7
target: F-3
kind: revision
version: 0.16.0
date: 2026-11-28
issue: "#105"
summary: "SRC-23 (#105): faithful operating-system examples — full desktop and running applications, degrading by pack period rules (ADR-25, R-PACK-031), NLS limited to the 1968 system (R-PACK-032), real logos with trademark notices (ADR-16 revised), whole-screen frames keep the device size (R-DEV-001.C4)"
from: bda1bc32ea31
to: 10df6a785fa7
---

## Clauses

@ meta.source
- [SRC-2, SRC-3, SRC-4, SRC-5, SRC-6, SRC-7, SRC-9, SRC-18, SRC-22]
+ [SRC-2, SRC-3, SRC-4, SRC-5, SRC-6, SRC-7, SRC-9, SRC-18, SRC-22, SRC-23]
@ C16 edit
~ The gallery [-shows-]{+and the example site show+} each [-retro and handheld-]{+operating-system+} pack's system as a whole, not only its controls: a full desktop [-(or, on-]{+(on+} a handheld, the home screen) with the system's own file manager or launcher, menu [-bar,-]{+bar or taskbar,+} disk or volume icons and Trash where the system has them, [-plus-]{+and the same desktop with applications running on it, among them+} mimics of two or three applications that were well known on that [-system,-]{+system.+} [-drawn-]{+The+} [-with-]{+operating-system+} [-neutral-]{+packs+} [-glyphs-]{+are+} [-in-]{+every+} [-place-]{+retro+} [-of-]{+and+} [-trademarked-]{+handheld+} [-logos.-]{+pack and the current systems `swiftui` (macOS, iOS, iPadOS), `android`, `fluent` (Windows 11), `gtk` (GNOME) and `kde-plasma`.+} The Windows 1.0 example of C11 is accepted as built.
@ C17 insert after C16
+ Every example an operating-system pack shows is faithful to the original system: a shared example (a calendar, a chat, a dashboard …) is degraded to what the system could show — its colours to the system's palette, its icons to the system's own icons, photographs dithered or replaced as the system would have shown them, and controls the system lacked drawn as its nearest control — or is not offered for that pack when no faithful form exists.
@ C18 insert after C17
+ The Engelbart NLS pack shows nothing the 1968 oN-Line System could not have shown, neither in how it draws an element nor in its examples; its gallery examples are the screens of the 1968 demonstration that the example site's NLS page shows, and no shared example is offered for it.
@ C19 insert after C18
+ Packs draw the real logos and system icons of the systems and frameworks they imitate, as Figma and Sketch design libraries do, so that mockups of real-world applications look like the real thing; every pack that draws a trademarked logo or icon carries a trademark notice naming its owners, shown on its gallery page and its example-site page.
@ AC12 edit
~ [-In-]{+For every operating-system pack of C16,+} the gallery's Examples [-tab,-]{+tab+} [-the `gsos` pack and each pack of C10, C13 and C14 show,-]{+shows,+} before the shared examples, a full-desktop example and {+a desktop with running applications, +}at least two{+ of them+} application mimics, each rendering without a [-diagnostic.-]{+diagnostic, and the pack's example-site page shows the same two desktops.+}
@ AC13 insert after AC12
+ In every operating-system pack whose system had a limited palette, every colour a gallery example paints is one of the pack's period colours, and every icon it shows is one of the pack's own icons.
@ AC14 insert after AC13
+ The `nls` pack's Examples tab lists only the 1968 demonstration screens of C18, and none of them, nor any `nls` element sample, shows colour, a photograph or a control the 1968 system did not have.
@ AC15 insert after AC14
+ The Apple menu of `mac-classic`, `macos9`, `aqua` and `gsos` shows the Apple logo, the Start control of `win95`, `winxp` and `vista` shows the Windows logo of its period, and each of these packs' gallery and example-site pages shows its trademark notice.

## Files

```diff
--- a/prose.md
+++ b/prose.md
@@ -30 +30,7 @@
 
+
+**Faithful systems (SRC-23).** An operating-system pack is a design library for mockups of real
+applications on that system, so its examples show the system as people used it: the bare desktop and
+the desktop with applications running (C16), nothing the system could not have drawn (C17, and for
+the 1968 NLS, C18), and the real logos and icons with a trademark notice, as design libraries for
+Figma and Sketch do (C19). This reverses the earlier rule of neutral glyphs (ADR-16).
```
