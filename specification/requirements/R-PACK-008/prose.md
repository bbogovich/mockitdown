The selection answers SRC-2: SwiftUI, Windows with Fluent, the most popular web frameworks — React
through Material UI (its current major version) and Angular through Angular Material — and SAPUI5;
Bootstrap and shadcn/ui are the proposed additions, covering the most common non-Material web
styles. Ant Design, Tailwind Catalyst, IBM Carbon and GitHub Primer followed (ADR-13). The element catalogue of each pack is on the
[Pack catalogue](catalogue.md) page.

The platform packs added in 0.3 widen coverage to Android and the Linux desktops (SRC-4); the retro packs serve enthusiasts and historical documentation (SRC-5); the easter eggs reward readers who reach the end of the documentation.

Release 0.4 adds four web kits from the recommended-next list (Ant Design, Tailwind Catalyst, IBM Carbon, GitHub Primer), the cross-platform .NET toolkit Avalonia UI and five retro systems (NLS, Windows 1.0, NeXTSTEP, Windows 95, Mac OS X Aqua); the retro pages are ordered by year so the section reads as a history of the GUI.
**At 0.11.0 (SRC-18).** Four further retro systems, the Amiga and four handhelds join, each specified on
the [Retro and handheld packs](retro-handheld.md) page. The Retro group is ordered by the year each
system first appeared; the handhelds followed the current mobile frameworks in the Mobile group, which the
generator assigns by their default device (`phone`), until they moved to a Retro Mobile group of their own after
Retro (R-PACK-012.C10, SRC-33). Since then the Web group is in alphabetical order of its labels, so C43 no longer
places its web packs by hand (R-PACK-012.C9).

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


