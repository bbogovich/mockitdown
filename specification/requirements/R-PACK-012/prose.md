The demo pages show packs at work in realistic screens; the Reference pages answer the narrower question
"what can I write in this pack, and what does it look like?". They are generated, never hand-written, so
they cannot drift from `pack.json`: the test suite regenerates them in memory and compares.

The documentation (docs branch) and the example site (main branch) remain two Zensical builds published
side by side (`/` and `/demos/`); identical header tabs make them read as one site. The Reference section
lives in the example site because it is generated from code and needs every pack's CSS.

The pack gallery of the web components (R-WEB-004) is published beside them at `/gallery/` and has its
own header tab, Gallery, next to the User guide (formerly Demo) on both sites (SRC-17, SRC-19).

**Order of the groups (SRC-33).** Web is alphabetical, so a reader finds a framework by name. Desktop follows the
share of the system: StatCounter Global Stats, desktop operating systems worldwide, November 2026
(https://gs.statcounter.com/os-market-share/desktop/worldwide, checked 2026-12-16) gives Windows 76 %, macOS 16.1 %
(its rows "OS X" 10.83 % and "macOS" 5.27 % together) and Linux 6.12 %. No reliable figure was found for one Linux
desktop over another or for Qt against Avalonia, so those keep their order. The four handhelds of the past form
Retro Mobile, named like the Retro packs with the year of the version they imitate: Pocket PC 2002 shipped in
October 2001, despite its name.
