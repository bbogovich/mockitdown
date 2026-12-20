**Problem.** A wireframe does not show what the user will see; one hand-made style per project
does not scale to the frameworks teams actually use.

**Change.** A *pack* captures one framework: its component names, its colours and typography for
light and dark mode, its window or device chrome and its stylesheet. mockitdown ships packs for
SwiftUI, Fluent (WinUI 3), Material UI, Angular Material, SAPUI5 (Fiori), Bootstrap and shadcn/ui,
on top of a neutral wireframe pack every other pack extends.

**Fidelity of the SwiftUI pack (SRC-9).** Each style variant must look like the native style it
names; a variant that renders as the default with a different label misleads the reviewer.

**All shipped packs (SRC-18#answers).** C2 once named only the first eight packs; later requests added
desktop, mobile and web frameworks (SRC-4, SRC-6, SRC-7), retro systems (SRC-5, SRC-6) and science-fiction
easter eggs (SRC-4, SRC-5). C2, C8 and C9 now record every pack that ships. The easter eggs are their own
capability because they behave differently: they render when named but are never listed — a reward for
readers who explore (SRC-4).

**More history, and phones before the iPhone (SRC-18#packs, SRC-18#mobile).** The Amiga Workbench, a
Windows 1.0 pack in the garish default colours of its time (the developer's screenshot, SRC-18#image1),
a much fuller GS/OS pack (from the screens of SRC-18#refs), and four systems from the GUI timeline with a
look nobody confuses with another: Atari ST GEM (green desktop, 1985), GEOS on the Commodore 64 (1986),
Acorn RISC OS (the icon bar, 1987/1992) and BeOS (yellow title tabs, 1995). OS/2 Warp 4, DeskMate and
Visi On were considered and left for later: OS/2 and DeskMate resemble the Windows packs already shipped,
and Visi On is mostly text. Visi On was asked for later, with the Xerox Alto and the PERQ (SRC-29), and then
Sun's NeWS (SRC-30). OS/2 Warp 4 was asked for after all, with Xerox GlobalView, Microsoft Bob and General
Magic's Magic Cap (SRC-37). The handhelds — Newton, Palm OS, Windows CE and BlackBerry — first joined the Mobile
group because they are phones and PDAs, not desktops; they now have a Retro Mobile group of their own, after Retro,
with the year of each in its label (F-14.C12, SRC-33).

**Shared rules written once (SRC-18#health).** Packs that imitate related systems (the Lisa and the
Macintosh, for example) share many drawing rules. Those rules live in one shared stylesheet that each
pack includes, rather than in copies that drift apart.


**Faithful systems (SRC-23).** An operating-system pack is a design library for mockups of real
applications on that system, so its examples show the system as people used it: the bare desktop and
the desktop with applications running (C16), nothing the system could not have drawn (C17, and for
the 1968 NLS, C18), and the real logos and icons with a trademark notice, as design libraries for
Figma and Sketch do (C19). This reverses the earlier rule of neutral glyphs (ADR-16).

**The roadmap's packs (SRC-31).** The example site listed the packs that would add the most next; the developer asked for all
of them. Frameworks with two looks, Ionic and Catalyst, show both from one source (AC16), because choosing between the
looks is what a mockup of such an app is for.

**One framework, several platforms (SRC-32).** SwiftUI stood under Mobile alone, where nobody looking for a Mac app would
look, and its page mixed the controls of five systems. It stays one pack, because real SwiftUI code has one import, but
it is shown once per platform (C22, C23).