**As built (#110).** `xerox-star` has no requirement of its own, so its system examples and period are
named here (C14, C15). The reference is the 8010's bit-mapped screen dump and the photograph of its
screen on the Xerox Star pages the GUI timeline links to (SRC-18): application windows tiled so that they
never overlap and open at the left, clear of the icons on the right; property and option sheets the only
windows allowed over them; an opened icon left on the desktop as a white ghost; no waste basket, which
came later; and a window header two lines deep, its name boxed at the centre of a band of black and white
lines and its commands below. The Star showed no logo on its screen, so the pack has no trademark notice.
Charts are dithered, as Star printed them in halftones; the pack's own `ChoiceButtons` keep the Star's
reverse-video choices while a core segmented picker becomes boxes to tick (R-PACK-031.C5).

**As built (#111).** `lisa` has no requirement of its own either, so its system examples and period are
named here (C16, C17). The examples show the Office System 1.0 that shipped with the Lisa in 1983 — the
issue asked for the Profile, the Clipboard and the Wastebasket, which later versions renamed — from the
Office System 1.0 tour and the 3.1 screen dumps on the Lisa pages the GUI timeline links to (SRC-18): the icons along
the bottom of a 50 % grey desktop, overlapping windows of which only the front one is active, its title
reversed between stripes, an opened object left on the desktop as a white silhouette, and no Apple menu.
The Lisa drew the Apple logo only on its keyboard's command key, so the pack draws it where that key
appears on screen: before a menu command's shortcut letter and in LisaCalc's status panel. The pixel
artwork of the logo is taken from the screen dumps and drawn as the pack's own glyph and as SVG in its
stylesheet (ADR-16.D4); the notice names the Office System's tools as well.

**As built (#112).** `mac-classic` has no requirement of its own, so its system examples and period are
named here too (C18, C19). The examples show System 6 on the compact black-and-white Macs, compared with
the System 1.1 screenshots on the Macintosh pages the GUI timeline links to (SRC-18): the Finder with the
disks down the right of a 50 % grey desktop and the Trash in its corner, MacWrite with its ruler, MacPaint
with its tools and patterns, and HyperCard, whose cards were exactly the size of that screen. The Apple
menu is titled with the real Apple logo instead of the neutral glyph it had before (ADR-16.D1, SRC-23),
drawn as SVG in the pack's stylesheet and as its own glyph; menu shortcuts keep the ⌘ key the Mac used.
The notice names the system's applications as well. MultiFinder's application icon at the right end of
the menu bar shows that MacWrite is in front.

**As built (#113).** `win2` has no requirement of its own, so its system examples and period are named
here (C20, C21). The examples follow the Windows 2.03 screenshots on toastytech's GUI Gallery (SRC-18),
whose default colour scheme the pack now draws in place of its earlier grey desktop, white menu bars and
dark blue caption: a light cyan desktop and menus, the active caption light blue, every title in a black
box, dithered window frames and scroll-bar shafts, the chosen menu command light red and the modal frame
light blue, in the fixed-pitch System font. Windows overlap and the active one is always on top. An
iconised application stood on the desktop as its icon alone, with no name, wherever it was put down. The
mimics are the applications people ran on Windows 2: Microsoft Excel 2 and Aldus PageMaker 1.0, which
shipped with the Windows run-time, and Windows Write. Windows 2 showed no logo on its desktop, so the pack
draws none and has no trademark notice.

**NeXTSTEP (C22, C23).** The pack shows NeXTSTEP 3.3 as it looked on the monochrome MegaPixel display, which
NeXT shipped with the NeXTstation and the NeXTcube and on which NeXTSTEP drew in four greys; the colour NeXTstations
showed the same interface with colour icons, so the four greys are the period the pack imitates. The examples follow the
NeXTSTEP 2.0 and 3.3 screenshots on toastytech's GUI Gallery: applications have no menu bar, the active one's main
menu stands at the top-left corner of the screen, and its submenus can be torn off and left on screen; the Dock of
64-point tiles stands at the right edge, the NeXT logo on its first tile and the Recycler at its foot. The mimics are
applications people ran on NeXT machines: Mail and Edit, which came with the system, and Lotus Improv, the spreadsheet
that first shipped on NeXTSTEP. NeXT had no dark mode, so the dark appearance turns the greys round.

**Windows 3.1 (C24, C25).** The pack shows Windows 3.1 as Setup left it, in the Windows Default colour scheme: a
light grey desktop, navy active captions, white inactive ones, and a white application workspace. It is drawn on the
800 × 600 Super VGA screen in sixteen colours, which Windows 3.1 Setup offered beside VGA; the examples follow the
Windows 3.1 screenshots on toastytech's GUI Gallery. Program Manager is the shell: its program groups open as child
windows or lie minimised along the bottom of its workspace, and nothing stands on the desktop but minimised
applications. The pack draws its own 32-point program icons in the VGA colours, without the frame the earlier
stylesheet put round them. The mimics are the accessories and games that came with Windows 3.1: File Manager,
Paintbrush, Solitaire and Write; Write's About box shows the Windows logo, the waving flag of Windows 3.1, drawn from
SVG in the stylesheet. Windows 3.1 had no dark mode; the dark appearance is a high-contrast scheme on a black desktop.

**Windows 95 (C26, C27).** The pack shows Windows 95 as Setup left it, in the Windows Standard colour scheme, on an
800 × 600 Super VGA screen in 256 colours, the mode most Windows 95 machines ran; the examples follow the Windows 95
screenshots on toastytech's GUI Gallery. A 256-colour screen gives the system only the twenty static colours of the
palette (the sixteen VGA colours and four more), and applications the rest; the period palette is those twenty, so the
bevels' light edge, `#dfdfdf` in the scheme, is drawn in the face grey, and the tooltip's pale yellow is the palette's
cream, as a 256-colour screen showed them. Pictures are dithered to the levels of those colours, which comes close to
the halftone palette of the time. High colour was rejected as the period because it would leave the shared examples'
pictures and pastel hues unchanged, which most Windows 95 screens could not show. The desktop holds the shell's own
icons down its left edge and the taskbar along its bottom; the Start button carries the Windows logo, the waving flag
drawn from SVG in the stylesheet, and the Start menu's banner reads Windows 95. The mimics are the programs that came
with Windows 95: Windows Explorer, WordPad, Minesweeper and Paint. The dark appearance is the High Contrast Black
scheme Windows 95 shipped.

**Windows XP (C34, C35).** The pack shows Windows XP in its default Luna Blue style on the 800 × 600 screen of
toastytech's Windows XP screenshots. XP ran in 32-bit colour, so, as for Mac OS 9 and Mac OS X, faithfulness comes from
the controls, the icons and the logo rather than from a palette: pictures are shown as they are. The wallpaper is drawn
by the stylesheet as a green hill under a blue sky with clouds, after *Bliss*, whose photograph the pack never ships;
its colours are read from the screenshots. The XP flag on the start button, the All Programs menu, Explorer's throbber
and Windows Media Player is drawn from SVG in the stylesheet, its four panes in the colours of the screenshots. The
mimics are programs that came with Windows XP: Windows Explorer's My Computer, Windows Media Player 8, Outlook Express 6
and Paint. The dark appearance is the pack's Luna Noir variant, with the hill at dusk.

**Windows Vista (C36, C37).** The pack shows Windows Vista with Aero on the 1024 × 768 screen of toastytech's Windows
Vista screenshots. Vista ran in 32-bit colour, so, as for Windows XP, faithfulness comes from the controls, the icons and
the logo rather than from a palette: pictures are shown as they are. The wallpaper is drawn by the stylesheet after the
aurora Vista shipped as its default, ribbons of green light over a deep teal, and every picture is a drawn thumbnail,
never a photograph. The Windows flag on the Start orb is drawn from SVG in the stylesheet, its four panes in the colours
of the orb in the screenshots. The Sidebar with the Clock, Slide Show and Feed Headlines gadgets stands along the right
edge as on a freshly installed Vista. The mimics are programs that came with Windows Vista: Windows Explorer, Windows
Media Player 11, Windows Photo Gallery and Windows Mail. Vista had search boxes with a magnifier in the shell, which the
pack keeps on its own `SearchBox` and `StartSearch`; a shared example's search field is drawn as a plain edit control,
as R-PACK-031.C5 asks of every pack with a period. The dark appearance is the pack's graphite colourisation, with a
darker aurora.

**Windows 11 (C38).** The `fluent` pack imitates the WinUI 3 controls of Windows 11 apps, so its system examples show
Windows 11 itself, on the pack's own 1280 × 800 desktop, compared with the Windows 11 desktop screenshot of
Wikipedia's article. Windows 11 is the present, so the pack declares no period and nothing is degraded (ADR-25.C2);
faithfulness comes from the shell's parts, the logo and the icons. The wallpaper is drawn by the stylesheet after
Bloom, Windows 11's default, never the picture. The Windows 11 logo on Start is drawn from SVG in the stylesheet, its
four squares in the blues of the screenshot. The Start menu follows the current one: search, Pinned, Recommended and
All in category view, the account and power at its foot. The mimics are Windows 11's own File Explorer, Microsoft
Edge and Outlook, and the desktop with running applications shows them in a snap layout. Because `fluent` is also
the pack of real WinUI and web mockups, the shell's elements and icons are additions with names of their own: a
mockup that does not use them looks as it did before.

**macOS, iOS and iPadOS (C39).** One pack imitates three systems, so it shows a desktop or home screen of each, with
ids of their own (`swiftui-mac-…`, `swiftui-iphone-…`, `swiftui-ipad-…`). They follow version 26, which the pack's
controls imitate, not the later 27, whose desktop and home screens differ mostly in the wallpaper and a few icons.
The present has no period, so nothing is degraded (ADR-25.C2). A current Mac shows no hard disk on the desktop until a
setting asks for it, so the examples show an external disk, which it does show. The pack is above all the pack of
real app mockups: everything the systems need is an addition with a name of its own, and the one visible change for an
existing mockup is the real Apple logo in place of the generic app icon. The wallpapers, icons and logo are drawn
anew; every person, file, message and web page is invented (ADR-16.C2).

**Android (C40).** The examples follow Android 16, which the pack's controls imitate, as a phone with Google's apps
shows it: the Pixel-style launcher of the emulator's screenshots, with its default wallpaper redrawn. The default icons
in colour come from the Android 15 screenshot, because the Android 16 one has themed icons switched on. Google redrew
several of its app icons with gradients during 2026; the pack keeps the flat ones of Android 15 and 16. The overview is
laid out as in an Android 12 screenshot, the only clean one at hand: a card in the middle under its icon, the actions
below. Google's apps use a blue scheme where the pack's baseline is purple, so `GoogleApp` carries that scheme for one
screen and leaves every other mockup alone. The Android robot hardly appears on a running phone; it is there for
mockups that name the system, where `Icon("android")` was the generic app icon before. The present has no period, so
nothing is degraded (ADR-25.C2); every person, message, place and web page is invented (ADR-16.C2).

**Android's text and sheets (C44).** A filled button is drawn in the primary colour, so a red label on it cannot be read;
Material draws such an action outlined, and the pack does so when the author colours the label. A sheet's title stands
24 points from its sides and its content follows it; list rows have insets of their own and reach the sides, so that
their pressed state and their dividers do.

A yellow made for a fill cannot be read as text on a light surface, so text in a named colour takes a darker ink of the
same hue in light; in dark the named colours read as they are, all but gray. A symbol alone is a picture, not text: a yellow star stays
yellow. Where Material has a pair for a fill it is used (on-primary on the first series of a chart); the fill itself
stays, since it is what a reader recognises. Flutter's Cupertino widgets imitate iOS, whose blue on white is below AA;
they are kept as iOS draws them. In light, the clock and the date of `android-desktop` are white on a pale wallpaper, as in
the screenshots of Android 16, with a shadow; they are the one text of the examples that is below AA.

The third text colour (`.tertiary`, a hint, a date under a title) was near Material's outline colour, which is made for
lines (in dark it was that colour): 4.24:1 on the dimmest light surface and 2.95 to 3.9:1 on the higher dark containers
(#217). It is drawn a step further from the surfaces, `#615c66` in light and `#b7b3bd` in dark (`#b8b3bd` in `flutter`),
at least 4.5:1 on all of them; the outline colour itself is unchanged.

**The shared examples (C45).** Every pack draws these six, so they are put right in the base pack and in the examples
themselves. A plot is drawn in one logical size and scaled, text included, so a wide card made its labels huge; 1.3 is
as far as they still look like labels. Half an hour is too low for two lines. Three columns do not fit a phone, whose
own systems show the first; an author who gives the columns widths has decided otherwise. A `maxWidth` narrows a part
that fills its stack, and the stack's alignment then says where it stands, as in SwiftUI.

**The figures of `swiftui` and `win95` (C46).** Three cards beside each other on an iPhone leave 73 points for a value,
less than "1,284" takes in title size; four on the admin console's screen leave 99 pixels in Windows 95, less than
"$128.4k" takes at the base pack's 26 pixels in a reader's fallback font.

**Three figures in a phone's row (C47, C49).** Every pack meets the same narrow cards, and at their own sizes of 26 to 32
pixels "1,284" ended up to 6 pixels past its card for a Linux reader (#220). A figure cannot wrap and must not be shortened,
and one card a row would fill the phone with three numbers, so the figure is drawn smaller, with room to spare in the widest
usual letters. The twentieth lets the old systems whose "phone" is a whole wide screen keep their large figures.

**GNOME (C41).** The examples follow GNOME 48 and 49, which the pack's controls imitate. GNOME has no desktop icons and no
taskbar: a session starts in the Activities overview, so that is the full desktop, with the file manager's window on the
first workspace and the dash below; outside it only the top bar and the windows are left, which the example with running
applications shows. The GNOME foot marked the main menu of older GNOME panels; today's shell shows it on neither the
desktop nor the overview, so the examples do not, and it is there for mockups that name the system. The wallpaper is
drawn after the blue default of the newer screenshot, never the picture. The shell is dark whatever the appearance: the
dark style turns the applications and the wallpaper only. GNOME's windows have just the close button by default, as the
pack's `HeaderBar` draws. Because `gtk` is above all the pack of real app mockups, the shell's parts and icons are
additions with names of their own. Application content is invented (ADR-16.C2).

**KDE Plasma (C42).** The examples follow Plasma 6.4 with the Breeze style, which the pack's controls imitate. The prompt's
issue asked for the KDE logo on the launcher; Plasma itself ships Kickoff with the Plasma logo, the three dots and the
chevron, so the examples show that, and the KDE logo is there as `KdeLogo()` and for
`KickoffButton(icon: "kde.logo")`, which some distributions and icon themes set. `kde` and `plasma` keep the generic icon
because existing mockups use them. Home and the Trash stand on the desktop, as Plasma's default desktop folder has the
Trash and distributions add the home folder. Kickoff takes the focus while it is open, so the windows behind it are
inactive. The wallpaper is a simplified drawing after Plasma 6.4's default, never the picture. Because `kde-plasma` is
above all the pack of real app mockups, the system's parts and icons are additions with names of their own. Application
content is invented (ADR-16.C2).

**Recorded gap (audit 2026-12-14).** C14 to C42 are clauses about one pack each (its examples and, for the retro packs, its declared period): `xerox-star`, `lisa`, `mac-classic`, `win2`, `nextstep`, `win31`, `win95`, `macos9`, `cde`, `aqua`, `winxp`, `vista`, `fluent`, `swiftui`, `android`, `gtk` and `kde-plasma`, with C10 the rule they instance. The newer packs (R-PACK-033 to R-PACK-039) hold such clauses in a requirement of their own. Moving these seventeen packs' clauses into requirements of their own, with a test case each (their tests are already one file per pack, `python/tests/test_retro_<pack>.py`, #152), changes no obligation but is a rewrite of one item into seventeen; it was not done in this audit.

**Why the move was not made (audit 2026-12-16, #218).** Clause labels are permanent, and the code cites them: 69 files of the code, its tests and its `trace:` comments name `R-PACK-008.C14` to `C42` (and `C10`, `C11`, `C45`, `C47`), and the specification auditor may not edit code. A clause moved to another item would leave those citations pointing at a clause that is no longer there. The move therefore needs an issue that moves the clauses and rewrites the citations in the same commit. Proposal for it: one requirement per pack group, each taking the example clause and the period clause of its packs under new labels and leaving here a one-line pointer under the old label (C14 to C42 retired in place, never reused): the 1980s-90s retro packs (`xerox-star`, `lisa`, `mac-classic`, `win2`, `nextstep`, `win31`, `win95`, `macos9`, `cde`), the 2000s Windows and Mac packs (`aqua`, `winxp`, `vista`), and the modern system packs (`fluent`, `swiftui` into R-PACK-048, `android`, `gtk`, `kde-plasma`, with C44 and C46 to C48 following their pack: `android`, `swiftui` and `win95`, `vuetify`). C1 to C13 and C45 stay here as the rules for all packs.

**As built (audit 2026-12-16).** C1 names the six systems `swiftui` presents (R-PACK-047, R-PACK-048). C39 still counts the seven examples of Apple's first three systems; the examples that followed, the Mac's settings and documents windows and those of watchOS, visionOS and tvOS, are now named at its end, in gallery order as `python/tests/test_modern_packs.py` checks them.
