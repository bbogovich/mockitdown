The selection answers SRC-2: SwiftUI, Windows with Fluent, the most popular web frameworks — React
through Material UI (its current major version) and Angular through Angular Material — and SAPUI5;
Bootstrap and shadcn/ui are the proposed additions, covering the most common non-Material web
styles. Ant Design, Tailwind Catalyst, IBM Carbon and GitHub Primer followed (ADR-13). The element catalogue of each pack is on the
[Pack catalogue](catalogue.md) page.

The platform packs added in 0.3 widen coverage to Android and the Linux desktops (SRC-4); the retro packs serve enthusiasts and historical documentation (SRC-5); the easter eggs reward readers who reach the end of the documentation.

Release 0.4 adds four web kits from the recommended-next list (Ant Design, Tailwind Catalyst, IBM Carbon, GitHub Primer), the cross-platform .NET toolkit Avalonia UI and five retro systems (NLS, Windows 1.0, NeXTSTEP, Windows 95, Mac OS X Aqua); the retro pages are ordered by year so the section reads as a history of the GUI.
**At 0.11.0 (SRC-18).** Four further retro systems, the Amiga and four handhelds join, each specified on
the [Retro and handheld packs](retro-handheld.md) page. The Retro group is ordered by the year each
system first appeared; the handhelds follow the current mobile frameworks in the Mobile group, which the
generator assigns by their default device (`phone`).

**Operating-system packs and real logos (SRC-23).** C12 names the packs that imitate a whole system;
each shows its bare desktop and the desktop with applications running (C10), faithful to the system
(R-PACK-031), and draws the system's real logos with a trademark notice (C11, ADR-16).
The notice is a single sentence in `pack.json` (`trademarks`), written once and shown twice: in the
gallery's pack facts and at the foot of the example site's pack page. The operating-system packs whose
real logos are drawn now or by their own follow-up issues carry it already (C13); swiftui names the
Apple logo among its icon names.


**As built (#67).** `gem` draws the Atari logo (its glyph `atari-logo`, in the Desktop Info box) and joins
the packs of C13 with the notice of R-PACK-022.C13.


**As built (#68).** `geos` draws the Commodore logo (its glyph `commodore-logo`, in the GEOS info box, and
on the GEOS system file's icon) and joins the packs of C13 with the notice of R-PACK-023.C13.


**As built (#69).** `riscos` draws the Acorn logo (its glyph `acorn-logo`, the Task Manager's icon at the right
end of the icon bar) and joins the packs of C13 with the notice of R-PACK-024.C13.
