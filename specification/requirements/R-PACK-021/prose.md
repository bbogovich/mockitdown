**Requirement.** The GS/OS pack grows from the Finder window to the whole system shown on the GUI
Gallery's GS/OS page (read 2026-11-27, SRC-18#refs): boot screen, Launcher, desktop volumes and Trash,
coloured icons and aliases, desk accessories, Control Panel, Teach and the shut-down screen (F-3.C12).

**As built (#65).** The Color menu's colours are the Apple IIgs standard palette (`gs-red` `#dd0033`,
`gs-dark-blue` `#000099`, `gs-light-green` `#11dd00` …, with `#888888` as the mid grey); `.iconColor(.red)`
sets the label's `color` attribute and the stylesheet fills the icon and folder shapes with the matching
token. As ADR-16 asks of every retro pack, the Apple menu and the boot screen draw a neutral six-stripe
glyph in the logo's colours (`logo-1` green to `logo-6` blue), not the trademarked logo. Most of the new
elements are roles with defaults: the desk accessories and Teach are windows whose content the author
writes (their declared samples show a keypad, a keyboard, a search and a styled document);
`ShutDownScreen` is a dialog drawn in place with its message and both buttons as defaults, and
`AboutBox` one with the Finder's name and version. The gallery example `gsos-finder-desktop` is also the
conformance case `gsos-screen`.

**As built (#103).** The Finder desktop shows the startup disk in icon view behind an open folder in list
view, both inactive except the front one. The three application mimics are drawn from the core vocabulary
and four new parts: a word processor's `Ruler` with `TabStop` markers, the HyperCard-style tear-off
`Palette` and the square `ToolButton` cells of its palettes and of the paint program's tool column. The
tools are neutral glyphs (icons of the shared set or single characters), never a product's artwork
(ADR-16.D1). The `screen` frame used to draw its bezel inside the 640 × 400 points, leaving the screen 628
× 388; the bezel is now an outline outside it (C14).

**As built (#114).** The developer reversed the neutral-glyph decision for the Apple desktops (SRC-23): the
Apple menu, the boot screen and the About box now draw the rainbow Apple logo, its silhouette an SVG mask in
the pack's stylesheet painted with the six stripes, which are now colours of the Color menu so that the pack
keeps to the sixteen colours of its period (C16). The Finder example is renamed `gsos-desktop` and gains the
System 6.0.1 menus (Windows, Disk, Colors, Extras); `gsos-running` shows what GS/OS could: one application —
Teach — with desk accessories over it, since the Finder quits when an application starts. The pack draws its
own pixel icons (the Control Panel's devices, the paint and card-stack tools) and writes other icons as words;
the shared examples are degraded by stylesheet rules alone, so no shared pattern needs a variant or an omission.

**Verification.** TC-1 and TC-2 (automated), TC-M1 (side by side with the GUI Gallery's screenshots).

Re-checked after R-PACK-018 was recorded as built (#54: an include sharing its line fails the build, only an `@import` outside comments is refused at run time; #55: TC-2 and TC-3 as built, the four partials named): no obligation of this requirement changed.


**Re-checked at specification 0.12.10.** Re-read against R-PACK-008 (changed at 0.12.10: test cases backfilled and as-built clauses recorded by #54 to #60). No obligation this item rests on changed, and none of its clauses is altered (#81).


**Re-checked at specification 0.12.12.** Re-read after the clarification records of the items it cites (#81), which closed the suspect citations left by the test-case backfills (#54 to #60) and the SRC-19 import map (0.12.0). No obligation it rests on changed, and none of its clauses is altered.
