---
id: F-3
title: Framework design packs
status: active
version: 0.30.0
rev: 20
page: FEAT.1
slot: features
order: 3
family: authoring
source: [SRC-2, SRC-3, SRC-4, SRC-5, SRC-6, SRC-7, SRC-9, SRC-18, SRC-22, SRC-23, SRC-26, SRC-28, SRC-29, SRC-30, SRC-31, SRC-32, SRC-33, SRC-34, SRC-36, SRC-37]
hash: 02c1d49284b6
requires: [F-2, F-10]
refs: [F-14, R-PACK-009, R-PACK-018]
pins: [definition@0.25.2]
---

G1: A mockup must look like the framework the final application is built with, so reviewers judge a realistic screen rather than a generic wireframe.
C1: A design pack provides the element vocabulary, design tokens, device chrome and stylesheet of one UI framework.
C2: Packs are shipped for a neutral wireframe, a hand-drawn wireframe sketch, SwiftUI, Jetpack Compose (Android, Material 3), Windows with Fluent design (WinUI 3), GTK 4 (libadwaita), Qt 6 Widgets, Avalonia UI, KDE Plasma, Material UI (current major version), Angular Material, SAPUI5 (Fiori), Bootstrap, shadcn/ui, Ant Design, Tailwind Catalyst, IBM Carbon, GitHub Primer, Vuetify, PrimeVue / PrimeNG, the Salesforce Lightning Design System 2 and the Atlassian Design System; C20 and C21 name those added later.
C3: Each framework pack offers the framework's native component names (for example Fluent's `InfoBar`) in addition to the portable core vocabulary shared by all packs.
C4: Every pack offers the whole core vocabulary of the `base` pack (134 elements, R-PACK-009), each element drawn in the pack's own style or, where the pack defines none, inherited from `base`; a pack also declares its own elements, its framework's native components and variants, so that a framework pack offers between 142 and 322 elements in all, of which 8 (the sketch pack) to 154 are its own. Packs are grouped as the example site and the gallery list them: Core, Wireframe, Desktop, Web, Mobile, Watch, TV and headset, Retro and Retro Mobile (F-14.C10 to C12).
C5: The pack is chosen per mockup by a fence attribute, by an `import <Module>` line in the block, by the `@Screen(pack:)` directive, or by the site's default.
C6: Further frameworks can be added as packs without changing the notation; the example site's roadmap page lists the recommended next ones while there are any, and never one that has shipped.
AC1: The same block written with core elements renders in every shipped pack, each time in that framework's visual style.
AC2: Every element a pack lists renders without an error.
AC3: `import SwiftUI` at the top of a block selects the SwiftUI pack.
AC11: In every shipped pack's Reference page (`shared/reference/<pack>.json`) all 134 `base` elements are listed and render without a diagnostic, and the elements the pack declares itself are marked as its own; the pack's total and own element counts are shown on that page.
N2: The rule that stylesheet rules shared by packs are written once is a specification matter (R-PACK-018.C9 and C10), not part of the definition.
N1: "Packs" were called "kits" in the prototype (base, swift, fiori).
C7: The SwiftUI pack follows Apple's current platform design (iOS 26, iPadOS 26, macOS 26, watchOS 26, visionOS 26, tvOS 26) for each style it offers, so that each `.…Style(…)` variant looks like the native style rather than a relabelled default.
AC4: Every variant of the SwiftUI pack's ControlGroup, DatePicker, Form, Gauge, List, Picker, TabView and Toggle, and its Alert, ConfirmationDialog, NavigationSplitView, Popover, Sheet and Tab, renders with the structure of the native SwiftUI style it names, as the pack's tests check it (for example a graphical DatePicker shows a month calendar, a wheel Picker its columns and selection band, a ring Gauge its ring, a grouped Form its inset sections) and differently from the same element in its default style.
C8: Retro packs are shipped for the historic graphical interfaces, ordered by the year they appeared: Engelbart's NLS, Xerox Star, Apple Lisa, the black-and-white Macintosh, Windows 1.0, Windows 2.x, Apple II DeskTop (the mouse desktop of the eight-bit Apple IIe and IIc, SRC-36), the Apple IIgs GS/OS Finder, NeXTSTEP (the greyscale MegaPixel display), Windows 3.1.1, Microsoft Bob (the rooms and guide over Windows, SRC-37), Windows 95, Solaris CDE, Xerox GlobalView 2.1 (the Star's desktop in colour on a PC, SRC-37), OS/2 Warp 4 (the Workplace Shell, SRC-37), OPENSTEP 4.2 (the final, colour release of NeXTSTEP, SRC-34), Mac OS 9, Mac OS X Aqua, Windows XP, the Photon microGUI of QNX 6.2.1 (SRC-36) and Windows Vista.
C9: Science-fiction interfaces (a Star Trek LCARS console, a green-screen phosphor terminal, a hologram display) are shipped as easter-egg packs: they work wherever they are named but are left out of every pack list, so a reader finds them only through the documentation's hidden pages and the gallery's home page.
C10: A retro pack for the Commodore Amiga Workbench is shipped in the Retro group.
C11: The Windows 1.0 pack shows Windows 1.0's default colour scheme — yellow menu bars, blue caption bars, red scroll bars, a blue and cyan desktop and a cyan icon area — rather than a monochrome look.
C12: The Apple IIgs GS/OS pack covers the system beyond the Finder window: the boot screen, the Launcher, the desktop with its drive icons and Trash, coloured icons, the desk accessories, the Control Panel, the Teach text editor and the shut-down screen.
C13: Further retro packs are shipped for systems with a distinct look of their own: Atari ST GEM, GEOS on the Commodore 64, Acorn RISC OS, SGI IRIX (the IRIX 6.5 Interactive Desktop), BeOS, the Xerox Alto, the Three Rivers PERQ (the PERQ Operating System), VisiCorp Visi On and Sun NeWS.
C14: Classic handheld packs are shipped in the Retro Mobile group for the Psion Series 3a (SRC-36), General Magic's Magic Cap (SRC-37), Apple Newton, Palm OS, Windows CE (Pocket PC) and BlackBerry (F-14.C12).
C16: The gallery and the example site show each operating-system pack's system as a whole, not only its controls: a full desktop (on a handheld, the home screen) with the system's own file manager or launcher, menu bar or taskbar, disk or volume icons and Trash where the system has them, and the same desktop with applications running on it, among them mimics of two or three applications that were well known on that system. The operating-system packs are every retro and handheld pack and the current systems `swiftui` (macOS, iOS, iPadOS), `appkit-classic` (macOS 14), `android`, `fluent` (Windows 11), `gtk` (GNOME) and `kde-plasma`. The Windows 1.0 example of C11 is accepted as built.
C17: Every example an operating-system pack shows is faithful to the original system: a shared example (a calendar, a chat, a dashboard …) is degraded to what the system could show — its colours to the system's palette, its icons to the system's own icons, photographs dithered or replaced as the system would have shown them, and controls the system lacked drawn as its nearest control — or is not offered for that pack when no faithful form exists.
C18: The Engelbart NLS pack shows nothing the 1968 oN-Line System could not have shown, neither in how it draws an element nor in its examples; its gallery examples are the screens of the 1968 demonstration that the example site's NLS page shows, and no shared example is offered for it.
C19: Packs draw the real logos and system icons of the systems and frameworks they imitate, as Figma and Sketch design libraries do, so that mockups of real-world applications look like the real thing; every pack that draws a trademarked logo or icon carries a trademark notice naming its owners, shown on its gallery page and its example-site page.
AC5: Every pack the example site's Reference section and the gallery list belongs to one of C2, C8, C10, C13, C14, C20 or C21, and no shipped pack is missing from the lists except the easter eggs of C9.
AC6: Naming an easter-egg pack in a fence (`pack="lcars"`) renders it, while `mockitdown packs` and the Reference section do not list it.
AC7: A Windows 1.0 mockup of two tiled windows over the desktop and icon area shows the colours of SRC-18#image1.
AC8: The Amiga, GEM, GEOS, RISC OS, IRIX, BeOS, Xerox Alto, PERQ, Visi On, NeWS, OPENSTEP, Apple II DeskTop, QNX Photon, Microsoft Bob, Xerox GlobalView and OS/2 Warp 4 packs appear in the Retro group in chronological order, and the Psion, Magic Cap, Newton, Palm OS, Windows CE and BlackBerry packs in the Retro Mobile group (F-14.C12).
AC10: A mockup in the Apple IIgs GS/OS pack renders each of the screens named in C12 — the boot screen, the Launcher, the desktop with drive icons and Trash, a desk accessory, the Control Panel, the Teach editor and the shut-down screen — without a diagnostic, with coloured icons.
AC12: For every operating-system pack of C16, the gallery's Examples tab shows, before the shared examples, a full-desktop example and a desktop with running applications, at least two of them application mimics, each rendering without a diagnostic, and the pack's example-site page shows the same two desktops.
AC13: In every operating-system pack whose system had a limited palette, every colour a gallery example paints is one of the pack's period colours, and every icon it shows is one of the pack's own icons.
AC14: The `nls` pack's Examples tab lists only the 1968 demonstration screens of C18, and none of them, nor any `nls` element sample, shows colour, a photograph or a control the 1968 system did not have.
AC15: The Apple menu of `mac-classic`, `macos9`, `aqua` and `gsos` shows the Apple logo, the Start control of `win95`, `winxp` and `vista` shows the Windows logo of its period, and each of these packs' gallery and example-site pages shows its trademark notice.
C20: Further packs are shipped for Mac Catalyst (in both its idioms), Fluent UI React v9, Ionic (in its iOS and Material modes), Chakra UI v3, Mantine and Flutter (its Material and Cupertino widgets).
C21: A pack is shipped for AppKit on macOS before Liquid Glass (macOS 13 to 15, drawn as macOS 14), with the controls SwiftUI has no name for, such as sortable table views, outline views, source lists and token fields.
AC16: One mockup's text renders in both looks of a framework that has two, chosen by the device form or by one modifier: Ionic as iOS and as Material, and Mac Catalyst in its iPad and its Mac idiom.
C22: A pack whose framework spans several platforms with different controls can name them, and is then presented once per platform wherever packs are listed, each time with that platform's controls, look and examples, while it stays one pack with one import.
C23: The SwiftUI pack is presented for macOS among the desktop packs, for iOS and iPadOS among the mobile packs, and for watchOS, visionOS and tvOS each as an entry of its own; each entry offers the components available on that platform, and macOS and watchOS have components of their own that the others lack.
AC17: A reader looking under Desktop, in the gallery, the Reference section or the User guide, finds SwiftUI for macOS there, and everything it shows is drawn as macOS draws it.
AC18: The watchOS entry of SwiftUI lists no component watchOS does not have, and lists the watch's own components first.
AC19: A mockup written before the pack named its platforms renders as it did, with the same import.
