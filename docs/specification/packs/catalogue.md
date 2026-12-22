---
title: Pack catalogue
spec_version: 0.2.0
status: draft
updated: 2026-11-24
page_id: PACK.2
---

# Pack catalogue

The packs mockitdown ships (R-PACK-008, ADR-13) and, for each, its element catalogue. The core
vocabulary (R-PACK-009) is available in every pack; framework packs add their native components
and restyle everything. The table lists the visible packs by id; hidden easter-egg
packs (R-PACK-008) are not listed. The element catalogues follow the order in which the packs were
added. The rendered
gallery of every element is in the [Reference](https://bbogovich.github.io/mockitdown/demos/reference/)
section of the published site (R-PACK-012).

<!-- packs-table -->
| Pack id | Imitates | Version followed | Default device · chrome | Selected by | Own elements |
|---|---|---|---|---|---|
| `amiga` | Commodore Amiga Workbench 1.3 (Kickstart 1.3, 1988), 4-colour high-resolution PAL screen | Workbench 1.3 | desktop · none | `pack="amiga"`, `import Amiga`, `import Workbench`, `import Intuition`, `import AmigaOS` | 22 |
| `android` | Jetpack Compose · Material 3 Expressive (baseline scheme) | Compose Material 3 1.4 · Android 16 | phone · android | `pack="android"`, `import Android`, `import JetpackCompose`, `import Compose`, `import Material3` | 134 |
| `angular-material` | Angular Material · Material 3 (azure theme) | Angular Material 20 | desktop · browser | `pack="angular-material"`, `import AngularMaterial`, `import Angular` | 93 |
| `antd` | Ant Design (antd) + ProComponents · React, default token theme | v5 | desktop · browser | `pack="antd"`, `import Antd`, `import AntDesign`, `import ProComponents` | 150 |
| `appkit-classic` | AppKit · macOS 13 to 15 | macOS 14 | desktop · macos | `pack="appkit-classic"`, `import AppKit`, `import Cocoa`, `import AppKitClassic` | 61 |
| `apple2-desktop` | Apple II DeskTop 1.1 (1986), Apple's release of MouseDesk by Version Soft, on the enhanced Apple IIe and the Apple IIc · double high resolution, 560 × 192 in black and white, ProDOS 8 | Apple II DeskTop 1.1 | desktop · none | `pack="apple2-desktop"`, `import AppleIIDeskTop`, `import MouseDesk`, `import A2Desktop` | 35 |
| `aqua` | Mac OS X Aqua, early era (10.0 Cheetah – 10.2 Jaguar, Cocoa / Carbon) | Mac OS X 10.2 | desktop · window | `pack="aqua"`, `import Aqua`, `import MacOSX`, `import Cheetah`, `import Jaguar` | 78 |
| `atlassian` | Atlassian Design System · Atlaskit, visual refresh (approximated) | visual refresh | desktop · browser | `pack="atlassian"`, `import Atlassian`, `import Atlaskit` | 46 |
| `avalonia` | Avalonia UI 12 · FluentTheme (cross-platform .NET desktop apps) | Avalonia 12.2 | desktop · windows | `pack="avalonia"`, `import Avalonia`, `import AvaloniaUI`, `import Avalonia.Controls`, `import Avalonia.Themes.Fluent` | 105 |
| `base` | Neutral wireframe (the portable core every pack extends) | 1 | desktop · none | `pack="base"`, `import Wireframe`, `import Mockitdown` | 134 |
| `beos` | BeOS R5 (2000): the Tracker, the Deskbar and the Interface Kit's controls, in 32-bit colour | BeOS R5 | desktop · none | `pack="beos"`, `import BeOS`, `import BeAPI`, `import InterfaceKit`, `import Tracker` | 27 |
| `blackberry` | BlackBerry OS 5.0 on the BlackBerry Bold 9700 (Research In Motion, 2009): the Home screen with its banner, dock and application grid, lists in the blue focus highlight, the BlackBerry menu and dialogs in the Precision theme on the 480 × 360 screen | BlackBerry OS 5.0 | phone · none | `pack="blackberry"`, `import BlackBerry`, `import BlackBerryOS`, `import RIM` | 22 |
| `bootstrap` | Bootstrap 5.3 (as used directly or through React-Bootstrap / ng-bootstrap), default theme | 5.3 | desktop · browser | `pack="bootstrap"`, `import Bootstrap`, `import ReactBootstrap` | 85 |
| `carbon` | IBM Carbon Design System v11 · @carbon/react, White theme (light) and g100 (dark); g10 / g90 zones via Theme | 11 | desktop · browser | `pack="carbon"`, `import Carbon`, `import CarbonReact` | 148 |
| `catalyst` | Mac Catalyst · UIKit on macOS 26 | macOS 26 | desktop · macos | `pack="catalyst"`, `import MacCatalyst`, `import Catalyst`, `import UIKit` | 31 |
| `cde` | Common Desktop Environment 1.4 on Solaris 8 · Motif 2.1 · dtwm | CDE 1.4 (Solaris 8, the Solaris default palette) | desktop · window | `pack="cde"`, `import CDE`, `import Motif`, `import Solaris` | 57 |
| `chakra` | Chakra UI v3 · React | 3 | desktop · browser | `pack="chakra"`, `import Chakra`, `import ChakraUI`, `import ChakraReact` | 92 |
| `fluent` | Fluent 2 · WinUI 3 (Windows 11 desktop apps) | Windows App SDK 1.8 | desktop · windows | `pack="fluent"`, `import WinUI`, `import FluentUI`, `import Fluent`, `import WindowsAppSDK`, `import Microsoft.UI.Xaml` | 140 |
| `fluent-web` | Fluent UI React v9 · Fluent 2 for the web | 9 | desktop · browser | `pack="fluent-web"`, `import FluentWeb`, `import FluentUIReact`, `import FluentReactComponents` | 93 |
| `flutter` | Flutter · Material 3 and Cupertino | Flutter 3.50 | phone · android | `pack="flutter"`, `import Flutter`, `import FlutterMaterial`, `import FlutterCupertino` | 79 |
| `gem` | Atari ST GEM Desktop, TOS 1.0–1.04 (1985–1989), medium resolution 640 × 200 in four colours / monochrome high resolution | TOS 1.04 | desktop · none | `pack="gem"`, `import GEM`, `import AtariST`, `import TOS`, `import GEMDesktop` | 20 |
| `geos` | GEOS 64 2.0 on the Commodore 64 (Berkeley Softworks, 1988), the deskTop on the 320 × 200 high-resolution screen | GEOS 64 2.0 | desktop · none | `pack="geos"`, `import GEOS`, `import GEOS64`, `import deskTop` | 22 |
| `globalview` | Xerox GlobalView 2.1 · the Star's ViewPoint desktop in colour on a PC: the message area across the top of the workspace, icons in colour, windows with their commands in the header and a resize box in each corner, property sheets and option sheets with choices drawn as buttons, documents read-only until Edit | GlobalView 2.1 | desktop · window | `pack="globalview"`, `import GlobalView`, `import ViewPoint` | 24 |
| `gsos` | Apple IIgs GS/OS System 6 Finder (super hi-res 640 mode, 1988–1993) | System 6.0.1 | desktop · window | `pack="gsos"`, `import GSOS`, `import AppleIIgs`, `import IIgs` | 59 |
| `gtk` | GTK 4 with libadwaita and the Adwaita stylesheet (GNOME 48/49) | GTK 4.18 · libadwaita 1.7/1.8 | desktop · gnome | `pack="gtk"`, `import Gtk`, `import Adwaita`, `import Libadwaita`, `import GNOME` | 132 |
| `ionic` | Ionic Framework 9 · iOS and Material modes | 9 | phone · ios | `pack="ionic"`, `import Ionic`, `import IonicReact`, `import IonicAngular`, `import IonicVue` | 64 |
| `irix` | SGI IRIX 6.5 (1998) with the IRIX Interactive Desktop, the Indigo Magic look: 4Dwm windows, the Toolchest, vector desktop icons and SGI's Motif | IRIX 6.5 | desktop · none | `pack="irix"`, `import IRIX`, `import IndigoMagic`, `import SGIMotif`, `import SGI` | 28 |
| `kde-plasma` | KDE Plasma 6 apps · Kirigami (KF6) and Qt Widgets · Breeze style, Breeze Light / Breeze Dark colours | Plasma 6.2 · KDE Frameworks 6 | desktop · kde | `pack="kde-plasma"`, `import KDE`, `import Plasma`, `import Breeze`, `import Kirigami`, `import KF6` | 149 |
| `lisa` | Apple Lisa Office System (Lisa 7/7), 1983 – 1985, 1-bit | Office System 3.1 | desktop · none | `pack="lisa"`, `import Lisa`, `import LisaOffice` | 39 |
| `mac-classic` | Classic Macintosh system software, System 1 – System 6 (1984 – 1991), 1-bit | System 6.0.8 | desktop · none | `pack="mac-classic"`, `import MacClassic`, `import System6`, `import Macintosh` | 49 |
| `macos9` | Mac OS 8 / 9 Platinum appearance (Appearance Manager, 1997–2001) | Mac OS 9.2 | desktop · window | `pack="macos9"`, `import MacOS9`, `import Platinum`, `import MacOS8` | 59 |
| `magic-cap` | General Magic's Magic Cap 1.0 (1994) on the Sony Magic Link and the Motorola Envoy: the Desk, the Hallway and Downtown, the name bar along the top and the control bar of tools along the bottom, on the 480 × 320 screen in four levels of grey | Magic Cap 1.0 | phone · none | `pack="magic-cap"`, `import MagicCap`, `import GeneralMagic` | 26 |
| `mantine` | Mantine 9 · React | 9 | desktop · browser | `pack="mantine"`, `import Mantine`, `import MantineCore`, `import MantineReact` | 124 |
| `ms-bob` | Microsoft Bob 1.0 (1995), Microsoft's social interface for Windows 3.1: the rooms of a house with an object for each program, a guide speaking in balloons, the letter writer, calendar, checkbook and address book, and the front door with its knocker, on the 640 × 480 screen in 256 colours | Microsoft Bob 1.0 | desktop · none | `pack="ms-bob"`, `import MicrosoftBob`, `import Bob` | 22 |
| `mui` | Material UI (MUI Core + MUI X) · React, default theme | v9 | desktop · browser | `pack="mui"`, `import MaterialUI`, `import MUI` | 116 |
| `news` | Sun NeWS 1.1 (1988), the Network extensible Window System, on a Sun-3's 1152 × 900 colour screen: the Lite toolkit's windows and pull-right menus | NeWS 1.1 | desktop · none | `pack="news"`, `import NeWS`, `import SunNeWS`, `import LiteToolkit` | 23 |
| `newton` | Newton OS 2.1 on the MessagePad 2000/2100 (Apple, 1997): the Notepad, the Extras drawer and the button bar on the 320 × 480 greyscale screen | Newton OS 2.1 | phone · none | `pack="newton"`, `import Newton`, `import NewtonOS`, `import NewtonScript` | 23 |
| `nextstep` | NeXTSTEP 3.x Application Kit · Workspace Manager on the MegaPixel display's four greys (1989–1995) | NeXTSTEP 3.3 | desktop · window | `pack="nextstep"`, `import NeXTSTEP`, `import AppKitNeXT` | 79 |
| `nls` | oN-Line System, SRI Augmentation Research Center — as shown at the Fall Joint Computer Conference, 9 December 1968 | NLS on the SDS 940, 1968 | desktop · none | `pack="nls"`, `import NLS`, `import OnLineSystem`, `import ARC` | 30 |
| `openstep` | OPENSTEP 4.2 for Mach · Application Kit and Workspace Manager on a colour display (1997) | OPENSTEP 4.2 | desktop · window | `pack="openstep"`, `import OpenStep` | 79 |
| `os2` | OS/2 Warp 4 · the Workplace Shell: the WarpCenter along the top, objects on the desktop, folders in icon, tree and details views, settings notebooks, the Presentation Manager controls | OS/2 Warp 4 | desktop · window | `pack="os2"`, `import OS2`, `import WorkplaceShell`, `import PresentationManager` | 32 |
| `palm` | Palm OS 3.5 on the Palm V (Palm Computing, 1999): the Launcher, forms under their title tabs and the Graffiti silkscreen on the 160 × 160 greyscale screen | Palm OS 3.5 | phone · none | `pack="palm"`, `import PalmOS`, `import Palm`, `import PalmPilot` | 24 |
| `perq` | Three Rivers (ICL) PERQ (1980): the PERQ Operating System, its command screen, DP, Pepper and the Font Editor, 1-bit | POS F.1 | desktop · none | `pack="perq"`, `import PERQ`, `import POS` | 32 |
| `prime` | PrimeVue 4 / PrimeNG 18+ / PrimeReact (styled mode) · Aura theme preset | PrimeVue 4 · @primeuix/themes Aura | desktop · browser | `pack="prime"`, `import PrimeVue`, `import PrimeNG`, `import PrimeReact`, `import Prime` | 123 |
| `primer` | GitHub Primer · Primer React components and Primer CSS, primitives light/dark default themes | Primer React 37 · Primer Primitives 10 | desktop · browser | `pack="primer"`, `import Primer`, `import PrimerReact`, `import GitHub` | 140 |
| `psion` | Psion Series 3a (Psion PLC, 1993), SIBO hardware and EPOC16: the System screen, the built-in applications with their status window, menus and dialogs on the 480 × 160 greyscale screen | Psion Series 3a | phone · none | `pack="psion"`, `import Psion`, `import SIBO`, `import EPOC16` | 24 |
| `qnx-photon` | QNX 6.2.1 · the Photon microGUI: pwm's windows, the shelf down the right edge, the taskbar with the Launch menu, the Pt widgets | QNX 6.2.1 | desktop · window | `pack="qnx-photon"`, `import Photon`, `import QNX`, `import PhotonMicroGUI` | 30 |
| `qt` | Qt 6 Widgets · Fusion style (cross-platform default palette) | Qt 6.8 | desktop · windows | `pack="qt"`, `import Qt`, `import QtWidgets`, `import Qt6`, `import PySide`, `import PyQt` | 76 |
| `riscos` | Acorn RISC OS 3.11 desktop (1992), the Wimp on the Archimedes in mode 20: 640 × 512 in sixteen colours | RISC OS 3.11 | desktop · none | `pack="riscos"`, `import RISCOS`, `import Acorn`, `import Archimedes`, `import Wimp` | 22 |
| `sapui5` | SAPUI5 / OpenUI5 · SAP Fiori Horizon theme (sap_horizon, sap_horizon_dark) | 1.136 | desktop · browser | `pack="sapui5"`, `import SAPUI5`, `import OpenUI5`, `import UI5`, `import Fiori`, `import sap.m`, `import sap.f`, `import sap.uxap`, `import sap.tnt` | 128 |
| `shadcn` | shadcn/ui · new-york style, neutral base (Radix primitives, Tailwind CSS v4) | shadcn 3 · Tailwind CSS 4 | desktop · browser | `pack="shadcn"`, `import Shadcn`, `import ShadcnUI`, `import Radix` | 154 |
| `sketch` | Hand-drawn wireframe sketch of the neutral core (paper and pencil, one highlighter) | 1 | desktop · browser | `pack="sketch"`, `import Sketch`, `import HandDrawn`, `import Napkin` | 8 |
| `slds` | Salesforce Lightning Design System 2 · Cosmos theme (approximated) | 2 | desktop · browser | `pack="slds"`, `import SLDS`, `import Lightning` | 50 |
| `swiftui` | SwiftUI · iOS 26, iPadOS 26, macOS 26 (Liquid Glass), watchOS 26, visionOS 26, tvOS 26 | iOS 26 SDK | phone · ios | `pack="swiftui"`, `import SwiftUI` | 126 |
| `tailwind` | Catalyst — the Tailwind Plus application UI kit (Headless UI + Tailwind CSS v4), zinc neutrals, plus Tailwind Plus marketing sections | Catalyst 2025 · Tailwind CSS 4.1 | desktop · browser | `pack="tailwind"`, `import Tailwind`, `import TailwindPlus`, `import TailwindCatalyst` | 107 |
| `visi-on` | VisiCorp Visi On (1983) for the IBM PC: the Applications Manager with Services and Archives, Word, Calc and Graph, 1-bit | Visi On 1.0 | desktop · none | `pack="visi-on"`, `import VisiOn`, `import VisiCorp`, `import ApplicationsManager` | 20 |
| `vista` | Windows Vista / Windows 7 · Aero Glass (common controls v6, Explorer, Task Dialog, UAC) | Windows Vista (2007) – Windows 7 (2009) | desktop · window | `pack="vista"`, `import WindowsVista`, `import Vista`, `import Aero`, `import Windows7` | 96 |
| `vuetify` | Vuetify 3 · Vue 3, default theme (Material Design 2 blueprint) | 3.x | desktop · browser | `pack="vuetify"`, `import Vuetify`, `import Vue` | 141 |
| `win1` | Microsoft Windows 1.01–1.04 (1985–87), tiled windows, EGA 16 colours, default colour scheme / CGA monochrome | Windows 1.03 | desktop · window | `pack="win1"`, `import Windows1`, `import Win1`, `import Windows101`, `import MSDOSExecutive1` | 53 |
| `win2` | Microsoft Windows 2.0 / 2.1 (1987–88), EGA/VGA 16 colours, default colour scheme | Windows 2.11 | desktop · window | `pack="win2"`, `import Windows2`, `import Win2`, `import MSDOSExecutive` | 46 |
| `win31` | Windows 3.1 / Windows for Workgroups 3.11 (Win16, Windows Default colour scheme) | 3.11 | desktop · win31 | `pack="win31"`, `import Windows31`, `import Win31`, `import Win16` | 92 |
| `win95` | Windows 95 · Win32 shell and common controls (Windows Standard colour scheme) | Windows 95 (1995) | desktop · window | `pack="win95"`, `import Windows95`, `import Win95`, `import Win32` | 74 |
| `wince` | Pocket PC 2002 on Windows CE 3.0 (Microsoft, 2001): the Today screen, the Start menu, the navigation and command bars and the input panel on the 240 × 320 colour screen | Pocket PC 2002 | phone · none | `pack="wince"`, `import WindowsCE`, `import PocketPC`, `import WinCE`, `import WindowsMobile` | 26 |
| `winxp` | Windows XP · Luna Blue visual style (Win32 common controls v6, shell) | Windows XP (2001) | desktop · window | `pack="winxp"`, `import WindowsXP`, `import WinXP`, `import Luna` | 89 |
| `xerox-alto` | Xerox Alto (1973): the Executive, Neptune, Bravo and Smalltalk-76, 1-bit | Alto, Executive/11 | desktop · none | `pack="xerox-alto"`, `import XeroxAlto`, `import Alto`, `import Bravo`, `import Neptune` | 24 |
| `xerox-star` | Xerox 8010 Information System “Star” (1981), 1-bit bitmapped display | ViewPoint precursor, Star 1981 | desktop · window | `pack="xerox-star"`, `import XeroxStar`, `import Star8010`, `import Xerox` | 27 |
<!-- end packs-table -->

!!! note "Generated catalogue"
    The table and the element catalogues are generated from each pack's `pack.json` by
    `tools/gen_catalogue.py` on `main`; the authoritative list at any time is `mockitdown packs`. The element
    catalogue of each pack below is **generated** from the pack data with
    `mockitdown elements <pack> --markdown --own` (R-CLI-006) and must not be edited by hand; each
    lists only the pack's own elements — the core vocabulary of `base` is available in every pack.

## base — Wireframe

The core vocabulary every pack inherits. Its elements are listed in R-PACK-009 and their roles in
the [Role catalogue](../rendering/roles.md).

<!-- catalogue: base — generate with `mockitdown elements base --markdown` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | accordion | title |  |  |
| `Alert` | dialog | title | variant: "alert" |  |
| `AppBar` | appbar | title |  |  |
| `AsyncImage` | image | url |  |  |
| `Avatar` | avatar | name |  |  |
| `Badge` | badge | text |  |  |
| `Banner` | alert | title |  |  |
| `Breadcrumb` | breadcrumb | items |  |  |
| `Button` | button | label |  | Button("Save", systemImage:) · .buttonStyle(…) |
| `Calendar` | calendar |  |  |  |
| `Capsule` | shape |  | shape: "capsule" |  |
| `Card` | card | title |  |  |
| `Chart` | chart |  |  | kind: .bar/.line/.area/.pie/.donut, values: [..], labels: [..] |
| `Checkbox` | checkbox | label |  |  |
| `Chip` | chip | label |  |  |
| `Circle` | shape |  | shape: "circle" |  |
| `Color` | color | color |  |  |
| `ControlGroup` | toolbar |  | variant: "group" |  |
| `DatePicker` | datepicker | label |  | selection: "2026-11-23"; .datePickerStyle(.graphical) |
| `Dialog` | dialog | title |  |  |
| `DisclosureGroup` | accordion | title |  |  |
| `Divider` | divider |  |  |  |
| `Dropzone` | dropzone | label |  |  |
| `Ellipse` | shape |  | shape: "ellipse" |  |
| `FloatingActionButton` | fab | icon |  |  |
| `Form` | form |  |  |  |
| `Gauge` | progress | value | variant: "gauge" |  |
| `Grid` | grid |  |  | Grid of GridRow children, or columns: n |
| `GridRow` | gridrow |  |  |  |
| `Group` | group |  |  |  |
| `GroupBox` | card | title |  |  |
| `HStack` | hstack |  |  | Horizontal stack. spacing:, alignment: .top/.center/.bottom |
| `Icon` | icon | name |  |  |
| `IconButton` | button | icon | iconOnly: true |  |
| `Image` | image | name |  | Image("path.png") or Image(systemName: "star") |
| `Label` | label | title |  | Label("Inbox", systemImage: "tray") |
| `LabeledContent` | labeled | label, value |  |  |
| `LazyHGrid` | grid |  |  |  |
| `LazyHStack` | hstack |  |  |  |
| `LazyVGrid` | grid |  |  | columns: [GridItem(.flexible()), …] or a count |
| `LazyVStack` | vstack |  |  |  |
| `Link` | link | label, destination |  |  |
| `List` | list |  |  | .listStyle(.insetGrouped/.plain/.sidebar/…) |
| `ListItem` | listitem | title |  |  |
| `Menu` | menu | label |  |  |
| `MenuItem` | menuitem | label |  |  |
| `NavItem` | navitem | label |  |  |
| `NavigationLink` | listitem | title | chevron: true |  |
| `NavigationSplitView` | split |  |  | { sidebar } content: { … } detail: { … } |
| `NavigationStack` | navstack |  |  | Content's .navigationTitle / .toolbar form the bar |
| `NavigationView` | navstack |  |  |  |
| `Pagination` | pagination |  |  |  |
| `Picker` | select | label |  | Picker("Size", selection: "M") { Text("S") … } |
| `Placeholder` | placeholder | label |  | A labelled box for maps, charts, media |
| `ProgressView` | progress | label |  | value: 0…1 (or total:); none = indeterminate |
| `RadioButton` | radio | label |  |  |
| `RadioGroup` | radiogroup | label |  |  |
| `Rating` | rating | value |  |  |
| `Rectangle` | shape |  | shape: "rectangle" |  |
| `RoundedRectangle` | shape |  | shape: "rounded" |  |
| `Row` | listitem | title |  | title, subtitle:, detail:, systemImage:, chevron: |
| `ScrollView` | scroll | axes |  |  |
| `SearchField` | textfield | placeholder | kind: "search" |  |
| `Section` | section | title |  | Section("Header") { … } footer: { … } |
| `SecureField` | textfield | placeholder | kind: "password" |  |
| `SegmentedControl` | segmented | items |  |  |
| `Sheet` | dialog | title | variant: "sheet" |  |
| `Sidebar` | sidebar | title |  |  |
| `Slider` | slider |  |  | Slider(value: 0.4) or Slider(value: 30, in: 0...100) |
| `Spacer` | spacer |  |  |  |
| `Stepper` | stepper | label |  |  |
| `Steps` | steps | steps |  |  |
| `Tab` | tab | label |  | Tab("Home", systemImage: "house") { … } |
| `TabView` | tabs |  | placement: "bottom" | Children with .tabItem { Label } or Tab(…) |
| `Table` | table |  |  | columns: ["Name", …], rows: [[…], …] or TableRow children |
| `TableColumn` | tablecolumn | title |  |  |
| `TableRow` | tablerow |  |  |  |
| `Tabs` | tabs | items | placement: "top" |  |
| `Tag` | chip | label |  |  |
| `Text` | text | content |  | Text with **bold**, *italic*, `code` Markdown |
| `TextEditor` | textfield | text | kind: "multiline" |  |
| `TextField` | textfield | placeholder |  | TextField("Placeholder", text: "value") |
| `Toast` | toast | message |  |  |
| `Toggle` | toggle | label |  | Toggle("Wi-Fi", isOn: true) |
| `Toolbar` | toolbar |  |  |  |
| `ToolbarItem` | toolbaritem |  |  | ToolbarItem(placement: .topBarTrailing) { … } |
| `ToolbarItemGroup` | toolbaritem |  |  |  |
| `Tooltip` | tooltip | text |  |  |
| `VStack` | vstack |  |  | Vertical stack. spacing:, alignment: .leading/.center/.trailing |
| `ZStack` | zstack |  |  | Overlapping layers. alignment: |

<!-- end catalogue: base -->

## sketch — Wireframe sketch (hand-drawn)

<!-- catalogue: sketch — generate with `mockitdown elements sketch --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Annotation` | stickynote | text | variant: "left" | Handwritten margin note in the highlighter colour with an arrow: Annotation("tap to edit", variant: .up); place with .position(x:y:) |
| `Arrow` | divider | label | variant: "right" | A pencil arrow between screens or boxes in a flow, optional label: Arrow("tap"), Arrow(variant: .down) |
| `CrossedImage` | placeholder | label |  | A box with a big pencil X for an image still to come: CrossedImage("hero shot", height: 180) |
| `Highlight` | text | content |  | Text swiped with the highlighter marker: Highlight("Free for 30 days") |
| `Lorem` | text | content | content: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore." | Filler copy in the handwriting font: Lorem() or Lorem("short custom filler") |
| `Note` | stickynote | text |  | A taped paper note (slightly rotated): Note("ask legal", title: "TODO", author: "BB", rotation: 2) |
| `Scribble` | skeleton |  | lines: 3 | Squiggle lines standing in for body text: Scribble(lines: 4) · avatar:, image: add a crossed box |
| `Squiggle` | skeleton |  | lines: 1 | One squiggle line (a heading or label still to be written) |

<!-- end catalogue: sketch -->

## fluent — Fluent 2 · WinUI 3

<!-- catalogue: fluent — generate with `mockitdown elements fluent --markdown` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AddressBar` | hstack |  |  | An address field: File Explorer's breadcrumbs, Microsoft Edge's address: AddressBar { Image(systemName: "explorer.home") BreadcrumbBar(["Home"]) } |
| `AnimatedVisualPlayer` | placeholder | label | icon: "sparkles" | AnimatedVisualPlayer: plays an animation such as a Lottie file; drawn as a placeholder |
| `AppBarButton` | button | label | variant: "appBar" | AppBarButton("Share", icon: "Share") inside a CommandBar |
| `AppBarElementContainer` | group |  |  | AppBarElementContainer: puts any element (a ComboBox, a search box) among a CommandBar's commands |
| `AppBarSeparator` | divider |  |  | AppBarSeparator: a vertical line between groups of commands in a CommandBar |
| `AppBarToggleButton` | button | label | variant: "appBar" | selected: true = IsChecked |
| `AppCategory` | card | title |  | A category of All in category view, four app icons over its name: AppCategory("Productivity") { Image(systemName: "word") … } |
| `AppRail` | vstack |  |  | Outlook's app bar down the left edge: AppRailItem… |
| `AppRailItem` | button | label |  | An app of Outlook's app bar, its colour icon over its name; .selected() |
| `AutoSuggestBox` | textfield | placeholder | kind: "search" | AutoSuggestBox("Search", text:) — query icon on the right |
| `BitmapIcon` | icon | name |  | BitmapIcon: an icon from a bitmap, tinted with the foreground colour |
| `Border` | vstack |  | alignment: "leading" | A container; style it with .padding / .background / .cornerRadius / .border |
| `BreadcrumbBar` | breadcrumb | items |  | BreadcrumbBar(["System", "Display"]) · .variant(.title) for a page title |
| `Button` | button | label | variant: "standard" | Button("Save", icon:) · .buttonStyle(.accent / .subtle) |
| `CalendarDatePicker` | datepicker | header |  | CalendarDatePicker("Start", date:, placeholder: "Pick a date") |
| `CalendarView` | calendar |  |  | CalendarView(selection: "2026-11-23", showToday: true) |
| `Canvas` | zstack |  |  | Overlapping layers |
| `CheckBox` | checkbox | label |  | CheckBox("Remember me", checked: true / .indeterminate) |
| `Clock` | listitem | title |  | The time over the date at the taskbar's right: Clock("3:05 PM", subtitle: "11/29/2026") |
| `ColorPicker` | placeholder | label | icon: "palette" | ColorPicker: a colour spectrum with sliders and input fields; drawn as a labelled placeholder |
| `ComboBox` | select | header |  | ComboBox("Size", items: ["S", "M"], selection: "M", placeholder:, open: true) |
| `ComboBoxItem` | text | content |  | ComboBoxItem: an item in a ComboBox's list |
| `CommandBar` | toolbar |  | placement: "right" | CommandBar { AppBarButton… } · .defaultLabelPosition(.bottom / .right / .collapsed); AppBarButton(icon: "More") for the overflow button |
| `CommandBarFlyout` | menu | label |  | CommandBarFlyout: a flyout of primary commands in a row with a menu of secondary commands below |
| `ContentDialog` | dialog | title |  | ContentDialog("Save?", buttons: ["Save", "Don't save", "Cancel"], primary: "Save") { content } |
| `DataGrid` | table |  |  | Community Toolkit DataGrid(columns: [...], rows: [[...]]) |
| `DataGridTemplateColumn` | tablecolumn | title |  | DataGridTemplateColumn (Windows Community Toolkit DataGrid): a column whose cells use a template |
| `DataGridTextColumn` | tablecolumn | title |  | DataGridTextColumn (Windows Community Toolkit DataGrid): a column of text cells, its header the title |
| `DatePicker` | datepicker | header | format: "long", variant: "fields" | DatePicker("Birthday", date: "2026-11-23") |
| `Desktop` | canvas |  |  | The Windows 11 desktop with the Bloom wallpaper drawn in the stylesheet (never the picture); place windows, icons and the Start menu with .position(x:y:) |
| `DesktopIcon` | label | title |  | DesktopIcon("Recycle Bin", systemImage: "recycle.bin") — a 32 px icon over a white label; .selected() |
| `DockPanel` | vstack |  | alignment: "stretch" | DockPanel (Windows Community Toolkit): children docked to the panel's edges; children stack vertically |
| `DropDownButton` | button | label | dropdown: true, variant: "standard" | Button with a chevron that opens a flyout |
| `Expander` | accordion | header |  | Expander("Header", isExpanded: true) { content } |
| `FlipView` | placeholder | label | icon: "photo" | FlipView: one item at a time with arrows to flip to the next; drawn as a placeholder |
| `Flyout` | card | title | variant: "flyout" | A light-dismiss surface; place it with .overlay(alignment:) |
| `FolderTile` | listitem | title |  | A folder or drive tile of File Explorer: FolderTile("Desktop", subtitle: "Stored locally", systemImage: "user.desktop"); a drive's capacity bar as its child |
| `FontIcon` | icon | name |  | FontIcon("Mail") — Fluent / Segoe Fluent Icons name |
| `Frame` | group |  |  | Navigation host — renders its content |
| `Grid` | grid |  |  | Grid(columns: 3) { … } — column count, or GridRow children |
| `GridView` | grid |  | columns: 4 | GridView(columns: 4) { GridViewItem… } |
| `GridViewItem` | vstack |  | alignment: "stretch" | GridViewItem: an item of a GridView, its content in a tile |
| `GroupHeader` | text | content |  | A section heading of File Explorer's views: GroupHeader("Quick access") |
| `HeaderedContentControl` | section | header |  | Header text above content |
| `Hyperlink` | link | label, destination |  | Hyperlink: a link inline in a text block: Hyperlink("Privacy statement", destination:) |
| `HyperlinkButton` | button | label | variant: "hyperlink" | Link-styled button |
| `ImageIcon` | icon | name |  | ImageIcon: an icon from an image file, used where an IconElement is expected |
| `InfoBadge` | badge | value | variant: "attention" | InfoBadge(5) or InfoBadge() dot; .variant(.critical) |
| `InfoBar` | alert | title | isClosable: true, severity: "informational" | InfoBar("Title", message:, severity: .informational/.success/.warning/.error) { … } actions: { Button } |
| `ItemsRepeater` | vstack |  | alignment: "stretch" | ItemsRepeater: repeats an item template with a layout and no chrome of its own; children stack vertically |
| `ItemsView` | grid |  | columns: 3 | ItemsView: shows a collection with a layout (a stack, a grid, LinedFlowLayout) and selection; drawn as a 3-column grid |
| `ListView` | list |  |  | ListView { ListViewItem… } — selection with .selected() |
| `ListViewHeaderItem` | text | content |  | ListViewHeaderItem: the header of a group of items in a grouped ListView |
| `ListViewItem` | listitem | title |  | ListViewItem("Title", subtitle:, detail:, icon:, avatar:) |
| `MapControl` | placeholder | label | icon: "map" | MapControl: an interactive map (Windows App SDK 1.5, Azure Maps); drawn as a placeholder |
| `MediaPlayerElement` | placeholder | label | icon: "play" | MediaPlayerElement: plays audio and video with transport controls; drawn as a placeholder |
| `MenuBar` | toolbar |  | variant: "menubar" | MenuBar { MenuBarItem("File") { … } } |
| `MenuBarItem` | menu | label | caret: false, variant: "menubar" | MenuBarItem("Edit", open: true) { MenuFlyoutItem… } |
| `MenuFlyout` | menu | label |  | MenuFlyout { MenuFlyoutItem… } — open popup; with a label it is a button (open: true) |
| `MenuFlyoutItem` | menuitem | label |  | MenuFlyoutItem("Copy", icon: "Copy", shortcut: "Ctrl+C") |
| `MenuFlyoutSeparator` | divider |  |  | MenuFlyoutSeparator: a line between groups of items in a MenuFlyout |
| `MenuFlyoutSubItem` | menuitem | label |  | Item with a submenu chevron (children) |
| `NavigationView` | split |  | variant: "left" | NavigationView { pane items } content: { page } · .paneDisplayMode(.leftCompact / .top) |
| `NavigationViewItem` | navitem | label |  | NavigationViewItem("Home", icon: "Home", badge: 3) · .selected() |
| `NavigationViewItemHeader` | text | content |  | NavigationViewItemHeader: a heading among a NavigationView's menu items |
| `NavigationViewItemSeparator` | divider |  |  | NavigationViewItemSeparator: a line between groups of a NavigationView's menu items |
| `NewTabButton` | button | label | systemImage: "plus" | The + after the title-bar tabs |
| `NotificationArea` | hstack |  |  | The tray at the taskbar's right: TrayIcon… Clock |
| `NumberBox` | textfield | header | kind: "number", trailingIcon: "chevron.up.down" | NumberBox("Quantity", text: "3") · .spinButtonPlacementMode(.inline / .compact) |
| `PasswordBox` | textfield | header | kind: "password", reveal: true | PasswordBox("Password", text: "secret") |
| `PathIcon` | icon | name |  | PathIcon: an icon drawn from vector path data |
| `PersonPicture` | avatar | name |  | PersonPicture("Ana Diaz", image:, initials:, badge:, size: .small/.large) |
| `PinnedApp` | label | title |  | A pinned app, its icon over its name: PinnedApp("Edge", systemImage: "edge") |
| `PipsPager` | pagination |  | variant: "pips" | PipsPager(count: 5, page: 2) |
| `Pivot` | tabs |  | placement: "top", variant: "pivot" | Pivot { PivotItem("All") { … } } |
| `PivotItem` | tab | label |  | PivotItem: a page of a Pivot, its header in the Pivot's header row |
| `PowerButton` | button | label | systemImage: "power" | Power at the Start menu's foot |
| `ProgressBar` | progress | label |  | ProgressBar(value: 0.6) — no value = indeterminate; .state(.paused / .error) |
| `ProgressRing` | progress | label | variant: "ring" | ProgressRing() indeterminate, or value: 0.7 |
| `RadioButton` | radio | label |  | RadioButton("Small", checked: true) |
| `RadioButtons` | radiogroup | label |  | RadioButtons("Theme", items: ["Light", "Dark"], selection: "Dark") |
| `RadioMenuFlyoutItem` | menuitem | label | checked: false | checked: true |
| `RangeSelector` | slider | label |  | Community Toolkit: value: [20, 80] |
| `RatingControl` | rating | value |  | RatingControl(3.5, max: 5, label:) |
| `RecommendedItem` | listitem | title |  | A recommended file or app: RecommendedItem("Budget 2027.xlsx", subtitle: "Yesterday at 6:40 PM", systemImage: "excel.file") |
| `RelativePanel` | zstack |  |  | RelativePanel: places children relative to the panel and to each other; drawn as overlapping layers |
| `RepeatButton` | button | label | variant: "standard" | RepeatButton: a button that raises Click again and again while it is held down |
| `RichEditBox` | textfield | header | kind: "multiline" | Multi-line rich text editor (rows:) |
| `RichTextBlock` | text | content |  | RichTextBlock: read-only formatted text in paragraphs |
| `ScrollView` | scroll | axes |  | WinUI 1.5 ScrollView (static) |
| `ScrollViewer` | scroll | axes |  | Scrolling region (static) |
| `Segmented` | segmented | items |  | Community Toolkit Segmented(items:, selection:) |
| `SelectorBar` | tabs |  | placement: "top", variant: "selector" | SelectorBar { SelectorBarItem("Recent") … } |
| `SelectorBarItem` | tab | label |  | SelectorBarItem: an item of a SelectorBar, which switches between a few views |
| `SettingsCard` | listitem | title |  | SettingsCard("Header", description:, icon:, chevron:) { control } — Community Toolkit |
| `SettingsExpander` | accordion | header |  | SettingsExpander("Header", description:, icon:, expanded:) { SettingsCard… } trailing: { control } |
| `Slider` | slider | label |  | Slider("Volume", value: 40, in: 0...100, ticks: 10) |
| `SplitButton` | button | label | split: true, variant: "standard" | Primary part + chevron part |
| `SplitView` | split |  |  | SplitView { pane } content: { … } |
| `StackPanel` | vstack |  | alignment: "stretch" | StackPanel(spacing: 8, orientation: .horizontal) { … } — children stretch across, controls keep their width (alignment: .leading to opt out) |
| `StartButton` | button | label | label: "Start", systemImage: "start" | Start with the Windows 11 logo (ADR-16.D1); .selected() while the Start menu is open |
| `StartMenu` | card |  |  | The Start menu: StartMenu { StartSearch() StartSection("Pinned") { PinnedApp… } StartSection("Recommended") { RecommendedItem… } StartMenuFooter { UserButton PowerButton } } |
| `StartMenuFooter` | hstack |  |  | The Start menu's foot: UserButton, Spacer(), PowerButton() |
| `StartSearch` | textfield | placeholder | kind: "search", placeholder: "Search for apps, settings, and documents" | The Start menu's search box |
| `StartSection` | card | title |  | A section of the Start menu, its title above its apps or files |
| `StatusBar` | hstack |  |  | A window's status line: StatusBar { TextBlock("6 items") } |
| `SymbolIcon` | icon | name |  | SymbolIcon("Accept") — Symbol enum name |
| `TabView` | tabs |  | placement: "top", variant: "document" | TabView(selection:) { TabViewItem("Doc.txt", icon:) { … } } — tabs with close buttons and “+” |
| `TabViewItem` | tab | label |  | TabViewItem: a tab of a TabView, with its header, icon and close button |
| `Taskbar` | hstack |  |  | The 48 px taskbar: WidgetsButton at the left, TaskbarApps centred, NotificationArea at the right |
| `TaskbarApps` | hstack |  |  | The centred group: StartButton, TaskbarSearch, TaskbarPin… TaskbarButton… |
| `TaskbarButton` | button | label |  | A running app's taskbar button, its icon over the indicator; the label is the window's title; .selected() for the active window (the longer accent indicator) |
| `TaskbarPin` | button | label |  | A pinned app with no window open: its icon only |
| `TaskbarSearch` | textfield | placeholder | kind: "search", placeholder: "Search" | The taskbar's search box |
| `TeachingTip` | tooltip | title | placement: "bottom" | TeachingTip("Title", subtitle:, placement: .bottom/.top/.bottomLeft/.bottomRight/.topLeft/.topRight) { target } actions: { Button } |
| `TextBlock` | text | content |  | TextBlock("Hi", style: .titleTextBlockStyle) — Caption, Body, BodyStrong, BodyLarge, Subtitle, Title, TitleLarge, Display |
| `TextBox` | textfield | header |  | TextBox("Name", text:, placeholder:, description:) · .state(.focused) |
| `TimePicker` | datepicker | header | kind: "time", variant: "fields" | TimePicker("Alarm", value: "7:30 AM") |
| `TitleBar` | appbar | title |  | TitleBar("App", subtitle:, logo: "icon", back: true, menu: true) content: { AutoSuggestBox } { right header } |
| `ToggleButton` | button | label | variant: "standard" | ToggleButton("Bold", selected: true) — selected is IsChecked |
| `ToggleMenuFlyoutItem` | menuitem | label | checked: false | checked: true |
| `ToggleSplitButton` | button | label | split: true, variant: "standard" | SplitButton whose primary part toggles (selected:) |
| `ToggleSwitch` | toggle | label | offText: "Off", onText: "On" | ToggleSwitch("Wi-Fi", isOn: true, onText:, offText:) — label is the Header |
| `TokenizingTextBox` | textfield | header |  | TokenizingTextBox (Windows Community Toolkit): a text box that turns each entry into a token: TokenizingTextBox(header:) |
| `ToolTip` | tooltip | text |  | ToolTip("Hint") { target } |
| `TrayIcon` | icon | name |  | A tray icon: TrayIcon("wifi") |
| `TreeView` | list |  | variant: "tree" | TreeView { TreeViewItem("Docs", icon:, expanded: true) { … } } |
| `TreeViewItem` | navitem | label |  | TreeViewItem: an item of a TreeView, expandable when it has children |
| `TreeViewNode` | navitem | label |  | TreeViewNode: a node of a TreeView's content, drawn as its item |
| `TwoPaneView` | split |  |  | TwoPaneView { pane1 } content: { pane2 } |
| `UniformGrid` | grid |  |  | Community Toolkit UniformGrid(columns: n) |
| `UserButton` | button | label |  | The account at the Start menu's foot: UserButton("Nathan Lee", systemImage: "user.picture") |
| `Viewbox` | zstack |  |  | Viewbox: scales its single child to fill the space it is given |
| `WebView2` | placeholder | label | icon: "globe" | WebView2: web content shown by Microsoft Edge (Chromium); drawn as a placeholder |
| `WidgetsButton` | listitem | title |  | The weather at the taskbar's left: WidgetsButton("72°F", subtitle: "Sunny", systemImage: "weather") |
| `Window` | card | title |  | A Windows 11 window drawn inside a Desktop, Mica with an 8 px corner and the minimize, maximize and close buttons: Window("Notepad", systemImage: "windows.notepad") { … } · .variant(.inactive); a window whose first child is WindowTabs holds the tabs in its title bar; .snapped() for a window in a snap layout, without the round corners |
| `WindowTab` | button | label |  | A title-bar tab with its icon and close button; .selected() for the current one |
| `WindowTabs` | hstack |  |  | The tabs in a window's title bar (File Explorer, Microsoft Edge): WindowTabs { WindowTab("Home", systemImage: "explorer.home").selected() NewTabButton() } |
| `WindowsLogo` | icon | name | name: "windowsLogo", variant: "logo" | The Windows 11 logo (ADR-16.D1): four squares in the logo's blues, masked from SVG in the pack stylesheet |
| `WrapPanel` | hstack |  | wrap: true | Community Toolkit WrapPanel |

<!-- end catalogue: fluent -->

## gtk — GTK 4 (libadwaita)

<!-- catalogue: gtk — generate with `mockitdown elements gtk --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AboutDialog` | dialog | title | variant: "about" | AboutDialog(applicationName:, developerName:, applicationIcon:) { rows } |
| `ActionBar` | toolbar |  | variant: "actionbar" | ActionBar { start … Spacer() … end } — bottom bar |
| `ActionRow` | listitem | title |  | ActionRow("Title", subtitle:, icon:, chevron: true) { suffix widgets } |
| `ActivitiesButton` | button | label | label: "Activities", variant: "activities" | The workspace dots at the left of the TopBar, the current workspace's as a pill; .selected() in the overview |
| `AlertDialog` | dialog | title | variant: "alert" | AlertDialog("Delete Notes?", body:, responses: ["Cancel", "Delete"], defaultResponse: "Delete", destructive: "Delete") |
| `ApplicationWindow` | vstack |  | alignment: "stretch", spacing: 0 | Adw.ApplicationWindow — the window content; put a ToolbarView or a split view inside |
| `Avatar` | avatar | name |  | Avatar("Ana Lima", size: .large, image:) — Adwaita gradient colours |
| `Banner` | alert | title | showIcon: false | Banner("Title", actions: { Button("Restart") }) — the strip under a HeaderBar |
| `Bin` | group |  |  | A single-child container |
| `BottomSheet` | dialog | title | variant: "sheet" | Adw.BottomSheet (1.6) |
| `Box` | vstack |  | alignment: "stretch" | Box(orientation: .horizontal, spacing: 6) { … } · .variant(.linked) joins buttons |
| `BoxedList` | list |  | variant: "boxedList" | ListBox styled .boxed-list — rows in a rounded card |
| `BreakpointBin` | group |  |  | Adw.BreakpointBin: a container whose child's layout changes at its size breakpoints; draws its child |
| `Button` | button | label |  | Button("Save", icon:) · .variant(.suggested / .destructive / .flat / .pill / .circular / .osd) |
| `ButtonRow` | listitem | title |  | ButtonRow("Add Account", icon:) · .variant(.suggested / .destructive) — 1.6 |
| `Calendar` | calendar |  |  | Calendar(selection: "2026-11-24", marked: […]) |
| `Carousel` | scroll |  | axes: "horizontal" | Carousel { pages } — horizontal pages |
| `CarouselIndicatorDots` | pagination |  | variant: "dots" | CarouselIndicatorDots(pages: 4, position: 2) |
| `CarouselIndicatorLines` | pagination |  | variant: "lines" | Adw.CarouselIndicatorLines: a line per page of a Carousel, the current one bright: (pages: 4, position: 2) |
| `CenterBox` | hstack |  |  | start / center / end widgets in a row |
| `CheckButton` | checkbox | label |  | CheckButton("Label", active: true) |
| `Clamp` | vstack |  | alignment: "stretch" | Clamp { … } — limits its child to 600 px (maximumSize:) and centres it |
| `ClampScrollable` | vstack |  | alignment: "stretch" | Adw.ClampScrollable: an Adw.Clamp for a scrolling list, keeping its child to a readable width |
| `ColorDialogButton` | swatches |  |  | colors: [..], selection: |
| `ColumnView` | table |  |  | ColumnView(columns: ["Name", "Size"], rows: [[…]]) — Gtk.ColumnView data table |
| `ColumnViewColumn` | tablecolumn | title |  | Gtk.ColumnViewColumn: a column of a ColumnView, its title in the header |
| `ComboRow` | listitem | title | chevron: true | ComboRow("Title", subtitle:, selected: "Current value") |
| `Dash` | hstack |  |  | The dash at the bottom of the overview: Dash { DashItem…; ShowAppsButton() } |
| `DashItem` | button | label | variant: "pinned" | An application in the Dash, its icon alone: DashItem("Files", icon: "gnome.files") · .variant(.running) adds the dot |
| `Dialog` | dialog | title |  | Adw.Dialog("Title") { ToolbarView … } |
| `DropDown` | select | label |  | DropDown(model: ["A", "B"], selected: "A", open:) |
| `EditableLabel` | textfield | text |  | Gtk.EditableLabel: a label that becomes an entry when clicked to edit it |
| `EditorText` | text | content |  | The text of Text Editor in the monospace font, its line breaks kept, the cursor at its end |
| `Entry` | textfield | placeholder |  | Entry("Placeholder", text:, icon:) · .state(.focused / .error) |
| `EntryRow` | textfield | title |  | EntryRow("Title", text:) — the title floats above the text |
| `ExpanderRow` | accordion | title |  | ExpanderRow("Title", subtitle:, expanded: true) { nested rows } |
| `FlowBox` | grid |  | columns: 4 | FlowBox(columns: 5) { FlowBoxChild … } |
| `FlowBoxChild` | vstack |  |  | Gtk.FlowBoxChild: one child of a FlowBox, which flows its children into rows |
| `FolderGrid` | grid |  | columns: 4 | The icon view of Files: FolderGrid(columns: 4) { FolderIcon… } |
| `FolderIcon` | label | title | icon: "gnome.folder" | A folder of Files, its icon over its name: FolderIcon("Music", icon: "gnome.folder.music") |
| `FontDialogButton` | button | label | variant: "font" | Gtk.FontDialogButton: a button showing the chosen font that opens the font chooser |
| `Frame` | card | title |  | Gtk.Frame — a bordered box |
| `GnomeLogo` | icon |  | name: "gnome.logo" | The GNOME foot, drawn in the pack's own files; also Image(systemName: "gnome"). Today's GNOME Shell shows it on neither the desktop nor the overview |
| `GridView` | grid |  | columns: 5 | GridView(columns: 6) { … } — Nautilus-style icon grid |
| `HeaderBar` | appbar | title | kind: "window" | HeaderBar("Title", subtitle:, start: { … }, titleWidget: { ViewSwitcher }) { end widgets } — draws the window close button; showEndTitleButtons: false for inner panes |
| `InlineViewSwitcher` | segmented | items |  | Adw.InlineViewSwitcher (1.7) — items:, selection: |
| `Label` | text | content |  | Label("Text", style: .title1 / .title2 / .title3 / .title4 / .heading / .caption / .captionHeading / .largeTitle) · .class("dim-label") |
| `LevelBar` | progress | label | variant: "levelbar" | LevelBar(value: 0.7) · .color(.warning / .error / .success) for the low/high offsets |
| `LinkButton` | link | label, destination |  | LinkButton("Website", uri:) |
| `ListBox` | list |  |  | ListBox { rows } · .variant(.boxedList / .navigationSidebar / .richList) |
| `ListBoxRow` | listitem | title |  | Gtk.ListBoxRow: a row of a ListBox: ListBoxRow("Title") { … } |
| `ListView` | list |  |  | Gtk.ListView: a scrolling list of rows from a model · .variant(.richList / .navigationSidebar / .plain) |
| `LocationBar` | label | title | icon: "gnome.symbol.home" | The location in the header bar of Files 48, with its menu's three dots: LocationBar("Home") |
| `MenuButton` | menu | label |  | MenuButton(icon: "open-menu", open: true) { MenuItem … } |
| `MenuItem` | menuitem | label |  | MenuItem("Preferences", shortcut: "Ctrl+,", checked:) |
| `MessageDialog` | dialog | title | variant: "alert" | Adw.MessageDialog (deprecated since libadwaita 1.6 for AlertDialog): heading:, body:, responses: [..], defaultResponse: |
| `MiniCalendar` | calendar |  |  | The month in the sidebar of GNOME Calendar: MiniCalendar(selection: "2026-11-23", firstWeekday: 1) |
| `MonthDay` | card | title |  | A day of a MonthView with its MonthEvent…: MonthDay("23").variant(.today) |
| `MonthEvent` | listitem | title, detail | variant: "blue" | An event in its calendar's colour: MonthEvent("Design review", "14:20").variant(.green) |
| `MonthTitle` | listitem | title, detail |  | The month and, at the right, the year over a MonthView: MonthTitle("November", "2026") |
| `MonthView` | grid |  | columns: 7 | The month view of GNOME Calendar: MonthView { MonthDay("1") { MonthEvent… } … } |
| `MonthWeekdays` | hstack |  | spacing: 0 | The weekdays' names over a MonthView |
| `NavigationPage` | vstack | title | alignment: "stretch", spacing: 0 | NavigationPage("Title") { ToolbarView { … } } |
| `NavigationSidebar` | sidebar | title |  | ListBox.navigation-sidebar — NavigationSidebar(selection:) { SidebarItem("Wi-Fi", icon:) … } |
| `NavigationSplitView` | split |  |  | NavigationSplitView { sidebar page } content: { content page } |
| `NavigationView` | vstack |  | alignment: "stretch", spacing: 0 | Navigation stack — shows its (top) page |
| `Overlay` | zstack |  |  | Gtk.Overlay: a main child with overlay children on top of it; position them with alignment |
| `OverlaySplitView` | split |  |  | OverlaySplitView { sidebar } content: { … } |
| `Overview` | vstack |  | spacing: 0 | The Activities overview: Overview { OverviewSearch(); Workspaces { Workspace { … }; Workspace() }; Dash { … } } |
| `OverviewSearch` | label | title | icon: "gnome.symbol.search", title: "Type to search" | The search entry at the top of the overview |
| `Paned` | split |  |  | Paned { start } content: { end } |
| `PasswordEntry` | textfield | placeholder | kind: "password", reveal: true | Gtk.PasswordEntry: an entry that hides its text, with the eye icon that shows it |
| `PasswordEntryRow` | textfield | title | kind: "password", reveal: true | PasswordEntryRow("Password", text:) |
| `PathBar` | breadcrumb | items |  | Nautilus path bar: PathBar(["Home", "Projects"]) |
| `Picture` | image | name |  | Gtk.Picture: an image shown at its own aspect, scaled to the space it has |
| `Popover` | card | title | variant: "popover" | A popover surface; place it with .overlay(alignment:) |
| `PopoverMenu` | menu | label |  | PopoverMenu { MenuItem … } — an open menu popover |
| `PreferencesDialog` | dialog | title | variant: "preferences" | PreferencesDialog("Preferences") { PreferencesPage … } |
| `PreferencesGroup` | section | title |  | PreferencesGroup("Title", description:) { rows } headerSuffix: { Button } |
| `PreferencesPage` | form | title |  | PreferencesPage { PreferencesGroup … } — clamped, scrolling page of groups |
| `PreferencesWindow` | vstack |  | alignment: "stretch", spacing: 0 | Preferences window (deprecated; use PreferencesDialog) |
| `PreviewIcon` | icon | name |  | The application's icon over the lower edge of its window in the overview: PreviewIcon("gnome.files").position(x:y:) |
| `ProgressBar` | progress | label |  | ProgressBar(fraction: 0.6, showText:) — none = pulsing |
| `RadioButton` | radio | label |  | CheckButton in a group — RadioButton("Label", active: true) |
| `Revealer` | group |  |  | Gtk.Revealer: shows or hides its child with an animation; drawn revealed |
| `Scale` | slider | label |  | Scale(value: 40, in: 0...100, marks: …) |
| `ScrolledWindow` | scroll | axes |  | Scrolling region (static) |
| `SearchBar` | toolbar |  | variant: "searchbar" | SearchBar { SearchEntry(…) } — revealed under the HeaderBar |
| `SearchEntry` | textfield | placeholder | kind: "search" | SearchEntry("Search", text:) |
| `Separator` | divider |  |  | Gtk.Separator: a thin line, horizontal or vertical (orientation:) |
| `Shell` | vstack |  | alignment: "stretch", spacing: 0 | The GNOME Shell screen: Shell { TopBar { … }; Workspace { ShellWindow… } } for the desktop, Shell { TopBar { … }; Overview { … } } for the Activities overview |
| `ShellWindow` | vstack |  | alignment: "stretch", spacing: 0 | An application's window on a Workspace: ShellWindow { ToolbarView { HeaderBar… } }.frame(width:height:).position(x:y:) · .variant(.backdrop) for a window without the focus |
| `ShortcutLabel` | kbd | keys |  | ShortcutLabel(["Ctrl", "S"]) |
| `ShowAppsButton` | button | label | icon: "gnome.symbol.apps", label: "Show Apps", variant: "apps" | The nine dots at the end of the Dash |
| `SidebarItem` | navitem | label |  | SidebarItem("Wi-Fi", icon: "network-wireless", badge:) · .selected() |
| `SourceView` | code | code |  | GtkSourceView 5 — SourceView("…", language: "python", lineNumbers:, highlight:) |
| `SpinButton` | stepper | label |  | SpinButton(value: 4) |
| `SpinRow` | stepper | title |  | SpinRow("Title", value: 4) |
| `Spinner` | progress |  | variant: "spinner" | Adw.Spinner — indeterminate |
| `SplitButton` | button | label | split: true | SplitButton("Open") — button + dropdown arrow |
| `Stack` | tabs |  | variant: "stack" | Stack(selection:) { StackPage("Name") { … } } — shows the selected page |
| `StackPage` | tab | title |  | Gtk.StackPage: a page of a Stack, with its title: StackPage("Albums") { … } |
| `StackSwitcher` | segmented | items |  | StackSwitcher(items: ["A", "B"], selection: "A") — linked buttons |
| `StatusPage` | emptystate | title |  | StatusPage("No Results", icon: "system-search", description:) { Button(…).variant(.pill) } |
| `Statusbar` | toolbar |  | variant: "statusbar" | Gtk.Statusbar (deprecated since GTK 4.10): a bar of status text along the bottom of a window |
| `Switch` | toggle | label |  | Switch(active: true) |
| `SwitchRow` | toggle | title |  | SwitchRow("Title", subtitle:, active: true) |
| `SystemStatus` | hstack |  |  | The status icons at the right of the TopBar: SystemStatus { Image(systemName: "gnome.symbol.volume") … } |
| `TabBar` | tabs | items | placement: "top", variant: "tabview" | TabBar(items: ["a.txt", "b.txt"], selection:) |
| `TabPage` | tab | title |  | TabPage("Title", icon:, badge:) { … } |
| `TabView` | tabs |  | placement: "top", variant: "tabview" | TabView(selection:) { TabPage("notes.md") { … } } — Adw tab bar + pages |
| `TextView` | textfield | text | kind: "multiline" | TextView(text:, rows:) — multi-line text area |
| `Toast` | toast | title |  | Toast("‘Report.pdf’ moved to trash", buttonLabel: "Undo") — floats at the bottom |
| `ToastOverlay` | group |  |  | Hosts toasts; put the content and a Toast inside |
| `ToggleButton` | button | label |  | ToggleButton("Bold", active: true) |
| `ToggleGroup` | segmented | items |  | Adw.ToggleGroup (1.7) — items:, selection: |
| `ToolbarView` | vstack |  | alignment: "stretch", spacing: 0 | ToolbarView { HeaderBar(…); content; bottom bar } — content between the bars fills the space |
| `TopBar` | hstack |  |  | The black bar along the top of the screen, part of the overview's background there: TopBar { ActivitiesButton(); TopBarClock(…); SystemStatus { … } } |
| `TopBarClock` | listitem | title, detail |  | The date and time in the middle of the TopBar: TopBarClock("Nov 23", "5:30 PM") |
| `TreeExpander` | treeitem | label |  | Gtk.TreeExpander: a tree row's indentation and its expander arrow before the label |
| `TreeListView` | tree |  |  | A Gtk.ListView over a Gtk.TreeListModel, its rows TreeExpanders (GTK has no class of this name) |
| `ViewStack` | tabs |  | variant: "stack" | ViewStack(selection:) { ViewStackPage("Albums", icon:) { … } } — the selected page only |
| `ViewStackPage` | tab | title |  | ViewStackPage("Albums", icon: "photo", badge: 3) { … } |
| `ViewSwitcher` | tabs |  | placement: "top", variant: "switcher" | ViewSwitcher(selection:) { ViewSwitcherItem("World", icon:) … } — wide switcher for a HeaderBar titleWidget |
| `ViewSwitcherBar` | tabs |  | placement: "bottom", variant: "switcherBar" | ViewSwitcherBar(selection:) { ViewSwitcherItem … } — the narrow/mobile bottom bar |
| `ViewSwitcherItem` | tab | title |  | A button of an Adw.ViewSwitcher or ViewSwitcherBar, one per page: ViewSwitcherItem("World", icon:) |
| `Viewport` | group |  |  | Gtk.Viewport: lets a ScrolledWindow scroll a child that cannot scroll itself; draws its child |
| `Window` | vstack |  | alignment: "stretch", spacing: 0 | Adw.Window / Gtk.Window |
| `WindowTitle` | listitem | title, subtitle |  | WindowTitle("Document", "~/Notes") — title + subtitle for a HeaderBar titleWidget |
| `Workspace` | canvas |  |  | A workspace with the wallpaper; ShellWindow… and PreviewIcon… placed with .position(x:y:). In a Shell it fills the screen under the TopBar |
| `Workspaces` | hstack |  |  | The workspaces of the overview: the first in the middle at three quarters of its size, the next at the right edge |
| `WrapBox` | hstack |  | spacing: 6, wrap: true | Adw.WrapBox (1.7) — wraps children onto lines |

<!-- end catalogue: gtk -->

## qt — Qt 6 (Fusion)

<!-- catalogue: qt — generate with `mockitdown elements qt --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Action` | menuitem | label |  | QAction("&Open…", icon:, shortcut: "Ctrl+O", checked:) — children make a submenu |
| `BasicColors` | swatches |  | variant: "basicColors" | QColorDialog basic-colour grid: colors: [..], selection: |
| `ButtonGroup` | radiogroup | label |  | Exclusive group of RadioButtons: items:, selection: |
| `CalendarWidget` | calendar |  | firstWeekday: 1 | QCalendarWidget(selectedDate: "2026-11-23") — highlight-coloured navigation bar |
| `CentralWidget` | vstack |  | alignment: "stretch", spacing: 6 | The main window's central widget; give it .frame(maxWidth: .infinity, maxHeight: .infinity) |
| `ChartView` | chart |  |  | QChartView(kind: .bar/.line/.pie/…, series:, labels:) — Qt Charts light/dark themes |
| `CheckBox` | checkbox | label |  | QCheckBox("Option", checked: true/.indeterminate) |
| `ColorDialog` | dialog | title | closable: true, variant: "colorDialog" | QColorDialog window |
| `ComboBox` | select | label |  | QComboBox(items: [..], currentText:, editable:) |
| `CommandLinkButton` | button | label | icon: "arrow.right", variant: "commandLink" | QCommandLinkButton("Install now") |
| `DateEdit` | datepicker | date | format: "numeric" | QDateEdit(date: "2026-11-23", calendarPopup: true) |
| `DateTimeEdit` | datepicker | dateTime | format: "numeric", kind: "datetime" | QDateTimeEdit(dateTime: "2026-11-23 14:30") |
| `Dial` | progress | value | kind: "circular" | QDial(value: 40, maximum: 100) |
| `Dialog` | dialog | title | closable: true | QDialog("Title") { … } actions: { DialogButtonBox… } — a window with its own title bar |
| `DialogButtonBox` | hstack |  | spacing: 6, variant: "buttonBox" | QDialogButtonBox { PushButton("OK", default: true); PushButton("Cancel") } — right-aligned |
| `DockWidget` | card | title | variant: "dock" | QDockWidget("Title") { … } — title bar with float and close buttons |
| `DoubleSpinBox` | textfield | value | kind: "spin" | QDoubleSpinBox(value: 1.50, suffix:) |
| `FileDialog` | dialog | title | closable: true, variant: "fileDialog" | QFileDialog window (compose its contents) |
| `FontComboBox` | select | label | selection: "Segoe UI" | QFontComboBox(currentText:) |
| `FontDialog` | dialog | title | closable: true, variant: "fontDialog" | QFontDialog window |
| `FormLayout` | form |  | variant: "formLayout" | QFormLayout { FormRow("Name:") { LineEdit() } } — labels right-aligned in the first column |
| `FormRow` | labeled | label |  | QFormLayout::addRow(label, field): FormRow("Name:") { LineEdit() } |
| `Frame` | vstack |  | alignment: "stretch", variant: "styledPanel" | QFrame(frameShape: .box/.panel/.styledPanel/.hLine/.vLine/.noFrame, frameShadow: .sunken/.raised/.plain) |
| `GridLayout` | grid |  |  | QGridLayout(columns: n) or GridRow children |
| `GroupBox` | card | title |  | QGroupBox("Title", checkable: true, checked: true) { … } — bold title above a rounded frame |
| `HBoxLayout` | hstack |  | spacing: 6 | QHBoxLayout: children left to right |
| `HeaderView` | segmented | items |  | QHeaderView(["Name", "Size"], selection: sorted section) |
| `InputDialog` | dialog | title | closable: true, variant: "inputDialog" | QInputDialog window |
| `KeySequenceEdit` | textfield | keySequence |  | QKeySequenceEdit(keySequence: "Ctrl+Shift+S") |
| `LCDNumber` | text | content | variant: "outline" | QLCDNumber("128.4", segmentStyle: .filled) |
| `Label` | label | title |  | QLabel("Text") (also icon:) |
| `LineEdit` | textfield | text |  | QLineEdit("text", placeholderText:, echoMode: .password, clearButtonEnabled:) |
| `ListView` | list |  |  | QListView { ListWidgetItem… } |
| `ListWidget` | list |  |  | QListWidget { ListWidgetItem("Item", icon:) … } — select with .selected() |
| `ListWidgetItem` | listitem | title |  | ListWidgetItem("Text", icon:, checked:) |
| `MainWindow` | vstack |  | alignment: "stretch", spacing: 0 | QMainWindow: stack MenuBar, ToolBar, the central area (DockWidgets + central widget in an HStack/Splitter) and StatusBar |
| `MdiArea` | canvas |  |  | QMdiArea: place MdiSubWindow children with .position(x:y:) |
| `MdiSubWindow` | card | title | variant: "mdi" | QMdiSubWindow("Title") { … } |
| `Menu` | menu | label | caret: false | QMenu: in a MenuBar a title (open: true shows it); without a label a standalone popup / context menu |
| `MenuBar` | toolbar |  | variant: "menuBar" | QMenuBar { Menu("&File") { Action… } } |
| `MessageBox` | dialog | title | closable: true, variant: "messageBox" | QMessageBox("Title", text:, icon: .warning/.information/.critical/.question, buttons: [..], primary:) { informative text } |
| `PlainTextEdit` | textfield | text | kind: "multiline", rows: 6 | QPlainTextEdit(plainText:) |
| `ProgressBar` | progress | value | showValue: true | QProgressBar(value: 64) — percentage in the bar; no value = busy |
| `ProgressDialog` | dialog | title | closable: true, variant: "progressDialog" | QProgressDialog window |
| `PushButton` | button | label |  | QPushButton("OK", default: true, icon:, checked:, flat:, menu:) |
| `RadioButton` | radio | label |  | QRadioButton("Option", checked: true) |
| `RubberBand` | marquee |  |  | QRubberBand: a selection rectangle (size with .frame, place with .position) |
| `ScrollArea` | scroll | axes |  | QScrollArea with Fusion scroll bars |
| `ScrollBar` | slider | value | orientation: "horizontal" | QScrollBar(value: 30, orientation: .horizontal) |
| `Separator` | divider |  |  | addSeparator() in menus and tool bars |
| `SizeGrip` | spacer |  | variant: "sizeGrip" | QSizeGrip |
| `Slider` | slider | value |  | QSlider(value: 40, minimum: 0, maximum: 100, tickPosition: .ticksBelow) |
| `SpinBox` | textfield | value | kind: "spin" | QSpinBox(value: 3, prefix:, suffix: " px") — up/down buttons at the right |
| `Splitter` | hstack |  | spacing: 0 | QSplitter(orientation: .horizontal/.vertical) — panes separated by a handle; size panes with .frame(width:) |
| `StackedLayout` | vstack |  | alignment: "stretch" | QStackedLayout: widgets on top of one another, only the current one shown; put the shown page inside |
| `StackedWidget` | vstack |  | alignment: "stretch" | QStackedWidget: holds the current page only |
| `StatusBar` | toolbar |  | variant: "statusBar" | QStatusBar { Label("Ready"); Spacer(); Label("Ln 1, Col 1") } — size grip at the right |
| `TabBar` | tabs | items | placement: "top", variant: "tabBar" | QTabBar(items: [..], selection:) |
| `TabWidget` | tabs |  | placement: "top", variant: "tabWidget" | QTabWidget(selection:) { Tab("General") { … } } — tabsClosable:, documentMode via .variant(.documentMode) |
| `TableView` | table |  | variant: "verticalHeader" | QTableView(columns:, rows:, selection:, sortColumn:) — .variant(.noVerticalHeader) hides row numbers |
| `TableWidget` | table |  | variant: "verticalHeader" | QTableWidget(columns: [..], rows: [[..]], selection: [row], alternatingRowColors:) — row numbers on the left |
| `TextBrowser` | textfield | text | kind: "multiline", rows: 6 | QTextBrowser(html:) — read-only rich text |
| `TextEdit` | textfield | text | kind: "multiline", rows: 6 | QTextEdit("rich text", rows:) — rich text editor |
| `TimeEdit` | datepicker | time | kind: "time" | QTimeEdit(time: "14:30") |
| `ToolBar` | toolbar |  | variant: "toolBar" | QToolBar { ToolButton(icon:) … Separator() } |
| `ToolBox` | vstack |  | alignment: "stretch", spacing: 0 | QToolBox { ToolBoxItem("Page", expanded: true) { … } } |
| `ToolBoxItem` | accordion | title |  | One QToolBox page: tab button + (expanded) contents |
| `ToolButton` | button | label | variant: "toolButton" | QToolButton("Save", icon: "document-save", toolButtonStyle: .textUnderIcon/.textBesideIcon/.iconOnly, checked:, popupMode:) |
| `ToolTip` | tooltip | text |  | QToolTip shown over its child |
| `TreeView` | tree |  |  | QTreeView { HeaderView([…]); TreeWidgetItem… } |
| `TreeWidget` | tree |  |  | QTreeWidget { HeaderView(["Name", "Size"]); TreeWidgetItem("src") { … } } |
| `TreeWidgetItem` | treeitem | label |  | TreeWidgetItem("Name", icon:, expanded:) { Text("col 2") … TreeWidgetItem(…) } — Text children are extra columns |
| `VBoxLayout` | vstack |  | alignment: "stretch", spacing: 6 | QVBoxLayout: children top to bottom |
| `Widget` | vstack |  | alignment: "leading" | QWidget: a plain container (vertical) |
| `Wizard` | dialog | title | closable: true, variant: "wizard" | QWizard window holding one WizardPage |
| `WizardPage` | card | title | variant: "wizardPage" | QWizardPage("Title", subtitle:) { … } — white header band |

<!-- end catalogue: qt -->

## avalonia — Avalonia UI 11 (Fluent theme)

<!-- catalogue: avalonia — generate with `mockitdown elements avalonia --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AccessText` | text | content |  | AccessText: text whose access key follows an underscore: AccessText("_Save") |
| `AutoCompleteBox` | select | label | variant: "autocomplete" | AutoCompleteBox(text: "Lis", items: ["Lisbon", "Lismore"], isDropDownOpen: true, placeholderText:) |
| `Border` | vstack |  | alignment: "stretch" | A decorator: style with .padding / .background / .cornerRadius / .border |
| `Button` | button | label | variant: "default" | Button("Save", icon:) · classes: "accent" (Classes="accent") for the accent button |
| `ButtonSpinner` | textfield | text | kind: "number", trailingIcon: "chevron.up.down" | ButtonSpinner: content with up and down spin buttons (NumericUpDown is built on it): ButtonSpinner("12") |
| `Calendar` | calendar |  | showToday: true | Calendar(selectedDate: "2026-11-18") — today (Nov 23) has the accent fill, the selection an accent ring |
| `CalendarDatePicker` | datepicker | label | format: "numeric" | CalendarDatePicker(selectedDate: "2026-11-23", placeholderText:) — a TextBox with a calendar button |
| `Canvas` | canvas |  |  | Absolute positioning: place children with .position(x:y:) (Canvas.Left/Top) |
| `Carousel` | zstack |  |  | Carousel { current item } — one item at a time |
| `CartesianChart` | chart |  | kind: "line" | LiveCharts2 CartesianChart(kind: .line/.bar/.area, series:, labels:) |
| `CheckBox` | checkbox | label |  | CheckBox("Remember me", isChecked: true / .indeterminate) — IsThreeState shows the dash |
| `ColorPicker` | swatches | label | variant: "picker" | ColorPicker(colors: ["#0078d7"], selection: 0) — the drop-down button with its colour preview |
| `ColorSlider` | slider | label |  | ColorSlider: a slider for one colour component (hue, saturation, alpha): ColorSlider("Hue") |
| `ColorSpectrum` | placeholder | label | systemImage: "sun" | ColorSpectrum: the two-dimensional colour area of a ColorView or ColorPicker; drawn as a placeholder |
| `ColorView` | swatches | label |  | ColorView palette: colors: [..], selection: |
| `ComboBox` | select | label |  | ComboBox(items: ["S", "M"], selectedItem: "M", placeholderText:, isDropDownOpen: true) or ComboBoxItem children |
| `ComboBoxItem` | text | content |  | ComboBoxItem: an item in a ComboBox's drop-down list |
| `CommandBar` | toolbar |  | variant: "commandBar" | CommandBar { CommandBarButton("Save", icon: "Save") · CommandBarSeparator() · CommandBarToggleButton(…) } — 12: 48px bar on ChromeMedium, labels below the icons |
| `CommandBarButton` | button | label | variant: "commandBar" | CommandBarButton("Save", icon: "Save") — 68 x 40, the 11px label below the icon |
| `CommandBarSeparator` | divider |  |  | CommandBarSeparator: a vertical line between groups of a CommandBar's commands |
| `CommandBarToggleButton` | button | label | variant: "commandBar" | CommandBarToggleButton("Bold", icon:, isChecked: true) — checked on the accent |
| `ContentControl` | group |  |  | Hosts one piece of content |
| `ContentPresenter` | group |  |  | ContentPresenter: shows a content object through its data template; draws its child |
| `ContextMenu` | menu |  |  | ContextMenu { MenuItem… } — an open popup (place it with .padding / .position) |
| `DataGrid` | table |  | variant: "dataGrid" | Avalonia.Controls.DataGrid(columns: [...], rows: [[...]], selected: [1]) or DataGrid*Column children |
| `DataGridCheckBoxColumn` | tablecolumn | title |  | DataGridCheckBoxColumn: a DataGrid column of check boxes: DataGridCheckBoxColumn(header: "Done") |
| `DataGridTemplateColumn` | tablecolumn | title |  | DataGridTemplateColumn: a DataGrid column whose cells use a template |
| `DataGridTextColumn` | tablecolumn | title |  | DataGridTextColumn: a DataGrid column of text cells: DataGridTextColumn(header: "Name") |
| `DatePicker` | datepicker | label | format: "long", variant: "fields" | DatePicker(selectedDate: "2026-11-23") — month · day · year segments |
| `Decorator` | group |  |  | Decorator: a base control holding one child (Border is one); draws its child |
| `Dialog` | dialog | title | closable: true | A modal child Window (ShowDialog): Dialog("Title") { content } actions: { Button… } |
| `DockPanel` | vstack |  | alignment: "stretch", spacing: 0 | DockPanel { top docks… ; fill } — docked children in order; put a left/right dock and the fill in an HStack |
| `DropDownButton` | button | label | dropdown: true, variant: "default" | Button with a chevron that opens a Flyout |
| `Ellipse` | shape |  | shape: "ellipse" | Ellipse: an ellipse shape filling its size; .fill(…), .stroke(…) |
| `Expander` | accordion | header |  | Expander("Header", isExpanded: true) { content } |
| `FlexPanel` | hstack |  | wrap: true | FlexPanel(columnSpacing: 8) { children } — 12.2's CSS-flexbox panel, laid out as a wrapping row |
| `Flyout` | card | title | variant: "flyout" | A light-dismiss popup surface; place with .overlay(alignment:) or .position |
| `Grid` | grid |  |  | Grid(columns: 3, spacing: 12) { … } — column count (ColumnDefinitions as a count), or GridRow children |
| `GridSplitter` | divider |  |  | A draggable divider between grid cells |
| `GroupBox` | section | header | variant: "groupBox" | GroupBox("Account") { content } — 12: a 1px rounded frame with the 16px header set in a gap of its top edge |
| `HeaderedContentControl` | section | header |  | HeaderedContentControl("Header") { content } |
| `HyperlinkButton` | button | label | variant: "hyperlink" | HyperlinkButton("Learn more", navigateUri:) — link-styled button |
| `Image` | image | name |  | Image("assets/images/photo-1.svg") or Image(source:) |
| `ItemsControl` | vstack |  | alignment: "stretch" | Repeats an item template: use ForEach inside |
| `ItemsRepeater` | vstack |  | alignment: "stretch" | Avalonia.Controls.ItemsRepeater: ForEach inside; .orientation(.horizontal) for a row |
| `Label` | text | content |  | Label("Name:") — a ContentControl caption for an input (Target:) |
| `LayoutTransformControl` | group |  |  | LayoutTransformControl: applies a transform (a rotation, a scale) to its child before layout; draws the child |
| `ListBox` | list |  | variant: "listBox" | ListBox { ListBoxItem… } — selection uses the accent list brush; .selected() on an item |
| `ListBoxItem` | listitem | title |  | ListBoxItem("Title", subtitle:, detail:, icon:) or a custom item template as children |
| `MaskedTextBox` | textfield | text |  | MaskedTextBox(mask: "(000) 000-0000") — the mask shows when empty |
| `Menu` | toolbar |  | variant: "menubar" | Menu { MenuItem("File") … MenuBarItem("Edit", isSubMenuOpen: true) { MenuItem("Copy", inputGesture: "Ctrl+C") } } |
| `MenuBarItem` | menu | label | caret: false, variant: "menubar" | A top-level MenuItem of a Menu with its submenu (XAML writes MenuItem; this name lets it open: isSubMenuOpen: true) |
| `MenuFlyout` | menu | label |  | MenuFlyout { MenuItem… } — an open flyout; MenuFlyout("Sort", isOpen: true) { … } draws the DropDownButton that owns it |
| `MenuItem` | menuitem | label |  | MenuItem("Copy", icon:, inputGesture: "Ctrl+C", isChecked:) — children make a submenu; in a Menu bar a closed top-level item |
| `NotificationCard` | toast | title | inline: true, severity: "information" | NotificationCard("Saved", message:, type: .information/.success/.warning/.error) — put inside WindowNotificationManager |
| `NumericUpDown` | textfield | value | kind: "number", trailingIcon: "chevron.up.down" | NumericUpDown(value: 3, minimum:, maximum:, formatString:) — spinner on the right |
| `Panel` | zstack |  |  | Children overlap (Panel stacks them on top of each other) |
| `Path` | shape |  | shape: "rectangle" | Path: a shape drawn from geometry data; drawn as its bounding rectangle |
| `PathIcon` | icon | name |  | PathIcon("Settings") — a geometry icon (FluentIcons names work) |
| `PieChart` | chart |  | kind: "donut" | LiveCharts2 PieChart(values:, labels:) |
| `PipsPager` | pagination |  | variant: "pips" | PipsPager(numberOfPages: 5, page: 2) — 12: 12 x 24 pips with 4px dots (6px current) between the previous and next buttons |
| `PolarChart` | chart |  | kind: "radar" | LiveCharts2 PolarChart(series:, labels:) |
| `Popup` | card | title | variant: "flyout" | Popup: content in a layer above the window at a placement target: Popup("Title") { … }, drawn as a flyout panel |
| `ProgressBar` | progress | label | total: 100 | ProgressBar(value: 60) — 0…100 (Maximum:); no value = indeterminate; showProgressText: true |
| `RadioButton` | radio | label |  | RadioButton("Small", isChecked: true, groupName:) |
| `Rectangle` | shape |  | shape: "rectangle" | Rectangle: a rectangle shape; .fill(…), .stroke(…), .cornerRadius(…) |
| `RefreshContainer` | vstack |  | alignment: "stretch" | Pull-to-refresh host; refreshing: true shows the visualizer |
| `RefreshVisualizer` | progress |  | kind: "circular" | The pull-to-refresh spinner |
| `RelativePanel` | zstack |  |  | RelativePanel: places children relative to the panel and to each other; drawn as overlapping layers |
| `RepeatButton` | button | label | variant: "default" | Fires repeatedly while pressed |
| `ReversibleStackPanel` | vstack |  | alignment: "stretch" | ReversibleStackPanel: a StackPanel that can lay out its children in reverse order; children stack vertically |
| `Run` | text | content |  | Run: a span of text inside a TextBlock's Inlines: Run("Hello") |
| `ScrollViewer` | scroll | axes |  | Scrolling region (static; Fluent overlay scroll bars are hidden at rest) |
| `SelectableTextBlock` | text | content |  | Text the user can select and copy |
| `Separator` | divider |  |  | A horizontal rule (menus, stack panels) |
| `Slider` | slider | label |  | Slider(value: 40, minimum: 0, maximum: 100, ticks: 10) |
| `SplitButton` | button | label | split: true, variant: "default" | Primary part + chevron that opens a Flyout |
| `SplitView` | split |  | variant: "inline" | SplitView(displayMode: .inline) { pane } content: { … } — the pane sits on PaneBackground |
| `StackPanel` | vstack |  | alignment: "stretch" | StackPanel(spacing: 8, orientation: .horizontal) { … } — vertical by default, children stretch across |
| `SymbolIcon` | icon | name |  | FluentIcons.Avalonia SymbolIcon(symbol: "Home") |
| `TabControl` | tabs |  | placement: "top", variant: "tabControl" | TabControl(selectedIndex: 0) { TabItem("General") { … } } — 24 px SemiLight headers with the accent pipe |
| `TabItem` | tab | label |  | TabItem: a tab of a TabControl: TabItem(header: "General") { content } |
| `TabStrip` | tabs | items | placement: "top", variant: "tabStrip" | TabStrip(items: [..], selectedIndex:) — headers only |
| `TabStripItem` | tab | label |  | TabStripItem: a header of a TabStrip: TabStripItem("Recent") |
| `TableView` | table |  | variant: "tableView" | TableView(columns: [...], rows: [[...]], selected: [1]) or TableViewColumn children — 12.1's read-only table |
| `TableViewColumn` | tablecolumn | title |  | A column of 12.1's TableView: TableViewColumn(header: "Name") |
| `TextBlock` | text | content |  | TextBlock("Hi", classes: "h2") — Text; .font(.title2), FontWeight via .bold() |
| `TextBox` | textfield | text |  | TextBox("text", placeholderText: "Hint", label:) · .passwordChar("•") · .acceptsReturn() (rows:) · classes: "clearButton" / "revealPasswordButton" — watermark: is 11's name, still accepted |
| `TextEditor` | code | code |  | AvaloniaEdit TextEditor("…", language:, lineNumbers:, highlight: [3]) — ShowLineNumbers |
| `TimePicker` | datepicker | label | kind: "time", variant: "fields" | TimePicker(selectedTime: "7:30 AM") |
| `TitleBar` | appbar | title |  | Avalonia 11's client-area TitleBar (ExtendClientAreaToDecorationsHint), removed in 12, kept so 11's mockups render: TitleBar("App", logo:) { trailing controls } |
| `ToggleButton` | button | label | variant: "default" | ToggleButton("Bold", isChecked: true) — checked uses the accent fill |
| `ToggleSplitButton` | button | label | split: true, variant: "default" | SplitButton whose primary part toggles (isChecked:) |
| `ToggleSwitch` | toggle | label | offText: "Off", onText: "On" | ToggleSwitch("Wi-Fi", isChecked: true, onContent:, offContent:) — Content is the header above the switch |
| `ToolTip` | tooltip | text |  | ToolTip("Hint") { target } — ToolTip.Tip |
| `TransitioningContentControl` | group |  |  | Shows the current page (transitions are static) |
| `TreeView` | tree |  |  | TreeView { TreeViewItem("src", isExpanded: true) { TreeViewItem("App.axaml") } } |
| `TreeViewItem` | treeitem | label |  | TreeViewItem("Header", icon:, isExpanded:, isSelected:) { children } |
| `UniformGrid` | grid |  |  | UniformGrid(columns: n) { … } |
| `UserControl` | vstack |  | alignment: "stretch", spacing: 0 | A reusable view's root |
| `Viewbox` | zstack |  |  | Scales its child (static) |
| `VirtualizingStackPanel` | vstack |  | alignment: "stretch" | VirtualizingStackPanel: a StackPanel that creates only the visible items; children stack vertically |
| `Window` | vstack |  | alignment: "stretch", spacing: 0 | Window { … } — the top-level window's content (title and decorations come from the fence's title/chrome) |
| `WindowNotificationManager` | vstack |  | alignment: "stretch", position: "topRight", spacing: 8 | Hosts NotificationCards in a window corner (position: .topRight/.bottomRight/.topLeft/.bottomLeft) |
| `WrapPanel` | hstack |  | wrap: true | Children left to right, wrapping |

<!-- end catalogue: avalonia -->

## kde-plasma — KDE Plasma 6 (Breeze)

<!-- catalogue: kde-plasma — generate with `mockitdown elements kde-plasma --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AbstractCard` | card | title |  | Kirigami.AbstractCard { … } — the card frame with free content |
| `Action` | button | label | variant: "tool" | Kirigami.Action("Add", icon: "list-add") — shown as a tool button in toolbars and page headers |
| `ActionButton` | fab | icon |  | Kirigami floating action button (Plasma Mobile pages) |
| `ActionTextField` | textfield | placeholder | clearButton: true | Kirigami.ActionTextField with inline actions |
| `ActionToolBar` | toolbar |  | variant: "actions" | Kirigami.ActionToolBar { Action… } |
| `ApplicationWindow` | hstack |  | alignment: "top" | Kirigami.ApplicationWindow { GlobalDrawer { … } PageRow { Page… } } — drawer and page stack side by side, filling the window |
| `Avatar` | avatar | name |  | Kirigami.Avatar("Ana Diaz", image:, size: .small/.large) |
| `Breadcrumb` | breadcrumb | items |  | Dolphin's location bar (KUrlNavigator) in breadcrumb mode: Breadcrumb(["Home", "Documents", "Taxes"]) |
| `BreezeWindow` | vstack |  | alignment: "stretch", spacing: 0 | An application's window on a PlasmaDesktop: BreezeWindow { WindowDecoration(…); ToolBar { … }; … }.frame(width:height:).position(x:y:) · .variant(.inactive) for a window without the focus |
| `BusyIndicator` | progress | label | variant: "spinner" | BusyIndicator() — the spinning process-working icon |
| `Button` | button | label | variant: "normal" | Button("Apply", icon: "dialog-ok-apply") · highlighted: true for the default button · flat: true · checked: true |
| `ButtonGroup` | radiogroup | label |  | ButtonGroup(items: ["A", "B"], selection: "A") — exclusive radio buttons |
| `Card` | card | title |  | Kirigami.Card("Title", subtitle:, image:) { contentItem } actions: { Action… } |
| `CardsLayout` | grid |  | columns: 2 | Kirigami.CardsLayout(columns: 3) { Card… } |
| `CheckBox` | checkbox | label |  | CheckBox("Show hidden files", checked: true / .indeterminate) |
| `CheckDelegate` | listitem | title | checkbox: true | CheckDelegate("Item", checked: true) |
| `Chip` | chip | label | checkmark: false | Kirigami.Chip("Tag", closable: true, checked: true) |
| `ColumnLayout` | vstack |  | alignment: "leading" | QtQuick.Layouts ColumnLayout(spacing: 6) |
| `ComboBox` | select | label |  | ComboBox(items: ["Icons", "Details"], selection: "Icons", open: true) — label: is the FormLayout label |
| `ContextDrawer` | sidebar | title | variant: "context" | Kirigami.ContextDrawer("Actions") { … } — page-specific actions on the right |
| `ContextualHelpButton` | button | label | icon: "help-contents", iconOnly: true, variant: "tool" | Kirigami.ContextualHelpButton — a (?) tool button |
| `DesktopFile` | label | title | icon: "kde.folder" | An icon on the desktop with its name: DesktopFile("Trash", icon: "kde.trash").position(x:y:) |
| `DetailsView` | table |  | variant: "details" | Dolphin's details view: DetailsView(columns: ["Name", "Size", "Modified"], rows: …, selection: [0]) |
| `Dial` | progress | value | variant: "gauge" | QQC2 Dial(value:) |
| `Dialog` | dialog | title | closable: true | Kirigami.Dialog("Title", buttons: ["OK", "Cancel"], primary: "OK") { content } |
| `DockWidget` | card | title | variant: "dock" | QDockWidget / Kate tool view: a titled panel (Dolphin Information, Kate Projects…) |
| `DocumentPath` | text | content |  | The path over Kate's text: DocumentPath("trips/ridge_hike.py") |
| `DrawerAction` | navitem | label |  | An action in a GlobalDrawer: DrawerAction("Inbox", icon:, badge:) · .selected() |
| `FavoriteFolders` | text | content | content: "Drop your favorite folders here\u2026" | KMail's empty box of favourite folders |
| `FlexColumn` | vstack |  | alignment: "stretch" | Kirigami.FlexColumn — a centred column of limited width |
| `FloatingPanel` | hstack |  | spacing: 0 | Plasma 6's floating panel along the bottom of a PlasmaDesktop: FloatingPanel { KickoffButton(); TaskButton…; Spacer(); SystemTray { … }; PanelClock(…); ShowDesktopButton() } |
| `FolderItem` | label | title | icon: "kde.folder" | A folder or file of Dolphin, its icon over its name: FolderItem("Music", icon: "kde.folder.music") |
| `FolderListHeader` | label | title | title: "Name" | The heading of KMail's folder tree: FolderListHeader("Name") |
| `FolderSummary` | text | content |  | Dolphin's small status bar in the lower left corner of the view: FolderSummary("8 folders") |
| `FolderView` | grid |  | columns: 3 | Dolphin's icons view: FolderView(columns: 3) { FolderItem… } |
| `FormButtonDelegate` | listitem | title | chevron: true | FormButtonDelegate("About", icon:, description:) |
| `FormCard` | card | title | variant: "formcard" | Kirigami Addons FormCard { FormTextDelegate … } |
| `FormCardPage` | navstack | title | titleDisplayMode: "inline" | Kirigami Addons FormCardPage("Settings") { FormHeader … FormCard { … } } |
| `FormCheckDelegate` | checkbox | label |  | FormCheckDelegate("Show badge", checked: true) |
| `FormComboBoxDelegate` | select | label |  | FormComboBoxDelegate("Theme", items:, selection:) |
| `FormDelegateSeparator` | divider |  |  | Separator between FormCard delegates |
| `FormHeader` | text | content |  | FormHeader("General") — the title above a FormCard |
| `FormLayout` | form |  |  | Kirigami.FormLayout { TextField(label: "Name:") … } — labels right-aligned in a column, controls left-aligned |
| `FormRow` | labeled | label |  | FormRow("Clicking files:") { RadioButton… } — any content under a right-aligned FormLayout label |
| `FormSection` | section | title |  | A FormLayout section: Kirigami.Separator with Kirigami.FormData.isSection and a label |
| `FormSwitchDelegate` | toggle | label |  | FormSwitchDelegate("Notifications", description:, checked: true) |
| `FormTextDelegate` | listitem | title |  | FormTextDelegate("Version", description: "6.2") |
| `FormTextFieldDelegate` | textfield | label |  | FormTextFieldDelegate("Name", text:) |
| `Frame` | card | title | variant: "frame" | QQC2 Frame / QFrame: a bordered box |
| `GlobalDrawer` | sidebar | title | variant: "global" | Kirigami.GlobalDrawer("App", titleIcon:) { Action / NavItem… } — the application's main navigation |
| `GridLayout` | grid |  |  | GridLayout(columns: 3) { … } |
| `GroupBox` | card | title | variant: "groupbox" | GroupBox("Title") { … } — QGroupBox with its title above the frame |
| `HamburgerMenu` | menu | label | icon: "application-menu", variant: "tool" | The KHamburgerMenu button at the end of the toolbar (open: true shows the menu) |
| `Heading` | text | content | level: 1 | Kirigami.Heading("Title", level: 1…5) — 1.35×, 1.2×, 1.15×, 1.1×, 1× the default font; type: .primary is bold |
| `IconView` | grid |  | columns: 6 | Dolphin's icons view: IconView(columns: 6) { file items } |
| `InlineMessage` | alert | text | type: "information" | Kirigami.InlineMessage("Text", type: .information/.positive/.warning/.error, showCloseButton: true, position: .header) actions: { Action… } |
| `ItemDelegate` | listitem | title |  | QQC2 ItemDelegate |
| `KCM` | navstack | title | titleDisplayMode: "inline" | A System Settings module page: KCM("Mouse") { FormLayout { … } } · .toolbar { ToolbarItem(placement: .bottomBar) { Help / Defaults / Reset / Apply } } |
| `KCMCategory` | navitem | label |  | KCMCategory("Appearance", icon:, chevron: true) · .selected() — chevron: a category holding sub-pages |
| `KCMSidebar` | sidebar | title | variant: "kcm" | System Settings' category sidebar: KCMSidebar { SearchField  KCMCategory… } |
| `KMessageWidget` | alert | text | type: "information" | KMessageWidget (Qt Widgets): KMessageWidget("Text", type: .warning) |
| `KdeLogo` | icon |  | name: "kde.logo" | The KDE logo, drawn in the pack's own files; also Image(systemName: "kde.logo") |
| `Kickoff` | vstack |  | alignment: "stretch", spacing: 0 | The application launcher: Kickoff { KickoffHeader { … }; HStack { KickoffCategories { … }; KickoffGrid { … } }; KickoffFooter { … } }.frame(width: 655, height: 516).position(x:y:) |
| `KickoffAction` | button | label | variant: "action" | A tab or a session action at the foot of Kickoff: KickoffAction("Shut Down", icon: "kde.symbol.shut.down") |
| `KickoffButton` | button | label | icon: "plasma.logo", label: "Application Launcher", variant: "kickoff" | The application launcher's button with the Plasma logo, as Plasma ships it: KickoffButton() · .selected() while Kickoff is open · icon: "kde.logo" for the KDE logo |
| `KickoffCategories` | vstack |  | alignment: "stretch", spacing: 0 | The list at the left of Kickoff: KickoffCategories { KickoffCategory…; Separator(); KickoffCategory… } |
| `KickoffCategory` | button | label | variant: "category" | A category of applications: KickoffCategory("Office", icon: "kde.symbol.office") · .selected() |
| `KickoffFooter` | hstack |  | spacing: 0 | The foot of Kickoff: KickoffFooter { KickoffAction("Applications", …).selected(); …; Spacer(); KickoffAction("Sleep", …) … } |
| `KickoffGrid` | grid |  | columns: 4 | The applications of a category: KickoffGrid(columns: 4) { KickoffItem… } |
| `KickoffHeader` | hstack |  | spacing: 0 | The top of Kickoff: KickoffHeader { KickoffUser("Nathan"); KickoffSearch(); Image… } |
| `KickoffItem` | button | label | variant: "app" | An application in Kickoff, its icon over its name: KickoffItem("Dolphin", icon: "kde.dolphin") · .selected() |
| `KickoffSearch` | label | title | icon: "kde.symbol.search", title: "Search\u2026" | Kickoff's search field |
| `KickoffUser` | label | title | icon: "kde.user" | The user's picture and name in Kickoff |
| `LinkButton` | link | label, destination |  | Kirigami.LinkButton("Learn more") |
| `ListItem` | listitem | title |  | ListItem("Title", subtitle:, icon:, detail:) — Kirigami delegate |
| `ListSectionHeader` | section | title |  | Kirigami.ListSectionHeader("Today") { rows } |
| `ListView` | list |  |  | ListView { ItemDelegate… } |
| `LoadingPlaceholder` | skeleton |  |  | Kirigami.LoadingPlaceholder |
| `MailBody` | text | content |  | The text of the message, its line breaks kept |
| `MailFolder` | treeitem | label | icon: "kde.symbol.folder" | A folder of KMail in a TreeView, its unread messages in blue: MailFolder("Inbox", detail: "(3)").variant(.unread) |
| `MailHeaderRow` | listitem | title, detail | variant: "address" | A header of the message: MailHeaderRow("From:", "Amara Osei <amara@example.org>") · .variant(.plain) without the link's blue |
| `MailSubject` | text | content |  | The subject over the message KMail shows: MailSubject("Ridge hike") |
| `MainWindow` | vstack |  | alignment: "stretch" | QMainWindow / KXmlGuiWindow: MenuBar, ToolBar, central widget and StatusBar stacked, filling the window |
| `Menu` | menu | label |  | Menu { MenuItem("Copy", icon: "edit-copy", shortcut: "Ctrl+C") … } |
| `MenuBar` | toolbar |  | variant: "menubar" | MenuBar { MenuBarItem("File") … } |
| `MenuBarItem` | menu | label | caret: false, variant: "menubar" | MenuBarItem("Edit", open: true) { MenuItem… } |
| `MenuDialog` | dialog | title | closable: true | Kirigami.MenuDialog |
| `MenuItem` | menuitem | label |  | MenuItem("Paste", icon:, shortcut:, checked:) |
| `MenuSeparator` | divider |  |  | A separator line in a Menu |
| `MessageBox` | dialog | title | variant: "messagebox" | KMessageBox("Title", message:, icon: "dialog-warning", buttons: […]) |
| `MessageRow` | listitem | title, subtitle, detail | icon: "kde.symbol.mail.read" | A message of KMail's list: MessageRow("Subject", "Sender <address>", "Monday 17:12") · .variant(.unread) · .selected() |
| `NavigationTabBar` | tabs |  | placement: "bottom", variant: "navigation" | Kirigami.NavigationTabBar { NavigationTabButton("Home", icon:) … } — the Plasma Mobile bottom bar |
| `NavigationTabButton` | tab | label |  | NavigationTabButton("Library", icon: "folder", badge: 3) |
| `Notification` | toast | message | closable: true, position: "bottomTrailing" | A Plasma notification popup: Notification("Title", body:, icon:) actions: { HStack { Button… } } |
| `OverlayDrawer` | sidebar | title | variant: "global" | Kirigami.OverlayDrawer |
| `OverlaySheet` | dialog | title | closable: true | Kirigami.OverlaySheet |
| `Page` | navstack | title | titleDisplayMode: "inline" | Kirigami.Page("Title") { … } — title on the left of the page header; .toolbar { Action… } for page actions |
| `PageRow` | split |  |  | Kirigami PageRow (pageStack): pages side by side as columns — the first ones 360 px wide, the last fills |
| `PanelClock` | listitem | title, subtitle |  | The Digital Clock of the panel, the time over the date: PanelClock("17:30", "23 Nov 2026") |
| `PasswordField` | textfield | placeholder | kind: "password", reveal: true | Kirigami.PasswordField(text: "secret") |
| `PlaceholderMessage` | emptystate | title | icon: "dialog-information" | Kirigami.PlaceholderMessage("No files", explanation: "…", icon: "folder") { helpfulAction Button } |
| `PlacesItem` | navitem | label |  | PlacesItem("Home", icon: "user-home") · .selected() |
| `PlacesPanel` | sidebar | title | variant: "places" | Dolphin's Places panel: PlacesPanel { Section("Places") { PlacesItem… } … } |
| `PlainMessageBar` | text | content | content: "Plain Message" | The bar down the left of a plain-text message in KMail |
| `PlasmaDesktop` | canvas |  |  | The Plasma desktop with its wallpaper: PlasmaDesktop { DesktopFile…; BreezeWindow…; Kickoff { … }; FloatingPanel { … } }, all but the panel placed with .position(x:y:) |
| `PlasmaLogo` | icon |  | name: "plasma.logo" | The Plasma logo in the current text colour, three dots and a chevron; also Image(systemName: "plasma.logo") |
| `PlasmaPanel` | toolbar |  | variant: "panel" | The Plasma panel (task manager, system tray, clock) — place at the bottom of a desktop mockup |
| `Plasmoid` | card | title | variant: "plasmoid" | A Plasma applet popup / desktop widget |
| `ProgressBar` | progress | label |  | ProgressBar(value: 0.6) — no value = indeterminate |
| `PromptDialog` | dialog | title |  | Kirigami.PromptDialog("Delete file?", subtitle: "…", buttons: ["Delete", "Cancel"], destructive: "Delete") |
| `QuickSearch` | label | title | icon: "kde.symbol.filter", title: "Search\u2026 <Alt+Q>" | KMail's search field over the message list |
| `RadioButton` | radio | label |  | RadioButton("Single-click", checked: true) |
| `RadioDelegate` | radio | label |  | RadioDelegate("Item", checked: true) |
| `RangeSlider` | slider | label |  | RangeSlider(value: [20, 80]) |
| `RoundButton` | button | icon | iconOnly: true, variant: "round" | QQC2 RoundButton(icon:) |
| `RowLayout` | hstack |  |  | QtQuick.Layouts RowLayout(spacing: 6) |
| `ScrollView` | scroll | axes |  | QQC2 ScrollView (static) |
| `ScrollablePage` | navstack | title | titleDisplayMode: "inline" | Kirigami.ScrollablePage("Title") { … } — a Page whose content scrolls |
| `SearchField` | textfield | placeholder | kind: "search", placeholder: "Search\u2026" | Kirigami.SearchField(text:) |
| `SelectableLabel` | text | content |  | Kirigami.SelectableLabel |
| `Separator` | divider |  |  | Kirigami.Separator — a 1 px line in the frame colour |
| `ShowDesktopButton` | button | label | icon: "kde.symbol.desktop", label: "Peek at Desktop", variant: "peek" | The Peek at Desktop button at the end of the panel |
| `Slider` | slider | label |  | Slider(value: 40, from: 0, to: 100, ticks: 10) |
| `SpinBox` | textfield | value | kind: "number", trailingIcon: "chevron.up.down" | SpinBox(value: 5, suffix: " px") — up/down arrows on the right |
| `SplitView` | split |  |  | QQC2 SplitView |
| `Splitter` | split |  |  | QSplitter / SplitView: children side by side with a handle; columnWidths: [240, 600] |
| `StatusBar` | toolbar |  | variant: "statusbar" | QStatusBar (Dolphin, Kate): small text on the left, zoom slider and free-space bar on the right |
| `SubtitleDelegate` | listitem | title |  | Kirigami.SubtitleDelegate("Title", subtitle:, icon:) |
| `SwipeListItem` | listitem | title |  | Kirigami.SwipeListItem("Title", subtitle:) actions: { Action… } — inline actions at the end |
| `Switch` | toggle | label |  | Switch("Enable", checked: true) — the indicator sits before the text |
| `SwitchDelegate` | toggle | label |  | SwitchDelegate("Item", checked: true) |
| `SystemMonitorSensor` | stat | label, value |  | A System Monitor sensor face: SystemMonitorSensor("CPU", "23 %", trend: [...]) |
| `SystemTray` | hstack |  |  | The status icons of the panel: SystemTray { Image(systemName: "kde.symbol.volume") … } |
| `TabBar` | tabs |  | placement: "top" | TabBar(selection: "Files") { TabButton("Files") … } |
| `TabButton` | tab | label |  | TabButton("General", icon:) { content } |
| `TabWidget` | tabs |  | placement: "top", variant: "document" | QTabWidget / document tabs (Kate, Konsole): TabWidget { TabButton("main.cpp") { … } } |
| `TableView` | table |  |  | QTableView / TableView(columns: [...], rows: [[...]], selection: [1]) |
| `TaskButton` | button | label | variant: "pinned" | An application in the panel's Icons-Only Task Manager: TaskButton("Dolphin", icon: "kde.dolphin") · .variant(.running) · .variant(.active) for the window with the focus |
| `TextArea` | textfield | text | kind: "multiline" | TextArea(text:, rows: 4) |
| `TextField` | textfield | placeholder |  | TextField("Placeholder", text:, label:) — label: is the FormLayout label |
| `ToolBar` | toolbar |  |  | ToolBar { ToolButton… } — the main window toolbar, merged with the title bar in Plasma 6 |
| `ToolButton` | button | label | variant: "tool" | ToolButton("Split", icon: "view-split-left-right") — flat until hovered; checked: true |
| `ToolTip` | tooltip | text |  | ToolTip("Hint") { target } |
| `ToolViewBar` | vstack |  |  | The buttons of Kate's tool views down the left edge: ToolViewBar { Image(systemName: "kde.symbol.documents") … } |
| `TreeView` | tree |  |  | QTreeView / TreeView { TreeViewItem("src", folder: true) { … } } |
| `TreeViewItem` | treeitem | label |  | TreeViewItem("main.cpp", icon:, expanded:, selected:) |
| `UrlButton` | link | label, destination |  | Kirigami.UrlButton("kde.org") |
| `UrlNavigator` | breadcrumb | items |  | KUrlNavigator — same as Breadcrumb |
| `WindowDecoration` | label | title |  | The title bar of a BreezeWindow with its icon, title and the minimize, maximize and close buttons: WindowDecoration("Home — Dolphin", icon: "kde.dolphin") |

<!-- end catalogue: kde-plasma -->

## mui — Material UI

<!-- catalogue: mui — generate with `mockitdown elements mui --markdown` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | accordion | title |  | Accordion("General settings", subtitle:, expanded: true) { details } |
| `AccordionDetails` | vstack |  | alignment: "stretch" | The content of an Accordion, shown when it is expanded |
| `Alert` | alert | message, title | severity: "success", variant: "standard" | Alert("Saved", severity: "info", title: "Info", variant: "filled", closable: true); Alert("Info", message: "Saved") takes the first argument as the title |
| `AlertTitle` | text | content |  | Bold first line inside an Alert |
| `AppBar` | appbar | title |  | AppBar(title: "Dashboard", menu: true, avatar: "Ana", search: "Search…") { IconButton(…) } · color: "default" |
| `Autocomplete` | select | label | variant: "outlined" | Autocomplete("Movie", value: "Inception") · value: [..] renders chips (multiple) |
| `Avatar` | avatar | name |  | Avatar("Remy Sharp", image: "…") · variant: "rounded" |
| `AvatarGroup` | hstack |  |  | AvatarGroup { Avatar(…) … } — overlapped avatars |
| `Backdrop` | dialog |  | variant: "backdrop" | Backdrop { CircularProgress() } |
| `Badge` | badge | content |  | Badge(4, color: "error") { SvgIcon("mail") } — or .badge(4) on IconButton/Tab/ListItem |
| `BarChart` | chart |  | kind: "bar" | MUI X BarChart(series: [[..], [..]], labels: [..], height: 200) |
| `BottomNavigation` | tabs |  | placement: "bottom" | BottomNavigation(value: 0) { BottomNavigationAction("Recents", icon: "restore") … } |
| `BottomNavigationAction` | tab | label |  | An action of a BottomNavigation bar, its icon over its label: BottomNavigationAction("Recents", icon:) |
| `Box` | vstack |  | alignment: "stretch" | Generic container (a column that stretches its children) |
| `Breadcrumbs` | breadcrumb | items |  | Breadcrumbs(["Home", "Catalog", "Shoes"]) or Link children |
| `Button` | button | label | variant: "text" | Button("Save", variant: "contained", color: "secondary", size: "small", startIcon: "send") |
| `ButtonGroup` | toolbar |  | variant: "outlined" | ButtonGroup(variant: "contained") { Button("One") … } |
| `Card` | card | title | elevation: 1 | Card(title:, subheader:, avatar:, image:) { content } actions: { Button … } headerAction: { IconButton } |
| `CardActions` | hstack |  |  | Row of small buttons at the bottom of a Card |
| `CardContent` | vstack |  | alignment: "stretch" | 16px-padded body of a Card |
| `CardHeader` | card | title |  | CardHeader(title:, subheader:, avatar:) action: { … } |
| `CardMedia` | image | src |  | CardMedia("photo.svg") — 140px cover image (or Card(image:)) |
| `Checkbox` | checkbox | label |  | Checkbox("Remember me", checked: true, color:) |
| `Chip` | chip | label | variant: "filled" | Chip("Active", color: "success", variant: "outlined", onDelete: true, icon:, avatar:) |
| `CircularProgress` | progress |  | kind: "circular" | CircularProgress(value: 75, color:) |
| `Collapse` | group |  |  | The Collapse transition: expands its child from the top; drawn with the child shown |
| `Container` | vstack |  | alignment: "stretch" | Centered, max-width 1200 column with 24px gutters |
| `DataGrid` | table |  |  | MUI X DataGrid(columns:, rows:, checkboxSelection: true, selectedRows: [1], pagination: "…") |
| `DateCalendar` | calendar |  |  | MUI X DateCalendar(value: "2026-11-23", showToday: true) |
| `DatePicker` | datepicker | label | format: "numeric", variant: "outlined" | MUI X DatePicker("Start date", value: "2026-11-23") |
| `DateTimePicker` | datepicker | label | format: "numeric", kind: "datetime", variant: "outlined" | MUI X DateTimePicker: a field for date and time with a picker button: DateTimePicker("Start") |
| `Dialog` | dialog | title |  | Dialog(title:, message:) { content } actions: { Button("Cancel") … } |
| `DialogActions` | hstack |  |  | Right-aligned row of dialog buttons |
| `DialogContent` | vstack |  | alignment: "stretch" | The scrolling body of a Dialog, between DialogTitle and DialogActions |
| `DialogContentText` | text | content |  | Secondary body text of a Dialog |
| `DialogTitle` | text | content |  | Dialog heading (or use Dialog(title:)) |
| `Divider` | divider |  |  | Divider(variant: "inset") · Divider(label: "OR") |
| `Drawer` | sidebar | title | variant: "permanent" | Drawer(title: "Acme") { ListItemButton("Inbox", icon: "inbox").selected() … } · variant: "temporary" floats over a backdrop |
| `Fab` | fab | icon |  | Fab("add", color: "primary") · Fab("navigation", label: "Navigate", variant: "extended") — floats bottom-right; inline: true to place it |
| `Fade` | group |  |  | The Fade transition: fades its child in; drawn with the child shown |
| `FilledInput` | textfield | placeholder | variant: "filled" | The bare input of the filled TextField, without its label: FilledInput("Amount") |
| `FormControl` | vstack |  | alignment: "stretch" | FormControl: groups an input with its InputLabel and FormHelperText; children stack vertically |
| `FormControlLabel` | checkbox | label |  | Checkbox with a label (use Switch(label) for a switch) |
| `FormGroup` | vstack |  | alignment: "leading" | Column of Checkbox / Switch controls; orientation: .horizontal for row |
| `FormHelperText` | text | content |  | Caption under a control; error: true |
| `FormLabel` | text | content |  | Label of a RadioGroup / FormGroup |
| `Gauge` | progress | value | kind: "circular" | MUI X Charts Gauge: a value shown on an arc: Gauge(value: 60) |
| `Grid` | grid | columns |  | Grid(spacing: 16) { Grid(size: 4) { … } } — 12-column grid, items span size: |
| `Grow` | group |  |  | The Grow transition: expands and fades its child in from the centre; drawn with the child shown |
| `IconButton` | button | icon | iconOnly: true | IconButton("delete", color: "primary", size: "small") |
| `ImageList` | grid | columns |  | ImageList(columns: 3) { ImageListItem("photo.svg") … } |
| `ImageListItem` | image | src |  | A tile of an ImageList: ImageListItem(src: "…") |
| `Input` | textfield | placeholder | variant: "standard" | The bare input of the standard (underlined) TextField: Input("Amount") |
| `InputBase` | textfield | placeholder | variant: "base" | InputBase: an input without any border or underline, for custom fields such as a search bar |
| `InputLabel` | text | content |  | The label of a FormControl's input: InputLabel("Age") |
| `LineChart` | chart |  | kind: "line" | MUI X Charts LineChart: LineChart(values: [..], labels: [..]) or series: |
| `LinearProgress` | progress |  |  | LinearProgress(value: 60) · no value = indeterminate |
| `Link` | link | label, href |  | Link("Terms", href: "…") — a Typography link in the primary colour; .variant(.always/.hover/.none) is MUI's underline: |
| `List` | list |  |  | List { ListItem(…) … } · .dense() · List(header: "Folders") |
| `ListItem` | listitem | primary |  | ListItem("Inbox", secondary: "…", icon: "inbox", avatar: "Ana") { secondary action } |
| `ListItemAvatar` | avatar | name |  | Leading avatar of a ListItem |
| `ListItemButton` | listitem | primary |  | Clickable ListItem; .selected() tints it |
| `ListItemIcon` | icon | name |  | Leading icon of a ListItem (56px column) |
| `ListItemText` | listitem | primary |  | ListItemText(primary:, secondary:) inside a ListItem |
| `ListSubheader` | text | content |  | Section heading inside a List |
| `LoadingButton` | button | label | loading: true, variant: "contained" | Button with a progress spinner (Button loading:) |
| `Masonry` | grid | columns |  | MUI Lab Masonry: children in columns of varying height: Masonry(columns: 3) { … } |
| `Menu` | menu | label |  | Menu(icon: "more_vert", open: true) { MenuItem("Edit", icon: "edit") … } |
| `MenuItem` | menuitem | label |  | MenuItem("Profile", icon:, shortcut: "⌘P").selected() |
| `MenuList` | menu |  |  | A standalone menu surface |
| `MobileStepper` | pagination |  |  | MobileStepper(count: 4, page: 2) — dots with Back/Next |
| `Modal` | dialog | title |  | Modal: the low-level layer under Dialog, a backdrop with content over it; drawn as a dialog |
| `NativeSelect` | select | label | variant: "standard" | NativeSelect: a select drawn by the browser's native <select>, underlined: NativeSelect("Age") |
| `OutlinedInput` | textfield | placeholder | variant: "outlined" | The bare input of the outlined TextField, without its label: OutlinedInput("Amount") |
| `Pagination` | pagination |  |  | Pagination(count: 10, page: 2, color: "primary", shape: "rounded") |
| `Paper` | card |  | elevation: 1 | Paper(elevation: 3) { … } — surface with no padding; variant: "outlined" |
| `PieChart` | chart |  | kind: "pie" | MUI X PieChart(values: [..], labels: [..]) |
| `Placeholder` | placeholder | label |  | A labelled grey box for content to come (not an MUI component): Placeholder("Map") |
| `Popover` | menu | label |  | Popover: content in a floating paper anchored to an element: Popover("Options") { … } |
| `Radio` | radio | label |  | A single radio button: Radio("Female", checked: true); use in a RadioGroup with FormControlLabel |
| `RadioGroup` | radiogroup | label |  | RadioGroup("Gender", options: [..], value: "Female") · orientation: .horizontal for row |
| `Rating` | rating | value |  | Rating(value: 3.5, max: 5, size: "small") |
| `Select` | select | label | variant: "outlined" | Select("Age", options: ["Ten", "Twenty"], value: "Twenty", open: true) |
| `Skeleton` | shape |  | shape: "rectangle", variant: "text" | Skeleton(variant: "circular").frame(width: 40, height: 40) |
| `Slide` | group |  |  | The Slide transition: slides its child in from an edge; drawn with the child shown |
| `Slider` | slider |  |  | Slider(value: 30, min: 0, max: 100, color:) · value: [20, 37] for a range |
| `Snackbar` | toast | message |  | Snackbar("Note archived", action: "UNDO", closable: true) · position: .bottomCenter |
| `SparkLineChart` | chart |  | kind: "sparkline" | MUI X Charts SparkLineChart: a small line chart without axes: SparkLineChart(values: [..]) |
| `SpeedDial` | fab | icon | color: "primary" | SpeedDial: a floating action button that opens a set of related actions: SpeedDial(icon: "add") |
| `Stack` | vstack |  | alignment: "stretch" | Stack(spacing: 16) · orientation: .horizontal for direction="row" (spacing in px) |
| `StaticDatePicker` | calendar |  |  | MUI X StaticDatePicker: the date picker's calendar shown inline, without a field |
| `Step` | text | label |  | Stepper { Step("Shipping") … } (or steps: [..]) |
| `StepLabel` | text | label |  | The label of a Step in a Stepper: StepLabel("Select campaign settings") |
| `Stepper` | steps | steps |  | Stepper(["Shipping", "Payment", "Review"], activeStep: 1) · orientation: .vertical |
| `SvgIcon` | icon | name |  | Material icon by name: SvgIcon("inbox") |
| `SwipeableDrawer` | sidebar | title | variant: "temporary" | SwipeableDrawer: a temporary Drawer that can be opened and closed by swiping: SwipeableDrawer("Menu") { … } |
| `Switch` | toggle | label |  | Switch("Wi-Fi", checked: true) · labelPlacement: .start |
| `Tab` | tab | label |  | Tab("Favorites", icon: "favorite") { panel } |
| `TabList` | tabs | items | placement: "top" | MUI Lab TabList: the Tabs of a TabContext: TabList(["Item One", "Item Two"], selection:) |
| `TabPanel` | vstack |  | alignment: "stretch" | MUI Lab TabPanel: the content of one tab inside a TabContext |
| `Table` | table |  |  | Table(columns: [..], rows: [[..]], size: "small") or TableRow { TableCell … } children |
| `TableCell` | text | content |  | Cell inside TableRow |
| `TableContainer` | card |  | elevation: 1 | Paper around a Table |
| `TablePagination` | pagination | summary |  | TablePagination("Rows per page: 10 ▾    1–10 of 100") — the label, then prev/next |
| `TableRow` | tablerow |  |  | A row of a Table: TableRow { TableCell(…) … } |
| `Tabs` | tabs | items | placement: "top" | Tabs(["Account", "Security"], value: 0) or Tabs { Tab("One") { panel } } |
| `TextField` | textfield | label | variant: "outlined" | TextField("Email", value: "…", helperText:, error: true, prefix: "$", size: "small", multiline via kind: .multiline) |
| `TextareaAutosize` | textfield | placeholder | kind: "multiline", variant: "outlined" | TextareaAutosize: a textarea that grows with its text: TextareaAutosize("Minimum 3 rows") |
| `TimePicker` | datepicker | label | kind: "time", variant: "outlined" | MUI X TimePicker: a field with a clock button that opens a time view: TimePicker("Basic time picker") |
| `Timeline` | steps | steps | orientation: "vertical" | MUI Lab Timeline: events down a line with dots: Timeline(["Eat", "Code", "Sleep"]) |
| `ToggleButton` | button | label |  | ToggleButton(icon: "format_bold").selected() |
| `ToggleButtonGroup` | segmented | items |  | ToggleButtonGroup(["Web", "Android", "iOS"], value: "Web") — items may be ["icon": …] dicts |
| `Toolbar` | toolbar |  |  | Toolbar { IconButton; Typography; Spacer(); Button } |
| `Tooltip` | tooltip | title |  | Tooltip("Delete") { IconButton("delete") } · placement: .bottom |
| `Typography` | text | content | variant: "body1" | Typography("Title", variant: "h5", color: "text.secondary") |
| `Zoom` | group |  |  | The Zoom transition: scales its child in from the centre; drawn with the child shown |

<!-- end catalogue: mui -->

## angular-material — Angular Material

<!-- catalogue: angular-material — generate with `mockitdown elements angular-material --markdown` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `MatAccordion` | vstack |  | alignment: "stretch", spacing: 0 | mat-accordion: MatExpansionPanel children |
| `MatActionList` | list |  |  | mat-action-list: rows that are buttons |
| `MatAutocomplete` | select | label | variant: "fill" | input with matAutocomplete: value: (typed text), options:, open: true |
| `MatBadge` | badge | text |  | matBadge content (usually .badge(n) on a button or icon) |
| `MatBottomSheet` | dialog | title | variant: "sheet" | MatBottomSheet content: list or actions |
| `MatButton` | button | label | variant: "text" | button matButton="text/filled/tonal/outlined/elevated" · .variant(.filled) or variant: "filled" |
| `MatButtonToggle` | button | label | variant: "toggle" | mat-button-toggle |
| `MatButtonToggleGroup` | segmented | items |  | mat-button-toggle-group: items: [..] or MatButtonToggle children, value: |
| `MatCalendar` | calendar |  |  | mat-calendar: selection:, range: [a, b] |
| `MatCard` | card | title | variant: "raised" | mat-card: title:, subtitle:, avatar:, image:, children = content, actions: slot; appearance raised/outlined/filled |
| `MatCardActions` | hstack |  | spacing: 8 | mat-card-actions |
| `MatCardAvatar` | avatar | name |  | img mat-card-avatar |
| `MatCardContent` | vstack |  | alignment: "leading" | mat-card-content |
| `MatCardHeader` | hstack |  | spacing: 16 | mat-card-header |
| `MatCardImage` | image | name |  | img mat-card-image |
| `MatCardSubtitle` | text | content | font: "titleSmall" | mat-card-subtitle |
| `MatCardTitle` | text | content | font: "titleLarge" | mat-card-title |
| `MatCell` | text | content |  | td mat-cell |
| `MatCheckbox` | checkbox | label |  | mat-checkbox: checked:, .state(.indeterminate) |
| `MatChip` | chip | label | variant: "assist" | mat-chip (assist/suggestion): systemImage: |
| `MatChipGrid` | hstack |  | spacing: 8, wrap: true | mat-chip-grid: MatChipRow children (input chips) |
| `MatChipListbox` | hstack |  | spacing: 8, wrap: true | mat-chip-listbox: MatChipOption children |
| `MatChipOption` | chip | label | variant: "filter" | mat-chip-option (filter): selected: |
| `MatChipRow` | chip | label | removable: true, variant: "input" | mat-chip-row (input chip with remove icon): avatar: |
| `MatChipSet` | hstack |  | spacing: 8, wrap: true | mat-chip-set: MatChip children |
| `MatColumnDef` | tablecolumn | title |  | ng-container matColumnDef |
| `MatDateRangeInput` | datepicker | label | variant: "fill" | mat-date-range-input: selection: "11/3/2026 – 11/9/2026" |
| `MatDateRangePicker` | calendar |  |  | mat-date-range-picker panel: range: [a, b] |
| `MatDatepicker` | datepicker | label | variant: "fill" | input [matDatepicker] + toggle: selection: "2026-11-23" |
| `MatDialog` | dialog | title |  | MatDialog content: title (mat-dialog-title), message:, children (mat-dialog-content), actions: slot (mat-dialog-actions) |
| `MatDialogActions` | hstack |  | spacing: 8 | mat-dialog-actions |
| `MatDialogContent` | vstack |  | alignment: "leading" | mat-dialog-content |
| `MatDivider` | divider |  |  | mat-divider; .variant(.inset) |
| `MatDrawer` | sidebar | title | variant: "side" | mat-drawer |
| `MatDrawerContainer` | split |  |  | mat-drawer-container |
| `MatDrawerContent` | vstack |  | alignment: "stretch" | mat-drawer-content |
| `MatExpansionPanel` | accordion | title |  | mat-expansion-panel: title, description:, expanded:, children = body |
| `MatExtendedFab` | fab | label |  | button matFab extended: MatExtendedFab("Compose", icon: "edit") |
| `MatFab` | fab | icon |  | button matFab (floats bottom-trailing; inline: true to place in flow) |
| `MatFlatButton` | button | label | variant: "filled" | mat-flat-button (= matButton="filled") |
| `MatFormField` | textfield | label | variant: "fill" | mat-form-field + matInput: label (mat-label), text:, placeholder:, helper: (mat-hint), error: (mat-error); .appearance(.outline) |
| `MatGridList` | grid | columns | spacing: 4 | mat-grid-list: MatGridList(4) { MatGridTile … } (cols as first argument) |
| `MatGridTile` | placeholder | label |  | mat-grid-tile: a tile; children overlay it |
| `MatHeaderCell` | tablecolumn | title |  | th mat-header-cell |
| `MatHorizontalStepper` | tabs |  | placement: "top", variant: "stepper" | mat-stepper orientation=horizontal |
| `MatIcon` | icon | name |  | mat-icon: Material Icons/Symbols name, e.g. MatIcon("home") |
| `MatIconButton` | button | icon | iconOnly: true, variant: "icon" | button matIconButton: MatIconButton("more_vert") |
| `MatInput` | textfield | label | variant: "fill" | input matInput inside its mat-form-field (same as MatFormField) |
| `MatList` | list |  |  | mat-list: MatListItem children; .variant(.dense) |
| `MatListItem` | listitem | title |  | mat-list-item: title, subtitle: (matListItemLine), systemImage: (matListItemIcon), avatar:, detail: (matListItemMeta) |
| `MatListOption` | listitem | title | checkbox: true | mat-list-option: checked:, subtitle:; checkbox after the text |
| `MatListSubheader` | text | content |  | matSubheader: section heading inside a list |
| `MatMenu` | menu | label |  | mat-menu + [matMenuTriggerFor]: label or systemImage: (icon trigger), open: true, MatMenuItem children |
| `MatMenuItem` | menuitem | label |  | button mat-menu-item: systemImage:, disabled |
| `MatMiniFab` | fab | icon | size: "small" | button matMiniFab |
| `MatNavList` | list |  | variant: "nav" | mat-nav-list: MatListItem rows, the selected one `.selected()` (activated) |
| `MatNestedTreeNode` | navitem | label |  | mat-nested-tree-node |
| `MatOption` | text | content |  | mat-option |
| `MatPaginator` | pagination | summary |  | mat-paginator: MatPaginator("1 – 10 of 100") |
| `MatProgressBar` | progress |  |  | mat-progress-bar: value: 0…100; no value = indeterminate |
| `MatProgressSpinner` | progress |  | variant: "circular" | mat-progress-spinner / mat-spinner: value: |
| `MatRadioButton` | radio | label |  | mat-radio-button: checked: |
| `MatRadioGroup` | radiogroup | label |  | mat-radio-group: options: [..] or MatRadioButton children, value: |
| `MatRaisedButton` | button | label | variant: "elevated" | mat-raised-button (= matButton="elevated") |
| `MatRow` | tablerow |  |  | tr mat-row: cells as children |
| `MatSelect` | select | label | variant: "fill" | mat-select in a mat-form-field: options: [..] or MatOption children, value:, open: true |
| `MatSelectionList` | list |  | variant: "selection" | mat-selection-list: MatListOption children |
| `MatSidenav` | sidebar | title | variant: "side" | mat-sidenav: title:, header:/footer: slots, children (usually a MatNavList) |
| `MatSidenavContainer` | split |  |  | mat-sidenav-container: MatSidenav { … } then MatSidenavContent { … } |
| `MatSidenavContent` | vstack |  | alignment: "stretch" | mat-sidenav-content: the main area beside the sidenav |
| `MatSlideToggle` | toggle | label |  | mat-slide-toggle: isOn: / checked: |
| `MatSlider` | slider |  |  | mat-slider: value:, min:, max:, ticks: (showTickMarks), value: [a, b] for a range |
| `MatSnackBar` | toast | message |  | MatSnackBar: message, action: "Undo" |
| `MatSortHeader` | tablecolumn | title |  | th mat-sort-header (sorted column: MatTable sortColumn:) |
| `MatSpinner` | progress |  | variant: "circular" | mat-spinner (indeterminate) |
| `MatStep` | tab | label |  | mat-step: label, children = step content |
| `MatStepper` | tabs |  | placement: "top", variant: "stepper" | mat-stepper: MatStep children, selection: index; orientation: .vertical |
| `MatStepperHeader` | steps | steps |  | Step header only: steps: [..], current: |
| `MatStrokedButton` | button | label | variant: "outlined" | mat-stroked-button (= matButton="outlined") |
| `MatTab` | tab | label |  | mat-tab: label, systemImage:, children = content |
| `MatTabGroup` | tabs |  | placement: "top" | mat-tab-group: MatTab children, selectedIndex via selection: |
| `MatTabLink` | tab | label |  | a mat-tab-link |
| `MatTabNavBar` | tabs | items | placement: "top" | nav mat-tab-nav-bar: items: [..] or MatTabLink children |
| `MatTable` | table |  |  | mat-table: columns:, rows:, selectable: (SelectionModel), sortColumn: (matSort), toolbar:/footer: slots |
| `MatTextarea` | textfield | label | kind: "multiline", variant: "fill" | textarea matInput (cdkTextareaAutosize): rows: |
| `MatTimepicker` | datepicker | label | kind: "time", variant: "fill" | input [matTimepicker]: selection: "9:30 AM" |
| `MatTonalButton` | button | label | variant: "tonal" | matButton="tonal" |
| `MatToolbar` | appbar | title |  | mat-toolbar: title, navigationIcon:, menu: true, children = actions; .color(.primary) |
| `MatToolbarRow` | toolbar |  |  | mat-toolbar-row: a row of a multi-row toolbar |
| `MatTooltip` | tooltip | text | placement: "bottom" | [matTooltip]: MatTooltip("Delete") { MatIconButton("delete") } |
| `MatTree` | vstack |  | alignment: "stretch", spacing: 0 | mat-tree: nested MatTreeNode children |
| `MatTreeNode` | navitem | label |  | mat-tree-node: label, systemImage:, nested nodes as children, expanded: |
| `MatVerticalStepper` | tabs |  | orientation: "vertical", placement: "top", variant: "stepper" | mat-stepper orientation=vertical |

<!-- end catalogue: angular-material -->

## sapui5 — SAPUI5 (Fiori Horizon)

<!-- catalogue: sapui5 — generate with `mockitdown elements sapui5 --markdown` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ActionListItem` | listitem | title |  | sap.m.ActionListItem: centered action text |
| `ActionSheet` | menu |  |  | sap.m.ActionSheet: a menu of buttons |
| `AnchorBar` | tabs | items |  | sap.uxap.AnchorBar(items: [section titles], selection:) |
| `App` | vstack |  | alignment: "stretch", spacing: 0 | sap.m.App: the root container |
| `Avatar` | avatar | initials |  | sap.m.Avatar(initials, src:); .displayShape(.Square), .displaySize(.L), .backgroundColor(.Accent6) |
| `AvatarGroup` | hstack |  |  | sap.f.AvatarGroup |
| `Bar` | toolbar |  |  | sap.m.Bar: left/middle/right content; use ToolbarSpacer between |
| `Breadcrumbs` | breadcrumb | items |  | sap.m.Breadcrumbs(items: [..., current]) |
| `BusyIndicator` | progress | label | variant: "circular" | sap.m.BusyIndicator: three pulsing dots |
| `Button` | button | text |  | sap.m.Button; .type(.Emphasized) etc.; icon: "sap-icon://add" |
| `Calendar` | calendar |  |  | sap.ui.unified.Calendar(selection: "2026-11-24") |
| `Card` | card | title, subtitle |  | sap.f.Card(title, subtitle, icon:, status:) { content } |
| `Carousel` | scroll |  | axes: "horizontal" | sap.m.Carousel { Image(…) … }: first page + page indicator |
| `CheckBox` | checkbox | label |  | sap.m.CheckBox("text", selected: true) |
| `Column` | tablecolumn | title |  | sap.m.Column(header text, alignment: .End) |
| `ColumnListItem` | tablerow |  |  | sap.m.ColumnListItem { cells } |
| `ComboBox` | select | label |  | sap.m.ComboBox: typeable select |
| `CustomListItem` | listitem |  |  | sap.m.CustomListItem { any content } |
| `DatePicker` | datepicker | label |  | sap.m.DatePicker(value: "2026-11-24") |
| `DateRangeSelection` | datepicker | label |  | sap.m.DateRangeSelection(value: "Nov 1 – Nov 30, 2026") |
| `DateTimePicker` | datepicker | label | kind: "datetime" | sap.m.DateTimePicker |
| `Dialog` | dialog | title |  | sap.m.Dialog(title, state:, buttons: [...]) { content } actions: { buttons } |
| `DisplayListItem` | listitem | label, detail |  | sap.m.DisplayListItem(label, value) |
| `DynamicPage` | vstack |  | alignment: "stretch", spacing: 0 | sap.f.DynamicPage { DynamicPageTitle; DynamicPageHeader; content } |
| `DynamicPageHeader` | vstack |  | alignment: "stretch" | sap.f.DynamicPageHeader: collapsible header content (filter bar, key facts) |
| `DynamicPageTitle` | card | title, subtitle |  | sap.f.DynamicPageTitle(heading, subtitle) { key info } actions: { buttons } |
| `ExpandableText` | text | content |  | sap.m.ExpandableText |
| `FeedListItem` | listitem | title, subtitle |  | sap.m.FeedListItem(sender, text, avatar:, detail: timestamp) |
| `FileUploader` | textfield | placeholder | trailingIcon: "sap-icon://upload" | sap.ui.unified.FileUploader |
| `FilterBar` | toolbar |  |  | sap.ui.comp FilterBar: labelled filter fields + Go |
| `FlexBox` | hstack |  |  | sap.m.FlexBox; wrap: true wraps |
| `FlexibleColumnLayout` | split |  | variant: "TwoColumnsMidExpanded" | sap.f.FlexibleColumnLayout { begin } { mid } { end } as children; .layout(.TwoColumnsBeginExpanded) |
| `Form` | form | title |  | sap.ui.layout.form.Form { FormContainer { FormElement } } |
| `FormContainer` | section | title |  | sap.ui.layout.form.FormContainer |
| `FormElement` | labeled | label |  | sap.ui.layout.form.FormElement(label) { fields } |
| `FormattedText` | text | content |  | sap.m.FormattedText (inline **bold**, *italic*, `code`, [link](…)) |
| `GenericTag` | chip | label |  | sap.m.GenericTag |
| `GenericTile` | card | title, subtitle |  | sap.m.GenericTile(header, subheader, icon:) { TileContent(footer:) { NumericContent } }; .frameType(.TwoByOne) |
| `GroupHeaderListItem` | listitem | title |  | sap.m.GroupHeaderListItem |
| `HBox` | hstack |  |  | sap.m.HBox (FlexBox, row) |
| `Icon` | icon | name |  | sap.ui.core.Icon("sap-icon://home") |
| `IconTabBar` | tabs | items |  | sap.m.IconTabBar(selection:) { IconTabFilter(…) } |
| `IconTabFilter` | tab | text |  | sap.m.IconTabFilter(text, icon:) { content }; .count(12) |
| `IllustratedMessage` | dropzone | title | icon: "sap-icon://search" | sap.m.IllustratedMessage(title, description:, icon:) { additional buttons } |
| `Image` | image | src |  | sap.m.Image(src) |
| `InfoLabel` | badge | text |  | sap.tnt.InfoLabel; .colorScheme(.c7) or color: 1…10 |
| `Input` | textfield | placeholder |  | sap.m.Input(placeholder, value:, label:); .valueState(.Error), error: "text" for the value state message |
| `InputListItem` | listitem | label |  | sap.m.InputListItem(label) { control } |
| `Item` | text | text |  | sap.ui.core.Item: an option of Select / ComboBox / SegmentedButton |
| `Label` | text | content |  | sap.m.Label: field caption in sapContent_LabelColor |
| `Link` | link | text, href |  | sap.m.Link |
| `List` | list |  |  | sap.m.List(header:) { StandardListItem … } |
| `MaskInput` | textfield | placeholder |  | sap.m.MaskInput |
| `Menu` | menu | label |  | sap.m.Menu (standalone without a label) |
| `MenuButton` | menu | label |  | sap.m.MenuButton { MenuItem(…) }; open: true shows the menu |
| `MenuItem` | menuitem | text |  | sap.m.MenuItem(text, icon:) |
| `MessageBox` | dialog | title |  | sap.m.MessageBox(title, message:, state: .Error/.Warning/.Success/.Information, icon:, buttons:) |
| `MessageItem` | listitem | title |  | sap.m.MessageItem(title, subtitle:, icon:, status:) |
| `MessagePopover` | dialog | title | variant: "popover" | sap.m.MessagePopover { MessageItem … } |
| `MessageStrip` | alert | text |  | sap.m.MessageStrip(text, type: .Information/.Success/.Warning/.Error, showCloseButton:) |
| `MessageToast` | toast | message |  | sap.m.MessageToast("Saved") |
| `MultiComboBox` | select | label |  | sap.m.MultiComboBox(selection: ["A", "B"]): tokens in the field |
| `MultiInput` | select | label | trailingIcon: "sap-icon://value-help" | sap.m.MultiInput(selection: [tokens]) with value help |
| `NavigationList` | group |  |  | sap.tnt.NavigationList |
| `NavigationListItem` | navitem | label |  | sap.tnt.NavigationListItem(text, icon:) with nested items |
| `NotificationListItem` | listitem | title |  | sap.m.NotificationListItem(title, description:, avatar:, detail: time, status: .Error) |
| `NumericContent` | labeled | value, label |  | sap.m.NumericContent(value, scale, color: .Good/.Critical/.Error); .indicator(.Up) |
| `ObjectAttribute` | labeled | title, text |  | sap.m.ObjectAttribute(title, text) → “Title: text” |
| `ObjectHeader` | card | title, status |  | sap.m.ObjectHeader(title, number) { ObjectAttribute; ObjectStatus } |
| `ObjectIdentifier` | labeled | title, text |  | sap.m.ObjectIdentifier(title, text): bold title over a grey text |
| `ObjectListItem` | listitem | title, detail |  | sap.m.ObjectListItem(title, number) { ObjectAttribute; ObjectStatus } |
| `ObjectMarker` | badge | text | icon: "sap-icon://favorite" | sap.m.ObjectMarker (Favorite, Flagged, Draft …) |
| `ObjectNumber` | labeled | value, label |  | sap.m.ObjectNumber("1,250.00", "EUR", state:) |
| `ObjectPageDynamicHeaderTitle` | card | title, subtitle |  | alias of ObjectPageHeader |
| `ObjectPageHeader` | card | title, subtitle |  | sap.uxap.ObjectPageDynamicHeaderTitle(title, subtitle, avatar:) { header facts } actions: { … } |
| `ObjectPageLayout` | vstack |  | alignment: "stretch", spacing: 0 | sap.uxap.ObjectPageLayout { ObjectPageHeader; AnchorBar; ObjectPageSection … } |
| `ObjectPageSection` | section | title |  | sap.uxap.ObjectPageSection(title) { content } |
| `ObjectPageSubSection` | section | title |  | sap.uxap.ObjectPageSubSection |
| `ObjectStatus` | badge | text |  | sap.m.ObjectStatus(text, state: .Success/.Warning/.Error/.Information/.Indication05, icon:); .inverted() |
| `OverflowToolbar` | toolbar |  |  | sap.m.OverflowToolbar: header toolbar of tables and lists |
| `OverflowToolbarButton` | button | icon | iconOnly: true, variant: "Transparent" | sap.m.OverflowToolbarButton: icon-only transparent button |
| `Page` | navstack | title | titleDisplayMode: "inline" | sap.m.Page: header Bar with title (start-aligned in Horizon), content; back: true shows the nav button |
| `Panel` | accordion | title | expanded: true | sap.m.Panel(headerText, expanded:) |
| `Popover` | dialog | title | variant: "popover" | sap.m.Popover |
| `ProductSwitch` | grid |  | columns: 4 | sap.f.ProductSwitch { ProductSwitchItem(title, icon:) } |
| `ProductSwitchItem` | button | text |  | sap.f.ProductSwitchItem |
| `ProgressIndicator` | progress | value | showValue: true | sap.m.ProgressIndicator(value: 60, state: .Success) |
| `RadioButton` | radio | label |  | sap.m.RadioButton("text", selected: true) |
| `RadioButtonGroup` | radiogroup | label |  | sap.m.RadioButtonGroup(options: [...], selection: 0) |
| `RangeSlider` | slider |  |  | sap.m.RangeSlider(value: [20, 60], in: 0...100) |
| `RatingIndicator` | rating | value |  | sap.m.RatingIndicator(value: 4, max: 5) |
| `ResponsivePopover` | dialog | title | variant: "popover" | sap.m.ResponsivePopover |
| `ScrollContainer` | scroll | axes |  | sap.m.ScrollContainer |
| `SearchField` | textfield | placeholder | kind: "search" | sap.m.SearchField (magnifier at the end) |
| `SegmentedButton` | segmented | items |  | sap.m.SegmentedButton(items: [...], selection:) or SegmentedButtonItem children |
| `SegmentedButtonItem` | button | text |  | sap.m.SegmentedButtonItem |
| `Select` | select | label |  | sap.m.Select(selection:) { Item("…") } |
| `Shell` | vstack |  | alignment: "stretch", spacing: 0 | sap.m.Shell: letterboxed app root |
| `ShellBar` | appbar | title |  | sap.f.ShellBar(title, secondaryTitle:, logo:, search:, notifications: 3, avatar: "JD") { extra buttons, e.g. product switch } |
| `SideNavigation` | sidebar | title |  | sap.tnt.SideNavigation(selection:) { NavigationListItem … } footer: { fixed items } |
| `SimpleForm` | form | title |  | sap.ui.layout.form.SimpleForm(title) { Title; Label; Input … }: labels at the start on desktop |
| `Slider` | slider |  |  | sap.m.Slider(value: 30, in: 0...100) |
| `SplitApp` | split |  |  | sap.m.SplitApp: master + detail |
| `SplitContainer` | split |  |  | sap.m.SplitContainer |
| `StandardListItem` | listitem | title |  | sap.m.StandardListItem(title, description:, icon:, info:, status:, count:); .type(.Navigation) |
| `StepInput` | stepper | label |  | sap.m.StepInput(value: 3): − value + in one field |
| `Switch` | toggle | label |  | sap.m.Switch(isOn: true) |
| `TabContainer` | tabs | items |  | sap.m.TabContainer |
| `TabContainerItem` | tab | text |  | sap.m.TabContainerItem |
| `Table` | table |  |  | sap.m.Table(selectable:) { Column(…) … ColumnListItem { cells } } header: { OverflowToolbar } |
| `Text` | text | content |  | sap.m.Text |
| `TextArea` | textfield | value | kind: "multiline" | sap.m.TextArea(value, rows:) |
| `TileContent` | section | footer |  | sap.m.TileContent(footer, unit:) { NumericContent } |
| `TimePicker` | datepicker | label | kind: "time" | sap.m.TimePicker |
| `Title` | text | content | style: "H5" | sap.m.Title; level: .H1 … .H6 (or .titleStyle(.H3)) sets the size |
| `ToggleButton` | toggle | label | variant: "button" | sap.m.ToggleButton; .pressed() shows the pressed state |
| `Token` | chip | text | removable: true | sap.m.Token |
| `Tokenizer` | hstack |  | spacing: 4, wrap: true | sap.m.Tokenizer { Token(…) } |
| `ToolHeader` | appbar | title |  | sap.tnt.ToolHeader |
| `ToolPage` | vstack |  | alignment: "stretch", spacing: 0 | sap.tnt.ToolPage { ToolHeader; HStack { SideNavigation; content } } |
| `Toolbar` | toolbar |  |  | sap.m.Toolbar |
| `ToolbarSeparator` | divider |  |  | sap.m.ToolbarSeparator |
| `ToolbarSpacer` | spacer |  |  | sap.m.ToolbarSpacer: pushes the following content to the end |
| `UploadSet` | dropzone | label |  | sap.m.upload.UploadSet drop area |
| `VBox` | vstack |  | alignment: "leading" | sap.m.VBox (FlexBox, column) |
| `VariantManagement` | menu | label |  | sap.ui.fl VariantManagement (“Standard ▾” title) |
| `Wizard` | tabs |  |  | sap.m.Wizard(selection: 1) { WizardStep(title) { content } … }: numbered progress navigator |
| `WizardStep` | tab | title |  | sap.m.WizardStep(title) { content } |

<!-- end catalogue: sapui5 -->

## bootstrap — Bootstrap 5.3

<!-- catalogue: bootstrap — generate with `mockitdown elements bootstrap --markdown` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | vstack |  | alignment: "stretch", spacing: 0 | Accordion { AccordionItem… } · .flush() |
| `AccordionItem` | accordion | title |  | AccordionItem("Item #1", expanded: true) { body } |
| `Alert` | alert | message, title | showIcon: false, variant: "primary" | Alert("Saved!", variant: "success", title:, dismissible: true) { AlertLink… }; Alert("Heads up!", message: "…") takes the first argument as the title |
| `AlertHeading` | text | content | font: "h4" | An alert heading |
| `AlertLink` | link | label |  | A bold link coloured for its alert |
| `Badge` | badge | text | color: "primary" | Badge("New").bg(.success) · .pill() · variant: "subtle" (bg-*-subtle text-*-emphasis) |
| `Breadcrumb` | breadcrumb | items |  | Breadcrumb(["Home", "Library", "Data"]) or BreadcrumbItem children |
| `BreadcrumbItem` | text | content |  | One breadcrumb (the last is the active page) |
| `Button` | button | label | variant: "primary" | Button("Save", variant: "outline-secondary", size: "sm", systemImage:) · .active() · disabled: true |
| `ButtonGroup` | toolbar |  | variant: "group" | Joined buttons; size: "sm"/"lg" on the buttons |
| `ButtonToolbar` | toolbar |  |  | A row of button groups |
| `Card` | card | title |  | Card("Title", subtitle:, image:) { body } footer: { … } · header: { Text("Featured") } draws a header band |
| `CardBody` | group |  |  | Layout-only wrapper (the Card's children are its body) |
| `CardGroup` | hstack |  | spacing: 0 | Cards joined edge to edge |
| `CardImg` | image | name |  | An image inside a card body |
| `CardLink` | link | label |  | card-link |
| `CardSubtitle` | text | content | font: "h6" | card-subtitle (muted) |
| `CardText` | text | content |  | card-text |
| `CardTitle` | text | content | font: "h5" | card-title inside a body |
| `Carousel` | card | title |  | One carousel slide: Carousel("First slide", subtitle:, image:, mediaHeight:) with indicators and controls |
| `CloseButton` | button |  | icon: "xmark", iconOnly: true, variant: "close" | The btn-close × |
| `Col` | vstack | level |  | Grid column: Col() is equal width, Col(6) or .md(6) spans 6 of 12, Col("auto") sizes to content |
| `Container` | vstack |  |  | Centered, padded page container (max 1140px on desktop); .fluid() for full width |
| `Dropdown` | menu | title | variant: "primary" | Dropdown("Actions", open: true) { DropdownItem… } |
| `DropdownButton` | menu | title | variant: "primary" | DropdownButton("Filter", variant: "outline-secondary", open: true) { DropdownItem… } |
| `DropdownDivider` | divider |  |  | Separator inside a dropdown |
| `DropdownHeader` | text | content |  | Small muted heading inside a dropdown |
| `DropdownItem` | menuitem | label |  | DropdownItem("Edit", systemImage:) · .active() · disabled: true |
| `DropdownItemText` | text | content |  | Non-interactive text inside a dropdown |
| `DropdownMenu` | menu |  |  | A static, always-visible dropdown menu |
| `DropdownToggle` | button | label | dropdown: true, variant: "primary" | A button with a caret |
| `Figure` | vstack |  | alignment: "leading", spacing: 8 | Figure { FigureImage(…); FigureCaption(…) } |
| `FigureCaption` | text | content |  | figure-caption (muted, small) |
| `FigureImage` | image | name |  | figure-img |
| `FloatingLabel` | textfield | label | variant: "floating" | FloatingLabel("Email address", text: "name@example.com") |
| `Form` | form |  |  | Form { FormGroup… ; Button } (no padding; 16px between groups) |
| `FormCheck` | toggle | label | variant: "checkbox" | Checkbox: FormCheck("Remember me", checked: true) |
| `FormControl` | textfield | placeholder |  | FormControl("name@example.com", label:, text:, type: "email"/"password"/"textarea", size: "sm"/"lg", helper:) · .isInvalid() · .plaintext() |
| `FormControlFeedback` | text | content |  | invalid-feedback text; kind: "valid" for valid-feedback |
| `FormFloating` | group |  |  | Layout-only wrapper |
| `FormGroup` | vstack |  | alignment: "stretch", spacing: 0 | A label + control + help text group |
| `FormLabel` | text | content |  | A form label |
| `FormRadio` | radio | label |  | Radio (Form.Check type="radio"): FormRadio("Credit card", checked: true) |
| `FormRange` | slider | label |  | FormRange("Volume", value: 40, in: 0...100) |
| `FormSelect` | select | selection |  | FormSelect("Choose…", label:) { Text("One") … } · open: true |
| `FormSwitch` | toggle | label |  | Switch: FormSwitch("Notifications", checked: true) |
| `FormText` | text | content |  | Muted help text under a control |
| `Image` | image | name |  | Image("photo.jpg") · .rounded() · .roundedCircle() · .thumbnail() · .fluid() |
| `InputGroup` | hstack |  | spacing: 0 | InputGroup { InputGroupText("@"); FormControl("Username") } — joined controls |
| `InputGroupText` | text | content |  | An add-on box inside an InputGroup |
| `ListGroup` | list |  |  | ListGroup { ListGroupItem… } · .flush() · .numbered() · .horizontal() |
| `ListGroupItem` | listitem | title |  | ListGroupItem("Inbox", subtitle:, detail:) .badge(14) · .active() · .action() · variant: "success" |
| `Modal` | dialog | title | closeButton: true, variant: "modal" | Modal("Title") { body } footer: { Button… } · size: "sm"/"lg"/"xl" · .centered() · inline: true |
| `Nav` | tabs | items | placement: "top" | Nav { NavLink("Home").active(); NavLink("Link") } · variant: "tabs"/"pills"/"underline" · .class("flex-column") |
| `NavDropdown` | menu | title | variant: "nav" | A nav link with a dropdown menu; open: true shows it |
| `NavItem` | tab | label |  | A Nav entry (same as NavLink) |
| `NavLink` | tab | label |  | NavLink("Home", systemImage:) · .active() · disabled: true |
| `Navbar` | appbar | brand | color: "body-tertiary" | Navbar(brand: "Acme") { Nav { NavLink… }; Button… } · .bg(.dark) / .bg(.primary) / variant: "dark" |
| `NavbarBrand` | text | content |  | The brand text inside a Navbar |
| `NavbarCollapse` | group |  |  | Groups the collapsible part of a Navbar (layout only) |
| `NavbarText` | text | content |  | Plain text inside a Navbar |
| `NavbarToggle` | button |  | icon: "line.3.horizontal", iconOnly: true, variant: "toggler" | The collapsed-navbar hamburger toggler |
| `Offcanvas` | dialog | title | closeButton: true, variant: "offcanvas" | Offcanvas("Menu") { body } · placement: "end" |
| `Pagination` | pagination |  |  | Pagination(count: 10, page: 2) · size: "sm"/"lg" |
| `Placeholder` | shape | level |  | Loading placeholder bar: Placeholder(6) or .xs(6) spans 6/12 · size: "lg"/"sm"/"xs" · .animation(.glow) |
| `PlaceholderButton` | button | level | variant: "primary" | A placeholder in button shape |
| `Popover` | tooltip | title, message | placement: "right" | Popover("Title", "Body text") { trigger } · placement: .bottom |
| `ProgressBar` | progress | value |  | ProgressBar(60, label: "60%", variant: "success") · .striped() |
| `Ratio` | zstack | kind |  | Ratio("16x9") { content } — 1x1, 4x3, 16x9, 21x9 |
| `Row` | hstack |  | wrap: true | Flex grid row with 24px gutters; .gap(0…5) sets the gutter (g-*) |
| `Spinner` | badge |  |  | Spinner(variant: "primary", size: "sm") · .animation(.grow) |
| `SplitButton` | menu | title | variant: "primary" | A button with a separate caret toggle |
| `Stack` | vstack |  |  | Flex stack: .direction(.horizontal) for hstack, .gap(0…5) for the spacer scale |
| `Tab` | tab | title |  | Tab("Profile") { pane content } · .active() |
| `TabContainer` | group |  |  | Layout-only wrapper |
| `TabContent` | group |  |  | Layout-only wrapper |
| `TabPane` | group |  |  | Layout-only wrapper |
| `Table` | table |  |  | Table(columns:, rows:) · .striped() .hover() .bordered() .borderless() .size(.sm) · variant: "dark" |
| `Tabs` | tabs |  | placement: "top", variant: "tabs" | Tabs(selection: "Profile") { Tab("Home") { … } … } — nav tabs with panes |
| `Toast` | card | title |  | Toast("Bootstrap", status: "11 mins ago", systemImage:) { Text(body) } · .bg(.primary) |
| `ToastBody` | group |  |  | Layout-only wrapper |
| `ToastContainer` | dialog |  | position: "top-end", variant: "toast-container" | Positions toasts over the screen: position: "top-end"/"top-start"/"bottom-end"/… · inline: true |
| `ToggleButton` | toggle | label | variant: "button" | ToggleButton("Bold", checked: true) — outline-primary checkable button |
| `ToggleButtonGroup` | toolbar |  | variant: "group" | Joined ToggleButtons |
| `Tooltip` | tooltip | text | placement: "top" | Tooltip("Hint", placement: .bottom) { trigger } |

<!-- end catalogue: bootstrap -->

## shadcn — shadcn/ui

<!-- catalogue: shadcn — generate with `mockitdown elements shadcn --markdown` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | vstack |  | alignment: "stretch", spacing: 0 | Accordion { AccordionItem(…) … } |
| `AccordionItem` | accordion | title |  | AccordionItem("Is it accessible?", expanded: true) { Text(…) } |
| `Alert` | alert | title | variant: "default" | Alert("Heads up!", description: "…", systemImage: "terminal", variant: .destructive) |
| `AlertDescription` | text | content |  | AlertDescription: the text of an Alert |
| `AlertDialog` | dialog | title | variant: "alertDialog" | AlertDialog("Are you absolutely sure?", description: "…") { } actions: { AlertDialogCancel(); AlertDialogAction() } |
| `AlertDialogAction` | button | label | label: "Continue", variant: "default" | AlertDialogAction: the dialog's confirming button (default label "Continue") |
| `AlertDialogCancel` | button | label | label: "Cancel", variant: "outline" | AlertDialogCancel: the outline button that dismisses the dialog (default label "Cancel") |
| `AlertTitle` | text | content |  | AlertTitle: the title of an Alert |
| `AspectRatio` | zstack |  |  | Use with .aspectRatio(16/9, contentMode: .fill) |
| `Avatar` | avatar | name |  | Avatar("Shad CN", image: "…") — falls back to initials |
| `AvatarFallback` | avatar | name |  | AvatarFallback: the initials shown when the Avatar's image is missing: AvatarFallback("CN") |
| `Badge` | badge | text | variant: "default" | Badge("New", variant: .secondary) |
| `Breadcrumb` | breadcrumb | items |  | Breadcrumb: the path to the current page: Breadcrumb(["Home", "Components", "Breadcrumb"]) |
| `Button` | button | label | variant: "default" | Button("Save", variant: .outline, size: .sm) · size default/sm/lg/icon · systemImage: lucide name |
| `ButtonGroup` | toolbar |  | variant: "group" | Joined outline buttons |
| `Calendar` | calendar |  |  | Calendar(selection: "2026-11-23") · range: [start, end] |
| `Card` | card | title |  | Card("Title", description: "…") { content } footer: { … } action: { … } |
| `CardAction` | hstack |  |  | Top-right header action |
| `CardContent` | vstack |  | alignment: "stretch" | Card body |
| `CardDescription` | text | content |  | Muted card description |
| `CardFooter` | hstack |  |  | Card footer row |
| `CardHeader` | vstack |  | alignment: "leading", spacing: 6 | Title + description column |
| `CardTitle` | text | content |  | Card title (leading-none font-semibold) |
| `Carousel` | hstack |  | spacing: 16 | Carousel: an Embla carousel: Carousel { CarouselContent { CarouselItem … }; CarouselPrevious(); CarouselNext() } |
| `CarouselContent` | hstack |  | spacing: 16 | CarouselContent: the row of CarouselItems |
| `CarouselItem` | card | title |  | CarouselItem: a slide of a Carousel |
| `CarouselNext` | button |  | iconOnly: true, systemImage: "arrow-right", variant: "outline" | CarouselNext: the round outline button that scrolls to the next slide |
| `CarouselPrevious` | button |  | iconOnly: true, systemImage: "arrow-left", variant: "outline" | CarouselPrevious: the round outline button that scrolls to the previous slide |
| `Chart` | chart |  |  | Chart(kind: .area/.bar/.line/.pie/.donut, values:, series:, labels:) — chart-1…5 |
| `ChartContainer` | chart |  |  | ChartContainer: wraps a Recharts chart with its config and the chart-1…5 colours |
| `Checkbox` | checkbox | label |  | Checkbox("Accept terms", checked: true) |
| `Collapsible` | accordion | title |  | Collapsible: a panel that expands and collapses: Collapsible("Repositories") { … } |
| `Combobox` | select | placeholder | trailingIcon: "chevrons-up-down" | Popover + Command pattern; trigger is an outline button with chevrons-up-down |
| `Command` | menu |  |  | Command { CommandInput(…); CommandGroup("Suggestions") { CommandItem(…) } } |
| `CommandDialog` | dialog |  | variant: "command" | A Command palette in a modal |
| `CommandEmpty` | text | content |  | CommandEmpty: the text shown when no item matches: CommandEmpty("No results found.") |
| `CommandGroup` | section | title |  | CommandGroup("Settings") { … } (heading:) |
| `CommandInput` | textfield | placeholder | kind: "search" | CommandInput: the search input of a Command: CommandInput("Type a command or search…") |
| `CommandItem` | menuitem | label |  | CommandItem("Profile", systemImage: "user", shortcut: "⌘P") |
| `CommandList` | group |  |  | CommandList: the scrolling list of a Command's groups and items |
| `CommandSeparator` | divider |  |  | CommandSeparator: a rule between CommandGroups |
| `ContextMenu` | menu |  |  | An open context menu (standalone popup); place it with .offset |
| `ContextMenuCheckboxItem` | menuitem | label | checked: false | ContextMenuCheckboxItem: an item with a check mark |
| `ContextMenuItem` | menuitem | label |  | An item of a ContextMenu: ContextMenuItem("Back") |
| `ContextMenuLabel` | text | content |  | ContextMenuLabel: a heading inside a ContextMenu |
| `ContextMenuSeparator` | divider |  |  | ContextMenuSeparator: a rule between groups of items |
| `DataTable` | table |  | selectable: true | Bordered table with row selection; toolbar: { … } footer: { … } · sortColumn: |
| `DatePicker` | datepicker | label | placeholder: "Pick a date" | Outline button with a calendar icon; selection: "2026-11-23" |
| `Dialog` | dialog | title | closable: true | Dialog("Edit profile", description: "…") { body } footer: { Button("Save changes") } |
| `DialogClose` | button | label | label: "Close", variant: "outline" | DialogClose: a button that closes the Dialog (default label "Close", outline) |
| `Drawer` | dialog | title | variant: "sheet" | Bottom drawer (Vaul) with a drag handle |
| `DropdownMenu` | menu | label | variant: "outline" | DropdownMenu("Open", open: true) { DropdownMenuLabel(…); DropdownMenuItem(…) } · trigger: { … } |
| `DropdownMenuCheckboxItem` | menuitem | label | checked: false | DropdownMenuCheckboxItem: an item with a check mark: DropdownMenuCheckboxItem("Status Bar", checked: true) |
| `DropdownMenuContent` | group |  |  | DropdownMenuContent: the panel of a DropdownMenu that holds its items |
| `DropdownMenuGroup` | group |  |  | DropdownMenuGroup: groups related DropdownMenuItems |
| `DropdownMenuItem` | menuitem | label |  | systemImage:, shortcut: "⇧⌘P", destructive: true |
| `DropdownMenuLabel` | text | content |  | DropdownMenuLabel: a heading inside a DropdownMenu |
| `DropdownMenuRadioItem` | menuitem | label | checked: false | DropdownMenuRadioItem: one choice of a DropdownMenuRadioGroup, a dot when chosen |
| `DropdownMenuSeparator` | divider |  |  | DropdownMenuSeparator: a rule between groups of items |
| `DropdownMenuShortcut` | text | content |  | DropdownMenuShortcut: the muted shortcut at an item's end: DropdownMenuShortcut("⌘S") |
| `DropdownMenuSub` | menuitem | label |  | DropdownMenuSub: an item that opens a submenu (its trigger has a chevron) |
| `Empty` | vstack |  | spacing: 12 | Empty: an empty state with its media, title, description and actions |
| `Field` | vstack |  | alignment: "stretch", spacing: 8 | Field { FieldLabel; Input; FieldDescription } |
| `FieldDescription` | text | content |  | FieldDescription: muted help text of a Field or FieldSet |
| `FieldGroup` | vstack |  | alignment: "stretch", spacing: 24 | FieldGroup: stacks Fields and FieldSets |
| `FieldLabel` | text | content |  | FieldLabel: the label of a Field |
| `FieldLegend` | text | content |  | FieldLegend: the legend of a FieldSet |
| `FieldSeparator` | divider | label |  | FieldSeparator: a rule between fields, with optional text: FieldSeparator("Or continue with") |
| `FieldSet` | vstack |  | alignment: "stretch", spacing: 16 | FieldSet: a <fieldset> of fields with a FieldLegend |
| `Form` | form |  |  | Form: a react-hook-form form; FormField { FormItem { FormLabel; …; FormDescription; FormMessage } } |
| `FormDescription` | text | content |  | FormDescription: muted help text under a form control |
| `FormItem` | vstack |  | alignment: "stretch", spacing: 8 | FormItem: one field of a Form with its label, control, description and message |
| `FormLabel` | text | content |  | FormLabel: a form field's label (red when the field is invalid) |
| `FormMessage` | text | content |  | FormMessage: a field's validation message in the destructive colour |
| `HoverCard` | card | title |  | Floating preview card (w-64) |
| `Input` | textfield | placeholder |  | Input("m@example.com", label: "Email", text:, description:, type: .password) |
| `InputGroup` | textfield | placeholder |  | Input with leading icon (systemImage:) / prefix: / suffix: |
| `InputOTP` | segmented | items |  | InputOTP(items: ["1", "2", "", …], selection: 2) — one slot per item, the selected one focused |
| `Item` | listitem | title |  | Item("Title", description:, systemImage:) { actions } |
| `Kbd` | text | content |  | Kbd("⌘K") |
| `KbdGroup` | hstack |  | spacing: 4 | KbdGroup: keys side by side: KbdGroup { Kbd("⌘"); Kbd("K") } |
| `Label` | label | title |  | Form label (text-sm font-medium) |
| `Menubar` | toolbar |  |  | Menubar { MenubarMenu("File", open: true) { MenubarItem(…) } … } |
| `MenubarCheckboxItem` | menuitem | label | checked: false | MenubarCheckboxItem: a menubar item with a check mark |
| `MenubarItem` | menuitem | label |  | An item of a MenubarMenu: MenubarItem("New Tab") |
| `MenubarMenu` | menu | label | caret: false, variant: "ghost" | MenubarMenu: a top-level menu of a Menubar: MenubarMenu("File", open: true) { … } |
| `MenubarSeparator` | divider |  |  | MenubarSeparator: a rule between groups of items |
| `MenubarShortcut` | text | content |  | MenubarShortcut: the muted shortcut at an item's end: MenubarShortcut("⌘T") |
| `NativeSelect` | select | placeholder |  | NativeSelect: a styled browser <select>: NativeSelect("Select status") |
| `NavigationMenu` | toolbar |  |  | NavigationMenu { NavigationMenuItem("Getting started") { … }; NavigationMenuLink("Docs") } |
| `NavigationMenuItem` | menu | label | variant: "ghost" | NavigationMenuItem: a top-level entry whose trigger opens its content: NavigationMenuItem("Components") { … } |
| `NavigationMenuLink` | button | label | variant: "ghost" | NavigationMenuLink: a link of a NavigationMenu: NavigationMenuLink("Docs") |
| `Pagination` | pagination |  |  | Pagination(count: 10, page: 2) — Previous / numbers / Next |
| `Popover` | card | title |  | Floating panel (w-72 p-4 shadow-md); position it with .offset or an overlay |
| `PopoverContent` | card | title |  | PopoverContent: the floating panel of a Popover: PopoverContent("Dimensions") { … } |
| `Progress` | progress | value |  | Progress(value: 60) of 100 |
| `RadioGroup` | radiogroup | label |  | RadioGroup(selection: "Comfortable") { RadioGroupItem("Default") … } |
| `RadioGroupItem` | radio | label |  | An option of a RadioGroup with its label: RadioGroupItem("Default") |
| `ResizableHandle` | divider |  |  | Drag handle between panels (drawn withHandle) |
| `ResizablePanel` | vstack |  | alignment: "stretch", spacing: 0 | ResizablePanel: a panel of a ResizablePanelGroup |
| `ResizablePanelGroup` | hstack |  | alignment: "stretch", spacing: 0 | ResizablePanelGroup { ResizablePanel { … }; ResizableHandle(); ResizablePanel { … } } |
| `ScrollArea` | scroll | axes |  | ScrollArea: a region with custom scroll bars: ScrollArea(.vertical) { … } |
| `Select` | select | placeholder |  | Select("Theme", selection: "Dark") { SelectItem("Light") … } · open: true shows SelectContent |
| `SelectGroup` | group |  |  | SelectGroup: a group of SelectItems, under a SelectLabel |
| `SelectItem` | menuitem | label |  | An option of a Select: SelectItem("Light") |
| `SelectLabel` | text | content |  | SelectLabel: the heading of a SelectGroup |
| `Separator` | divider |  |  | Horizontal, or vertical inside an HStack |
| `Sheet` | dialog | title | closable: true, placement: "right", variant: "drawer" | Side panel; .side(.left/.right/.top/.bottom) |
| `Sidebar` | sidebar | title |  | Sidebar(variant: .inset) { SidebarGroup("Platform") { SidebarMenuButton(…) } } header: { … } footer: { … } |
| `SidebarContent` | group |  |  | SidebarContent: the scrolling middle of a Sidebar, its SidebarGroups |
| `SidebarFooter` | vstack |  | alignment: "stretch", spacing: 8 | SidebarFooter: the bottom of a Sidebar, below its content |
| `SidebarGroup` | section | title |  | SidebarGroup: a section of a Sidebar: SidebarGroup("Platform") { SidebarMenu { … } } |
| `SidebarGroupLabel` | text | content |  | SidebarGroupLabel: the label of a SidebarGroup |
| `SidebarHeader` | vstack |  | alignment: "stretch", spacing: 8 | SidebarHeader: the top of a Sidebar, above its content |
| `SidebarInset` | vstack |  | alignment: "stretch", spacing: 0 | SidebarInset: the main content beside an inset Sidebar |
| `SidebarMenu` | group |  |  | SidebarMenu: the list of SidebarMenuItems |
| `SidebarMenuBadge` | badge | text |  | SidebarMenuBadge: a count at a SidebarMenuItem's end: SidebarMenuBadge("24") |
| `SidebarMenuButton` | navitem | label |  | SidebarMenuButton("Dashboard", systemImage: "layout-dashboard", selected:) |
| `SidebarMenuItem` | navitem | label |  | SidebarMenuItem: an entry of a SidebarMenu: SidebarMenuItem("Dashboard") |
| `SidebarMenuSub` | group |  |  | SidebarMenuSub: a nested list under a SidebarMenuItem |
| `SidebarMenuSubItem` | navitem | label |  | SidebarMenuSubItem: an entry of a SidebarMenuSub |
| `SidebarProvider` | hstack |  | alignment: "stretch", spacing: 0 | App shell: SidebarProvider { Sidebar(…); SidebarInset { … } } |
| `SidebarSeparator` | divider |  |  | SidebarSeparator: a rule inside a Sidebar |
| `SidebarTrigger` | button |  | iconOnly: true, size: "icon", systemImage: "panel-left", variant: "ghost" | SidebarTrigger: the ghost icon button that opens and closes the Sidebar |
| `Skeleton` | shape |  | shape: "rounded" | Skeleton().frame(width: 250, height: 16) · shape: .circle |
| `Slider` | slider |  |  | Slider(value: 50, in: 0...100) · value: [25, 75] for a range |
| `Sonner` | toast | message | position: "bottom-right" | Sonner("Event has been created") — message: { … } for title + description; action: "Undo" |
| `Spinner` | progress |  | variant: "spinner" | Spinner: a loading indicator (the lucide loader icon, spinning) |
| `Switch` | toggle | label |  | Switch("Airplane Mode", isOn: true, description:) |
| `Table` | table |  |  | Table(columns: ["Invoice", …], rows: [[…]]) or TableRow children |
| `TableCell` | text | content |  | TableCell: a cell of a TableRow: TableCell("INV001") |
| `TableHead` | tablecolumn | title |  | TableHead: a header cell of a Table: TableHead("Invoice") |
| `TableRow` | tablerow |  |  | A row of a Table: TableRow { TableCell(…) … } |
| `Tabs` | tabs | items | placement: "top" | Tabs(selection: "Account") { TabsContent("Account") { … } TabsContent("Password") { … } } |
| `TabsContent` | tab | label |  | TabsContent: a tab's panel; its label names its trigger: TabsContent("Account") { … } |
| `TabsTrigger` | tab | label |  | TabsTrigger: a tab of a TabsList: TabsTrigger("Account") |
| `Textarea` | textfield | placeholder | kind: "multiline" | Textarea("Type your message here.", rows: 4) |
| `Toast` | toast | message | position: "bottom-right" | Toast: the older shadcn toast (deprecated for Sonner): Toast("Scheduled: Catch up") |
| `Toaster` | toast | message | position: "bottom-right" | Toaster: renders the app's toasts, bottom right: Toaster("Your message has been sent.") |
| `Toggle` | toggle | label | variant: "button" | Pressable toggle button: Toggle("B", isOn: true) or Toggle { Image(systemName:) } |
| `ToggleGroup` | segmented | items |  | ToggleGroup(items: ["B", "I", "U"], selection: "B") or ToggleGroupItem children |
| `ToggleGroupItem` | label | title |  | ToggleGroupItem("Bold") or (systemImage:) |
| `Tooltip` | tooltip | text |  | Tooltip("Add to library") { Button(…) } · placement: |
| `TypographyBlockquote` | text | content |  | The blockquote style of shadcn's Typography: italic, a border on the left |
| `TypographyH1` | text | content | style: "h1" | The h1 style of shadcn's Typography: 4xl, extra bold |
| `TypographyH2` | text | content | style: "h2" | The h2 style of shadcn's Typography: 3xl, semibold, a rule beneath |
| `TypographyH3` | text | content | style: "h3" | The h3 style of shadcn's Typography: 2xl, semibold |
| `TypographyH4` | text | content | style: "h4" | The h4 style of shadcn's Typography: xl, semibold |
| `TypographyInlineCode` | text | content |  | The inline code style of shadcn's Typography: monospaced on a muted background |
| `TypographyLarge` | text | content | style: "large" | The large style of shadcn's Typography: lg, semibold |
| `TypographyLead` | text | content | style: "lead" | The lead style of shadcn's Typography: xl, muted, for an introduction |
| `TypographyMuted` | text | content | style: "muted" | The muted style of shadcn's Typography: sm in the muted colour |
| `TypographyP` | text | content | style: "p" | The paragraph style of shadcn's Typography |
| `TypographySmall` | text | content | style: "small" | The small style of shadcn's Typography: sm, medium |

<!-- end catalogue: shadcn -->

## antd — Ant Design 5

<!-- catalogue: antd — generate with `mockitdown elements antd --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Alert` | alert | title | showIcon: false | Alert(message: "Saved", description: "…", type: "success"/"info"/"warning"/"error", showIcon: true, closable: true, action: { … }) |
| `Anchor` | list |  |  | Anchor { AnchorLink("Basic") … } — in-page nav with the ink rail |
| `AnchorLink` | listitem | title |  | An entry of an Anchor's link list: AnchorLink(title: "Section"); .selected() marks the ink |
| `App` | group |  |  | App wrapper (renders its content) |
| `AutoComplete` | select | placeholder |  | AutoComplete("Search…", value:, options: [..], open: true) |
| `Avatar` | avatar | name |  | Avatar("Ana Lima", src: "…", icon: "UserOutlined", shape: "square", size: "small"/"large") |
| `AvatarGroup` | hstack |  | spacing: 0 | Avatar.Group { Avatar … } — overlapped avatars with white rings |
| `Badge` | badge | count |  | Badge(count: 5) { Avatar(…) } · Badge(dot: true) · Badge(status: "success", text: "Running") · overflowCount: 99 |
| `BadgeRibbon` | badge | text | variant: "ribbon" | Badge.Ribbon(text: "Recommended", color: "volcano") { Card(…) } — corner ribbon over its child |
| `Breadcrumb` | breadcrumb | items |  | Breadcrumb(["Home", "Orders", "Detail"]) — "/" separators |
| `Button` | button | label | variant: "default" | Button("Save", type: "primary", icon: "SaveOutlined", size: "small"/"large", shape: "circle"/"round") · .danger() · v5.21 color:/variant: ("solid", "outlined", "dashed", "filled", "text", "link") |
| `ButtonGroup` | toolbar |  | variant: "group" | Joined buttons (Space.Compact of Buttons) |
| `Calendar` | calendar |  |  | Calendar(value: "2026-11-24", fullscreen: false) |
| `Card` | card | title |  | Card(title: "Orders", extra: { Link("More") }, size: "small", cover: "…", hoverable:) { … } actions: { Icon(…) … } |
| `CardGrid` | vstack |  |  | Card.Grid — a hoverable cell of a grid card |
| `CardMeta` | listitem | title |  | Card.Meta(title:, description:, avatar:) |
| `Carousel` | media | image |  | Carousel(image: "…") — one slide with dots |
| `Cascader` | select | placeholder |  | Cascader(value: "Asia / Japan / Tokyo", options: ["Asia", "Europe"], open: true) |
| `CheckCard` | card | title | variant: "check" | CheckCard(title:, description:, avatar:, checked: true) |
| `CheckableTag` | chip | label | variant: "checkable" | Tag.CheckableTag("Movies", checked: true) |
| `Checkbox` | checkbox | label |  | Checkbox("Remember me", checked: true) · checked: "indeterminate" |
| `CheckboxGroup` | hstack |  | spacing: 8 | Checkbox.Group { Checkbox … } — a row of checkboxes (spacing 8) |
| `Col` | vstack |  | alignment: "stretch" | Col(span: 6) — spans 1…24 columns of its Row |
| `Collapse` | vstack |  | alignment: "stretch", spacing: 0 | Collapse { CollapsePanel("Header", expanded: true) { … } … } · bordered: false · ghost: true |
| `CollapsePanel` | accordion | title |  | Collapse panel; extra: { … } on the right |
| `ColorPicker` | swatches |  |  | ColorPicker(colors: ["#1677ff", …], selection: 0, label: "#1677FF") |
| `Column` | tablecolumn | title |  | Table column header (alignment: .trailing) |
| `ConfigProvider` | group |  |  | ConfigProvider wrapper (renders its content) |
| `Content` | vstack |  | alignment: "stretch" | Layout.Content — the padded page body |
| `DatePicker` | datepicker | placeholder | format: "iso" | DatePicker(value: "2026-11-24", placeholder: "Select date", open: true) |
| `Descriptions` | section | title |  | Descriptions(title: "User Info", column: 3, bordered: true, size: "small", extra: { … }) { DescriptionsItem("Name", "Ana") … } |
| `DescriptionsItem` | labeled | label, value |  | DescriptionsItem("Status") { Badge(status:, text:) } · span: 2 |
| `DirectoryTree` | tree |  | variant: "directory" | Tree.DirectoryTree: a Tree with folder and file icons, a whole row selected |
| `Divider` | divider |  |  | Divider() · Divider(label: "Text", orientation: "left") · type: "vertical" · dashed: true |
| `Dragger` | dropzone | label | icon: "InboxOutlined" | Alias of UploadDragger |
| `Drawer` | dialog | title | closable: true, variant: "drawer" | Drawer(title: "Order #1024", placement: .right, width: 420) { … } footer: { Button … } |
| `Dropdown` | menu | label |  | Dropdown("Actions", open: true) { DropdownItem("Edit", icon:); MenuDivider(); DropdownItem("Delete", danger: true) } |
| `DropdownButton` | menu | label | variant: "default" | Dropdown.Button — a button with a separate caret |
| `DropdownItem` | menuitem | label |  | Item of a Dropdown menu; danger: true, extra: "⌘E" |
| `Empty` | emptystate | description | description: "No data", icon: "tray" | Empty("No orders yet") { Button("Create", type: "primary") } · image: "simple" |
| `Flex` | hstack |  |  | Flex(gap: 16, vertical: true, justify:, align:, wrap: true) { … } |
| `FloatButton` | fab | icon | variant: "default" | FloatButton(icon: "QuestionCircleOutlined", type: "primary", description: "HELP") — floats bottom-right |
| `Footer` | hstack |  |  | Layout.Footer — centered secondary text |
| `FooterToolbar` | toolbar |  | variant: "footer" | FooterToolbar { Button … } — the fixed bottom action bar |
| `Form` | form |  | variant: "horizontal" | Form(layout: "horizontal"/"vertical"/"inline") { FormItem(…) { … } · Input(label:) … } — horizontal puts right-aligned labels with a colon left |
| `FormItem` | labeled | label |  | FormItem("Notifications", required: true, help: "…") { Switch() } — label + any control |
| `GridContent` | vstack |  | alignment: "stretch", spacing: 24 | ProLayout's GridContent: the page content area; children stack with a 24px gap |
| `Header` | appbar | title | variant: "dark" | Layout.Header — 64 px bar, #001529 (theme: "light" for white); children go to the right |
| `Icon` | icon | name |  | Ant icon by component name: Icon("SettingOutlined") |
| `Image` | image | src |  | Image(src: "…", width: …) |
| `Input` | textfield | placeholder |  | Input("Email", label: "Email", value:, prefix:, suffix:, addonBefore: "https://", allowClear: true, status: "error", size:) |
| `InputNumber` | textfield | placeholder | kind: "number", trailingIcon: "chevron.up.down" | InputNumber(value: 3, min: 1, max: 10, addonAfter: "kg") |
| `InputOTP` | segmented | items | variant: "otp" | Input.OTP(items: ["4", "8", "1", "", "", ""]) |
| `InputPassword` | textfield | placeholder | kind: "password", reveal: true | Input.Password with the eye toggle |
| `InputSearch` | textfield | placeholder | kind: "search" | Input.Search("Search orders", enterButton: true) |
| `Kbd` | kbd | keys |  | Typography.Text keyboard: keys in the keyboard style: Kbd("Ctrl") |
| `Layout` | vstack |  | alignment: "stretch", spacing: 0 | Layout { Header; Layout { Sider; Content }; Footer } — colorBgLayout background; hasSider: true for a row |
| `LayoutHeader` | appbar | title | variant: "dark" | Alias of Header |
| `LightFilter` | hstack |  | spacing: 8 | LightFilter { Select(…, variant: "borderless") … } — compact inline filters |
| `List` | list |  |  | List(header: "Activity", bordered: true, size: "small") { ListItem(…) } · itemLayout: "vertical" |
| `ListItem` | listitem | title |  | List.Item with Meta: ListItem("Title", description: "…", avatar: "Ana") actions: { Link("edit") } |
| `ListItemMeta` | listitem | title |  | List.Item.Meta: an item's avatar, title and description: ListItemMeta(title: "…", description:) |
| `Mentions` | textfield | placeholder | kind: "multiline" | Mentions — a TextArea that suggests @names |
| `Menu` | sidebar |  | variant: "light" | Menu(mode: "inline"/"vertical"/"horizontal", theme: "dark", selection: "Orders") { MenuItem(…); SubMenu(…) { … } } |
| `MenuDivider` | divider |  |  | A divider between Menu items ({ type: 'divider' }) |
| `MenuItem` | navitem | label |  | MenuItem("Orders", icon: "ShoppingCartOutlined").selected() · danger via .badge / DropdownItem |
| `MenuItemGroup` | section | title |  | Menu.ItemGroup — grey caption above a group of items |
| `Message` | toast | message | icon: "InfoCircleFilled", position: "top", variant: "info" | message.success(…): Message("Saved successfully", type: "success") — a small card at the top centre |
| `Modal` | dialog | title | closable: true | Modal(title: "Basic Modal", open: true) { … } footer: { Button("Cancel"); Button("OK", type: "primary") } · buttons: ["Cancel", "OK"] |
| `ModalConfirm` | dialog | title | buttons: ["Cancel", "OK"], icon: "ExclamationCircleFilled", variant: "confirm" | Modal.confirm(title:, content:, buttons: ["Cancel", "Delete"], destructive: "Delete") — icon left, buttons bottom-right |
| `Notification` | toast | message | closable: true, position: "topRight", variant: "notification" | notification.open: Notification(message: "New order", description: "…", type: "success", icon:) — top-right card |
| `PageContainer` | card | title |  | PageContainer(title: "Basic list", subtitle:) header: { Breadcrumb([..]) } extra: { Button … } { content } |
| `PageHeader` | card | title | variant: "header" | PageHeader(title:, subTitle:, onBack: true) extra: { … } |
| `Pagination` | pagination |  |  | Pagination(total: 85, current: 2, showTotal: "Total 85 items", pageSize: 10, size: "small") — count is pages |
| `Panel` | accordion | title |  | Collapse.Panel (before items:): Panel(header: "This is panel header", extra:) { … } |
| `Paragraph` | text | content |  | Typography.Paragraph — body text with 1em bottom margin; type: "secondary" |
| `Password` | textfield | placeholder | kind: "password", reveal: true | Input.Password: an input that hides its text, with the eye to show it: Password("input password") |
| `Popconfirm` | tooltip | title |  | Popconfirm(title: "Delete the task", description: "Are you sure?") { Button(…) } actions: { … } |
| `Popover` | tooltip | title |  | Popover(title: "Title", content: "…") { Button(…) } — white card bubble |
| `ProCard` | card | title |  | ProCard(title: "Trend", extra: { … }, bordered: true, headerBordered: true, split: "vertical") { … } |
| `ProDescriptions` | section | title |  | ProDescriptions(title:, column: 2) { DescriptionsItem … } |
| `ProForm` | form |  | variant: "vertical" | ProForm(layout: "vertical") { ProFormText(…) … } actions: { Button("Submit", type: "primary") } |
| `ProFormCheckbox` | checkbox | label |  | ProForm check box field: ProFormCheckbox("Agree") |
| `ProFormDatePicker` | datepicker | label | format: "iso" | ProForm date field: ProFormDatePicker("Date") |
| `ProFormDateRangePicker` | datepicker | label | format: "iso", kind: "range" | ProForm date range field: ProFormDateRangePicker("Period") |
| `ProFormDigit` | textfield | label | kind: "number", trailingIcon: "chevron.up.down" | ProForm number field (an InputNumber): ProFormDigit("Quantity") |
| `ProFormPassword` | textfield | label | kind: "password", reveal: true | ProForm password field (ProFormText.Password): ProFormPassword("Password") |
| `ProFormRadioGroup` | radiogroup | label | orientation: "horizontal" | ProForm radio group field: ProFormRadioGroup("Plan", radioType: "button") |
| `ProFormSelect` | select | label |  | ProFormSelect("Status", options: [..], value:) |
| `ProFormSwitch` | toggle | label |  | ProForm switch field: ProFormSwitch("Enabled") |
| `ProFormText` | textfield | label |  | ProFormText("Name", placeholder:, required: true, width: "md") |
| `ProFormTextArea` | textfield | label | kind: "multiline" | ProForm text area field with its label: ProFormTextArea("Remarks") |
| `ProFormUploadDragger` | dropzone | label | icon: "InboxOutlined" | ProForm drag-and-drop upload field (an Upload.Dragger): ProFormUploadDragger("Attachments") |
| `ProHeader` | appbar | title | variant: "pro" | ProLayout global header (56 px): ProHeader(title:, search:, notifications: 3, avatar: "Serati Ma") { actions } |
| `ProLayout` | hstack |  | alignment: "stretch", spacing: 0 | ProLayout(layout: "side"/"mix"/"top") { ProSider(…) { MenuItem … }; VStack { ProHeader(…); PageContainer(…) { … } } } |
| `ProList` | list |  |  | ProList(headerTitle: "Members") { ListItem … } |
| `ProSider` | sidebar | title | variant: "light" | ProLayout side menu with logo + title header: ProSider(title: "Ant Design Pro", logo: …) |
| `ProTable` | table |  |  | ProTable(headerTitle: "Orders", columns:, rows:, rowSelection: true) toolbar: { Button(…) } footer: { Pagination(…) } |
| `Progress` | progress | percent | showValue: true | Progress(percent: 30, type: "circular", status: "exception"/"success"/"active", size: "small", strokeColor:, showInfo: false) |
| `QRCode` | placeholder | label | icon: "square.grid.3x3" | QRCode(value:) — a QR placeholder |
| `QueryFilter` | form |  | variant: "query" | QueryFilter { ProFormText(…) … } actions: { Button("Reset"); Button("Query", type: "primary") } — the 3-column search form above a ProTable |
| `Radio` | radio | label |  | Radio: a single radio button: Radio("A", checked: true); use in a Radio.Group |
| `RadioButton` | radio | label |  | Radio.Button: a radio drawn as a button in a button-style Radio.Group |
| `RadioGroup` | radiogroup | label | orientation: "horizontal" | Radio.Group(options: ["Daily", "Weekly"], value: "Weekly", optionType: "button", buttonStyle: "solid") |
| `RangePicker` | datepicker | placeholder | format: "iso", kind: "range" | DatePicker.RangePicker(value: "2026-11-01  →  2026-11-30") |
| `Rate` | rating | value |  | Rate(value: 3.5, count: 5) |
| `Result` | emptystate | title | icon: "checkmark.circle", kind: "success" | Result(status: "success", title: "Successfully Purchased!", subTitle: "Order 2017…") { Button("Go Console", type: "primary") } |
| `Row` | grid |  | columns: 24 | Row(gutter: 16) { Col(span: 8) { … } … } — the 24-column grid |
| `Search` | textfield | placeholder | kind: "search" | Input.Search as destructured (const { Search } = Input): Search("input search text", enterButton: true) |
| `Segmented` | segmented | options |  | Segmented(options: ["Daily", "Weekly", "Monthly"], value: "Weekly", block: true, size:) |
| `Select` | select | placeholder |  | Select("Status", value: "Active", options: [..], open: true) · mode: "multiple" with value: [..] renders tags |
| `Sider` | sidebar | title | variant: "dark" | Layout.Sider(width: 200, theme: "light", collapsed: true) { MenuItem … } |
| `Skeleton` | skeleton |  |  | Skeleton(avatar: true, lines: 3, active: true) |
| `Slider` | slider |  |  | Slider(value: 30) · range: value: [20, 50] · marks via ticks: 4 |
| `Space` | hstack |  |  | Space(size: "small"/"middle"/"large", direction: "vertical") { … } — 8/16/24 px gaps |
| `SpaceCompact` | toolbar |  | variant: "group" | Space.Compact { Input(…); Button(…) } — joined controls |
| `Spin` | progress | label | kind: "spinner" | Spin(tip: "Loading…", size: "large") |
| `Statistic` | stat | title, value |  | Statistic(title: "Active Users", value: "112,893", change: "+11.28%", prefix:/suffix: via value text) |
| `StatisticCard` | stat | title, value |  | StatisticCard(title: "Sales", value: "¥ 126,560", change: "12%", caption: "week over week", trend: [..]) |
| `StatisticCountdown` | stat | title, value |  | Statistic.Countdown(title:, value: "23:59:59") |
| `Steps` | steps | items |  | Steps(items: ["Login", ["title": "Verify", "description": "…"], "Done"], current: 1, direction: "vertical", size: "small") · errors: [1] |
| `StepsForm` | vstack |  | alignment: "stretch", spacing: 24 | StepsForm { Steps(…); ProForm { … } } |
| `SubMenu` | navitem | label |  | SubMenu("Settings", icon:, expanded: true) { MenuItem … } |
| `Switch` | toggle | label |  | Switch(checked: true, checkedChildren: "ON", size: "small", loading:) |
| `TabPane` | tab | label |  | TabPane("Details", icon:) { panel } |
| `Table` | table |  |  | Table(columns: [..], rows: [[..]], rowSelection: true, selectedRows: [1], sortColumn: 2, size: "middle"/"small", bordered: true, pagination: "…") — cells may be views |
| `Tabs` | tabs | items | placement: "top" | Tabs(items: ["Overview", "Logs"], selection: 0, type: "card", size: "small") or Tabs { TabPane("One") { … } } |
| `TabsItem` | tab | label |  | A tab of Tabs (an entry of items): TabsItem("Tab 1") { content } |
| `Tag` | chip | label |  | Tag("processing", color: "blue"/"success"/"processing"/"error"/"warning"/"magenta"…, icon:, closable: true, bordered: false) |
| `Text` | text | content |  | Typography.Text: Text("Note", type: "secondary"/"success"/"warning"/"danger") · .strong() .code() .mark() .keyboard() .delete() .underline() |
| `TextArea` | textfield | placeholder | kind: "multiline" | Input.TextArea(rows: 4, showCount: true, maxLength: 100) |
| `TimePicker` | datepicker | placeholder | kind: "time" | TimePicker: an input that opens a time panel: TimePicker("Select time") |
| `Timeline` | timeline |  |  | Timeline { TimelineItem("Created", color: "green", label: "2026-11-01") … } · pending: |
| `TimelineItem` | timelineitem | title |  | TimelineItem("Shipped", color: "green"/"blue"/"red"/"gray", description:, dot: "ClockCircleOutlined") |
| `Title` | text | content | level: 1 | Title("Dashboard", level: 3) — Typography.Title h1–h5 (38/30/24/20/16 px) |
| `Tooltip` | tooltip | title |  | Tooltip("prompt text", placement: .bottom) { Button(…) } |
| `Tour` | tooltip | title |  | Tour step bubble: Tour("Upload file", description: "…") { target } |
| `Transfer` | hstack |  | alignment: "center", spacing: 8 | Transfer { TransferList("Source") { … }; TransferOperation(); TransferList("Target") { … } } |
| `TransferItem` | listitem | title | checked: false | An item of a Transfer list with its check box: TransferItem(title: "content1", checked:) |
| `TransferList` | card | title |  | TransferList("Source", subtitle: "2/8 items") { TransferItem("Content 1", checked: true) } |
| `TransferOperation` | vstack |  | spacing: 4 | The two arrow buttons between TransferLists (pass children to override) |
| `Tree` | tree |  |  | Tree { TreeNode("parent", expanded: true) { TreeNode("leaf") } } · showLine · checkable |
| `TreeNode` | treeitem | title |  | TreeNode("src", folder: true, expanded: true, checked: true).selected() |
| `TreeSelect` | select | placeholder |  | TreeSelect(value: "Engineering / Platform", options: [..]) |
| `Typography` | text | content |  | Typography("Body text") — plain text container |
| `TypographyText` | text | content |  | Alias of Text |
| `Upload` | vstack |  | alignment: "leading", spacing: 8 | Upload { Button("Click to Upload", icon: "UploadOutlined"); UploadFile("spec.pdf") } — trigger + file list |
| `UploadDragger` | dropzone | label | icon: "InboxOutlined" | Upload.Dragger("Click or drag file to this area to upload", hint: "Support for a single or bulk upload.") |
| `UploadFile` | listitem | title | icon: "PaperClipOutlined" | UploadFile("report.pdf", status: "uploading"/"done"/"error") — a row of the upload list |
| `Watermark` | group |  |  | Watermark wrapper (renders its content) |

<!-- end catalogue: antd -->

## tailwind — Tailwind Catalyst

<!-- catalogue: tailwind — generate with `mockitdown elements tailwind --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Alert` | dialog | title | size: "md", variant: "alert" | Catalyst Alert: a small centred confirmation modal. Alert("Are you sure?", description: "…") actions: { … } |
| `AlertActions` | hstack |  | spacing: 12 | Alert actions |
| `AlertBody` | vstack |  | alignment: "stretch" | Alert body |
| `AlertDescription` | text | content |  | Alert description |
| `AlertTitle` | text | content |  | Alert title |
| `AuthLayout` | vstack |  | spacing: 0 | Centred sign-in page on an inset panel: AuthLayout { VStack { … } } |
| `Avatar` | avatar | name |  | Avatar("Erica Jones", src: "…") · initials: "EJ" · square: true |
| `AvatarButton` | avatar | name |  | An Avatar that is a button (e.g. a dropdown trigger) |
| `Badge` | badge | text | color: "zinc" | Badge("Paid", color: .lime) — rounded-md tinted pill; any Tailwind colour (zinc default) |
| `BadgeButton` | badge | text | color: "zinc" | A Badge that is a link/button |
| `Button` | button | label | variant: "solid" | Button("Save", color: .indigo) · variant: .solid/.outline/.plain (or .outline() / .plain()) · color: dark/zinc (default), light, dark, white, dark/white, zinc, indigo, red, … all Tailwind hues |
| `Checkbox` | checkbox | label |  | Checkbox("Allow embedding", checked: true, color: .indigo) · indeterminate via checked: .indeterminate |
| `CheckboxField` | listitem | title | checked: false | CheckboxField("Allow embedding", description: "…", checked: true) — checkbox, label and description |
| `CheckboxGroup` | vstack |  | alignment: "stretch", spacing: 12 | Stack of CheckboxFields (space-y-3) |
| `Code` | text | content |  | Code("…") — inline code with a hairline border |
| `Combobox` | select | placeholder | trailingIcon: "chevron.up.down" | Combobox("Search…", selection: "Can", open: true) { ComboboxOption(…) } — a text input with a listbox |
| `ComboboxDescription` | text | content |  | Option description |
| `ComboboxLabel` | text | content |  | Option label |
| `ComboboxOption` | menuitem | label |  | One Combobox option |
| `Description` | text | content |  | Field description (zinc-500) |
| `DescriptionDetails` | text | content |  | Details (zinc-950) |
| `DescriptionList` | grid |  |  | DescriptionList { DescriptionTerm("Customer"); DescriptionDetails("Leslie Alexander") … } — two columns on desktop |
| `DescriptionTerm` | text | content |  | Term (zinc-500) |
| `Dialog` | dialog | title | size: "lg" | Dialog("Refund payment", description: "…") { DialogBody … } actions: { Button("Cancel", variant: .plain); Button("Refund") } · size: .sm…5xl |
| `DialogActions` | hstack |  | spacing: 12 | Right-aligned actions (gap-3) |
| `DialogBody` | vstack |  | alignment: "stretch", spacing: 16 | Dialog body (mt-6) |
| `DialogDescription` | text | content |  | Dialog description |
| `DialogTitle` | text | content |  | Dialog title |
| `Divider` | divider |  |  | Divider() · Divider(soft: true) for the lighter zinc-950/5 rule |
| `Dropdown` | menu | label | variant: "outline" | Dropdown("Options", open: true) { DropdownItem("Edit", shortcut: "⌘E") … } · trigger variant: .outline (default)/.plain/.solid |
| `DropdownButton` | menu | label | variant: "outline" | Same as Dropdown (Catalyst names the trigger DropdownButton) |
| `DropdownDescription` | text | content |  | Item description |
| `DropdownDivider` | divider |  |  | Rule between sections |
| `DropdownHeader` | vstack |  | alignment: "leading", spacing: 0 | Non-interactive header block (px-3.5 pt-2.5 pb-1) |
| `DropdownHeading` | text | content |  | Section heading (xs/5 medium zinc-500) |
| `DropdownItem` | menuitem | label |  | DropdownItem("Settings", systemImage: "cog-6-tooth", shortcut: "⌘S") · .state(.focused) for the blue highlight |
| `DropdownLabel` | text | content |  | Item label |
| `DropdownMenu` | menu |  |  | An open dropdown panel on its own (place it with .offset) |
| `DropdownSection` | group |  |  | A group of items |
| `DropdownShortcut` | kbd | keys |  | DropdownShortcut(keys: ["⌘", "K"]) |
| `EmptyState` | emptystate | title |  | Tailwind Plus empty state: dashed box, icon, title, description and a button |
| `ErrorMessage` | text | content |  | Field error (red-600) |
| `Eyebrow` | text | content |  | Small indigo kicker above a section title (or a pill announcement with variant: .pill) |
| `Feature` | listitem | title |  | Feature("Push to deploy", description: "…", systemImage: "cloud-arrow-up") — indigo icon tile + title + text |
| `FeatureGrid` | grid |  | columns: 3, spacing: 40 | Feature section grid: FeatureGrid(columns: 3) { Feature(…) … } |
| `Field` | vstack |  | alignment: "stretch", spacing: 12 | Field { Label("Email"); Input(…); Description(…) } |
| `FieldGroup` | vstack |  | alignment: "stretch", spacing: 32 | Stack of fields (space-y-8) |
| `Fieldset` | vstack |  | alignment: "stretch", spacing: 0 | Fieldset { Legend(…); Text(…); FieldGroup { Field { … } } } |
| `Heading` | text | content | style: "title2" | Heading("Orders") — text-2xl/8 sm:text-xl/8 semibold · level: 1…6 |
| `Hero` | vstack |  | spacing: 24 | Marketing hero (simple centred): Hero { Eyebrow(…); Text(…).font(.display); Lead(…); HStack { Button… } } |
| `HeroHeading` | text | content |  | Hero title (text-6xl semibold tracking-tight, balanced) |
| `InlineAlert` | alert | title |  | Tailwind Plus “Alerts” banner: InlineAlert("Attention needed", message: "…", severity: .warning) · variant: .accent for a left border |
| `Input` | textfield | placeholder |  | Input("you@example.com", label:, description:, text:, type: .email/.password/.search) · invalid: true |
| `InputGroup` | textfield | placeholder |  | Input with a leading icon: InputGroup("Search…", systemImage: "magnifying-glass") |
| `Kbd` | kbd | keys |  | Keyboard keys |
| `Label` | label | title |  | Label("Full name") — form label (sm/6 medium) |
| `Lead` | text | content |  | Large muted intro paragraph (text-lg/8) |
| `Legend` | text | content |  | Fieldset legend (base/6 semibold) |
| `Link` | link | label |  | Link("View") — unstyled link (inherits colour) |
| `Listbox` | select | placeholder | trailingIcon: "chevron.up.down" | Listbox("Select a status", selection: "Active", open: true) { ListboxOption("Active") … } |
| `ListboxDescription` | text | content |  | Option description |
| `ListboxLabel` | text | content |  | Option label |
| `ListboxOption` | menuitem | label |  | One Listbox option |
| `Navbar` | toolbar |  |  | Navbar { NavbarSection { NavbarItem("Home", current: true) }; NavbarSpacer(); NavbarItem(systemImage:) } |
| `NavbarDivider` | divider |  |  | Vertical rule between navbar groups |
| `NavbarItem` | navitem | label |  | NavbarItem("Orders", systemImage:, current: true) — the current item gets an underline bar |
| `NavbarLabel` | text | content |  | Text inside a navbar item |
| `NavbarSection` | hstack |  | spacing: 12 | Group of navbar items |
| `NavbarSpacer` | spacer |  |  | Flexible gap |
| `Notification` | toast | message | closable: true, position: "top-right" | Tailwind Plus notification panel (top right): Notification("Successfully saved!", description: "…", systemImage: "check-circle") |
| `Pagination` | pagination |  |  | Pagination(count: 10, page: 2) — Previous · pages · Next, spread over the width |
| `PricingGrid` | grid |  | columns: 3, spacing: 32 | Row of PricingTier cards |
| `PricingTier` | card | title |  | PricingTier("Startup", description: "…", featured: true) { price, features } actions: { Button } |
| `Radio` | radio | label |  | Radio("Monthly", checked: true) |
| `RadioField` | radio | label |  | Radio with its label |
| `RadioGroup` | radiogroup | label |  | RadioGroup(selection: "Monthly") { Radio("Monthly"); Radio("Yearly") } |
| `SectionHeading` | text | content |  | Marketing section title (text-4xl semibold tracking-tight) |
| `Select` | select | placeholder | trailingIcon: "chevron.up.down" | Native select: Select("Country", selection: "Canada") { … } |
| `Sidebar` | sidebar |  |  | Sidebar { SidebarHeader { … }; SidebarBody { SidebarSection { SidebarItem(…) } }; SidebarFooter { … } } |
| `SidebarBody` | vstack |  | alignment: "stretch", spacing: 32 | Scrolling middle block |
| `SidebarDivider` | divider |  |  | Rule between sidebar sections |
| `SidebarFooter` | vstack |  | alignment: "stretch", spacing: 0 | Bottom block with a top border |
| `SidebarHeader` | vstack |  | alignment: "stretch", spacing: 0 | Top block with a bottom border |
| `SidebarHeading` | text | content |  | SidebarHeading("Upcoming events") — xs zinc-500 section title |
| `SidebarItem` | navitem | label |  | SidebarItem("Home", systemImage: "home", current: true) — current: indicator bar on the left |
| `SidebarLabel` | text | content |  | Label inside a sidebar item |
| `SidebarLayout` | hstack |  | alignment: "stretch", spacing: 0 | App shell: SidebarLayout { Sidebar { … }; VStack { page } } — the page sits on a white panel with a ring, inset on zinc-100 |
| `SidebarSection` | vstack |  | alignment: "stretch", spacing: 2 | A group of items (gap-0.5) |
| `SidebarSpacer` | spacer |  |  | Pushes the following sections down |
| `StackedLayout` | vstack |  | alignment: "stretch", spacing: 0 | App shell: StackedLayout { Navbar { … }; VStack { page } } — navbar on top, page on an inset panel |
| `Stat` | stat | label, value |  | Stat(label:, value:, change:) — dashboard stat with a top rule (Catalyst demo) |
| `Strong` | text | content |  | Strong("…") — zinc-950 medium |
| `Subheading` | text | content | style: "subheadline" | Subheading("Recent orders") — text-base/7 sm:text-sm/6 semibold |
| `Switch` | toggle | label |  | Switch(isOn: true, color: .emerald) — h-5 w-8 track, any Tailwind colour |
| `SwitchField` | toggle | label |  | SwitchField("Allow embedding", isOn: true, description: "…") — label + description left, switch right |
| `SwitchGroup` | vstack |  | alignment: "stretch", spacing: 12 | Stack of SwitchFields (space-y-3) |
| `Table` | table |  |  | Table(columns: […], rows: […]) or TableHeader/TableRow children · variant: .striped/.grid · dense: true · bleed: true |
| `TableBody` | group |  |  | Kept for source compatibility; put TableRow children directly in the Table |
| `TableCell` | text | content |  | TableCell("…") — a cell (or any view) |
| `TableHead` | group |  |  | Kept for source compatibility; put TableHeader children directly in the Table |
| `TableHeader` | tablecolumn | title |  | TableHeader("Amount", alignment: .trailing) |
| `TableRow` | tablerow |  |  | TableRow { TableCell(…) … } · selected: |
| `Tabs` | tabs |  | placement: "top" | Tailwind Plus underline tabs: Tabs(selection: "Billing") { Tab("Account") { … } … } · variant: .pills |
| `Text` | text | content |  | Text("…") — body copy in zinc-500 (Catalyst Text); Markdown inline **bold** `code` |
| `TextLink` | link | label |  | TextLink("docs") — underlined link |
| `Textarea` | textfield | placeholder | kind: "multiline" | Textarea("…", rows: 4) |
| `TouchTarget` | group |  |  | No-op wrapper kept for source compatibility |

<!-- end catalogue: tailwind -->

## carbon — IBM Carbon 11

<!-- catalogue: carbon — generate with `mockitdown elements carbon --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | vstack |  | alignment: "stretch", spacing: 0 | Accordion { AccordionItem(title:, open: true) { … } } |
| `AccordionItem` | accordion | title |  | A section of an Accordion: AccordionItem(title: "Section 1", open: true) { … } |
| `ActionableNotification` | alert | title | closable: true, severity: "error" | Inline notification with an action: ActionableNotification(…) actions: { Button("Undo", kind: "tertiary", size: "sm") } |
| `AreaChart` | chart |  | kind: "area" | Carbon Charts AreaChart: AreaChart(values: [..], labels: [..]) |
| `AspectRatio` | zstack |  |  | Carbon's AspectRatio box (16x9, 4x3, 1x1 …); here its children are layered at their own size |
| `Breadcrumb` | breadcrumb | items |  | Breadcrumb(["Home", "Projects", "Atlas"]) or BreadcrumbItem children |
| `BreadcrumbItem` | link | label, href |  | An item of a Breadcrumb: BreadcrumbItem("Projects", href:, isCurrentPage:) |
| `BubbleChart` | chart |  | kind: "bubble" | Carbon Charts BubbleChart: BubbleChart(points: [[x, y, size], …]) |
| `Button` | button | label | variant: "primary" | Button("Create", kind: "secondary", size: "sm" / "md" / "lg" / "xl", renderIcon: "Add") — icon sits at the trailing edge |
| `ButtonSet` | toolbar |  | variant: "set" | Buttons side by side with no gap (secondary + primary) |
| `Checkbox` | checkbox | label |  | Checkbox("Email me", checked: true) · checked: "mixed" |
| `CheckboxGroup` | radiogroup | label |  | CheckboxGroup(legendText:) { Checkbox … } |
| `ClickableTile` | card | title | variant: "clickable" | Whole tile is a link (arrow at the bottom right) |
| `CodeSnippet` | code | code | lineNumbers: false | CodeSnippet("npm install @carbon/react", type: "single") — copy button at the end |
| `Column` | vstack |  | alignment: "stretch" | Grid column: Column(lg: 8) spans 8 of 16 columns |
| `ComboBox` | select | label |  | ComboBox: a dropdown whose input filters its items: ComboBox(titleText:, selectedItem:, helperText:) |
| `ComboButton` | menu | label |  | Primary action with a chevron menu |
| `ComboChart` | chart |  | kind: "combo" | Carbon Charts ComboChart: bars and a line together: ComboChart(values: [[..], [..]], labels:) |
| `ComposedModal` | dialog | title |  | ComposedModal(title:) { ModalBody { … } } actions: { Button(kind: "secondary"); Button } |
| `Content` | vstack |  | alignment: "stretch" | UI Shell main content area (32px padding) |
| `ContentSwitcher` | segmented | items |  | ContentSwitcher(selectedIndex: 0) { Switch("All"); Switch("Active") } · size: "sm" / "lg" |
| `CopyButton` | button | icon | icon: "doc.on.doc", iconOnly: true, variant: "ghost" | CopyButton: an icon button that copies text, showing "Copied!" feedback |
| `DataTable` | table |  |  | DataTable(columns: [..], rows: [[..]], selectable: true, selectedRows: [1], sortColumn: 0, size: "md") — or TableRow/TableExpandRow children |
| `DataTableSkeleton` | skeleton |  | lines: 6 | DataTableSkeleton: a DataTable's skeleton while its rows load: DataTableSkeleton(rowCount: 6) |
| `DatePicker` | datepicker | label | format: "numeric", placeholder: "mm/dd/yyyy" | DatePicker("Start date", value: "2026-11-23") |
| `DatePickerInput` | datepicker | label | format: "numeric", placeholder: "mm/dd/yyyy" | The input of a DatePicker, with its calendar icon: DatePickerInput(labelText: "Date") |
| `DefinitionTooltip` | tooltip | text |  | DefinitionTooltip: a term with a dotted underline whose definition shows on hover: DefinitionTooltip(definition: "…") |
| `DismissibleTag` | chip | label | color: "gray", removable: true | DismissibleTag: a tag with a close button: DismissibleTag(text: "Filter", type: "blue") |
| `DonutChart` | chart |  | kind: "donut" | Carbon Charts DonutChart: DonutChart(values: [..], labels: [..], centerLabel:) |
| `Dropdown` | select | label |  | Dropdown("Plan", items: ["Lite", "Standard"], selectedItem: "Standard", open: true) |
| `ExpandableSearch` | textfield | placeholder | kind: "search" | ExpandableSearch: a search icon that opens into a Search field; drawn expanded |
| `ExpandableTile` | card | title | variant: "expandable" | Chevron at the bottom right; include TileBelowTheFoldContent to show it expanded |
| `FileUploader` | card | title |  | FileUploader(labelTitle: "Upload files", labelDescription: "Max 500 kB") { FileUploaderButton("Add file"); FileUploaderItem("a.png", status: "complete") } |
| `FileUploaderButton` | button | label | size: "sm", variant: "primary" | FileUploaderButton: a button that opens the file chooser: FileUploaderButton(labelText: "Add file", buttonKind: "primary") |
| `FileUploaderDropContainer` | dropzone | label |  | Dashed drop area: FileUploaderDropContainer("Drag and drop files here or click to upload") |
| `FileUploaderItem` | chip | label | removable: true, variant: "edit" | Uploaded file row: FileUploaderItem("report.pdf", status: "complete") |
| `FilterableMultiSelect` | select | label |  | FilterableMultiSelect: a MultiSelect with a filter input: FilterableMultiSelect(titleText:, selectedItems:) |
| `FlexGrid` | vstack |  | alignment: "stretch" | FlexGrid: Carbon's flexbox grid, Row and Column inside; children stack vertically |
| `Form` | form |  |  | Form { TextInput … } · fields stack with 24px gaps |
| `FormGroup` | section | title |  | FormGroup(legendText: "Contact") { … } |
| `FormItem` | vstack |  | alignment: "stretch" | FormItem: wraps one form control with its label and helper text |
| `FormLabel` | text | content |  | 12px label-01 field label |
| `GaugeChart` | chart |  | kind: "gauge" | Carbon Charts GaugeChart: GaugeChart(value: 42) |
| `Grid` | grid | columns |  | 16-column CSS Grid: Grid { Column(lg: 4) { … } } · .narrow() / .condensed() |
| `GroupedBarChart` | chart |  | kind: "bar" | GroupedBarChart(series: [[..], [..]], seriesNames:, labels:) |
| `Header` | appbar | subtitle |  | UI Shell header (48px, g100): Header("Cloud Console", prefix: "Acme", menu: true) { HeaderGlobalAction("Notification") } center: { HeaderNavigation { … } } |
| `HeaderGlobalAction` | button | icon | iconOnly: true | 48×48 header icon button: HeaderGlobalAction("Notification").badge(true) |
| `HeaderGlobalBar` | toolbar |  |  | Right-hand group of HeaderGlobalAction icons |
| `HeaderMenu` | menu | label |  | HeaderMenu("Manage", open: true) { HeaderMenuItem … } |
| `HeaderMenuButton` | button | icon | icon: "line.3.horizontal", iconOnly: true | The UI Shell header's menu button (the hamburger) that opens the SideNav |
| `HeaderMenuItem` | button | label |  | Header link; .selected() / isCurrentPage: true marks the current page |
| `HeaderName` | text | content |  | Header product name (or use Header(prefix:)) |
| `HeaderNavigation` | toolbar |  |  | HeaderNavigation { HeaderMenuItem("Catalog").selected() … } |
| `HeaderPanel` | sidebar | title | variant: "panel" | Right-hand panel under the header (e.g. Switcher) |
| `Heading` | text | content | font: "heading03" | Heading("Deployments") — heading-03 (20px); font: "heading-05" etc. for other productive headings |
| `HeatmapChart` | chart |  | kind: "heatmap" | Carbon Charts HeatmapChart: HeatmapChart(matrix: [[..], …], labels:, yLabels:) |
| `HelperText` | text | content |  | 12px helper text under a control |
| `HistogramChart` | chart |  | kind: "histogram" | Carbon Charts HistogramChart: HistogramChart(values: [..], labels: [..]) |
| `IconButton` | button | icon | iconOnly: true, variant: "primary" | IconButton("Edit", kind: "ghost", size: "sm") |
| `InlineLoading` | progress | label | kind: "circular", size: "small" | InlineLoading: a small spinner with a description: InlineLoading(description: "Loading…") |
| `InlineNotification` | alert | title | closable: true, severity: "error" | InlineNotification(title: "Error", subtitle: "…", kind: "error" / "success" / "warning" / "info", lowContrast: true) |
| `Layer` | vstack |  | alignment: "stretch" | Raises nested components one layer (layer-02 / field-02) |
| `LineChart` | chart |  | kind: "line" | Carbon Charts LineChart: LineChart(values: [..], labels: [..]) or series: |
| `Link` | link | label, href |  | Link("Learn more", icon: "ArrowRight") · size: "sm" / "lg" |
| `Loading` | progress |  | kind: "circular" | Spinner; size: "small" |
| `MenuButton` | menu | label |  | MenuButton("Actions", kind: "primary", open: true) { MenuItem … } |
| `MeterChart` | progress | label |  | Carbon Charts meter: a labelled proportion bar |
| `Modal` | dialog | title |  | Modal("Delete project?", buttons: ["Cancel", "Delete"], destructive: "Delete", closable: true) { body } |
| `ModalBody` | vstack |  | alignment: "stretch" | The body of a Modal, between ModalHeader and ModalFooter |
| `MultiSelect` | select | label |  | MultiSelect("Tags", selectedItems: ["api", "web"]) — selected values show as tags |
| `NumberInput` | stepper | label |  | NumberInput("Replicas", value: 3) — field with − / + buttons |
| `OperationalTag` | chip | label | color: "gray" | OperationalTag: a clickable tag, for example to open details: OperationalTag(text: "Tag", type:) |
| `OrderedList` | list |  |  | OrderedList { ListItem("…") } — numbered |
| `OverflowMenu` | menu |  | icon: "ellipsis.vertical" | OverflowMenu(open: true) { OverflowMenuItem("Edit"); OverflowMenuItem("Delete", isDelete: true) } |
| `OverflowMenuItem` | menuitem | label |  | An item of an OverflowMenu: OverflowMenuItem(itemText: "Delete", isDelete: true) |
| `Pagination` | pagination | summary | rowsPerPage: 10 | Carbon's bar: Pagination("31–40 of 97 items", page: 4, count: 10, pageSize: 10) |
| `PaginationNav` | pagination |  |  | Numbered page links: PaginationNav(page: 3, totalItems: 12) |
| `PasswordInput` | textfield | label | kind: "password", trailingIcon: "eye" | PasswordInput: a TextInput that hides its text, with the show-password button: PasswordInput(labelText:, helperText:, invalidText:) |
| `PieChart` | chart |  | kind: "pie" | Carbon Charts PieChart: PieChart(values: [..], labels: [..]) |
| `ProgressBar` | progress | label |  | ProgressBar("Uploading", value: 60, showValue: true) · size: "small" |
| `ProgressIndicator` | steps | steps |  | ProgressIndicator(currentIndex: 1) { ProgressStep("Details") … } · errors: [2] |
| `ProgressStep` | text | label |  | Step of a ProgressIndicator: ProgressStep("Details", secondaryLabel: "Optional") |
| `RadarChart` | chart |  | kind: "radar" | Carbon Charts RadarChart: RadarChart(values: [..], labels: [..]) |
| `RadioButton` | radio | label |  | A radio button of a RadioButtonGroup: RadioButton(labelText: "Standard", checked: true) |
| `RadioButtonGroup` | radiogroup | label |  | RadioButtonGroup(legendText: "Plan", options: [..], valueSelected: "Lite", orientation: .vertical) |
| `RadioTile` | card | title | variant: "radio" | Radio at the top right; .selected() |
| `ScatterChart` | chart |  | kind: "scatter" | Carbon Charts ScatterChart: ScatterChart(points: [[x, y], …]) |
| `Search` | textfield | placeholder | kind: "search" | Search("Search", size: "lg") · value: shows the clear button |
| `Select` | select | label |  | Select("Region", value: "US South") { SelectItem("US South") … } |
| `SelectItem` | text | text |  | Option of a Select: SelectItem("US South") |
| `SelectableTag` | chip | label |  | SelectableTag("Python").selected() |
| `SelectableTile` | card | title | variant: "selectable" | Checkbox at the top right; .selected() outlines it |
| `SideNav` | sidebar | title |  | SideNav { SideNavLink("Dashboard", icon: "Dashboard").selected(); SideNavMenu("Manage") { SideNavMenuItem … } } |
| `SideNavDivider` | divider |  |  | A rule between groups of SideNav links |
| `SideNavItems` | group |  |  | The list of links inside a SideNav |
| `SideNavLink` | navitem | label |  | A link in the SideNav: SideNavLink("Overview", renderIcon: "Dashboard", isActive: true) |
| `SideNavMenu` | navitem | label |  | Expandable SideNav category; expands when a child is selected or expanded: true |
| `SideNavMenuItem` | navitem | label |  | A link inside a SideNavMenu: SideNavMenuItem("Link", isActive:) |
| `SimpleBarChart` | chart |  | kind: "bar" | Carbon Charts: SimpleBarChart(values: [..], labels: [..]) |
| `SkeletonPlaceholder` | skeleton |  | lines: 0, shape: "rectangle" | SkeletonPlaceholder: a grey block where an image or other content will load |
| `SkeletonText` | skeleton |  | lines: 3 | SkeletonText: grey bars where text will load: SkeletonText(lineCount: 3) |
| `Slider` | slider |  | showValue: true | Slider(labelText: "Budget", value: 40, min: 0, max: 100, minLabel: "0", maxLabel: "100") |
| `Stack` | vstack |  | alignment: "stretch" | Stack(gap: 16) · orientation: .horizontal for a row |
| `StackedAreaChart` | chart |  | kind: "area", stacked: true | Carbon Charts StackedAreaChart: StackedAreaChart(series: [[..], [..]], seriesNames:, labels:) |
| `StackedBarChart` | chart |  | kind: "bar", stacked: true | Carbon Charts StackedBarChart: StackedBarChart(series: [[..], [..]], seriesNames:, labels:) |
| `StructuredList` | table | columns |  | StructuredList(columns: [..]) { StructuredListRow { StructuredListCell("…") } } · selection: true for radio rows |
| `StructuredListCell` | text | content |  | Cell of a StructuredListRow; head: true for a header cell |
| `StructuredListRow` | tablerow |  |  | A row of a StructuredList: StructuredListRow { StructuredListCell(…) … } |
| `StructuredListWrapper` | table | columns |  | StructuredList: rows of information in columns, without the DataTable's tools: StructuredListWrapper(columns:) |
| `Switch` | text | text |  | Segment of a ContentSwitcher: Switch("Active") |
| `Switcher` | group |  |  | Switcher: the list of products or apps in the UI Shell's right HeaderPanel |
| `SwitcherDivider` | divider |  |  | A rule between groups of SwitcherItems |
| `SwitcherItem` | navitem | label |  | An entry of a Switcher: SwitcherItem("Link 1") |
| `Tab` | tab | label |  | A tab of a TabList: Tab("Dashboard", renderIcon:) |
| `TabList` | tabs | items | placement: "top" | The row of Tabs of a Tabs: TabList(["Dashboard", "Monitoring"], selectedIndex: 0) |
| `TabPanel` | vstack |  | alignment: "stretch" | The content of one Tab, inside TabPanels |
| `Table` | table |  |  | Table: the table of a DataTable: Table(headers: [..]) { TableRow … } |
| `TableBatchAction` | button | label |  | A button of the batch-action bar shown when rows are selected: TableBatchAction("Delete", renderIcon:) |
| `TableBatchActions` | toolbar | title |  | Blue batch bar shown when rows are selected: TableBatchActions("3 items selected") { TableBatchAction("Delete", renderIcon: "TrashCan"); Button("Cancel") } |
| `TableCell` | text | content |  | Cell inside TableRow / StructuredListRow |
| `TableContainer` | card | title |  | TableContainer(title: "Deployments", description: "…") { TableToolbar { … }; DataTable(…) } |
| `TableExpandRow` | tablerow |  | status: "collapsed" | Row with an expand chevron; follow it with TableExpandedRow { … } to show it expanded |
| `TableExpandedRow` | tablerow |  | status: "detail" | Full-width detail row under a TableExpandRow |
| `TableHeader` | tablecolumn | title |  | A header cell of a Table: TableHeader("Name") |
| `TableRow` | tablerow |  |  | A row of a Table: TableRow { TableCell(…) … } |
| `TableToolbar` | toolbar |  |  | 48px toolbar above a DataTable: search, icon actions, primary button |
| `TableToolbarAction` | menuitem | label |  | An item of a TableToolbarMenu: TableToolbarAction("Action 1") |
| `TableToolbarContent` | hstack |  | spacing: 0 | The tools on the right of a DataTable's TableToolbar |
| `TableToolbarMenu` | menu |  | icon: "gear" | The overflow menu of a TableToolbar (its settings icon): TableToolbarMenu { TableToolbarAction(…) } |
| `TableToolbarSearch` | textfield | placeholder | kind: "search", placeholder: "Search" | The expandable search field of a TableToolbar |
| `Tabs` | tabs | items | placement: "top" | Tabs(selectedIndex: 0) { Tab("Overview") { panel } … } · .contained() |
| `Tag` | chip | label | color: "gray" | Tag("Running", type: "green") — red, magenta, purple, blue, cyan, teal, green, gray, cool-gray, warm-gray, high-contrast, outline · size: "sm" |
| `TextArea` | textfield | label | kind: "multiline" | TextArea("Notes", value:, rows: 4) |
| `TextInput` | textfield | label |  | TextInput("Email", placeholder:, helperText:, invalidText: "…", size: "sm" / "md" / "lg") |
| `Theme` | vstack | variant | alignment: "stretch" | Zoned theme: Theme("g100") { … } renders its content in that theme |
| `Tile` | card | title |  | Tile(title:) { … } — layer-01 surface, 16px padding, square |
| `TileAboveTheFoldContent` | vstack |  | alignment: "stretch" | The part of an ExpandableTile shown while it is collapsed |
| `TileBelowTheFoldContent` | vstack |  | alignment: "stretch" | Present = ExpandableTile shown expanded |
| `TileGroup` | vstack |  | alignment: "stretch" | Group of RadioTiles |
| `TimePicker` | datepicker | label | kind: "time", placeholder: "hh:mm" | TimePicker: a time input (hh:mm), usually with TimePickerSelects for AM/PM and the zone |
| `ToastNotification` | toast | title | closable: true, position: "topTrailing", severity: "error" | ToastNotification(title:, subtitle:, kind:) { Text("caption") } — top-right; inline: true to place it |
| `Toggle` | toggle | label | offText: "Off", onText: "On" | Toggle("Notifications", toggled: true, size: "sm") |
| `Toggletip` | tooltip | text |  | Toggletip: a tip opened by clicking its button, which may hold links and actions |
| `Tooltip` | tooltip | text |  | Tooltip("Copy") { IconButton … } · align: .bottom |
| `TreeNode` | treeitem | label |  | A node of a TreeView: TreeNode("Folder", renderIcon:, isExpanded: true) { … } |
| `TreeView` | tree | label |  | TreeView: a hierarchy of TreeNodes: TreeView(label: "Files") |
| `TreemapChart` | chart |  | kind: "treemap" | Carbon Charts TreemapChart: TreemapChart(values: [..], labels: [..]) |
| `UnorderedList` | list |  |  | UnorderedList { ListItem("…") } — en-dash bullets |

<!-- end catalogue: carbon -->

## primer — GitHub Primer

<!-- catalogue: primer — generate with `mockitdown elements primer --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ActionList` | list |  |  | ActionList { ActionListItem("Edit", leadingVisual: "pencil", description:) ; ActionListDivider() } |
| `ActionListDivider` | divider |  |  | ActionList.Divider: a rule between groups of an ActionList |
| `ActionListGroup` | section | title |  | ActionList.Group("Assignees") { items } |
| `ActionListGroupHeading` | text | content |  | ActionList.GroupHeading: the heading of an ActionList.Group |
| `ActionListItem` | listitem | title |  | ActionList.Item(label, leadingVisual:, trailingVisual: text, description:, selected:, variant: .danger) |
| `ActionListLinkItem` | listitem | title |  | ActionList.LinkItem: an item that is a link: ActionListLinkItem("Settings", leadingVisual:, description:) |
| `ActionMenu` | menu | label | variant: "default" | ActionMenu("Sort", open: true) { ActionMenuItem("Newest", checked: true) … } — anchor + overlay |
| `ActionMenuButton` | button | label | trailingIcon: "triangle-down", variant: "default" | ActionMenu.Button (closed menu trigger) |
| `ActionMenuDivider` | divider |  |  | An ActionList.Divider inside an ActionMenu |
| `ActionMenuItem` | menuitem | label |  | Item inside an open ActionMenu: leadingVisual:, trailingVisual: "⌘C", checked:, variant: .danger |
| `Autocomplete` | select | placeholder | variant: "autocomplete" | Autocomplete("Search users", text: "mo", open: true) { AutocompleteItem("mona") } |
| `AutocompleteItem` | label | title |  | An item of Autocomplete.Menu: AutocompleteItem("octocat", leadingVisual:) |
| `Avatar` | avatar | name |  | Avatar("Mona Lin", image:, size: 20…64, square: true for orgs/bots) |
| `AvatarPair` | zstack |  |  | Large avatar with a small one at the bottom right |
| `AvatarStack` | hstack |  | spacing: 0 | Overlapping avatars: AvatarStack { Avatar … } |
| `AvatarToken` | chip | text |  | AvatarToken("mona", avatar: "Mona Lin") |
| `Banner` | alert | title |  | Banner("Title", description:, variant: .info/.success/.warning/.critical/.upsell) { actions } |
| `Blankslate` | emptystate | title |  | Blankslate("No issues", systemImage: "issue-opened", description:, border: true) { primary / secondary actions } |
| `BlobView` | code | code |  | GitHub's file view with line numbers (not a Primer component): BlobView("code") |
| `Blockquote` | text | content |  | A quotation with GitHub Markdown's muted text and grey left border (not a Primer React component) |
| `BorderBox` | card | title | variant: "borderbox" | Box with border and rounded corners; header: title; children are rows (Box-row) |
| `Box` | vstack |  |  | Generic container (Box): style it with modifiers; children stack vertically |
| `BoxRow` | hstack |  | spacing: 8 | A Box-row inside a BorderBox (bordered row) |
| `BranchName` | text | content |  | BranchName("feature/login") — monospace accent chip |
| `Breadcrumbs` | breadcrumb | items |  | Breadcrumbs(items: ["acme", "rocket", "src"]) |
| `BreadcrumbsItem` | link | label |  | Breadcrumbs.Item: a link of Breadcrumbs; .selected() for the current page |
| `Button` | button | label | variant: "default" | Button("Save", variant: .primary, size: .small/.medium/.large, leadingVisual: "plus", count: 3, trailingAction: "triangle-down") |
| `ButtonGroup` | toolbar |  | variant: "group" | Joined buttons: ButtonGroup { Button; IconButton } |
| `Checkbox` | checkbox | label |  | Checkbox("Require review", checked: true) |
| `CheckboxGroup` | vstack |  | alignment: "leading", spacing: 8 | CheckboxGroup: Checkboxes under one label (CheckboxGroup.Label) |
| `CircleBadge` | avatar | name |  | Round badge with an icon (systemImage:) |
| `CodeView` | code | code |  | Blob view: CodeView("…", language: "ts", highlight: [4], title: "src/app.ts") |
| `CommentBox` | card | title | variant: "comment" | GitHub's comment box with its header (not a Primer component): CommentBox("octocat commented") { … } |
| `ConfirmationDialog` | dialog | title | variant: "confirmation" | ConfirmationDialog("Delete branch?", buttons: ["Cancel", "Delete"], destructive: "Delete") { body } |
| `Counter` | badge | text | variant: "secondary" | Counter(12) or Counter(count: 3, scheme: .primary) |
| `CounterLabel` | badge | text | variant: "secondary" | CounterLabel: a count in a rounded badge: CounterLabel("12", scheme: "primary"/"secondary") |
| `DataTable` | table |  |  | DataTable(columns: […], rows: [[…]]) — bordered Primer table; title: and footer: |
| `Details` | accordion | title |  | Details/summary disclosure |
| `Dialog` | dialog | title | closable: true | Dialog("Title", subtitle:) { body } footer: { Button … } |
| `DiffCode` | text | content |  | Code cell of a DiffLine (monospace, keeps spaces) |
| `DiffFile` | card | title | variant: "diff" | File in a diff: DiffFile("src/app.ts", subtitle: "+12 −3") { DiffHunk(…); DiffLine(…) } action: { … } |
| `DiffHunk` | hstack |  | spacing: 0, variant: "hunk" | @@ hunk header row: DiffHunk { DiffNumber(""); DiffNumber(""); DiffCode("@@ -10,6 +10,8 @@") } |
| `DiffLine` | hstack |  | spacing: 0, variant: "context" | One diff row: DiffLine(variant: .addition) { DiffNumber(""); DiffNumber("14"); DiffCode("+ …") } |
| `DiffNumber` | text | content |  | Line-number gutter cell of a DiffLine |
| `Disclosure` | accordion | title |  | A details/summary disclosure (Primer's Details): a title that shows its content: Disclosure("More") { … } |
| `Flash` | alert | title |  | Flash("Saved", variant: .default/.success/.warning/.danger, full: true) |
| `FormControl` | vstack |  | alignment: "stretch", spacing: 4 | FormControl { FormControlLabel("Name"); TextInput(…); FormControlCaption("…") } |
| `FormControlCaption` | text | content |  | FormControl.Caption (12px muted) |
| `FormControlLabel` | text | content |  | FormControl.Label (14px semibold) |
| `FormControlValidation` | text | content |  | FormControl.Validation("…", variant: .error/.success) |
| `Header` | appbar | title |  | Global header: Header("acme / rocket", logo: "cube", search: "Type / to search", avatar: "Mona") { actions } |
| `HeaderItem` | hstack |  | spacing: 8 | Header.Item |
| `HeaderLink` | link | label |  | Header.Link |
| `Heading` | text | content | style: "titleMedium" | Heading("Title", variant: .large / .medium / .small) |
| `IconButton` | button | icon | iconOnly: true, variant: "default" | IconButton("kebab-horizontal", variant: .invisible, "aria-label" via label:) |
| `InlineMessage` | text | content |  | InlineMessage("Check your token", variant: .critical/.warning/.success/.unavailable) |
| `IssueLabel` | badge | text | color: "gray", variant: "issue" | Repository label: IssueLabel("bug", color: .red) — tinted pill (named colours) |
| `IssueLabelToken` | badge | text | color: "gray", variant: "issue" | IssueLabelToken: an issue label in its colour: IssueLabelToken("bug", fillColor: "#d73a4a") |
| `Kbd` | kbd | keys |  | Keyboard key: Kbd("/") |
| `Label` | badge | text | variant: "default" | Label("Public", variant: .success, size: .small/.large) |
| `Link` | link | label, destination |  | Link("Docs", muted: true) or variant: .muted |
| `LinkButton` | button | label | variant: "default" | A link styled as a Button |
| `Markdown` | vstack |  | alignment: "leading", spacing: 16 | Rendered Markdown body (markdown-body): spacing 16, headings with rules |
| `NavList` | vstack |  | alignment: "stretch", spacing: 2 | NavList { NavListItem("General", leadingVisual: "gear").selected(); NavListGroup("Access") { … } } |
| `NavListDivider` | divider |  |  | NavList.Divider: a rule between groups of a NavList |
| `NavListGroup` | section | title |  | NavList.Group("Code and automation") { items } |
| `NavListGroupHeading` | text | content |  | The heading of a NavList.Group |
| `NavListItem` | navitem | label |  | NavList.Item(label, leadingVisual:, trailingVisual: count, selected:) — nested items = SubNav |
| `Octicon` | icon | name |  | Octicon("git-branch", size: 16) — Octicon names are aliased |
| `Overlay` | card | title | variant: "overlay" | Floating overlay surface |
| `PageHeader` | vstack |  | alignment: "stretch", spacing: 8 | PageHeader { PageHeaderContextArea; PageHeaderTitleArea { PageHeaderTitle; PageHeaderActions }; PageHeaderDescription } |
| `PageHeaderActions` | hstack |  | spacing: 8 | Right-aligned actions of the title row |
| `PageHeaderContextArea` | hstack |  | spacing: 8 | Parent link / breadcrumbs above the title |
| `PageHeaderDescription` | hstack |  | spacing: 8 | Muted metadata row under the title |
| `PageHeaderLeadingAction` | hstack |  | spacing: 4 | PageHeader.LeadingAction: an action before the title, such as a back button |
| `PageHeaderLeadingVisual` | hstack |  | spacing: 4 | PageHeader.LeadingVisual: an icon or avatar before the title |
| `PageHeaderNavigation` | vstack |  | alignment: "stretch", spacing: 0 | Holds an UnderlineNav under the header |
| `PageHeaderParentLink` | link | label | systemImage: "arrow-left" | Back link in the context area |
| `PageHeaderTitle` | text | content | style: "titleMedium" | PageHeader.Title (variant: .large / .medium / .subtitle) |
| `PageHeaderTitleArea` | hstack |  | spacing: 8 | Title row: leading visual, title, trailing visual, actions |
| `PageHeaderTrailingAction` | hstack |  | spacing: 4 | PageHeader.TrailingAction: an action right after the title, such as an edit button |
| `PageHeaderTrailingVisual` | hstack |  | spacing: 4 | PageHeader.TrailingVisual: an icon or label after the title |
| `PageLayout` | vstack |  | alignment: "stretch", spacing: 0 | PageLayout { PageLayoutHeader; PageLayoutContentRow { PageLayoutPane; PageLayoutContent } } |
| `PageLayoutContent` | vstack |  | alignment: "stretch", spacing: 16 | PageLayout.Content |
| `PageLayoutContentRow` | hstack |  | alignment: "top", spacing: 0 | Row holding the pane and the content (pane on either side) |
| `PageLayoutFooter` | vstack |  | alignment: "stretch", spacing: 8 | PageLayout.Footer |
| `PageLayoutHeader` | vstack |  | alignment: "stretch", spacing: 8 | PageLayout.Header |
| `PageLayoutPane` | vstack |  | alignment: "stretch", spacing: 8 | PageLayout.Pane (296px side column); divider: true draws the line |
| `Pagination` | pagination |  |  | Pagination(pageCount: 12, currentPage: 3) — Previous / pages / Next |
| `Popover` | card | title | variant: "popover" | Popover with caret |
| `ProgressBar` | progress | value |  | ProgressBar(progress: 60) of 100 |
| `Radio` | radio | label |  | Radio: a radio button, with FormControl for its label: Radio("Public", checked: true) |
| `RadioGroup` | radiogroup | label |  | RadioGroup: Radios under one label (RadioGroup.Label): RadioGroup("Visibility") { … } |
| `RelativeTime` | text | content |  | RelativeTime("3 days ago") — muted, dotted hover underline |
| `SegmentedControl` | segmented | items |  | SegmentedControl { SegmentedControlButton("Preview").selected(); … } or items:, selection: |
| `SegmentedControlButton` | label | title |  | SegmentedControl.Button("Raw", leadingIcon:, selected:) |
| `SegmentedControlIconButton` | label | icon | labelStyle: "iconOnly" | SegmentedControl.IconButton(icon: "eye", ariaLabel via title:) |
| `Select` | select | placeholder |  | Native select: Select(selection: "main") { SelectOption("main") } |
| `SelectOption` | text | content |  | An option of a Select |
| `SelectPanel` | menu | label | variant: "default" | Filterable selection overlay: SelectPanel("Labels", open: true) { TextInput; ActionMenuItem(checked:) } |
| `SkeletonAvatar` | skeleton |  | shape: "circle" | SkeletonAvatar: a placeholder circle where an avatar will load |
| `SkeletonBox` | skeleton |  | shape: "rectangle" | SkeletonBox: a placeholder block where content will load |
| `SkeletonText` | skeleton |  | lines: 1 | SkeletonText: a placeholder line where text will load |
| `Snippet` | code | code | lineNumbers: false | Clipboard-copy snippet (markdown code block) |
| `Spinner` | progress |  | variant: "spinner" | Spinner(size: .small/.medium/.large) |
| `SplitPageLayout` | hstack |  | alignment: "top", spacing: 0 | SplitPageLayout { SplitPageLayoutPane; SplitPageLayoutContent } (settings pages) |
| `SplitPageLayoutContent` | vstack |  | alignment: "stretch", spacing: 16 | SplitPageLayout.Content |
| `SplitPageLayoutPane` | vstack |  | alignment: "stretch", spacing: 8 | SplitPageLayout.Pane |
| `Stack` | vstack |  | alignment: "stretch", spacing: 16 | Stack (vertical, gap normal); use StackHorizontal or HStack for a row |
| `StackHorizontal` | hstack |  | spacing: 8 | Stack with direction="horizontal" |
| `StackItem` | vstack |  |  | Stack.Item |
| `StateLabel` | badge | text | variant: "open" | StateLabel("Open", status: .issueOpened / .issueClosed / .pullOpened / .pullMerged / .pullClosed / .draft, size: .small) |
| `SubNav` | toolbar |  | variant: "subnav" | Joined pill links: SubNav { SubNavLink("Labels").selected() } |
| `SubNavLink` | button | label | variant: "subnav" | SubNav.Link: a link of a SubNav, a row of joined links: SubNavLink("Labels", leadingVisual:) |
| `TabNav` | tabs | items | placement: "top", variant: "tabnav" | Boxed tabs (TabNav): TabNav(items: ["Write", "Preview"], selection: "Write") |
| `TabNavLink` | tab | label |  | TabNav.Link: a tab of a TabNav (deprecated for UnderlineNav) |
| `Table` | table |  |  | Table (Primer's DataTable family): a table of rows and cells |
| `TableContainer` | vstack |  | alignment: "stretch", spacing: 8 | Table.Container: holds a Table with its Table.Title, Table.Subtitle and actions |
| `TableSubtitle` | text | content |  | Table.Subtitle: the line under a Table's title |
| `TableTitle` | text | content |  | Table.Title: the title above a Table |
| `Terminal` | code | code | variant: "terminal" | A terminal block in GitHub's dark style (not a Primer component): Terminal("$ gh repo clone …") |
| `Text` | text | content |  | Text("…", size: .small/.medium/.large, weight: .light/.normal/.medium/.semibold) · .foregroundStyle(.secondary) |
| `TextInput` | textfield | placeholder |  | TextInput("Find a file…", value:, leadingVisual: "search", size: .small/.medium/.large) |
| `TextInputWithTokens` | select | placeholder |  | TextInputWithTokens("Add topics", selection: ["react", "css"]) |
| `Textarea` | textfield | placeholder | kind: "multiline" | Textarea("Leave a comment", value:, rows: 5) |
| `Timeline` | timeline |  |  | Timeline { TimelineItem("…", systemImage: "git-commit", time:) } |
| `TimelineBreak` | divider |  |  | Timeline.Break: a gap in a Timeline between groups of items |
| `TimelineComment` | card | title | variant: "comment" | Issue/PR comment box: TimelineComment("**mona** commented 2 days ago", avatar: "Mona") { body } action: { … } |
| `TimelineItem` | timelineitem | title |  | Timeline.Item(title, systemImage: octicon, time:, description:, status: .open/.closed/.merged/.done, variant: .condensed) |
| `ToggleSwitch` | toggle | label | offText: "Off", onText: "On" | ToggleSwitch("Notifications", checked: true) — On/Off text, size: .small |
| `Token` | chip | text |  | Token("design", onRemove: true, size: .small/.medium/.large/.xlarge) |
| `Tooltip` | tooltip | text | placement: "top" | Tooltip("Copy", direction: .s) { IconButton } |
| `TreeView` | tree |  |  | TreeView { TreeViewItem("src", folder: true) { TreeViewItem("index.ts", systemImage: "file") } } |
| `TreeViewItem` | treeitem | label |  | TreeView.Item(label, folder:, expanded:, leadingVisual:, current: true) |
| `TreeViewSubTree` | group |  |  | TreeView.SubTree: the children of a TreeView.Item |
| `Truncate` | text | content |  | Single-line text cut with an ellipsis (maxWidth via .frame) |
| `UnderlineNav` | tabs | items | placement: "top", variant: "underline" | UnderlineNav { UnderlineNavItem("Code", leadingVisual: "code", counter: 3).selected() } |
| `UnderlineNavItem` | tab | label |  | UnderlineNav.Item(label, leadingVisual:, counter:, selected:) |
| `UnderlinePanels` | tabs | items | placement: "top", variant: "underline" | Tabs with panels: UnderlinePanels { UnderlinePanelsTab("Code") { panel } } |
| `UnderlinePanelsTab` | tab | label |  | UnderlinePanels.Tab: a tab of UnderlinePanels: UnderlinePanelsTab("Code", counter: 3, leadingVisual:) |

<!-- end catalogue: primer -->

## vuetify — Vuetify 3

<!-- catalogue: vuetify — generate with `mockitdown elements vuetify --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Td` | text | content |  | Td("value") — a table cell |
| `Tr` | tablerow |  |  | A table row (children are cells) |
| `VAlert` | alert | message | variant: "flat" | VAlert("Saved.", type: "success", title:, variant: "tonal" / "outlined" / "flat", closable: true, density:) |
| `VAlertTitle` | text | content |  | Bold first line of a VAlert |
| `VApp` | vstack |  | alignment: "stretch", spacing: 0 | Root of every Vuetify app: a full-height column on the theme background |
| `VAppBar` | appbar | title |  | VAppBar(title: "Inbox", color: "primary", density: "compact") { VBtn(icon: "mdi-magnify") } — 64px top bar, elevation 4; leading: { VAppBarNavIcon() } |
| `VAppBarNavIcon` | button |  | icon: "mdi-menu", iconOnly: true, variant: "text" | The ☰ icon button at the start of a VAppBar |
| `VAppBarTitle` | text | content |  | Title text of a VAppBar (1.25rem) |
| `VAutocomplete` | select | label | variant: "filled" | VAutocomplete("State", items: [..], modelValue: [..]) — filterable select; multiple values render chips |
| `VAvatar` | avatar | name |  | VAvatar(image: "avatar-1.svg", size: 40) · VAvatar("Ana Lima", color: "primary") · VAvatar(icon: "mdi-account", rounded: 0) |
| `VBadge` | badge | content |  | VBadge(content: 6, color: "error") { VIcon("mdi-bell") } · dot: true |
| `VBanner` | alert | message | severity: "info" | VBanner("No internet connection", icon: "mdi-wifi-strength-alert-outline") actions: { VBtn("Retry", variant: "text") } — full-width strip with a bottom border |
| `VBannerActions` | hstack |  |  | Action buttons of a VBanner |
| `VBannerText` | text | content |  | Text of a VBanner |
| `VBottomNavigation` | tabs |  | placement: "bottom" | VBottomNavigation(value: 0, color: "primary", items: [["title": "Home", "icon": "mdi-home"], …]) — 56px bar, icon above label (or VTab children) |
| `VBottomSheet` | dialog | title | variant: "sheet" | VBottomSheet { VList … } — sheet sliding up from the bottom |
| `VBreadcrumbs` | breadcrumb | items |  | VBreadcrumbs(items: ["Dashboard", "Orders", "#10423"], divider: "/") |
| `VBreadcrumbsItem` | link | label |  | One item of a VBreadcrumbs |
| `VBtn` | button | label | variant: "elevated" | VBtn("Save", color: "primary", variant: "tonal", size: "small", density: "compact", rounded: "pill", prependIcon: "mdi-content-save") · VBtn(icon: "mdi-heart") |
| `VBtnGroup` | toolbar |  | variant: "elevated" | VBtnGroup(variant: "outlined", divided: true) { VBtn … } — joined buttons |
| `VBtnToggle` | toolbar |  | variant: "text" | VBtnToggle(variant: "outlined", divided: true) { VBtn(icon: "mdi-format-bold").selected() … } — joined toggle buttons |
| `VCard` | card | title | variant: "elevated" | VCard(title:, subtitle:, prependIcon:, image:, variant: "outlined") { VCardText … } actions: { VBtn("Ok", variant: "text") } |
| `VCardActions` | hstack |  | spacing: 8 | VCardActions { VSpacer(); VBtn("Cancel", variant: "text") … } — 8px-padded button row |
| `VCardItem` | vstack |  | alignment: "stretch" | Header block of a VCard (title, subtitle, prepend/append) |
| `VCardSubtitle` | text | content |  | VCardSubtitle("…") — medium-emphasis 0.875rem line under the title |
| `VCardText` | vstack | text | alignment: "stretch" | VCardText { … } — 16px-padded body of a VCard (0.875rem) |
| `VCardTitle` | text | content |  | VCardTitle("Title") — 1.25rem / 500 heading of a VCard |
| `VCarousel` | image | src |  | VCarousel("photo.svg") — slideshow (shows its first slide) |
| `VCarouselItem` | image | src |  | VCarouselItem(src: "photo.svg") |
| `VCheckbox` | checkbox | label |  | VCheckbox("Remember me", modelValue: true, color: "primary", density: "compact") |
| `VCheckboxBtn` | checkbox | label |  | The bare checkbox control (no label) |
| `VChip` | chip | label | variant: "tonal" | VChip("Active", color: "success", variant: "tonal" / "flat" / "outlined" / "elevated" / "text", size: "small", closable: true, prependIcon:) |
| `VChipGroup` | hstack |  | spacing: 8 | VChipGroup(selectedClass: "text-primary", column: true) { VChip … } |
| `VCode` | code | code |  | Inline code |
| `VCol` | vstack | size | alignment: "stretch" | VCol(cols: 6) — column spanning cols/12 of a VRow (cols: 0 = auto grow) |
| `VColorPicker` | swatches |  |  | Colour picker (swatch grid) |
| `VCombobox` | select | label | variant: "filled" | VCombobox("Tags", items: [..], modelValue: [..], chips: true) — select that accepts new values |
| `VConfirmEdit` | hstack |  |  | Save / Cancel wrapper around an editable value |
| `VContainer` | vstack |  | alignment: "stretch" | Centered, padded (16px) content column; fluid: true for full width |
| `VDataIterator` | vstack |  | alignment: "stretch" | Custom layout over items with the data-table plumbing |
| `VDataTable` | table |  |  | VDataTable(headers: [..], items: [[..]], search:, sortBy: 2, showSelect: true, selectedRows: [1], itemsPerPage: 10) — sortable table with footer |
| `VDataTableFooter` | pagination | summary |  | VDataTableFooter("Items per page:  10 ▾     1-10 of 42") — the table footer with first/prev/next/last |
| `VDataTableServer` | table |  |  | Server-side VDataTable (same look) |
| `VDataTableVirtual` | table |  |  | Virtualised VDataTable (no footer) |
| `VDateInput` | datepicker | label | variant: "filled" | VDateInput("Delivery date", modelValue: "2026-11-23") — text field opening a VDatePicker |
| `VDatePicker` | calendar |  |  | VDatePicker(modelValue: "2026-11-23", title: "Select date", showAdjacentMonths: true) |
| `VDefaultsProvider` | group |  |  | Sets default props for its subtree (renders its children) |
| `VDialog` | dialog | title |  | VDialog(title: "Delete file?", maxWidth: 400) { VCardText … } actions: { VBtn … } — modal card over a scrim |
| `VDivider` | divider |  |  | VDivider() · VDivider(vertical: true) · inset: true · thickness: |
| `VEmptyState` | emptystate | title |  | VEmptyState(headline: "No orders yet", title:, text:, icon: "mdi-cart") { VBtn … } |
| `VExpansionPanel` | accordion | title |  | VExpansionPanel(title: "Shipping", text: "…", expanded: true) { content } |
| `VExpansionPanelText` | vstack |  | alignment: "stretch" | Body of a VExpansionPanel |
| `VExpansionPanelTitle` | text | content |  | Header of a VExpansionPanel |
| `VExpansionPanels` | vstack |  | alignment: "stretch", spacing: 0 | VExpansionPanels(variant: "accordion" / "inset" / "popout") { VExpansionPanel(title:, text:) … } |
| `VFab` | fab | icon | color: "primary" | VFab(icon: "mdi-plus", color: "primary") · extended: VFab(icon:, label: "Compose") |
| `VField` | textfield | label | variant: "filled" | The bare field box of an input |
| `VFileInput` | textfield | label | icon: "mdi-paperclip", variant: "filled" | VFileInput("Attachment", modelValue: "report.pdf", chips: true) — file field with a paperclip prepend icon |
| `VFileUpload` | dropzone | label |  | VFileUpload(title: "Drag and drop files") — drop zone with browse button |
| `VFooter` | toolbar |  |  | VFooter(border: true) { Text("© 2026 Acme") } — footer bar at the bottom of the app |
| `VForm` | vstack |  | alignment: "stretch" | VForm { VTextField … } — a column of fields with 8px gaps |
| `VHotkey` | kbd | keys |  | Keyboard shortcut display |
| `VHover` | group |  |  | Hover state provider (renders its children) |
| `VIcon` | icon | name |  | VIcon("mdi-home", color: "primary", size: "large") — Material Design Icons by name |
| `VIconBtn` | button | icon | iconOnly: true, variant: "text" | VIconBtn(icon: "mdi-cog") — compact icon-only button |
| `VImg` | image | src |  | VImg(src: "photo.svg", height: 200, cover: true) |
| `VInfiniteScroll` | scroll |  |  | VInfiniteScroll(height: 300) { items … VProgressCircular } — scroll area that loads more at its end |
| `VInput` | textfield | label | variant: "plain" | Base input wrapper |
| `VItem` | group |  |  | One selectable item of a VItemGroup |
| `VItemGroup` | hstack |  |  | Selection group around VItem children |
| `VKbd` | kbd | keys |  | VKbd("Ctrl") — keyboard key |
| `VLabel` | text | content |  | Medium-emphasis form label |
| `VLayout` | hstack |  | alignment: "top", spacing: 0 | Layout container for app bar / drawer / main (row; nest VLayout for columns) |
| `VLazy` | group |  |  | Renders its children when visible |
| `VList` | list |  |  | VList(nav: true, density: "compact", lines: "two") { VListSubheader("…"); VListItem(title:, subtitle:, prependIcon:) } |
| `VListGroup` | navitem | label |  | VListGroup("Admin", prependIcon:, expanded: true) { VListItem … } — collapsible group in a nav list |
| `VListImg` | image | src |  | Image inside a VList |
| `VListItem` | listitem | title |  | VListItem(title: "Inbox", subtitle:, prependIcon: "mdi-inbox", value:, active: true) — 48px row; prepend: / append: slots |
| `VListItemAction` | hstack |  |  | Trailing action area of a VListItem |
| `VListItemSubtitle` | text | content |  | Subtitle text of a VListItem |
| `VListItemTitle` | text | content |  | Title text of a VListItem |
| `VListSubheader` | text | content |  | VListSubheader("REPORTS") — 0.875rem / 500 label inside a VList |
| `VLocaleProvider` | group |  |  | Applies a locale to its subtree |
| `VMain` | vstack |  | alignment: "stretch" | Main content area beside VNavigationDrawer and under VAppBar |
| `VMenu` | menu | label |  | VMenu("Options", open: true) { VListItem(title: "Edit", prependIcon: "mdi-pencil") … } · VMenu(icon: "mdi-dots-vertical") |
| `VMessages` | text | content |  | Hint / error line under a control |
| `VNavigationDrawer` | sidebar | title |  | VNavigationDrawer(title:) { VList(nav: true) { VListItem(title:, prependIcon:) } } — 256px drawer; rail: true for 56px |
| `VNoSsr` | group |  |  | Client-only children |
| `VNumberInput` | textfield | label | trailingIcon: "mdi-unfold-more-horizontal", variant: "filled" | VNumberInput("Quantity", modelValue: 2) — number field with − / + controls |
| `VOtpInput` | textfield | label | variant: "outlined" | One-time-code field |
| `VOverlay` | dialog |  | variant: "backdrop" | Scrim with centred content |
| `VPagination` | pagination |  |  | VPagination(length: 10, modelValue: 2, totalVisible: 7, rounded: "circle", activeColor: "primary") |
| `VParallax` | image | src |  | VParallax(src:) — scrolling background image |
| `VProgressCircular` | progress |  | kind: "circular" | VProgressCircular(modelValue: 70, size: 48, width: 4, color: "primary") · indeterminate: true |
| `VProgressLinear` | progress |  |  | VProgressLinear(modelValue: 40, color: "primary", height: 6, rounded: true) · indeterminate: true |
| `VRadio` | radio | label |  | VRadio("Express", value:) inside VRadioGroup |
| `VRadioGroup` | radiogroup | label |  | VRadioGroup("Shipping", items: [..], modelValue: "Express", inline: true) — or VRadio children |
| `VRangeSlider` | slider | label |  | VRangeSlider(modelValue: [20, 60], max: 100) |
| `VRating` | rating | value |  | VRating(modelValue: 3.5, halfIncrements: true, color: "amber", density: "compact", size: "small") |
| `VResponsive` | vstack |  | alignment: "stretch" | Aspect-ratio box |
| `VRow` | hstack |  | alignment: "top" | Flex row of VCol in a 12-column grid (24px gutters) |
| `VSelect` | select | label | variant: "filled" | VSelect("Country", items: ["France", "Peru"], modelValue: "Peru", chips: true, multiple: true, open: true) |
| `VSheet` | card |  | elevation: 0 | VSheet(elevation: 2, rounded: true, color:) { … } — plain surface with no padding |
| `VSkeletonLoader` | skeleton |  |  | VSkeletonLoader(type: "list-item-avatar") — use avatar: true, lines: 3, image: true |
| `VSlideGroup` | hstack |  |  | Horizontally scrolling group with arrows |
| `VSlideGroupItem` | group |  |  | One item of a VSlideGroup |
| `VSlider` | slider | label |  | VSlider(modelValue: 40, min: 0, max: 100, step: 10, thumbLabel: true, color:) |
| `VSnackbar` | toast | message |  | VSnackbar("Saved", action: "Undo", color:, location: .bottom) — 344px dark message bar |
| `VSnackbarQueue` | toast | message |  | A queue of VSnackbar messages (shows the first) |
| `VSpacer` | spacer |  |  | Flexible space in a VToolbar, VCardActions or VRow |
| `VSparkline` | chart | values | kind: "sparkline" | VSparkline(modelValue: [1, 4, 2, 6], color: "primary", fill: true, smooth: true) — trend line |
| `VSpeedDial` | fab | icon | color: "primary" | Fab that opens a list of action buttons |
| `VStepper` | steps | steps |  | VStepper(items: ["Cart", "Shipping", "Payment"], modelValue: 1, altLabels: true) — numbered header; modelValue is the 0-based current step |
| `VStepperActions` | hstack |  |  | VStepperActions() — Previous / Next buttons of a VStepper |
| `VStepperHeader` | hstack |  |  | Header row of a VStepper |
| `VStepperItem` | text | content |  | One step of a VStepperHeader |
| `VStepperVertical` | steps | steps | orientation: "vertical" | Vertical stepper |
| `VStepperWindow` | vstack |  | alignment: "stretch" | Pane area of a VStepper |
| `VStepperWindowItem` | vstack |  | alignment: "stretch" | One step's pane |
| `VSubheader` | text | content |  | Section label (Vuetify 2 name; use VListSubheader) |
| `VSwitch` | toggle | label |  | VSwitch("Wi-Fi", modelValue: true, color: "primary", inset: true, hideDetails: true) |
| `VSystemBar` | toolbar |  | density: "compact" | VSystemBar { VIcon("mdi-wifi") … } — 24px status strip at the top of a mobile app |
| `VTab` | tab | label |  | VTab("Favorites", prependIcon: "mdi-heart") { pane } |
| `VTable` | table |  |  | VTable(density:) { thead/tbody as TableRow children } — or columns:, rows: |
| `VTabs` | tabs | items | placement: "top" | VTabs(value: 0, color: "primary", grow: true, alignTabs: "center") { VTab("Profile", prependIcon:) … } or VTabs(items: [..]) |
| `VTabsWindow` | vstack |  | alignment: "stretch" | Panes of a VTabs |
| `VTabsWindowItem` | vstack |  | alignment: "stretch" | One pane of a VTabsWindow |
| `VTextField` | textfield | label | variant: "filled" | VTextField("Email", modelValue:, variant: "outlined", density: "compact", prependInnerIcon:, hint:, errorMessages: "…", clearable: true) |
| `VTextarea` | textfield | label | kind: "multiline", variant: "filled" | VTextarea("Notes", rows: 3, counter: 200, autoGrow: true) |
| `VThemeProvider` | group |  |  | Applies a theme to its subtree (renders its children) |
| `VTimePicker` | datepicker | label | kind: "time", variant: "filled" | Time picker field |
| `VTimeline` | timeline |  |  | VTimeline(side: "end", density: "compact") { VTimelineItem("Order placed", dotColor: "primary") } |
| `VTimelineItem` | timelineitem | title |  | VTimelineItem("Shipped", time:, description:, dotColor: "success", icon:) |
| `VToolbar` | toolbar | title |  | VToolbar(title:, color:, density:) { VBtn … } — 64px bar (surface-light by default) |
| `VToolbarItems` | hstack |  | spacing: 0 | Full-height buttons inside a VToolbar |
| `VToolbarTitle` | text | content |  | Title text of a VToolbar |
| `VTooltip` | tooltip | text |  | VTooltip("Delete", location: .bottom) { VBtn(icon: "mdi-delete") } |
| `VTreeview` | tree |  |  | VTreeview { VTreeviewItem("src", expanded: true) { … } } — hierarchical list |
| `VTreeviewItem` | treeitem | label |  | VTreeviewItem("main.ts", icon: "mdi-language-typescript", expanded:, selected:) |
| `VVirtualScroll` | scroll |  |  | Virtualised scroll area of items |
| `VWindow` | vstack |  | alignment: "stretch" | VWindow { VWindowItem { … } } — the visible pane of a VTabs/VStepper |
| `VWindowItem` | vstack |  | alignment: "stretch" | One pane of a VWindow / VTabsWindow |

<!-- end catalogue: vuetify -->

## prime — PrimeVue 4 · PrimeNG (Aura)

<!-- catalogue: prime — generate with `mockitdown elements prime --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | vstack |  | alignment: "stretch", spacing: 0 | Accordion { AccordionPanel("Header I", expanded: true) { … } … } |
| `AccordionContent` | group |  |  | Transparent wrapper |
| `AccordionPanel` | accordion | header |  | AccordionPanel("Header I", expanded: true) { AccordionContent } |
| `AccordionTab` | accordion | header |  | Pre-v4 name of AccordionPanel |
| `AutoComplete` | select | placeholder |  | AutoComplete("Search", selection:, options:, open: true, dropdown: true) |
| `Avatar` | avatar | label |  | Avatar(label: "P", image: "…", icon: "pi pi-user", shape: "circle", size: "large"/"xlarge") |
| `AvatarGroup` | hstack |  | spacing: 0 | AvatarGroup { Avatar(shape: "circle") … } — overlapped |
| `Badge` | badge | value |  | Badge(value: 4, severity: "danger", size: "large") · Badge() is a dot |
| `BlockUI` | zstack |  |  | BlockUI(blocked: true) { content } — masks its content |
| `Breadcrumb` | breadcrumb | items |  | Breadcrumb(items: ["Electronics", "Computer", "Accessories"]) · Breadcrumb { Icon("pi pi-home"); Text(…) } |
| `Button` | button | label |  | Button("Save", icon: "pi pi-check", severity: "secondary"/"success"/"info"/"warn"/"help"/"danger"/"contrast", variant: "outlined"/"text"/"link", rounded: true, raised: true, size: "small"/"large", loading:, badge:, iconPos: "right" |
| `ButtonGroup` | toolbar |  | variant: "group" | ButtonGroup { Button … } — joined buttons |
| `Calendar` | calendar |  |  | Calendar(selection: "2026-11-24") — the inline DatePicker panel (pre-v4 name) |
| `Card` | card | title |  | Card(title: "Advanced Card", subtitle: "Card subtitle", image: "…") { content } footer: { Button … } |
| `Carousel` | hstack |  | spacing: 7 | Carousel { Button(icon: "pi pi-chevron-left", variant: "text", rounded: true); CarouselItem … } + CarouselIndicators |
| `CarouselIndicators` | segmented | items | variant: "indicators" | CarouselIndicators(items: ["", "", ""], selection: 0) |
| `CarouselItem` | card | title | variant: "carousel" | CarouselItem("Bamboo Watch", image: "…") { price, Tag, buttons } |
| `CascadeSelect` | select | placeholder |  | CascadeSelect("Select a City", selection: "Sydney", options:) |
| `Chart` | chart |  |  | Chart(type: "bar"/"line"/"pie"/"doughnut"/"polarArea"/"radar", series:, labels:, seriesNames:) — Chart.js look |
| `Checkbox` | checkbox | label |  | Checkbox("Remember me", checked: true) · checked: "indeterminate" · invalid: |
| `Chip` | chip | label |  | Chip("Amy Elsner", avatar: "Amy Elsner", avatarImage: "…", icon:, removable: true) |
| `ColorPicker` | swatches | colors |  | ColorPicker(colors: ["#10b981"], selection: 0) — the swatch trigger; several colours make a palette |
| `Column` | tablecolumn | header |  | Column(header: "Price", alignment: .trailing) |
| `ConfirmDialog` | dialog | header | buttons: ["Cancel", "Save"], closable: true, icon: "pi-exclamation-triangle", variant: "confirm" | ConfirmDialog(header: "Confirmation", message: "Are you sure you want to proceed?", buttons: ["Cancel", "Delete"], destructive: "Delete", icon:) |
| `ConfirmPopup` | tooltip | message | placement: "bottom" | ConfirmPopup(message: "Are you sure?") { target } actions: { Button("Cancel", …); Button("Save", size: "small") } |
| `ContextMenu` | menu |  |  | ContextMenu { MenuItem … } — an open context menu; place it with .offset |
| `DataTable` | table |  |  | DataTable(columns: [..] or Column children, rows: [[..]], selectionMode: "multiple", selectedRows: [1], sortField: 2, stripedRows: true, size: "small") header: { … } footer: { Paginator(…) } |
| `DataView` | list |  | variant: "dataview" | DataView(header: "Products") { DataViewItem(…) } — list layout of items |
| `DataViewItem` | listitem | title |  | DataViewItem("Bamboo Watch", subtitle: "Accessories", image: "…") { price/actions } |
| `DatePicker` | datepicker | placeholder |  | DatePicker("Select date", selection: "2026-11-24", showIcon: true, label:) · DatePickerPanel for the inline calendar |
| `DatePickerPanel` | calendar |  |  | DatePickerPanel(selection: "2026-11-24", range: [..]) — DatePicker with inline: true |
| `Dialog` | dialog | header | closable: true | Dialog(header: "Edit Profile", message: "Update your information.") { … } footer: { Button("Cancel", severity: "secondary"); Button("Save") } |
| `Divider` | divider |  |  | Divider() · Divider(label: "OR") · type: "dashed" · layout: "vertical" |
| `Dock` | toolbar |  | variant: "dock" | Dock { DockItem("Finder", icon: "pi pi-folder") … } — magnifying app bar |
| `DockItem` | avatar | label |  | DockItem("Photos", icon: "pi pi-image", image:) |
| `Drawer` | dialog | header | closable: true, placement: "left", variant: "drawer" | Drawer(header: "Menu", position: "left"/"right"/"top"/"bottom") { … } |
| `Dropdown` | select | placeholder |  | Pre-v4 name of Select |
| `Editor` | textfield | placeholder | kind: "multiline", variant: "editor" | Editor(rows: 6) — Quill rich text editor with toolbar |
| `Fieldset` | card | legend | variant: "fieldset" | Fieldset(legend: "Header") { … } — bordered group with a legend on the border |
| `FileUpload` | dropzone | label | icon: "pi-cloud-upload", label: "Drag and drop files to here to upload." | FileUpload { … } — advanced mode content area; children (e.g. FileUploadItem) render inside |
| `FileUploadItem` | listitem | title | icon: "pi-file" | FileUploadItem("report.pdf", subtitle: "1.2 MB", status: "pending"/"completed") { Button(icon: "pi pi-times") } |
| `FloatLabel` | textfield | label | variant: "float" | FloatLabel("Username", value: "amy") — the label floats on the border |
| `Fluid` | group |  |  | Fluid { … } — wrapper (children use .frame(maxWidth: .infinity)) |
| `Galleria` | card |  | variant: "galleria" | Galleria(image: "…", mediaHeight: 280) { HStack { Image(…) … } } — main image + thumbnail strip |
| `Icon` | icon | name |  | Icon("pi pi-check") — a PrimeIcons glyph |
| `IconField` | textfield | placeholder | icon: "pi-search" | IconField("Search") — InputText with an InputIcon (icon:) |
| `Image` | image | src |  | Image(src: "assets/images/photo-1.svg", alt:) |
| `InlineMessage` | alert | text | severity: "error", variant: "inline" | InlineMessage("Username is required", severity: "error") — pre-v4 compact message |
| `Inplace` | group |  |  | Inplace { display / content } — renders its content |
| `InputGroup` | textfield | placeholder |  | InputGroup("Price", prefix: "$", suffix: ".00") — InputText between InputGroupAddon cells |
| `InputMask` | textfield | placeholder |  | InputMask("99-999999", value: "48-210771", mask:) |
| `InputNumber` | textfield | placeholder | kind: "number" | InputNumber(value: 1500, prefix: "$", suffix: " kg", trailingIcon: "pi-sort") |
| `InputOtp` | segmented | items | variant: "otp" | InputOtp(items: ["4", "8", "", ""], selection: 2) — one box per item, the selected focused |
| `InputSwitch` | toggle | label |  | Pre-v4 name of ToggleSwitch |
| `InputText` | textfield | placeholder |  | InputText("Username", value:, label:, icon: "pi pi-search", invalid: true, size: "small"/"large", variant: "filled", disabled:, helper: |
| `Kbd` | kbd | keys |  | Kbd("⌘K") |
| `Knob` | progress | value | kind: "circular", showValue: true | Knob(value: 60, max: 100) — circular dial with the value in the centre |
| `ListControls` | vstack |  | spacing: 7 | ListControls { Button(icon: "pi pi-angle-up", severity: "secondary") … } — the button column |
| `Listbox` | segmented | options | variant: "listbox" | Listbox(options: ["New York", "Rome", "London"], selection: "Rome") — a bordered option list |
| `MegaMenu` | toolbar |  | variant: "menubar" | MegaMenu { MegaMenuItem("Furniture", open: true) { Grid(columns: 3) { MenuGroup … } } } |
| `MegaMenuItem` | menu | label | variant: "megamenu" | A MegaMenu root item whose open panel holds MenuGroup columns |
| `Menu` | menu | label |  | Menu { MenuGroup("Documents") { MenuItem("New", icon: "pi pi-plus") } MenuSeparator() } · Menu("Options", open: true) for a popup with its button |
| `MenuGroup` | section | label |  | MenuGroup("Profile") { MenuItem … } — submenu label + items |
| `MenuItem` | menuitem | label |  | MenuItem("Export", icon: "pi pi-upload", shortcut: "⌘+E", badge:) · children make a submenu chevron |
| `MenuSeparator` | divider |  |  | Separator between menu items |
| `Menubar` | toolbar |  | variant: "menubar" | Menubar { MenubarItem("File", icon:, open: true) { MenuItem … }; MenubarItem("Help", caret: false) } start: … end: … |
| `MenubarItem` | menu | label | variant: "menubar" | MenubarItem("Projects", icon: "pi pi-search", open: true) { MenuItem … } · caret: false for a leaf |
| `Message` | alert | text | severity: "info", showIcon: false | Message("Saved", severity: "success"/"info"/"warn"/"error"/"secondary"/"contrast", icon:, showIcon: true, variant: "simple", size: "small", closable:) |
| `MeterGroup` | chart |  | chartHeight: 30, grid: false, horizontal: true, kind: "bar", legend: true, stacked: true | MeterGroup(series: [[16], [8], [24]], seriesNames: ["Apps (16%)", "Messages (8%)", "Media (24%)"]) — stacked meter + labels |
| `MultiSelect` | select | placeholder |  | MultiSelect("Select Cities", selection: ["Rome", "Paris"], options:, display: "chip", open: true) |
| `OrderList` | hstack |  | alignment: "top", spacing: 14 | OrderList { ListControls(); Listbox(…) } — reorder buttons beside a list |
| `OverlayBadge` | badge | value | variant: "overlay" | OverlayBadge(value: 2, severity: "danger") { Icon("pi pi-bell") } |
| `OverlayPanel` | card | title | variant: "popover" | Pre-v4 name of Popover |
| `Paginator` | pagination |  |  | Paginator(count: 12, page: 2, summary: "Showing 11 to 20 of 120") — first/prev/pages/next/last + current page report |
| `Panel` | card | header | variant: "panel" | Panel(header: "Header", toggleable: true) { … } footer: { … } extra: { icons } |
| `PanelMenu` | vstack |  | alignment: "stretch", spacing: 4 | PanelMenu { PanelMenuPanel("Files", icon: "pi pi-file", expanded: true) { MenuItem … } } |
| `PanelMenuPanel` | accordion | label |  | PanelMenuPanel("Cloud", icon: "pi pi-cloud", expanded:) { MenuItem … } |
| `Password` | textfield | placeholder | kind: "password" | Password("Password", value:, toggleMask: true, feedback: true) — pair with PasswordMeter for the strength panel |
| `PasswordMeter` | progress | value | variant: "meter" | PasswordMeter(value: 66, label: "Medium", color: "medium") — the strength bar of Password's overlay |
| `PickList` | hstack |  | alignment: "center", spacing: 14 | PickList { Listbox(…); ListControls(); Listbox(…) } — source / transfer buttons / target |
| `Popover` | card | title | variant: "popover" | Popover { … } — floating panel with an arrow; place it with .offset |
| `ProgressBar` | progress | value | showValue: true | ProgressBar(value: 50) · mode: indeterminate when value is omitted · showValue: false |
| `ProgressSpinner` | progress |  | variant: "spinner" | ProgressSpinner() — the 4-colour animated ring (drawn static) |
| `RadioButton` | radio | label |  | RadioButton("Cheese", checked: true) |
| `RadioButtonGroup` | radiogroup | label |  | RadioButtonGroup(options: ["Card", "PayPal"], selection: "Card") |
| `Rating` | rating | value |  | Rating(value: 4, stars: 5) |
| `Row` | tablerow |  |  | Row { cells } — one DataTable row of views |
| `ScrollPanel` | scroll |  |  | ScrollPanel { … } |
| `ScrollTop` | fab | icon | icon: "pi-arrow-up" | ScrollTop() — round button pinned bottom-right |
| `Select` | select | placeholder |  | Select("Select a City", options: ["New York", "Rome"], selection: "Rome", open: true, showClear:, invalid:, label:) |
| `SelectButton` | segmented | options |  | SelectButton(options: ["One-Way", "Return"], selection: "Return") |
| `Sidebar` | dialog | header | closable: true, placement: "left", variant: "drawer" | Pre-v4 name of Drawer |
| `Skeleton` | skeleton |  | shape: "rectangle" | Skeleton().frame(width: 160, height: 14) · shape: "circle" |
| `Slider` | slider |  |  | Slider(value: 30) · range: value: [20, 80] · min:, max: |
| `SpeedDial` | fab | icon | icon: "pi-plus" | SpeedDial(icon: "pi pi-plus", position: "bottomTrailing", inline: true) — the round primary trigger button |
| `SplitButton` | button | label | dropdown: true | SplitButton("Save", icon: "pi pi-check", severity:) — the default action joined to a chevron-down dropdown button |
| `Splitter` | hstack |  | alignment: "stretch", spacing: 0 | Splitter { SplitterPanel { … } SplitterPanel { … } } — gutters drawn between panels |
| `SplitterPanel` | vstack |  | alignment: "stretch", spacing: 0 | SplitterPanel { … } (.frame(width:) for a fixed size) |
| `Step` | label | title |  | Step("Payment") — a child of Stepper / StepList |
| `Stepper` | steps | items |  | Stepper(items: ["Personal", "Seat", "Payment"], current: 1) · Step children · orientation: .vertical |
| `Steps` | steps | items | variant: "steps" | Steps(items: ["Personal", "Seat", "Payment"], activeStep: 1) — the pre-v4 numbered steps |
| `Tab` | tab | label |  | Tab("Header I", icon: "pi pi-user") { TabPanel content } |
| `TabMenu` | tabs | items | placement: "top", variant: "menu" | TabMenu(items: [["label": "Dashboard", "icon": "pi pi-home"], …], selection: 0) |
| `TabPanel` | tab | header |  | TabPanel("Header I") { … } — pre-v4 TabView child |
| `TabView` | tabs | items | placement: "top" | Pre-v4 Tabs |
| `Tabs` | tabs | items | placement: "top" | Tabs(selection: "Header II") { Tab("Header I") { panel } Tab("Header II", icon:, badge:) … } · items: ["A", "B"] for a bar alone |
| `Tag` | badge | value |  | Tag("Instock", severity: "success"/"info"/"warn"/"danger"/"secondary"/"contrast", icon:, rounded: true) |
| `Terminal` | code | code | variant: "terminal" | Terminal(code: "$ date\n…") |
| `Textarea` | textfield | placeholder | kind: "multiline" | Textarea("Description", rows: 4, autoResize:) |
| `TieredMenu` | menu | label |  | TieredMenu { MenuItem("File") { MenuItem … } } — nested menus; open a level beside it with .offset |
| `Timeline` | timeline |  |  | Timeline { TimelineEvent("Ordered", time: "15/10/2026 10:30", icon: "pi pi-shopping-cart") … } · layout: "horizontal" |
| `TimelineEvent` | timelineitem | title |  | TimelineEvent("Shipped", time:, description:, icon:, color: "#10b981") |
| `Toast` | toast | summary | closable: true, icon: "pi-info-circle", position: "top-right", severity: "info" | Toast(summary: "Success", detail: "File uploaded", severity: "success"/"info"/"warn"/"error"/"secondary"/"contrast", icon:, position: "top-right") |
| `ToggleButton` | toggle | label | variant: "button" | ToggleButton("Locked", checked: true) · use onLabel/offLabel text as the label |
| `ToggleSwitch` | toggle | label |  | ToggleSwitch("Notifications", checked: true) |
| `Toolbar` | toolbar |  |  | Toolbar { start buttons; Spacer(); end buttons } — bordered bar |
| `Tooltip` | tooltip | text | placement: "right" | Tooltip("Enter your username", placement: .top/.right/.bottom/.left) { target } — v-tooltip |
| `Tree` | tree |  |  | Tree { TreeNode("Documents", icon: "pi pi-folder", expanded: true) { TreeNode(…) } } |
| `TreeNode` | treeitem | label |  | TreeNode("Work", icon: "pi pi-folder", expanded: true).selected() |
| `TreeSelect` | select | placeholder |  | TreeSelect("Select Item", selection: "Documents / Work") |
| `TreeTable` | table |  | variant: "treetable" | TreeTable(columns:, rows:) — first cells as TreeTableToggle("Documents", level: 1, expanded: true) |
| `TreeTableToggle` | label | title | icon: "pi-chevron-right" | TreeTableToggle("Work", level: 0…3, expanded: true, icon:) — indented first cell with the toggler |
| `VirtualScroller` | scroll |  |  | VirtualScroller { … } — a scroll container |

<!-- end catalogue: prime -->

## swiftui — SwiftUI

<!-- catalogue: swiftui — generate with `mockitdown elements swiftui --markdown` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ActionSheet` | dialog | title | variant: "action-sheet" | Deprecated action sheet |
| `AddressField` | hstack |  |  | Safari's address field, a glass capsule: AddressField { Image(systemName: "lock.fill") Text("example.com") } |
| `Alert` | dialog | title | variant: "alert" | Alert("Delete?", message: "…") { Button("Cancel", role: .cancel); Button("Delete", role: .destructive) } — iOS 26 glass card; the Button children (or actions:) are capsule actions, side by side for two, stacked for more · prefer .alert(…) |
| `AnyView` | group |  |  | Type-erased wrapper |
| `AppIcon` | label | title |  | An app on the home screen, its icon over its name: AppIcon("Mail", systemImage: "apple.mail").badge(2) |
| `AppMenu` | menu | label | caret: false | The menu named after the frontmost app, in bold: AppMenu("Finder") |
| `AppleLogo` | icon | name | name: "apple.logo", variant: "logo" | The Apple logo (ADR-16.D1), the pack's glyph appleLogo in the text colour; also Image(systemName: "apple.logo") |
| `AppleMenu` | menu |  | caret: false, icon: "apple.logo" | The Apple menu, the Apple logo at the far left of the menu bar (ADR-16.D1); open: true shows its items |
| `AreaMark` | chart |  | kind: "area" | An area chart: AreaMark(values: [..], labels: [..]) |
| `AsyncImage` | image | url |  | AsyncImage(url: "photo.jpg") |
| `BarMark` | chart |  | kind: "bar" | A bar chart: BarMark(values: [..], labels: [..]) |
| `Button` | button | label |  | Button("Save", systemImage:, role: .destructive/.cancel) · .buttonStyle(.bordered/.borderedProminent/.glass/.glassProminent) · on the Mac a plain Button is a push button, and .link, .accessoryBar and .accessoryBarAction (bars above content) exist too · .controlSize(.small/.large) |
| `Canvas` | placeholder | label |  | Canvas drawing placeholder |
| `Card` | card | title |  | Not SwiftUI: a rounded content tile like GroupBox |
| `Chart` | chart |  |  | Swift Charts: Chart(kind: .bar/.line/.area/.pie/.donut, values: [..], labels: [..]) or series: [[..], [..]] |
| `ColorPicker` | labeled | label |  | ColorPicker("Tint", selection: .blue) — label with the colour well, which shows the colour chosen (the accent colour without one) |
| `CommandGroup` | group |  |  | CommandGroup(replacing:/before:/after: .newItem/.saveItem/.pasteboard/…) { Button … } inside .commands { … } — edits a standard menu of the macOS menu bar at that placement |
| `CommandMenu` | menu | label |  | CommandMenu("Format") { Button("Bold").keyboardShortcut("b"); Divider(); Toggle("Show Ruler", isOn: true) } inside .commands { … } — a menu of the macOS menu bar (render option menubar), added before Window; .open() draws it open |
| `Complication` | card | title | variant: "circular" | A complication of a WatchFace or a widget of a SmartStack, in its family: .circular (default; the title small under the content), .rectangular (the title in the accent colour over the content), .corner, .inline (one line of text); on the watch, a Gauge in it is drawn as watchOS draws it: .gaugeStyle(.accessoryCircular) an open arc with a marker, .accessoryCircularCapacity a closed ring, .accessoryLinearCapacity a bar (in a .corner one, an arc along the dial), in its .tint(…) or .tint(Gradient(colors: […])): Complication("UV") { Text("3") } |
| `ConcentricRectangle` | shape |  | shape: "rounded" | iOS 26 concentric shape |
| `ConfirmationDialog` | dialog | title | variant: "action-sheet" | ConfirmationDialog("Discard?", message: "…") { Button("Discard", role: .destructive); Button("Cancel", role: .cancel) } — action sheet on iPhone, alert-style on iPad and Mac · prefer .confirmationDialog(…) |
| `ContainerRelativeShape` | shape |  | shape: "rounded" | A shape that takes the rounded corners of its container, such as a widget's; drawn as a rounded rectangle |
| `ContentUnavailableView` | dialog | title | inline: true, variant: "unavailable" | ContentUnavailableView("No Mail", systemImage: "tray", description: Text("…")) { actions }  |
| `ControlGroup` | toolbar | label | variant: "automatic" | ControlGroup { Button … } — joined capsule of buttons |
| `DatePicker` | datepicker | label | variant: "automatic" | DatePicker("Starts", selection: "2026-11-23") — compact grey capsule; .datePickerStyle(.graphical) for the calendar, on a Mac a small month beside a clock |
| `Desktop` | canvas |  |  | The macOS desktop over its wallpaper, drawn in the stylesheet (never the picture). MenuBar first, then windows, icons and the Dock placed with .position(x:y:) |
| `DesktopIcon` | label | title |  | A disk, folder or file on the desktop: DesktopIcon("Field Drive", systemImage: "apple.external.disk") |
| `DisclosureGroup` | accordion | title |  | DisclosureGroup("Advanced", isExpanded: true) { … } |
| `DisclosureTableRow` | tablerow | cells |  | DisclosureTableRow(["Documents", "--"], isExpanded: true) { TableRow { … } } — a Table row that shows or hides the rows it holds, one step further in |
| `Dock` | hstack |  |  | The Dock: DockItem…, a DockSeparator, then folders and the Trash |
| `DockItem` | button | label | variant: "dock" | An icon in the Dock: DockItem("Mail", systemImage: "apple.mail"); .running() adds the dot under it |
| `DockSeparator` | divider |  |  | The line between the apps and the folders in the Dock |
| `EditButton` | button | label | label: "Edit" | Toggles a list's edit mode — plain accent text |
| `EmptyView` | group |  |  | Renders nothing |
| `FileIcon` | label | title |  | A file or folder in a Finder window, its icon over its name; .selected() |
| `Form` | form |  | variant: "automatic" | Form { Section { TextField … Toggle … } } — automatic: inset-grouped rows on iPhone and iPad, columns on the Mac, where buttons, links and menus stand in the controls column · .formStyle(.grouped/.columns) |
| `Gauge` | progress | value | variant: "automatic" | Gauge(value: 0.7, label: { Text("BPM") }, currentValueLabel: { Text("72") }) · .gaugeStyle(…) |
| `GeometryReader` | vstack |  |  | Transparent container (stacked) |
| `GlassEffectContainer` | hstack |  |  | iOS 26: groups glass shapes; renders as an HStack |
| `GroupBox` | card | title |  | GroupBox("Activity") { … } — rounded secondary-background box; on a Mac the label stands above the box |
| `HSplitView` | hstack |  |  | macOS horizontal split |
| `HelpLink` | button |  | iconOnly: true, systemImage: "questionmark", variant: "help" | macOS round help (?) button |
| `HomeDock` | hstack |  |  | The glass Dock of the home screen: AppIcon… without their names |
| `HomeGrid` | hstack |  |  | The home screen's app icons in rows of four on iPhone and six on iPad |
| `HomeScreen` | vstack |  |  | The iPhone or iPad home screen; the wallpaper runs behind the status bar: HomeScreen { HomeWidget… HomeGrid { AppIcon… } HomeSearch() HomeDock { AppIcon… } } |
| `HomeSearch` | button | label | label: "Search", systemImage: "magnifyingglass" | The Search capsule above the Dock on iPhone |
| `HomeWidget` | card | title |  | A widget on the home screen, its app's name below: HomeWidget("Weather") { … }.variant(.weather) |
| `Image` | image | name |  | Image("asset.png") or Image(systemName: "star.fill") |
| `Inspector` | card | title |  | Inline inspector panel content (prefer the .inspector modifier) |
| `Label` | label | title |  | Label("Inbox", systemImage: "tray"); .labelStyle(.iconOnly/.titleOnly/.titleAndIcon) |
| `LabeledContent` | labeled | label, value |  | LabeledContent("Version", value: "26.1") — label + secondary value |
| `LineMark` | chart |  | kind: "line" | A line chart: LineMark(values: [..], labels: [..]) |
| `Link` | link | label, destination |  | Link("Privacy Policy", destination: url) — accent text |
| `List` | list |  | variant: "insetGrouped" | List { Section("…") { … } } — inset-grouped by default; .listStyle(.plain/.sidebar/.grouped), on the watch also .carousel and .elliptical |
| `Map` | placeholder | label | systemImage: "mappin" | MapKit map placeholder (streets, park, water, pin) |
| `Menu` | menu | label |  | Menu("Sort", systemImage:) { Button … } · open: true shows the glass menu |
| `MenuBar` | hstack |  |  | The macOS menu bar inside a Desktop: AppleMenu(), AppMenu("Finder"), MenuBarMenu("File")…, Spacer(), MenuBarExtra("wifi")…, MenuBarClock("Mon Nov 23 9:41 AM") |
| `MenuBarClock` | text | content |  | The date and time at the right end of the menu bar |
| `MenuBarExtra` | icon | name |  | A status item at the right of the menu bar: MenuBarExtra("wifi") |
| `MenuBarMenu` | menu | label | caret: false | A menu of the menu bar: MenuBarMenu("File"); open: true shows its items |
| `MultiDatePicker` | calendar | label |  | MultiDatePicker("Dates", selection:) — calendar with several marked days (events:) |
| `NavigationLink` | listitem | title | chevron: true | NavigationLink("General", systemImage: "gear", iconColor: .gray) — row with chevron |
| `NavigationSplitView` | split |  |  | NavigationSplitView { sidebar } content: { … } detail: { … } — or unlabelled children (first sidebar, last detail); each column's .navigationTitle is its title |
| `NavigationStack` | navstack |  |  | NavigationStack { … .navigationTitle("Title") .toolbar { … } } · back: "Settings" shows the glass back button |
| `NavigationView` | navstack |  |  | Deprecated alias of NavigationStack |
| `NowPlayingView` | card | title |  | The system's Now Playing interface (WatchKit), which fills the display by itself: NowPlayingView("Low Tide", artist: "Harbour Lights", isPlaying: true, progress: 0.4) — what plays, the keys back, play or pause and forward with the progress around the middle one, the output and more; without a title, Not Playing. The app gives it no content: the values only fill the mockup |
| `OpenPanel` | card | title |  | The panel .fileImporter shows (NSOpenPanel): OpenPanel("Documents", message: "…", prompt: "Import") { Table or List of the files } — its first value is the folder shown; accessoryView: { … } adds controls above the buttons |
| `Ornament` | hstack |  | variant: "bottom" | A visionOS ornament: controls on glass in a capsule floating at an edge of the window, .bottom (default) overlapping its bottom edge, .top its top edge, .leading and .trailing outside its sides; elsewhere a glass capsule in the flow: Ornament { Button(…)… }.variant(.bottom) |
| `OutlineGroup` | accordion | title |  | Hierarchical rows; written here as a DisclosureGroup-like node: OutlineGroup("Folder", isExpanded: true) { … } |
| `PasteButton` | button | label | label: "Paste", systemImage: "doc.on.clipboard", variant: "bordered" | System paste button (bordered capsule) |
| `PhotosPicker` | button | label | label: "Select Photos", systemImage: "photo" | PhotosPicker("Select Photos", selection:) — opens the photo picker |
| `Picker` | select | label | variant: "menu" | Picker("Sort", selection: "Date") { Text("Date") … } · .pickerStyle(.segmented/.inline/.navigationLink) |
| `PointMark` | chart |  | kind: "scatter" | A point chart, points without a line: PointMark(values: [..], labels: [..]); points: [[x, y], ..] places them by x |
| `Popover` | dialog | title | variant: "popover" | Popover("Filters") { … } — glass bubble with an arrow; alone it points at a placeholder button · prefer .popover(isPresented:) |
| `PosterCard` | card | title | variant: "poster" | A tvOS poster lockup: drawn artwork (the content, layered over a gradient in the tint colour; never a photograph) with its title and subtitle under it; .poster (default) is 2:3, .landscape 16:9; .focused() raises and enlarges it with its shadow on the TV: PosterCard("Harbour Lights", subtitle: "2026") { Image(systemName: "moon") }.tint(.indigo) |
| `ProgressView` | progress | label |  | ProgressView() spinner, or ProgressView("Uploading", value: 0.4) |
| `RealityView` | placeholder | label | systemImage: "cube" | RealityKit view placeholder |
| `RenameButton` | button | label | label: "Rename", systemImage: "pencil" | Triggers a rename action |
| `Row` | listitem | title |  | Generic row: title, subtitle:, detail:, systemImage:, iconColor:, chevron: |
| `SavePanel` | card | title |  | The panel .fileExporter shows (NSSavePanel): SavePanel("Harbour survey", location: "Documents") — its first value is the file's name; with the folder's contents in braces it is the expanded panel; accessoryView: { … } holds a format pop-up |
| `SceneView` | placeholder | label | systemImage: "cube" | SceneKit / RealityKit view placeholder |
| `ScrollView` | scroll | axes |  | ScrollView { … } or ScrollView(.horizontal) { … } |
| `ScrollViewReader` | group |  |  | Transparent container |
| `Section` | section | title |  | Section("Header") { … } footer: { Text("…") } |
| `SectorMark` | chart |  | kind: "donut" | A donut chart: SectorMark(values: [..], labels: [..]) |
| `SecureField` | textfield | placeholder | kind: "password" | SecureField("Password", text: $password) |
| `Settings` | card | title |  | An app's settings window: Settings { TabView { Tab("General", systemImage: "gear") { Form { … } } } } — the panes as a toolbar of icons, the title the selected pane's, the minimise and zoom buttons dimmed |
| `SettingsLink` | button | label | label: "Settings\u2026" | macOS button that opens the Settings window |
| `ShareLink` | button | label | label: "Share", systemImage: "square.and.arrow.up" | ShareLink(item: url) — share-sheet button |
| `Sheet` | dialog | title | variant: "sheet" | Bottom sheet; on the Mac a card in front of its window, its buttons at the bottom; prefer .sheet(isPresented:) { … } |
| `Shelf` | section | title |  | A tvOS shelf: its title over one row of cards (PosterCard… or any view) that runs on past the screen's trailing edge, as ScrollView(.horizontal) does on the TV; the card marked .focused() is raised and enlarged: Shelf("Up Next") { PosterCard(…)… } |
| `SignInWithAppleButton` | button | label | label: "Sign in with Apple", variant: "signInWithApple" | AuthenticationServices button — black capsule (white in dark); on a Mac a black button 30 points high |
| `Slider` | slider |  |  | Slider(value: 0.4) { Text("Volume") } minimumValueLabel: { Image(systemName: "speaker") } … |
| `SmartStack` | vstack |  |  | The watchOS Smart Stack: its widgets (Complication(…).variant(.rectangular) or any view) as rounded platters one below another, under the time: SmartStack { Complication(…)… } |
| `SpriteView` | placeholder | label | systemImage: "sparkles" | SpriteKit scene placeholder |
| `Stepper` | stepper | label |  | Stepper("Guests", value: 2) — −/+ capsule; on a Mac the small up and down arrows |
| `Tab` | tab | label |  | Tab("Search", systemImage: "magnifyingglass") { … } · .badge(3) — one tab of a TabView; alone, one tab bar item |
| `TabSection` | section | title |  | A group of Tabs (sidebar-adaptable TabView) |
| `TabView` | tabs |  | placement: "bottom" | TabView { Tab("Home", systemImage: "house") { … } } — floating Liquid Glass tab bar; on the Mac a segmented control in the title bar's row · .tabViewStyle(.page) dots · on the watch, vertical pages (.verticalPage) with their indicator beside the Digital Crown · .sidebarAdaptable sidebar on iPad and Mac |
| `Table` | table |  |  | Table(columns: ["Name", "Size"], rows: [[…]]) or TableColumn / TableRow children — macOS/iPadOS table · sortColumn: "Size", sortOrder: .reverse marks the sorted column · DisclosureTableRow holds rows of its own |
| `TableColumn` | tablecolumn | title |  | TableColumn("Name"); minDevice: .tablet or .desktop leaves the column out on smaller devices |
| `TableRow` | tablerow |  |  | TableRow { Text(…) … } |
| `Text` | text | content |  | Text("Hello") with **bold**, *italic*, `code`; .font(.headline) etc. |
| `TextEditor` | textfield | text | kind: "multiline" | TextEditor(text: $notes) — multi-line editor |
| `TextField` | textfield | placeholder |  | TextField("Email", text: $email); plain in a Form, .textFieldStyle(.roundedBorder) elsewhere; axis: .vertical |
| `TextFieldLink` | button | label |  | A button that asks for text (watchOS): TextFieldLink("Add Note") — pressing it opens the watch's dictation, keyboard and Scribble; TextFieldLink(prompt: Text("Note")) { Label(…) } takes a label of your own |
| `TimelineView` | group |  |  | Transparent container |
| `TipView` | alert | title | closable: true, systemImage: "lightbulb" | TipKit tip: TipView("Favorites", message: "Tap the star…") |
| `Toggle` | toggle | label |  | Toggle("Wi-Fi", isOn: true) — 51×31 green switch, on the Mac a check box outside a grouped form; .toggleStyle(.button/.checkbox); on the TV a row reading On or Off, or the words of onText: and offText: |
| `Toolbar` | toolbar |  |  | Not SwiftUI: an inline bar of controls |
| `ToolbarItem` | toolbaritem |  |  | ToolbarItem(placement: .topBarTrailing/.topBarLeading/.principal/.bottomBar) { … } |
| `ToolbarItemGroup` | toolbaritem |  |  | ToolbarItemGroup(placement: .bottomBar) { … } |
| `ToolbarSpacer` | spacer |  |  | iOS 26: separates toolbar glass groups (.fixed / .flexible) |
| `TopShelf` | card | title |  | The Top Shelf of the Apple TV Home Screen: drawn artwork (the content, over a gradient in the tint colour) across the top of the screen with the title and subtitle at its bottom leading corner and the page dots; on the TV it runs to the screen's edges, elsewhere it is a wide banner: TopShelf("Harbour Lights", subtitle: "New episodes Fridays") { … } |
| `UnevenRoundedRectangle` | shape |  | shape: "rounded" | A rectangle with a radius per corner (iOS 17): UnevenRoundedRectangle(topLeadingRadius: 12, …); drawn with even corners |
| `UtilityWindow` | card | title |  | A floating tool window: UtilityWindow("Photo Info") { … } — a low title bar with a centred title; it cannot be minimised |
| `VSplitView` | vstack |  |  | macOS vertical split |
| `VideoPlayer` | placeholder | label | systemImage: "play" | AVKit video placeholder with play button |
| `ViewThatFits` | group |  |  | Renders all candidates; keep one child |
| `VolumeView` | card | title |  | A visionOS volume, drawn as a framed placeholder: a glass box on its baseplate holding the 3D content, its title on the baseplate: VolumeView("Globe") { Image(systemName: "globe") } |
| `WKNotificationScene` | card | title | variant: "longLook" | A notification on the watch: .longLook (default), the app's icon over a platter with the time, the title, the text and the app's own content, then its Buttons and the Dismiss button the system adds; .variant(.shortLook), the icon large with the title and the text: WKNotificationScene("High Water", body: "…", systemImage: "bell.fill") { Button("Snooze") } |
| `WatchFace` | card | title |  | An Apple Watch face (watchOS): the time large at the top trailing corner, an inline Complication at the top leading corner, rectangular ones below, circular ones in a row at the bottom and corner ones in the corners; black in both appearances; on the watch, .variant(.infograph) draws an analogue dial instead, its hands at the time, with up to four circular complications on the dial and four in the corners: WatchFace("10:09") { Complication(…)… } |
| `WebView` | placeholder | label | systemImage: "globe" | iOS 26 SwiftUI WebView placeholder |
| `Window` | card | title |  | A macOS window drawn inside a Desktop, with the traffic lights: Window("Notes") { … } · .variant(.inactive) greys them; a window holding a WindowToolbar shows no title bar of its own, its sidebar a List with .listStyle(.sidebar) |
| `WindowGroup` | group |  |  | Scene wrapper, accepted so App code pastes |
| `WindowToolbar` | hstack |  |  | A window's unified toolbar: the title, ControlGroups as glass capsules, an AddressField or a search field |

<!-- end catalogue: swiftui -->

## android — Android (Jetpack Compose Material 3)

<!-- catalogue: android — generate with `mockitdown elements android --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AlertDialog` | dialog | title | variant: "alert" | AlertDialog(title: "Discard draft?", text: "…", icon: "delete", buttons: ["Cancel", "Discard"]) or confirmButton: { TextButton… } |
| `AndroidLogo` | icon |  | name: "android.logo" | The Android robot's head, drawn in the pack's own files; also Icon("android") |
| `AppGrid` | hstack |  |  | The home screen's apps with their names, five to a row |
| `AppIcon` | label | title |  | An app on the home screen, its round icon over its name: AppIcon("Gmail", icon: "android.gmail") |
| `AssistChip` | chip | label | variant: "assist" | AssistChip("Add to calendar", leadingIcon: "event") — 32dp, 8dp corners |
| `AtAGlance` | label | title |  | The date and weather at the top of the home screen: AtAGlance("Mon, Nov 23") |
| `Badge` | badge | text |  | Badge() — 6dp dot; Badge("12") — 16dp large badge (error colours) |
| `BadgedBox` | label |  |  | BadgedBox(badge: 3) { Icon("mail") } — badge: true for a dot |
| `BasicAlertDialog` | dialog | title | variant: "alert" | BasicAlertDialog { custom content } |
| `BottomAppBar` | toolbar |  |  | BottomAppBar { IconButton(…) …; Spacer(); FloatingActionButton("add", inline: true) } |
| `Box` | zstack |  |  | Compose Box: overlapping children; alignment: |
| `Button` | button | label | variant: "filled" | Button(onClick: {}) { Text("Save") } or Button("Save", icon:) — filled, 40dp pill |
| `ButtonGroup` | hstack |  | spacing: 8 | M3 Expressive ButtonGroup { ToggleButton … } (standard) |
| `Card` | card | title | variant: "filled" | Card { … } — filled (surfaceContainerHighest), 12dp corners; title:, subtitle:, image:, actions: |
| `CarouselItem` | zstack |  | alignment: "bottomLeading" | CarouselItem { Image(…); Text("caption") } — a masked carousel item with an overlay label |
| `CenterAlignedTopAppBar` | appbar | title | variant: "centerAligned" | CenterAlignedTopAppBar(title:, navigationIcon:, actions:) |
| `Checkbox` | checkbox | label |  | Checkbox(checked: true) (label optional, Compose puts it in a Row) |
| `CircularProgressIndicator` | progress |  | variant: "circular" | CircularProgressIndicator(progress: 0.7) |
| `CircularWavyProgressIndicator` | progress |  | variant: "circular" | M3 Expressive wavy circular indicator |
| `Column` | vstack |  | alignment: "leading" | Compose Column (vertical layout); spacing:, alignment: |
| `ConnectedButtonGroup` | hstack |  | spacing: 2 | M3 Expressive connected button group: ToggleButtons with shared inner corners |
| `DatePicker` | calendar |  | showToday: true | DatePicker(selection: "2026-11-27") — month grid, selected day in a primary circle, today outlined |
| `DatePickerDialog` | dialog | title | variant: "picker" | DatePickerDialog(actions: { TextButton("Cancel"); TextButton("OK") }) { DatePicker(…) } |
| `DatePickerField` | datepicker | label | variant: "outlined" | a date text field with a calendar icon: DatePickerField("Date", selection:) |
| `DateRangePicker` | calendar |  | showToday: true | DateRangePicker(range: ["2026-11-23", "2026-11-27"]) |
| `Dialog` | dialog | title | variant: "alert" | Dialog { Card { … } } — a custom dialog window |
| `DismissibleNavigationDrawer` | sidebar |  | variant: "drawer" | an open dismissible drawer beside the content |
| `DockedSearchBar` | textfield | placeholder | kind: "search", variant: "docked" | DockedSearchBar("Search", query:) |
| `DropdownMenu` | menu | label |  | DropdownMenu(expanded: true) { DropdownMenuItem("Edit", leadingIcon: "edit") } — label:/icon: give it an anchor |
| `DropdownMenuItem` | menuitem | label |  | DropdownMenuItem("Share", leadingIcon: "share", trailingText: "⌘S") |
| `ElevatedAssistChip` | chip | label | elevation: "1", variant: "assist" | elevated assist chip |
| `ElevatedButton` | button | label | variant: "elevated" | surfaceContainerLow pill button with level-1 shadow |
| `ElevatedCard` | card | title | variant: "elevated" | ElevatedCard: surfaceContainerLow + level-1 shadow |
| `ElevatedFilterChip` | chip | label | elevation: "1", variant: "filter" | elevated filter chip |
| `ElevatedSuggestionChip` | chip | label | elevation: "1", variant: "suggestion" | elevated suggestion chip |
| `ExposedDropdownMenuBox` | select | label | variant: "filled" | ExposedDropdownMenuBox("Country", value: "Portugal", options: [..], expanded: true) |
| `ExtendedFloatingActionButton` | fab | label |  | ExtendedFloatingActionButton("Compose", icon: "edit") — 56dp, label + icon |
| `FilledIconButton` | button | icon | iconOnly: true, variant: "filled" | FilledIconButton("add") |
| `FilledTonalButton` | button | label | variant: "tonal" | secondaryContainer pill button |
| `FilledTonalIconButton` | button | icon | iconOnly: true, variant: "tonal" | FilledTonalIconButton("edit") |
| `FilterChip` | chip | label | variant: "filter" | FilterChip("Nature", selected: true) — check icon when selected |
| `FloatingActionButton` | fab | icon |  | FloatingActionButton("add") — 56dp, 16dp corners, primaryContainer; floats bottom-end (inline: true to place in flow) |
| `FlowRow` | hstack |  | spacing: 8, wrap: true | FlowRow { … } — wraps its children (chips) |
| `GoogleApp` | vstack |  | alignment: "stretch", spacing: 0 | The screen of one of Google's apps in their blue colour scheme (.variant(.maps): Maps' teal) in place of the baseline purple: GoogleApp { SearchBar(…); LazyColumn { … }; NavigationBar { … } } |
| `HomeScreen` | vstack |  |  | The Android home screen (the launcher); the wallpaper runs behind the status bar: HomeScreen { AtAGlance(…); Spacer(); AppGrid { AppIcon… }; Hotseat { AppIcon… }; SearchWidget { … } } |
| `HorizontalCenteredHeroCarousel` | hstack |  | spacing: 8, variant: "hero" | M3 Expressive hero carousel: one large centred item between two small ones |
| `HorizontalDivider` | divider |  |  | HorizontalDivider() — 1dp outlineVariant; .variant(.inset) for a 16dp inset |
| `HorizontalFloatingToolbar` | toolbar |  | variant: "floating" | M3 Expressive floating toolbar: a pill of IconButtons |
| `HorizontalMultiBrowseCarousel` | hstack |  | spacing: 8, variant: "multiBrowse" | HorizontalMultiBrowseCarousel { Image(…) … } — large, medium and small items with 28dp corners |
| `HorizontalUncontainedCarousel` | hstack |  | spacing: 8, variant: "uncontained" | HorizontalUncontainedCarousel { Image(…) … } — equal-width items |
| `Hotseat` | hstack |  |  | The dock at the bottom of the home screen: five AppIcon… without their names |
| `Icon` | icon | name |  | Icon("favorite") — Material Symbols names (snake_case) map onto built-in glyphs |
| `IconButton` | button | icon | iconOnly: true, variant: "standard" | IconButton("more_vert") — 40dp touch target, on-surface-variant icon; selected: for toggles |
| `IconToggleButton` | button | icon | iconOnly: true, variant: "standard" | IconToggleButton("star", selected: true) |
| `InputChip` | chip | label | removable: true, variant: "input" | InputChip("Ana Lima", avatar: "Ana Lima") — trailing close icon |
| `LargeFlexibleTopAppBar` | appbar | title | variant: "large" | M3 Expressive LargeFlexibleTopAppBar(title:, subtitle:) |
| `LargeFloatingActionButton` | fab | icon | size: "large" | 96dp, 28dp corners |
| `LargeTopAppBar` | appbar | title | variant: "large" | LargeTopAppBar: 152dp, headlineMedium title below the icons |
| `LazyColumn` | scroll |  |  | LazyColumn { … } — a vertically scrolling column |
| `LazyRow` | scroll |  | axes: "horizontal" | LazyRow { … } — a horizontally scrolling row |
| `LazyVerticalGrid` | grid | columns |  | LazyVerticalGrid(columns: 3, spacing:) { … } |
| `LeadingIconTab` | tab | label |  | LeadingIconTab("Mail", icon:) (rendered like Tab) |
| `LinearProgressIndicator` | progress |  |  | LinearProgressIndicator(progress: 0.6) — no progress: indeterminate |
| `LinearWavyProgressIndicator` | progress |  | variant: "wavy" | M3 Expressive wavy linear indicator (progress:) |
| `ListDetailPaneScaffold` | split |  |  | adaptive list–detail: ListDetailPaneScaffold { listPane; detailPane } (two children) |
| `ListItem` | listitem | title |  | ListItem(headlineContent: "Ana", supportingContent:, overlineContent:, leadingContent: { Avatar(…) }, trailingContent: { Text("9:41") }) — or title/subtitle/avatar:/icon: |
| `LoadingIndicator` | progress |  | variant: "circular" | M3 Expressive LoadingIndicator (shown as a spinner) |
| `MapPlace` | label | title |  | A place on a StreetMap with its name: MapPlace("Café Aurora", icon: "android.place.food").variant(.food) |
| `MediumFlexibleTopAppBar` | appbar | title | variant: "medium" | M3 Expressive MediumFlexibleTopAppBar(title:, subtitle:) |
| `MediumFloatingActionButton` | fab | icon | size: "medium" | M3 Expressive 80dp FAB, 20dp corners |
| `MediumTopAppBar` | appbar | title | variant: "medium" | MediumTopAppBar: 112dp, headlineSmall title below the icons |
| `ModalBottomSheet` | dialog | title | variant: "sheet" | ModalBottomSheet { … } — 28dp top corners, drag handle, over a scrim |
| `ModalDrawerSheet` | dialog |  | variant: "drawer" | the sheet of an open ModalNavigationDrawer (same rendering) |
| `ModalNavigationDrawer` | dialog |  | variant: "drawer" | an open modal drawer over the screen: ModalNavigationDrawer { Text("Mail"); NavigationDrawerItem(…) } |
| `MultiChoiceSegmentedButtonRow` | segmented | items |  | MultiChoiceSegmentedButtonRow (renders one selection: selection:) |
| `NavigationBar` | tabs |  | placement: "bottom" | NavigationBar { NavigationBarItem("Mail", icon: "mail", selected: true, badge: 3) … } |
| `NavigationBarItem` | tab | label |  | label, icon:, selected:, badge: (number, or true for a dot) |
| `NavigationDrawerItem` | navitem | label |  | label, icon:, selected:, badge: (shown as trailing text) |
| `NavigationRail` | sidebar |  | variant: "rail" | NavigationRail(header: { FloatingActionButton("edit", inline: true) }) { NavigationRailItem(…) } |
| `NavigationRailItem` | navitem | label |  | label, icon:, selected:, badge: |
| `NavigationSuiteScaffold` | split |  |  | adaptive navigation: NavigationSuiteScaffold { NavigationRail { … }; content } |
| `OutlinedButton` | button | label | variant: "outlined" | outline-bordered pill button |
| `OutlinedCard` | card | title | variant: "outlined" | OutlinedCard: surface with an outlineVariant border |
| `OutlinedExposedDropdownMenuBox` | select | label | variant: "outlined" | an ExposedDropdownMenuBox holding an OutlinedTextField |
| `OutlinedIconButton` | button | icon | iconOnly: true, variant: "outlined" | OutlinedIconButton("share") |
| `OutlinedSecureTextField` | textfield | label | kind: "password", variant: "outlined" | OutlinedSecureTextField("Password", value:, reveal:) |
| `OutlinedTextField` | textfield | label | variant: "outlined" | OutlinedTextField("Email", value:, supportingText:, isError:, leadingIcon:, trailingIcon:) |
| `Overview` | vstack |  |  | The recent apps, over the dimmed home screen: Overview { RecentsRow { RecentsCard… }; OverviewActions { OverviewAction… } } |
| `OverviewAction` | button | label | variant: "overview" | An action under the recent apps: OverviewAction("Screenshot", icon: "android.symbol.screenshot") |
| `OverviewActions` | hstack |  |  | The row of actions under the recent apps |
| `PermanentDrawerSheet` | sidebar |  | variant: "drawer" | a permanent drawer sheet |
| `PermanentNavigationDrawer` | sidebar |  | variant: "drawer" | PermanentDrawerSheet beside the content (tablets) |
| `PlainTooltip` | tooltip | text |  | PlainTooltip("Delete") { IconButton("delete") } |
| `PrimaryScrollableTabRow` | tabs | items | placement: "top", variant: "scrollable" | PrimaryScrollableTabRow(selectedTabIndex:) |
| `PrimaryTabRow` | tabs | items | placement: "top", variant: "primary" | PrimaryTabRow(selectedTabIndex:) { Tab(…) } — content-width indicator, primary colour |
| `RadioButton` | radio | label |  | RadioButton(selected: true) (label optional) |
| `RangeSlider` | slider |  |  | RangeSlider(value: [20, 80], in: 0...100) |
| `RecentsCard` | card | title |  | A running app in the overview, its icon over its screen at two thirds of its size: RecentsCard("Chrome", icon: "android.chrome") { … } |
| `RecentsRow` | hstack |  |  | The cards of the recent apps from the oldest to the last one, which stands in the middle |
| `RichTooltip` | tooltip | text | variant: "rich" | RichTooltip("Title", message: "…", actions: { TextButton("Learn more") }) { anchor } |
| `Scaffold` | vstack |  | alignment: "stretch", spacing: 0 | Scaffold { TopAppBar(…); content; NavigationBar { … } } — fills the screen; FABs float over it |
| `ScrollableTabRow` | tabs | items | placement: "top", variant: "scrollable" | ScrollableTabRow / PrimaryScrollableTabRow |
| `SearchBar` | textfield | placeholder | kind: "search", variant: "searchbar" | SearchBar("Search in mail", leadingIcon: "menu", trailingIcon: "account_circle", query:) — 56dp pill |
| `SearchWidget` | hstack |  |  | The Google search box of the home screen: SearchWidget { Icon("android.google"); Spacer(); Icon("android.voice"); Icon("android.lens") } |
| `SecondaryTabRow` | tabs | items | placement: "top", variant: "secondary" | SecondaryTabRow(selectedTabIndex:) — full-width 2dp indicator, on-surface text |
| `SecureTextField` | textfield | label | kind: "password", variant: "filled" | SecureTextField("Password", value:) — masked |
| `SegmentedButton` | button | label |  | SegmentedButton("Week") inside a SegmentedButtonRow; the row's selection: picks it |
| `ShortNavigationBar` | tabs |  | placement: "bottom", variant: "short" | M3 Expressive ShortNavigationBar (64dp); same items as NavigationBar |
| `ShortNavigationBarItem` | tab | label |  | label, icon:, selected:, badge: |
| `SingleChoiceSegmentedButtonRow` | segmented | items |  | SingleChoiceSegmentedButtonRow(selection: "Week") { SegmentedButton("Day") … } or (["Day", "Week"], selection: 1) |
| `Slider` | slider |  |  | Slider(value: 0.4) or (value: 30, in: 0...100, steps: 4, ticks: true) — M3 Expressive bar handle |
| `SmallFloatingActionButton` | fab | icon | size: "small" | 40dp, 12dp corners |
| `Snackbar` | toast | message |  | Snackbar("Message archived", action: "Undo") — inverseSurface; inline: true to place in flow |
| `StreetMap` | canvas |  |  | A drawn street map, in dark too; MapPlace…, StreetName… and controls placed with .position(x:y:) |
| `StreetName` | text | text |  | A street's name on a StreetMap: StreetName("Harbor Street").rotationEffect(.degrees(-8)) |
| `SuggestionChip` | chip | label | variant: "suggestion" | SuggestionChip("Sounds good!") |
| `Surface` | vstack |  | alignment: "stretch", spacing: 0 | Surface(color:, tonalElevation:) { … } — a plain M3 surface; .elevation(1…5) adds tonal elevation |
| `Switch` | toggle | label |  | Switch(checked: true) — 52×32 track, check icon in the thumb when on (thumbContent) |
| `Tab` | tab | label |  | Tab("Photos", icon: "photo", selected:) { panel content } |
| `TabRow` | tabs | items | placement: "top", variant: "primary" | TabRow(selectedTabIndex: 0) { Tab("Photos", icon:) … } or TabRow(["A", "B"]) |
| `TextButton` | button | label | variant: "text" | text-only button (dialog actions, card actions) |
| `TextField` | textfield | label | variant: "filled" | TextField("Label", value:, placeholder:, supportingText:, isError:, leadingIcon: "search", trailingIcon:) — filled |
| `TimeInput` | datepicker | label | kind: "time", variant: "outlined" | TimeInput("Time", selection: "10:30 AM") |
| `TimePicker` | radiogroup |  | options: ["12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11"], variant: "dial" | TimePicker(hour: "10") — the 256dp clock dial with the selected hour |
| `TimePickerDialog` | dialog | title | variant: "picker" | TimePickerDialog(title: "Select time", actions:) { TimePicker(hour: "10") } |
| `ToggleButton` | button | label | variant: "toggle" | M3 Expressive ToggleButton("Bold", checked: true) |
| `Tooltip` | tooltip | text |  | plain tooltip: Tooltip("Add to favorites") { IconButton("star") } |
| `TooltipBox` | tooltip | text |  | TooltipBox("Label") { anchor } |
| `TopAppBar` | appbar | title | variant: "small" | TopAppBar(title: "Inbox", navigationIcon: { IconButton("menu") }, actions: { IconButton("search") }) — 64dp small bar |
| `TopSearchBar` | textfield | placeholder | kind: "search", variant: "searchbar" | M3 Expressive TopSearchBar (app bar with search) |
| `TriStateCheckbox` | checkbox | label |  | TriStateCheckbox(state: .indeterminate / .on / .off) |
| `VerticalDivider` | divider |  |  | VerticalDivider() inside a Row |
| `VerticalSlider` | slider |  |  | M3 Expressive VerticalSlider (rendered horizontally) |
| `WideNavigationRail` | sidebar |  | variant: "rail" | M3 Expressive WideNavigationRail (collapsed) |

<!-- end catalogue: android -->

## nls — NLS — the 1968 oN-Line System

<!-- catalogue: nls — generate with `mockitdown elements nls --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Bug` | pointer |  | kind: "bug" | The tracking spot moved by the mouse: a short upward arrow · use inline in a statement, or .position(x:y:) in a ZStack/Drawing |
| `Caption` | text | content | font: "caption" | Dim fine print |
| `Chord` | kbd | keys |  | A five-key keyset chord as typed (keys pressed together): Chord(["·","█","·","█","·"]) or Chord("d") |
| `CommandButton` | button | label |  | A command word set in brackets — there were no on-screen buttons; this stands for a keyset command: CommandButton("JUMP") |
| `CommandFeedback` | toolbar | title |  | Alias of FeedbackLine |
| `CommandWord` | text | content | variant: "command" | One command word (verb or noun) as shown in the feedback line: CommandWord("JUMP") |
| `Display` | card | title |  | The whole CRT display as the TV camera saw it: Display(file: "<ARC>LIST,1", viewspec: "abm") { … } header: { FeedbackLine(…) } |
| `DisplayArea` | card | title | variant: "area" | One display area (window) of a split screen, its file address in the top rule: DisplayArea("<ARC>PLAN,3", viewspec: "bm") { … } |
| `Drawing` | canvas |  |  | A vector drawing area; place Strokes, Nodes and labels with .position(x:y:) |
| `Echo` | text | content | variant: "echo" | Characters echoed as they are typed on the keyset, ending in the underline cursor: Echo("2b") |
| `FeedbackLine` | toolbar | title |  | The command feedback line at the top of the screen: the command being composed, then the echo: FeedbackLine("INSERT STATEMENT") { Echo("fresh bread") } |
| `FileLink` | link | label | variant: "file" | A link to a statement in another file, shown in parentheses: FileLink("ARC, PLAN, 3a") → (ARC, PLAN, 3a) |
| `Heading` | text | content | font: "title3" | A larger line of text |
| `Marker` | text | content | variant: "marker" | A named marker set on a character, shown as a small tag: Marker("m") |
| `Node` | text | content | variant: "node" | A boxed label in a diagram: Node("library") |
| `Outline` | tree |  |  | Alias of StatementFile |
| `PartnerBug` | pointer |  | kind: "partner" | A second user's tracking spot on a shared screen, drawn hollow |
| `Register` | text | content | variant: "register" | A name register or status slot at the edge of the feedback line: Register("BUG 2c") |
| `RouteMap` | map |  |  | A line-drawn map with stops and the route between them: RouteMap(pins: [(20, 30, "library")], route: true) |
| `Rule` | divider | label |  | A drawn horizontal line; Rule("label") sets text into it |
| `Screen` | card | title |  | Alias of Display |
| `SplitScreen` | split |  |  | Display areas side by side (or stacked with orientation: .vertical), split by a single drawn line |
| `Statement` | treeitem | label |  | One statement; nest Statements for sub-statements. number: "3b" overrides the automatic number · .selected() intensifies it |
| `StatementFile` | tree |  |  | A structured file of hierarchical statements, numbered 1, 1a, 1a1 … automatically · view specs: levels: 1…4, lines: 1 (first line only), numbers: false |
| `StatementLink` | link | label | variant: "statement" | A link to another statement, shown in parentheses: StatementLink("2b") → (2b) |
| `Stroke` | shape |  | variant: "line" | A drawn vector line: Stroke().frame(width: 120, height: 2).rotationEffect(.degrees(30)).position(x:y:) |
| `SystemMessage` | text | content | variant: "message" | A short system reply in the feedback area, set in inverse: SystemMessage("FILE LOADED") |
| `VideoInset` | placeholder | label | variant: "inset" | The television picture of a person mixed into the display: VideoInset("camera 2 — remote site") · .variant(.overlay) superimposes it translucently |
| `ViewSpec` | text | content | variant: "viewspec" | The current view-specification letters, shown dim: ViewSpec("abm") |
| `Window` | card | title | variant: "area" | Alias of DisplayArea |

<!-- end catalogue: nls -->

## xerox-star — Xerox Star

<!-- catalogue: xerox-star — generate with `mockitdown elements xerox-star --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ChoiceButton` | button | label | variant: "choice" | A single choice box; .selected() reverses it |
| `ChoiceButtons` | segmented | label |  | ChoiceButtons(items: ["Left", "Center", "Right"], selection: "Left"): the chosen value is in reverse video |
| `CommandKey` | kbd | keys |  | One function key, e.g. CommandKey("MOVE") |
| `CommandKeys` | kbd | keys | keys: ["AGAIN", "DELETE", "FIND", "COPY", "SAME", "MOVE", "OPEN", "PROPS", "HELP", "UNDO"] | The universal-command keys of the Star keyboard as a strip |
| `Confirmation` | dialog | title | variant: "alert" | A boxed confirmation/error message with Yes/No commands |
| `Desktop` | zstack |  | alignment: "topLeading" | The grey (stippled) desktop; place icons and windows inside |
| `DesktopIcon` | label | title |  | A pictogram with its name, e.g. DesktopIcon("Report", icon: "Document"); .selected() shows it in reverse video |
| `DocumentPage` | vstack |  | alignment: "leading", spacing: 8 | A WYSIWYG page in a document window (Classic serif text) |
| `FieldBox` | textfield | text |  | A boxed text property |
| `FolderEntry` | listitem | title |  | FolderEntry("Memo", icon: "Document", detail: "12-Mar-81") |
| `FolderList` | list |  |  | The contents of an opened folder: FolderEntry rows |
| `Frame` | card | title | variant: "frame" | A graphics frame anchored in a document |
| `Heading` | text | content | font: "title2" | Document heading |
| `IconColumn` | vstack |  | alignment: "center", spacing: 18 | A column of desktop icons |
| `IconRow` | hstack |  | alignment: "top", spacing: 22 | A row of desktop icons |
| `MenuCommand` | menuitem | label |  | A command in a pop-up menu |
| `MessageLine` | toolbar |  | variant: "message" | The prompt/message area at the top of the screen |
| `OnOffBox` | checkbox | label |  | A boolean property: a small square, checked when on |
| `OptionSheet` | card | title | variant: "sheet" | Option sheet (parameters of a command such as Print) |
| `Paragraph` | text | content |  | Document paragraph |
| `PopUpMenu` | menu | label |  | A pop-up command menu |
| `PropertyField` | labeled | label, value |  | PropertyField("Name") { FieldBox(…) } — a label with its value |
| `PropertySheet` | card | title | variant: "sheet" | Property sheet: header with Done/Cancel/Defaults, then PropertyField rows |
| `ScrollBar` | slider | value | orientation: "vertical", variant: "scrollbar" | The window scroll bar with arrow and next/previous-page boxes |
| `StarWindow` | card | title |  | Window: black header strip with the name and command buttons (headerAction: { WindowCommand(…) }) |
| `Window` | card | title |  | Alias of StarWindow |
| `WindowCommand` | button | label | variant: "command" | A command button in a window or property-sheet header |

<!-- end catalogue: xerox-star -->

## lisa — Lisa Office System

<!-- catalogue: lisa — generate with `mockitdown elements lisa --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Alert` | dialog | message | severity: "note", variant: "alert" | An alert box: severity .note / .caution / .stop |
| `Button` | button | label |  | A Lisa button: a heavy rounded box |
| `CautionAlert` | dialog | message | severity: "caution", variant: "alert" | Alert with the caution symbol |
| `CheckBox` | checkbox | label, checked |  | A Lisa check box: a small box filled black when chosen |
| `DefaultButton` | button | label | variant: "default" | The button that Return activates (doubled outline) |
| `Desktop` | zstack |  | alignment: "topLeading" | The desktop: the patterned area below the menu bar; place windows and icons with .offset(x:y:) |
| `DesktopIcon` | label | title, kind | kind: "document" | An Office System icon: kind .stationery / .document / .folder / .profile / .floppy (the Twiggy) / .clipboard / .trash (the Wastebasket) / .preferences / .calculator / .clock / .printer; .state(.open) leaves the white silhouette of an opened object |
| `Dialog` | dialog | title |  | A dialog box presented over the screen (thick border) |
| `DialogBox` | card |  | variant: "dialog" | An in-place dialog box with the thick Lisa border |
| `DocumentWindow` | card | title | variant: "document" | A document window with scroll bars and size control |
| `DrawCanvas` | canvas |  |  | The drawing area (LisaDraw shows a dotted grid with grid: .dots) |
| `DrawPalette` | grid |  | columns: 1 | The vertical tool palette of a drawing program |
| `EditText` | textfield | text |  | A typing field |
| `FileItem` | listitem | title, kind |  | A row of a ListBox: FileItem("Budget", kind: .stationery) |
| `Folder` | label | title | kind: "folder" | A folder icon |
| `FolderWindow` | card | title, subtitle | variant: "folder" | An open folder or disk on the Office System desktop (icon view) |
| `ListBox` | list |  | kind: "files" | A list of documents in a dialog |
| `Menu` | menu | label | caret: false | A menu-bar title; Menu("File", open: true) { MenuItem(…) } pulls its menu down |
| `MenuBar` | toolbar |  |  | The menu bar across the top of the screen; holds Menu elements (one may be open: true) |
| `MenuItem` | menuitem | label, shortcut |  | A menu command: MenuItem("Duplicate", shortcut: "D") draws the Apple key before the letter; checked: true ticks it; .disabled() greys it |
| `MenuSeparator` | divider |  |  | The dotted line between menu groups |
| `NoteAlert` | dialog | message | severity: "note", variant: "alert" | Alert with the note symbol |
| `PatternPalette` | swatches | colors | colors: ["white", "black", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray"] | Fill patterns; selection: index |
| `ProgressBar` | progress | value |  | A plain progress bar |
| `RadioButton` | radio | label, checked |  | One choice of a group, filled when chosen |
| `RadioGroup` | radiogroup | label |  | Choices from items: […], selection: … |
| `Ruler` | divider |  | kind: "ruler" | The tab ruler at the top of a word-processing window |
| `ScrollBar` | divider | orientation | orientation: "vertical" | A Lisa scroll bar with its elevator box: ScrollBar(.vertical, position: .middle) |
| `Separator` | divider |  |  | A 1-pixel line |
| `Spreadsheet` | spreadsheet |  |  | Same as Worksheet |
| `StaticText` | text | content |  | Static text |
| `StationeryPad` | label | title | kind: "stationery" | A stationery pad: tear off a new document |
| `StopAlert` | dialog | message | severity: "stop", variant: "alert" | Alert with the stop symbol |
| `TextField` | textfield | text, placeholder |  | A typing field: an underlined area; its first argument is its text, or with text: the field's name |
| `Tool` | button | kind | iconOnly: true | A palette tool drawn as a 1-bit glyph: Tool(.rect); .selected() inverts it |
| `ToolPalette` | grid |  | columns: 2 | A two-column tool palette |
| `ToolWindow` | card | title | variant: "tool" | A window without scroll bars |
| `Window` | card | title | variant: "document" | A Lisa window: .document (tall white title bar, centred title, scroll bars), .tool (no scroll bars), .dialog (thick-bordered box) |
| `Worksheet` | spreadsheet |  |  | A LisaCalc-style worksheet (rows: [[…]], selection: "B3", formula: …) |

<!-- end catalogue: lisa -->

## mac-classic — Macintosh System 1–6

<!-- catalogue: mac-classic — generate with `mockitdown elements mac-classic --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Alert` | dialog | message | severity: "note", variant: "alert" | An alert box; severity: .stop / .note / .caution draws the icon |
| `AppleMenu` | menu |  | caret: false, kind: "apple", label: " " | The leftmost menu, titled with the Apple logo; holds About … and the desk accessories |
| `Button` | button | label |  | Push button: a round-cornered rectangle; .variant(.default) adds the thick outline |
| `CalcKey` | button | label | variant: "key" | A calculator key |
| `CardArrow` | button | kind | iconOnly: true, kind: "right" | HyperCard's arrow button to the previous (.left) or next (.right) card |
| `CautionAlert` | dialog | message | severity: "caution", variant: "alert" | Alert with the caution icon (a triangle with !) |
| `CheckBox` | checkbox | label, checked |  | Check box: a square crossed with an X when on |
| `DefaultButton` | button | label | variant: "default" | The default push button (3-pixel rounded outline; Return activates it) |
| `DeskAccessory` | card | title | kind: "da", variant: "noGrow" | A small desk-accessory window (Calculator, Note Pad, Alarm Clock …) |
| `Desktop` | zstack |  | alignment: "topLeading" | The desktop: the patterned area below the menu bar; place windows and icons with .offset(x:y:) |
| `DesktopIcon` | label | title, kind | kind: "document" | A 32×32 1-bit icon with its name below; kind: .folder/.document/.application/.disk/.floppy/.trash/.system/.stack (a HyperCard stack); .state(.open) greys an opened disk or folder |
| `Dialog` | dialog | title |  | A modal dialog (dBoxProc) presented over the screen; actions: { Button … } |
| `DialogWindow` | card |  | variant: "dBox" | An in-place modal dialog box (dBoxProc double border), drawn where it stands |
| `DocumentWindow` | card | title | variant: "document" | documentProc window with stripes, close box, zoom box, scroll bars, grow box |
| `EditText` | textfield | text |  | Editable text item of a dialog: a framed box |
| `FileItem` | listitem | title, kind |  | A row of a ListBox: FileItem("Letters", kind: .folder); .selected() inverts it |
| `FinderIcon` | label | title, kind | kind: "document" | An icon in a Finder window's icon view |
| `FinderWindow` | card | title, subtitle | variant: "finder" | A Finder window in icon view: FinderWindow("Disk", subtitle: "5 items …") |
| `GrowBox` | color |  |  | The size box drawn where the two scroll bars meet |
| `LineWidths` | vstack |  | spacing: 0 | The line-width chooser of a paint program |
| `ListBox` | list |  | kind: "files" | List Manager list (Standard File's file list) with a scroll bar |
| `Menu` | menu | label | caret: false | A menu-bar title; Menu("File", open: true) { MenuItem(…) } pulls its menu down |
| `MenuBar` | toolbar |  |  | The menu bar across the top of the screen; holds Menu elements (one may be open: true) |
| `MenuItem` | menuitem | label, shortcut |  | A menu command: MenuItem("Quit", shortcut: "⌘Q"); .disabled() greys it |
| `MenuSeparator` | divider |  |  | The dotted line between menu groups |
| `ModalDialog` | dialog | title |  | Same as Dialog |
| `MultiFinderIcon` | label | title | kind: "application" | The active application's small icon at the right end of the menu bar under MultiFinder |
| `NoGrowWindow` | card | title | variant: "noGrow" | noGrowDocProc window: striped title bar, no scroll bars |
| `NoteAlert` | dialog | message | severity: "note", variant: "alert" | Alert with the note icon (a talking face) |
| `PaintCanvas` | canvas |  |  | The white drawing area of a paint window |
| `PatternPalette` | swatches | colors | colors: ["white", "black", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray", "gray"] | The row of fill patterns under a paint program's canvas; selection: index |
| `PopUpMenu` | select | label |  | Pop-up menu: framed with a drop shadow and a down triangle |
| `ProgressBar` | progress | value |  | A plain progress bar: framed and filled black |
| `PushButton` | button | label |  | Push button |
| `RadioButton` | radio | label, checked |  | Radio button: a circle with a dot when on |
| `RadioGroup` | radiogroup | label |  | Radio buttons from items: […], selection: … |
| `RoundWindow` | card | title | variant: "rDoc" | rDocProc window: rounded corners and a black title bar (Calculator style) |
| `Ruler` | divider |  | kind: "ruler" | MacWrite's ruler: inch marks, the margin and indent markers, the spacing and alignment boxes |
| `ScrollBar` | divider | orientation | orientation: "vertical" | A scroll bar: ScrollBar(.vertical / .horizontal, position: .top/.middle/.bottom); .variant(.inactive) for an inactive window |
| `Separator` | divider |  |  | A 1-pixel line |
| `Spreadsheet` | spreadsheet |  |  | A worksheet grid (rows: [[…]], selection: "B2") |
| `StackIcon` | label | title | kind: "stack" | A HyperCard stack's icon button on a card, its name below |
| `StaticText` | text | content |  | Static text item of a dialog |
| `StopAlert` | dialog | message | severity: "stop", variant: "alert" | Alert with the stop icon (an octagon with a raised hand) |
| `TextEdit` | textfield | text |  | TextEdit field (multi-line with kind: .multiline) |
| `TextField` | textfield | text, placeholder |  | Editable text box; its first argument is its text, or with text: the field's name |
| `Tool` | button | kind | iconOnly: true | A palette tool drawn as a 1-bit glyph: Tool(.pencil); .selected() inverts it |
| `ToolPalette` | grid |  | columns: 2 | A drawing program's tool palette (two columns of tools) |
| `Window` | card | title | variant: "document" | A window: .document (title bar, scroll bars, grow box), .noGrow, .dBox, .plainDBox, .altDBox, .rDoc (rounded desk accessory), .finder |

<!-- end catalogue: mac-classic -->

## win1 — Windows 1.0

<!-- catalogue: win1 — generate with `mockitdown elements win1 --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AppointmentList` | list |  | variant: "appointments" | Calendar day view: one ListBoxItem per time slot |
| `AutoCheckBox` | checkbox | label |  | BS_AUTOCHECKBOX |
| `AutoRadioButton` | radio | label |  | BS_AUTORADIOBUTTON |
| `CText` | text | content |  | CTEXT: centred static text |
| `CardStack` | zstack |  | alignment: "topLeading" | Cardfile's cascade of index cards on the blue application workspace |
| `CheckBox` | checkbox | label |  | Check box: square that shows an X when checked |
| `ClientArea` | vstack |  | alignment: "stretch", spacing: 0 | The white client area of a window |
| `Clock` | text | content | variant: "clock" | Digital-style clock face text shown in a Clock window |
| `DefPushButton` | button | label | variant: "default" | DEFPUSHBUTTON: the default button, with a heavier border |
| `Desktop` | vstack |  | alignment: "stretch", spacing: 0 | The whole screen: a TiledArea of windows above the IconArea on the blue and cyan desktop; dialogs and menus overlap it |
| `DialogBox` | dialog | title |  | Modal dialog box: no caption, a thick double black frame; overlaps the tiles |
| `DialogIcon` | icon | name |  | ICON in a dialog: hand, exclamation, question, asterisk |
| `DriveBar` | hstack |  | spacing: 10 | MS-DOS Executive: the row of drive icons |
| `DriveIcon` | chip | label |  | MS-DOS Executive drive icon, e.g. DriveIcon("C").selected() |
| `Edit` | textfield | text |  | Edit control (window class "edit") |
| `EditText` | textfield | text |  | EDITTEXT: single-line edit control in a black box |
| `FileList` | grid |  | columns: 4, spacing: 0 | MS-DOS Executive file names in columns |
| `FileName` | text | content |  | A file name in the list; .selected() inverts it |
| `GroupBox` | card | title | variant: "groupbox" | GROUPBOX: rectangle with its title on the top line |
| `IconArea` | hstack |  | alignment: "center", spacing: 14 | The cyan strip along the bottom of the screen where iconic (inactive) applications park |
| `IconicWindow` | label | title |  | An application shrunk to an icon in the icon area, its name below |
| `IndexCard` | card | title | variant: "indexcard" | Cardfile card: the index line on top, a red rule, then the card text |
| `LText` | text | content |  | LTEXT: left-aligned static text |
| `ListBox` | list |  |  | LISTBOX: bordered list; ListBoxItem children, .selected() inverts |
| `ListBoxItem` | listitem | title |  | A list box string |
| `MenuBar` | toolbar |  |  | The menu bar under the caption; children are MenuBarItem or PopupMenu |
| `MenuBarItem` | button | label | variant: "menubar" | A menu title in the menu bar; .selected() inverts it (Windows 1.0 shows no mnemonic underlines) |
| `MenuItem` | menuitem | label |  | Menu command; checked:, shortcut:, .disabled() (grey), .selected() |
| `MenuSeparator` | divider |  |  | Separator line in a drop-down menu |
| `MessageBox` | dialog | title | variant: "alert" | MessageBox("Write", message: "…", icon: "exclamation", buttons: ["OK", "Cancel"]) |
| `MonthView` | calendar |  |  | Calendar month view (date:, selection:) |
| `MultiLineEdit` | textfield | text | kind: "multiline" | ES_MULTILINE edit control |
| `PageView` | vstack |  | alignment: "leading", spacing: 4 | Document text area (Write) |
| `PaletteTool` | button | label | variant: "tool" | A palette tool: icon:, .selected() |
| `PathLine` | text | content |  | MS-DOS Executive current path, e.g. "C: \\WINDOWS" |
| `PatternPalette` | swatches |  |  | Paint pattern/colour palette from colors: |
| `PopupMenu` | menu | label | caret: false, variant: "menubar" | PopupMenu("File", open: true) { MenuItem("New") … } |
| `PopupWindow` | card | title | variant: "popup" | Overlapping pop-up window (Control Panel, About): double-line frame over the tiles |
| `PushButton` | button | label |  | Push button: rounded box with a 1px black border |
| `RText` | text | content |  | RTEXT: right-aligned static text |
| `RadioButton` | radio | label |  | RADIOBUTTON: circle, filled dot when checked |
| `RadioGroup` | radiogroup | label |  | Radio buttons from items:/selection: |
| `Ruler` | slider |  | ticks: 12, variant: "ruler" | Write ruler with tick marks |
| `ScrollBar` | slider | value | variant: "scrollbar" | Horizontal scroll bar: red shaft, white thumb and arrow boxes outlined in black |
| `SizeBox` | color |  | variant: "sizebox" | The square where the two scroll bars meet |
| `Static` | text | content |  | Static control (window class "static") |
| `StatusLine` | toolbar |  | variant: "status" | Status text line at the bottom of a window |
| `TerminalScreen` | code | code | kind: "terminal" | Terminal / DOS-application screen (code role, terminal kind) |
| `TileColumn` | vstack |  | alignment: "stretch", spacing: 0 | A column of tiled windows stacked top to bottom |
| `TiledArea` | hstack |  | alignment: "stretch", spacing: 0 | The tiling region above the icon area: windows share it side by side, never overlapping |
| `ToolPalette` | grid |  | columns: 2, spacing: 0 | Paint tool palette |
| `VScrollBar` | slider | value | orientation: "vertical", variant: "scrollbar" | Vertical scroll bar at a window's right edge: red shaft, white thumb and arrow boxes |
| `Window` | card | title |  | Tiled application window: a caption bar with the centred title only (no boxes) on a black field, menu bar and client area; the active caption is dotted, .variant(.inactive) plain blue |

<!-- end catalogue: win1 -->

## win2 — Windows 2.x

<!-- catalogue: win2 — generate with `mockitdown elements win2 --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AutoCheckBox` | checkbox | label |  | BS_AUTOCHECKBOX |
| `AutoRadioButton` | radio | label |  | BS_AUTORADIOBUTTON |
| `CText` | text | content |  | CTEXT: centred static text |
| `CheckBox` | checkbox | label |  | CHECKBOX: square that shows an X when checked |
| `ClientArea` | vstack |  | alignment: "stretch", spacing: 0 | The white client area of a window |
| `ClockFace` | color |  | variant: "clockface" | The Clock's round face: sixty dots, the hours bigger, and the hands at ten past ten |
| `DefPushButton` | button | label | variant: "default" | DEFPUSHBUTTON: the default button, with a heavier border |
| `Desktop` | zstack |  | alignment: "topLeading" | The screen background; place windows with .offset(x:y:) and .frame(width:height:) |
| `DialogBox` | dialog | title |  | Modal dialog box: a black line, then the thick blue modal frame (DS_MODALFRAME); no caption unless a title is given |
| `DialogIcon` | icon | name |  | ICON in a dialog: hand, exclamation, question, asterisk |
| `DriveBar` | hstack |  | spacing: 10 | MS-DOS Executive: the row of drive icons |
| `DriveIcon` | chip | label |  | MS-DOS Executive drive icon: the letter, then the drive's picture; DriveIcon("C").selected() |
| `Edit` | textfield | text |  | Edit control (window class "edit") |
| `EditText` | textfield | text |  | EDITTEXT: single-line edit control in a black box |
| `FileList` | grid |  | columns: 1, spacing: 0 | MS-DOS Executive file names, in columns: (one by default, as Windows 2 listed them) |
| `FileName` | text | content |  | A file name in the list; .selected() inverts it |
| `GroupBox` | card | title | variant: "groupbox" | GROUPBOX: rectangle with its title on the top line |
| `IconArea` | hstack |  | alignment: "bottom", spacing: 18 | The icon area along the bottom of the screen where iconic (minimised) windows park |
| `IconicWindow` | label | title |  | A minimised application: its icon alone on the desktop, no name below it (place it with .offset(x:y:)) |
| `LText` | text | content |  | LTEXT: left-aligned static text |
| `ListBox` | list |  |  | LISTBOX: bordered list; ListBoxItem children, .selected() inverts |
| `ListBoxItem` | listitem | title |  | A list box string |
| `MenuBar` | toolbar |  |  | The menu bar under the caption; children are MenuBarItem or PopupMenu |
| `MenuBarItem` | button | label | variant: "menubar" | A menu title; the first letter is the underlined mnemonic; .selected() inverts it |
| `MenuItem` | menuitem | label |  | Menu command; checked:, shortcut:, .disabled() (MF_GRAYED), .selected() |
| `MenuSeparator` | divider |  |  | MF_SEPARATOR line |
| `MessageBox` | dialog | title | variant: "alert" | MessageBox("Write", message: "…", icon: "exclamation", buttons: ["OK", "Cancel"]) |
| `MultiLineEdit` | textfield | text | kind: "multiline" | ES_MULTILINE edit control |
| `PageView` | vstack |  | alignment: "leading", spacing: 4 | Document text area (Write) |
| `PaletteTool` | button | label | variant: "tool" | A palette tool: icon:, .selected() |
| `PathLine` | text | content |  | MS-DOS Executive current path after the drive icons, e.g. "C:\\WINDOWS" |
| `PatternPalette` | swatches |  |  | Paint pattern/colour palette from colors: |
| `PopupMenu` | menu | label | caret: false, variant: "menubar" | PopupMenu("File", open: true) { MenuItem("New") … } |
| `PushButton` | button | label |  | PUSHBUTTON: rounded box with a 1px black border |
| `RText` | text | content |  | RTEXT: right-aligned static text |
| `RadioButton` | radio | label |  | RADIOBUTTON: circle, filled dot when checked |
| `RadioGroup` | radiogroup | label |  | Radio buttons from items:/selection: |
| `Ruler` | slider |  | ticks: 12, variant: "ruler" | Write ruler with tick marks |
| `ScrollBar` | slider | value | variant: "scrollbar" | SCROLLBAR (SBS_HORZ): grey shaft, white thumb box, arrow boxes |
| `SizeBox` | color |  | variant: "sizebox" | The size box where the two scroll bars meet, new in Windows 2 |
| `Static` | text | content |  | Static control (window class "static") |
| `StatusLine` | toolbar |  | variant: "status" | Write's status line at the bottom left of the window, reversed: StatusLine { Text("Page 1") } |
| `ToolPalette` | grid |  | columns: 2, spacing: 0 | Paint tool palette |
| `VScrollBar` | slider | value | orientation: "vertical", variant: "scrollbar" | Vertical window scroll bar (thumb drawn at the top) |
| `Window` | card | title |  | Overlapped window: a dithered sizing border, the caption with the system-menu box, the title in a black box and the minimise/maximise arrow boxes; blue when active, white for .variant(.inactive) |
| `Worksheet` | spreadsheet |  |  | A Microsoft Excel 2 worksheet: the formula bar (the cell's reference and its formula), lettered columns, numbered rows, the active cell framed (rows:, active:, formula:, columnWidths:, rowCount:) |

<!-- end catalogue: win2 -->

## gsos — Apple IIgs GS/OS

<!-- catalogue: gsos — generate with `mockitdown elements gsos --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AboutBox` | dialog | title | inline: true, message: "Version 6.0.1", title: "Finder", variant: "about" | The About the Finder box drawn in place: name, version and the memory figures (LabeledContent children) |
| `Alert` | dialog | title | icon: "exclamationmark.triangle", severity: "caution", variant: "alert" | A modal alert: double frame, Stop / Note / Caution icon (severity: .stop / .note / .caution), buttons:, primary: |
| `AliasIcon` | label | title | icon: "doc", kind: "document" | An alias: the original's icon (kind: document, folder, application) with its name in italics |
| `AppleMenu` | menu |  | caret: false, icon: "appleLogo" | The Apple menu at the left, titled with the rainbow Apple logo (the six stripes masked by the logo's SVG, ADR-16.D1); open: true shows the desk accessories |
| `ApplicationIcon` | label | title | icon: "app", kind: "application" | An application (S16) icon |
| `BootScreen` | card | title | title: "Welcome to the IIGS", variant: "boot" | The boot screen on the screen device: the rainbow Apple logo above the welcome text, a ProgressBar, and the loaded extensions' ExtensionIcon along the lower left |
| `Button` | button | label |  | A rounded push button; .variant(.default) (or DefaultButton) draws the bold outline |
| `Calculator` | card | title | title: "Calculator", variant: "nda" | The Calculator desk accessory: a display LineEdit over a Grid of keypad Buttons |
| `CheckBox` | checkbox | label |  | A check box (checked shows an X) |
| `ControlPanel` | card | title | title: "Control Panel", variant: "nda" | The Control Panel NDA window: a list of ControlPanelItem at the left, the selected item's settings at the right |
| `ControlPanelItem` | listitem | title |  | An item of the Control Panel list (General, Monitor, Sound …); icon:, .selected() |
| `DefaultButton` | button | label | variant: "default" | The default button (Return activates it) |
| `Desktop` | canvas |  |  | The Finder desktop (dithered pattern). Put a MenuBar first; volume icons (HardDisk, Disk35, Disk525, RamDisk) left unpositioned stack down the right edge, the TrashIcon at the bottom right; place windows and other icons with .position(x:y:) |
| `Dialog` | dialog | title | variant: "modal" | A centred modal dialog with the double frame |
| `Disk` | label | title | icon: "archivebox", kind: "floppy" | A 3.5-inch disk icon |
| `Disk35` | label | title | icon: "archivebox", kind: "floppy" | A 3.5-inch disk icon |
| `Disk525` | label | title | icon: "archivebox", kind: "floppy525" | A 5.25-inch drive (one per drive, shown whether or not a disk is in it) |
| `DocumentIcon` | label | title | icon: "doc", kind: "document" | A document icon |
| `ExtensionIcon` | icon | name | name: "general" | A loaded extension's icon in the BootScreen's row (an icon name) |
| `FindFile` | card | title | title: "Find File", variant: "nda" | The Find File desk accessory: a search LineEdit, the Find button and the results ListControl |
| `FinderIcon` | label | title |  | A Finder icon with its name below; icon: any icon name; .selected() inverts it |
| `FinderList` | table |  |  | Finder list view: columns:, TableRow children, sortColumn: (underlined), selectedRows: |
| `FinderWindow` | card | title | variant: "document" | A Finder window; an InfoBar then icons or a list inside a ScrollArea |
| `Folder` | label | title | icon: "folder", kind: "folder" | A folder icon |
| `FontMenu` | menu | label | caret: false, label: "Font" | Teach's Font menu; FontMenu(open: true) { MenuItem("Shaston") … } |
| `Frame` | card | title | variant: "group" | A plain rectangle grouping controls (static text title on top) |
| `HardDisk` | label | title | icon: "archivebox", kind: "harddisk" | A hard disk (SCSI or /RAM5) icon |
| `InfoBar` | labeled | label, value |  | The Finder window info bar: InfoBar("9 items", "312K available") |
| `KeyboardNDA` | card | title | title: "Keyboard", variant: "nda" | The on-screen keyboard desk accessory: rows of Kbd keys |
| `Launcher` | card | title | title: "Launcher", variant: "document" | The Launcher of application disks without the Finder: a window listing the disk's applications (ListControl) with Launch and Quit buttons, under a MenuBar |
| `LineEdit` | textfield | placeholder |  | A LineEdit text field |
| `ListControl` | list |  |  | A List Manager list: framed, the selected rows inverted |
| `ListItem` | listitem | title |  | A list row |
| `MenuBar` | toolbar |  |  | The menu bar: AppleMenu(), MenuTitle("File") …, Spacer(), Text(…) |
| `MenuItem` | menuitem | label |  | A menu item; shortcut: "⌘O" (the open-apple key), checked:, .disabled(), .highlighted() |
| `MenuTitle` | menu | label | caret: false | A menu bar title; MenuTitle("File", open: true) { MenuItem(…) } |
| `ModalDialog` | card | title | variant: "dialog" | A modal dialog drawn in place (double frame, no title bar) |
| `NDAWindow` | card | title | variant: "nda" | A New Desk Accessory window (Control Panel, Calculator …) |
| `Palette` | card | title | variant: "palette" | A tear-off tool palette (HyperCard's Tools and Navigation palettes): a narrow lined title bar with the close box and a small title over a grid of tool buttons |
| `PopupMenu` | select | label |  | A pop-up menu with its title at the left and a drop shadow |
| `ProgressBar` | progress | label |  | A thermometer progress bar; value: 0…1 |
| `RadioButton` | radio | label |  | A radio button |
| `RadioGroup` | radiogroup | label |  | RadioGroup("Speed:", items: […], selection:) |
| `RamDisk` | label | title | icon: "cube", kind: "ramdisk", title: "RAM5" | The RAM disk (/RAM5) |
| `Ruler` | canvas |  |  | A word processor's ruler across the top of a document window: inch marks every 72 points with halves and eighths between; place the inch numbers (Text) and TabStop markers on it with .position(x:y:) |
| `ScrollArea` | scroll |  | variant: "both" | A content area with GS/OS scroll bars (dithered track, arrows at each end) and the grow box |
| `Separator` | divider |  |  | A dividing line |
| `ShutDownScreen` | dialog | message | buttons: ["Restart", "Shut Down"], inline: true, message: "You may now turn off your Apple IIGS safely, or restart it.", primary: "Restart", variant: "shutdown" | The shut-down screen on the screen device: the message with Restart and Shut Down buttons |
| `SizeMenu` | menu | label | caret: false, label: "Size" | Teach's Size menu |
| `Slider` | slider | label |  | A scroll-bar style value control |
| `StickyNote` | stickynote | text |  | A Note Pad note |
| `StyleMenu` | menu | label | caret: false, label: "Style" | Teach's Style menu: each style drawn in itself |
| `TabStop` | shape |  | shape: "tab", variant: "left" | A tab stop marker on a Ruler (a small black triangle; .decimal a diamond, .margin the margin marker pointing up); place it with .position(x:y:) |
| `TeachWindow` | card | title | title: "Untitled", variant: "document" | The Teach text editor's document window; put FontMenu, SizeMenu and StyleMenu in the MenuBar and text in several fonts (.fontDesign(.serif), .monospaced()), sizes and styles |
| `TextEdit` | textfield | text | kind: "multiline" | A multi-line TextEdit box |
| `TextField` | textfield | placeholder |  | A LineEdit text field |
| `ToolButton` | button | label |  | A square cell of a tool palette or tool column: an icon (icon:) or a one-character glyph; cells share their rules, .selected() inverts the chosen tool |
| `TrashIcon` | label | title | icon: "trash", kind: "trash", title: "Trash" | The Trash |
| `Window` | card | title | variant: "document" | A GS/OS window: lined title bar, close box at the left, zoom box at the right |

<!-- end catalogue: gsos -->

## nextstep — NeXTSTEP 3

<!-- catalogue: nextstep — generate with `mockitdown elements nextstep --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AlertPanel` | dialog | title | icon: "Application", variant: "alert" | An alert panel: title bar, application icon, bold title, message and buttons with the default (return) one on the right |
| `AppIcon` | button | label | iconOnly: true, variant: "running" | A 64 px Dock tile; .variant(.idle) shows the ellipsis of an application that is not running |
| `Box` | card | title | variant: "box" | A Box: a grooved frame with its title at the top-left |
| `Browser` | hstack |  | alignment: "stretch", spacing: 0 | The column browser: BrowserColumn children, each with its own scroller on the left |
| `BrowserCell` | listitem | title | chevron: true | A branch cell (folder): title and the right arrow; .selected() highlights it white |
| `BrowserColumn` | list |  |  | One column of a Browser: BrowserCell (branch, with the arrow) and BrowserLeaf rows |
| `BrowserLeaf` | listitem | title |  | A leaf cell (file) without the arrow |
| `Button` | button | label |  | A bevelled push button; .variant(.default) (or ReturnButton) adds the return glyph; .selected() is the highlighted (white) state |
| `ButtonCell` | button | label |  | A bevelled push button; .variant(.default) (or ReturnButton) adds the return glyph; .selected() is the highlighted (white) state |
| `ButtonRow` | toolbar |  | variant: "buttonrow" | A row of buttons along a window's top (Mail, Edit) |
| `CategoryTile` | chip | title | variant: "category" | A Lotus Improv category tile: a raised tab naming a category, dragged between the row, column and page areas |
| `ColorWell` | color | color |  | A colour well: a bevelled frame around a colour swatch |
| `DBTableView` | table |  |  | A table view: raised column titles over a white grid (Mail's message list) |
| `Dock` | vstack |  | alignment: "center", spacing: 0 | The Dock: a column of 64 px tiles at the right edge of the screen |
| `DockTile` | button | label | iconOnly: true, variant: "running" | A 64 px Dock tile; .variant(.idle) shows the ellipsis of an application that is not running; icon: "Workspace" (the NeXT logo) tops the Dock |
| `FileIcon` | label | title |  | A Workspace icon: a 48 px picture with its name below; .selected() boxes the name |
| `Form` | vstack |  | alignment: "stretch", spacing: 4 | A Form: a column of FormCells |
| `FormCell` | textfield | label |  | A Form entry: the title on the left, the bezelled field on the right |
| `IconButton` | button | icon | iconOnly: true, variant: "image" | A square bevelled button with only an icon |
| `ImageButton` | button | label | variant: "icontop" | A button showing an icon above its title (Mail's and Preferences' button rows) |
| `Matrix` | radiogroup | label |  | A Matrix of radio button cells: RadioMatrix("Title", items: […], selection:) |
| `Menu` | card | title | variant: "menu" | A vertical menu: black title bar over a column of menu cells; MenuItem / SubmenuItem children |
| `MenuCell` | menuitem | label |  | A menu cell: shortcut: "c" shows the Command-key equivalent on the right; .selected() highlights it white |
| `MenuItem` | menuitem | label |  | A menu cell: shortcut: "c" shows the Command-key equivalent on the right; .selected() highlights it white |
| `MiniWindow` | button | label | variant: "miniwindow" | A miniaturized window: a 64 px tile with its title strip at the bottom |
| `NSBox` | card | title | variant: "box" | A Box: a grooved frame with its title at the top-left |
| `NSBrowser` | hstack |  | alignment: "stretch", spacing: 0 | The column browser: BrowserColumn children, each with its own scroller on the left |
| `NSButton` | button | label |  | A bevelled push button; .variant(.default) (or ReturnButton) adds the return glyph; .selected() is the highlighted (white) state |
| `NSColorWell` | color | color |  | A colour well: a bevelled frame around a colour swatch |
| `NSForm` | vstack |  | alignment: "stretch", spacing: 4 | A Form: a column of FormCells |
| `NSFormCell` | textfield | label |  | A Form entry: the title on the left, the bezelled field on the right |
| `NSMenu` | card | title | variant: "menu" | A vertical menu: black title bar over a column of menu cells; MenuItem / SubmenuItem children |
| `NSMenuItem` | menuitem | label |  | A menu cell: shortcut: "c" shows the Command-key equivalent on the right; .selected() highlights it white |
| `NSPanel` | card | title | variant: "panel" | A panel (inspector, find, info): title bar with the close button only, no resize bar |
| `NSPopUpButton` | select | label |  | A pop-up list: a raised button with the small bar indicator on the right |
| `NSProgressIndicator` | progress |  |  | A progress bar (OPENSTEP 4): sunken trough with a dark fill |
| `NSRadioButton` | radio | label |  | A radio button: a round bezel, dark when on |
| `NSRulerView` | toolbar |  | variant: "ruler" | The Text ruler: a tick-marked strip with alignment, spacing and tab controls |
| `NSScrollView` | scroll |  |  | A ScrollView with its scroller on the LEFT (NeXT style: knob in a dark trough, both arrows at the bottom) |
| `NSSecureTextField` | textfield | label | kind: "password" | A text field that shows bullets |
| `NSSlider` | slider | label |  | A slider: a sunken dark grey trough and a raised knob with a dimple |
| `NSSplitView` | vstack |  | alignment: "stretch", spacing: 0 | A split view: put Divider() between the panes to get the dimpled divider bar |
| `NSSubmenuItem` | menuitem | label |  | A menu cell that opens a submenu (the arrow on the right); .selected() while its submenu is attached |
| `NSSwitchButton` | checkbox | label |  | A switch: a small bevelled square that shows a check mark when on |
| `NSTableView` | table |  |  | A table view: raised column titles over a white grid (Mail's message list) |
| `NSTextField` | textfield | label |  | A bezelled text field (white, sunken) |
| `NSTextView` | textfield | label | kind: "multiline" | A Text object in a ScrollView: white page with the scroller on the left |
| `NSWindow` | card | title | variant: "key" | A titled window: black title bar when key (.variant(.main) dark grey, .variant(.inactive) light grey), miniaturize button left, close button right, resize bar at the bottom |
| `NXBrowser` | hstack |  | alignment: "stretch", spacing: 0 | The column browser: BrowserColumn children, each with its own scroller on the left |
| `NXColorWell` | color | color |  | A colour well: a bevelled frame around a colour swatch |
| `NXRunAlertPanel` | dialog | title | icon: "Application", variant: "alert" | An alert panel: title bar, application icon, bold title, message and buttons with the default (return) one on the right |
| `NXSplitView` | vstack |  | alignment: "stretch", spacing: 0 | A split view: put Divider() between the panes to get the dimpled divider bar |
| `NXText` | textfield | label | kind: "multiline" | A Text object in a ScrollView: white page with the scroller on the left |
| `NXWorkspace` | canvas |  |  | The Workspace screen: the dark grey backdrop; place Window, Menu and Dock with .position(x:y:) or frames |
| `Panel` | card | title | variant: "panel" | A panel (inspector, find, info): title bar with the close button only, no resize bar |
| `PathView` | hstack |  | alignment: "top", spacing: 0 | The File Viewer's icon path: a FileIcon per folder of the current path |
| `PopUpList` | select | label |  | A pop-up list: a raised button with the small bar indicator on the right |
| `ProgressIndicator` | progress |  |  | A progress bar (OPENSTEP 4): sunken trough with a dark fill |
| `PullDownList` | select | label | variant: "pulldown" | A pull-down list: a raised button with a down arrow |
| `RadioButton` | radio | label |  | A radio button: a round bezel, dark when on |
| `RadioMatrix` | radiogroup | label |  | A Matrix of radio button cells: RadioMatrix("Title", items: […], selection:) |
| `ReturnButton` | button | label | variant: "default" | The default button of a panel: the return-key glyph after its title |
| `Ruler` | toolbar |  | variant: "ruler" | The Text ruler: a tick-marked strip with alignment, spacing and tab controls |
| `ScrollView` | scroll |  |  | A ScrollView with its scroller on the LEFT (NeXT style: knob in a dark trough, both arrows at the bottom) |
| `SecureTextField` | textfield | label | kind: "password" | A text field that shows bullets |
| `Separator` | divider |  |  | An etched separator |
| `Shelf` | hstack |  | alignment: "top", spacing: 12 | The File Viewer's shelf: a row of FileIcons above the browser |
| `Slider` | slider | label |  | A slider: a sunken dark grey trough and a raised knob with a dimple |
| `SplitView` | vstack |  | alignment: "stretch", spacing: 0 | A split view: put Divider() between the panes to get the dimpled divider bar |
| `SubmenuItem` | menuitem | label |  | A menu cell that opens a submenu (the arrow on the right); .selected() while its submenu is attached |
| `Switch` | checkbox | label |  | A switch: a small bevelled square that shows a check mark when on |
| `TableView` | table |  |  | A table view: raised column titles over a white grid (Mail's message list) |
| `Terminal` | code | code | variant: "terminal" | A Terminal window body (white, monospaced) |
| `TextField` | textfield | label |  | A bezelled text field (white, sunken) |
| `TextView` | textfield | label | kind: "multiline" | A Text object in a ScrollView: white page with the scroller on the left |
| `Title` | text | content | font: "title2" | A Helvetica Bold heading |
| `TornOffMenu` | card | title | variant: "torn" | A submenu torn off and left on screen: its title bar gains a close button |
| `Window` | card | title | variant: "key" | A titled window: black title bar when key (.variant(.main) dark grey, .variant(.inactive) light grey), miniaturize button left, close button right, resize bar at the bottom |
| `Workspace` | canvas |  |  | The Workspace screen: the dark grey backdrop; place Window, Menu and Dock with .position(x:y:) or frames |

<!-- end catalogue: nextstep -->

## win31 — Windows 3.1.1

<!-- catalogue: win31 — generate with `mockitdown elements win31 --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AUTOCHECKBOX` | checkbox | label |  | Resource-script spelling of AutoCheckBox |
| `AUTORADIOBUTTON` | radio | label |  | Resource-script spelling of AutoRadioButton |
| `ApplicationWindow` | card | title | kind: "window", variant: "active" | Same as Window |
| `AutoCheckBox` | checkbox | label |  | An AUTOCHECKBOX control: a check box that ticks itself when clicked: AutoCheckBox("Wrap", checked: true) |
| `AutoRadioButton` | radio | label |  | An AUTORADIOBUTTON control: a radio button that selects itself and clears the others of its group |
| `Button` | button | label | variant: "push" | PUSHBUTTON; .variant(.default) is the DEFPUSHBUTTON with the heavy outline; .state(.focused) draws the dotted focus rectangle |
| `CHECKBOX` | checkbox | label |  | Resource-script spelling |
| `COMBOBOX` | select | label | variant: "dropdown" | Resource-script COMBOBOX (CBS_DROPDOWN): an edit box with the drop-down arrow button |
| `CTEXT` | text | content | kind: "ctext" | Centred static text |
| `CalcKey` | button | label | variant: "calc" | A Calculator key; .foregroundStyle(.red) for C/CE like the original |
| `Calculator` | card | title | kind: "window", title: "Calculator", variant: "active" | Calculator window: an Edit display and a grid of CalcKeys |
| `CardStack` | zstack |  | alignment: "topLeading", kind: "cards" | Overlapping IndexCards, back to front; offset each with .offset(x:y:) |
| `Cardfile` | card | title | kind: "window", title: "Cardfile - (Untitled)", variant: "active" | Cardfile window: MenuBar, a status Static, then a CardStack of IndexCards |
| `CheckBox` | checkbox | label |  | CheckBox("Wrap", checked: true) — square box with an X |
| `Clock` | card | title | kind: "window", title: "Clock", variant: "active" | Clock window: ClockFace inside |
| `ClockFace` | shape |  | kind: "clock", shape: "circle" | Analog clock face at 10:10 (size with .frame) |
| `ColorPalette` | swatches |  |  | The 48 basic colours grid of the Custom Color Selector (colors:, selection:) |
| `ComboBox` | select | label | variant: "dropdown" | ComboBox(items:, selection:, open:) — edit plus the separate drop-down arrow box |
| `ControlPanel` | card | title | kind: "window", title: "Control Panel", variant: "active" | Control Panel window: a grid of ProgramItems (Color, Fonts, Ports, …) |
| `DEFPUSHBUTTON` | button | label | variant: "default" | Resource-script spelling |
| `DIALOG` | dialog | title | inline: true, variant: "dialog" | Resource-script DIALOG: a dialog box drawn in place, with its caption and controls |
| `DefPushButton` | button | label | variant: "default" | BS_DEFPUSHBUTTON — the default button |
| `Desktop` | zstack |  | alignment: "topLeading" | The desktop (light grey in the Windows Default scheme); place windows with .offset(x:y:) (top-left anchored) |
| `DesktopIcon` | label | title | icon: "app", variant: "minimized" | A minimised application on the desktop: its icon above its name, DesktopIcon("Program Manager", icon: "ProgramManager") |
| `DialogBox` | dialog | title | inline: true, variant: "dialog" | DialogBox("Print Setup") { controls } actions: { Button… } — modal frame, caption with control-menu box |
| `Directory` | treeitem | label | folder: true | Directory("windows", expanded:) — folder icon; the selected one shows the open folder |
| `DirectoryTree` | tree |  | variant: "directory" | DirectoryTree { Directory("c:\\") { Directory("windows").selected() } } |
| `DirectoryWindow` | card | title | kind: "window", variant: "child" | DirectoryWindow("C:\\WINDOWS\\*.*") { DriveBar; HStack { DirectoryTree; FileList } } |
| `Drive` | button | label | kind: "hard", variant: "drive" | Drive("c", kind: .floppy/.hard/.network/.cdrom/.ram).selected() |
| `DriveBar` | toolbar |  | variant: "drivebar" | Row of Drive buttons, then the volume label Static |
| `DropDownList` | select | label | variant: "dropdownList" | CBS_DROPDOWNLIST — no editing |
| `EDITTEXT` | textfield | text |  | Resource-script spelling |
| `Edit` | textfield | text |  | Edit("C:\\WINDOWS", label:) — single-line edit; kind: .multiline for MultiLineEdit |
| `EditText` | textfield | text |  | An EDITTEXT control: a single-line edit box with a black border: EditText("README.TXT") |
| `Felt` | zstack |  | alignment: "topLeading", kind: "felt" | Solitaire's green table; place PlayingCards with .offset(x:y:) |
| `FileItem` | listitem | title | icon: "doc", kind: "document" | FileItem("win.com", kind: .program/.document/.file/.folder, detail: "50,904") |
| `FileList` | list |  | variant: "files" | FileList { FileItem("win.ini") … } — the right pane of a directory window |
| `FileManager` | card | title | kind: "window", title: "File Manager", variant: "active" | File Manager window: MenuBar, then DirectoryWindow children |
| `GROUPBOX` | card | title | variant: "groupbox" | Resource-script spelling |
| `Gauge` | progress | value | variant: "gauge" | The Setup percentage gauge (value 0…1) |
| `GroupBox` | card | title | variant: "groupbox" | GroupBox("Orientation") { RadioButton… } — a black frame with the caption breaking the top line |
| `ICON` | icon | name |  | Resource-script ICON: a 32 × 32 icon in a dialog box: ICON("…") |
| `Icon` | icon | name |  | An icon glyph |
| `IndexCard` | stickynote | title, text | color: "white", variant: "card" | IndexCard("Brown, Ana", "555-0134") — white card with the index line |
| `LISTBOX` | list |  | variant: "listbox" | Resource-script LISTBOX: a list box with a scroll bar; ListBoxItem children |
| `LTEXT` | text | content |  | Left-aligned static text |
| `LineSizeBox` | color |  | variant: "linesize" | Paintbrush's line-size box below the Toolbox: five widths, the chosen one marked |
| `ListBox` | list |  | variant: "listbox" | ListBox { ListBoxItem("Arial").selected() … } |
| `ListBoxItem` | listitem | title |  | A list box line (icon:, detail:) |
| `MDIChildWindow` | card | title | kind: "window", variant: "child" | MDI document window inside an MDIClient |
| `MDIClient` | zstack |  | alignment: "topLeading", kind: "mdiclient" | MDI workspace (Application Workspace colour); children placed with .offset |
| `MENUITEM` | menuitem | label |  | Resource-script spelling of MenuItem |
| `MSDOSPrompt` | code | code | kind: "dos", variant: "terminal" | Full-screen-ish MS-DOS Prompt; lines starting with "C:\\>" are commands |
| `MSGraph` | chart |  |  | Microsoft Graph chart in the 16-colour VGA palette (kind:) |
| `Menu` | menu | label | caret: false, variant: "menubar" | Menu("File", open: true) { MenuItem("Open...", shortcut: "Ctrl+O") } |
| `MenuBar` | toolbar |  | variant: "menubar" | MenuBar { Menu("File") { MenuItem… } } — first letters are underlined as mnemonics |
| `MenuItem` | menuitem | label |  | MenuItem("Save As...", shortcut:, checked:, disabled:) |
| `MenuSeparator` | divider |  |  | MENUITEM SEPARATOR: the line between groups of menu commands |
| `MessageBox` | dialog | title | icon: "info.circle", inline: true, variant: "information" | MessageBox("Program Manager", message:, icon: .stop/.exclamation/.information/.question, buttons: ["OK", "Cancel"], primary: "OK") |
| `ModalDialog` | dialog | title | variant: "dialog" | A DialogBox presented over the screen |
| `MultiLineEdit` | textfield | text | kind: "multiline" | ES_MULTILINE edit (rows:) |
| `Notepad` | card | title | kind: "window", title: "Notepad - (Untitled)", variant: "active" | Notepad window: MenuBar + MultiLineEdit |
| `POPUP` | menu | label | caret: false, variant: "menubar" | Resource-script spelling of Menu |
| `PUSHBUTTON` | button | label | variant: "push" | Resource-script spelling |
| `PaintPalette` | swatches |  | variant: "paint" | Paintbrush's palette: the foreground and background colours, then 28 colours in two rows (colors:, selection:) |
| `PaintTool` | button | label | variant: "painttool" | A Paintbrush tool: icon: one of scissors, pick, airbrush, text, colorEraser, eraser, roller, brush, curve, line, box, filledBox, roundBox, filledRoundBox, ellipse, filledEllipse, polygon, filledPolygon; .selected() |
| `PaintToolbox` | grid |  | columns: 2, spacing: 0, variant: "painttools" | Paintbrush's Toolbox: eighteen PaintTools in two columns |
| `PasswordEdit` | textfield | text | kind: "password" | ES_PASSWORD edit (asterisks) |
| `PlayingCard` | label | title | kind: "back", variant: "card" | A Solitaire card, 71 × 96: PlayingCard("Q", kind: .hearts/.diamonds/.spades/.clubs), PlayingCard(kind: .back) face down, PlayingCard(kind: .empty) an empty place |
| `PopupMenu` | menu |  |  | A free-standing drop-down menu (open) |
| `ProgramGroup` | card | title | kind: "window", variant: "child" | Program group child window: a grid of ProgramItems |
| `ProgramGroupIcon` | label | title | icon: "square.grid.2x2", variant: "group" | A minimized program group at the bottom of Program Manager |
| `ProgramItem` | label | title | icon: "app", variant: "item" | ProgramItem("Notepad", icon: "Notepad") — the program's 32 × 32 icon (the pack's own, named after the program) over its caption; .selected() |
| `ProgramManager` | card | title | kind: "window", title: "Program Manager", variant: "active" | Program Manager window: put a MenuBar and an MDIClient of ProgramGroups inside |
| `ProgressBar` | progress | label |  | Setup gauge: navy fill in a sunken box |
| `PushButton` | button | label | variant: "push" | BS_PUSHBUTTON |
| `RADIOBUTTON` | radio | label |  | Resource-script spelling |
| `RTEXT` | text | content | kind: "rtext" | Right-aligned static text |
| `RadioButton` | radio | label |  | RadioButton("Portrait", checked: true) |
| `SCROLLBAR` | slider |  | orientation: "horizontal", variant: "scrollbar" | Resource-script SCROLLBAR: a scroll bar control with its arrows and thumb |
| `ScrollBar` | slider |  | orientation: "horizontal", variant: "scrollbar" | ScrollBar(value: 0.3, orientation: .vertical) — arrow boxes and a square thumb |
| `Static` | text | content |  | A static text control (bold System font) |
| `StatusBar` | toolbar |  | variant: "statusbar" | StatusBar { StatusBarPane("Selected 1 file(s)") } |
| `StatusBarPane` | text | content | kind: "pane" | A sunken status-bar pane |
| `SystemMenu` | menu |  |  | The control menu (Restore, Move, Size, Minimize, Maximize, Close, Switch To…) |
| `ToolBar` | toolbar |  | variant: "toolbar" | WfW 3.11-style toolbar (File Manager) |
| `ToolBarButton` | button | icon | iconOnly: true, variant: "tool" | ToolBarButton("folder") |
| `TrackBar` | slider | label |  | A slider (Control Panel Mouse/Desktop style) |
| `Window` | card | title | kind: "window", variant: "active" | Overlapped window: navy caption, control-menu box, min/max arrows, sizing border. .variant(.inactive) |
| `WindowsLogo` | icon | name | name: "windowsLogo", variant: "logo" | The Windows logo as Windows 3.1 drew it in its About boxes: the waving flag in red, green, blue and yellow (32 × 32) |
| `Worksheet` | spreadsheet |  |  | Excel 4.0 worksheet: grey headers, black active-cell border |
| `Write` | card | title | kind: "window", title: "Write - (Untitled)", variant: "active" | Windows Write window |

<!-- end catalogue: win31 -->

## win95 — Windows 95

<!-- catalogue: win95 — generate with `mockitdown elements win95 --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `CascadeMenu` | menu |  |  | A cascading menu beside the Start menu or a menu bar: CascadeMenu { MenuItem("Notepad", systemImage: "doc") } |
| `CheckBox` | checkbox | label |  | 13 px sunken white box with the black check: CheckBox("Hide files", checked: true) |
| `Clock` | text | content | content: "4:20 PM" | Taskbar clock |
| `ColorBox` | swatches |  | variant: "paint" | Paint's colour box: the foreground and background colours, then 28 colours in two rows (colors:, selection:) |
| `ComboBox` | select | label |  | Drop-down combo with the raised arrow button: ComboBox(items:, selection:) |
| `ContextMenu` | menu | label |  | Pop-up (right-click) menu, grey with the navy highlight |
| `ControlPanelItem` | label | title |  | A Control Panel applet: ControlPanelItem("Display", systemImage: "display") |
| `CopyAnimation` | hstack |  |  | The file-copy animation: two folders with a page flying between them |
| `DateTimePicker` | datepicker | label |  | Date field with the drop-down arrow |
| `DefaultButton` | button | label | state: "focused", variant: "default" | The default (Enter) button: black outline and dotted focus rectangle |
| `Desktop` | canvas |  |  | The teal #008080 desktop; place DesktopIcons and Windows with .position(x:y:) |
| `DesktopIcon` | label | title |  | DesktopIcon("My Computer", systemImage: "my.computer") — 32 px icon over a caption; .selected() draws the navy caption with the dotted focus rectangle |
| `DialogBody` | vstack |  |  | Root of a dialog screen: the frame's caption keeps only Close (and ? with .variant(.help)); grey dialog face |
| `DropDownList` | select | label |  | Drop-down list (not editable) |
| `DropDownMenu` | menu | label | caret: false, open: true, variant: "menubar" | A menu-bar title with its menu dropped down: MenuBar { DropDownMenu("File") { MenuItem… } MenuBarItem("Edit") } |
| `FaceButton` | button | label | iconOnly: true, label: "New game", systemImage: "smiley", variant: "face" | Minesweeper's smiley button between the counters, 24 × 24 |
| `FileIcon` | label | title |  | FileIcon("Readme.txt", systemImage: "doc") · .variant(.small) puts the name beside a 16 px icon |
| `Frame` | card | title |  | Alias of GroupBox |
| `GroupBox` | card | title |  | Etched frame with the caption breaking the top line |
| `IconView` | grid |  |  | Large Icons view: a grid of FileIcons in a sunken white well |
| `ListBox` | list |  |  | Single-selection list box with a sunken border |
| `ListView` | table |  |  | Details view: raised column headers, columns:, rows:, selectedRows: |
| `MSDOSPrompt` | code |  | variant: "terminal" | An MS-DOS Prompt window body (black, Fixedsys) |
| `MenuBar` | toolbar |  |  | A menu bar: MenuBarItem("File")… |
| `MenuBarItem` | button | label | variant: "plain" | A menu-bar title; .selected() when its menu is open (navy highlight) |
| `MenuSeparator` | divider |  |  | Etched separator in a menu |
| `MessageBox` | dialog | title | severity: "info", systemImage: "info.circle" | Modal message box: MessageBox("Confirm File Delete", message: "…", severity: .question, buttons: ["Yes", "No"], primary: "Yes") — the icon is drawn from severity |
| `MineCell` | label | title | kind: "hidden", variant: "minecell" | A Minesweeper square, 16 × 16: kind: .hidden (raised), .flag, .open (empty), .n1 … .n8 with the count in its colour (MineCell("3", kind: .n3)), .mine, .exploded |
| `MineCounter` | text | content | content: "000", variant: "led" | Minesweeper's mine counter or timer: three red digits on black, sunken |
| `MineField` | grid |  | columns: 9, spacing: 0, variant: "minefield" | Minesweeper's board in its sunken well: MineCells nine to a row (the Beginner board) |
| `Monitor` | zstack |  |  | The monitor preview in Display Properties: a grey bezel around its child (the screen) |
| `MonthCalendar` | calendar |  |  | Month calendar (Date/Time Properties) |
| `MultilineTextBox` | textfield | text | kind: "multiline" | Multi-line edit control |
| `Notepad` | textfield | text | kind: "multiline" | Notepad's edit area: fills its window, white, Fixedsys, with the scroll bars |
| `NotificationArea` | hstack |  |  | Alias of Tray |
| `OptionButton` | radio | label |  | Round sunken option button (also RadioButton) |
| `PaintTool` | button | label | iconOnly: true, variant: "painttool" | A Paint tool, 25 × 25: systemImage: one of freeSelect, select, eraser, fill, pick, magnifier, pencil, brush, airbrush, text, line, curve, rectangle, polygon, ellipse, roundRect; .selected() is pressed |
| `PaintToolBox` | grid |  | columns: 2, spacing: 0, variant: "painttools" | Paint's tool box: sixteen PaintTools in two columns above the sunken options box |
| `PaneHeader` | text | content |  | Explorer's raised caption over a pane: PaneHeader("All Folders") |
| `PasswordBox` | textfield | placeholder | kind: "password" | Password edit (asterisks) |
| `PopupMenu` | menu | label |  | A free-standing pop-up menu |
| `ProgressBar` | progress | label |  | Sunken progress bar of navy blocks: ProgressBar(value: 0.6) |
| `PropertyRow` | labeled | label, value |  | A label: value line in a property sheet |
| `PropertySheet` | vstack |  | variant: "help" | Root of a property-sheet screen (tabs + OK/Cancel/Apply): caption with ? and Close |
| `PushButton` | button | label |  | 75 × 23 push button with the two-pixel bevel; .variant(.default) adds the black outline, .state(.focused) the dotted focus rectangle |
| `RadioButtonList` | radiogroup | label |  | RadioButtonList("View", items: […], selection:) |
| `RichEdit` | textfield | text | kind: "multiline", variant: "richedit" | WordPad's document: a rich-edit control filling its window, Times New Roman on white |
| `Ruler` | divider |  | kind: "ruler" | WordPad's ruler: the inch marks on white between the margins, the indent markers at the left |
| `ScrollBar` | slider |  | orientation: "horizontal", variant: "scrollbar" | ScrollBar(value: 0.3, orientation: .vertical) — dithered track, arrow buttons and a square thumb |
| `ScrollCorner` | spacer |  |  | The grey size box where a horizontal and a vertical ScrollBar meet |
| `StartButton` | button | label | label: "Start", systemImage: "start" | The raised bold Start button with the Windows logo; .selected() while the menu is open |
| `StartMenu` | card | title | subtitle: "95", title: "Windows" | The Start menu with the vertical Windows 95 banner: StartMenu { StartMenuItem… } (the banner is the title and subtitle, Windows and 95 by default) |
| `StartMenuItem` | listitem | title |  | StartMenuItem("Programs", systemImage: "programs", submenu: true) — 32 px icon, ▸ for a cascading menu; .selected() is the navy highlight |
| `StaticText` | text | content |  | A static text control |
| `StatusBar` | hstack |  |  | Window status bar of sunken StatusBarPanels with the size grip |
| `StatusBarPanel` | text | content |  | One sunken status-bar field |
| `TabControl` | tabs |  | placement: "top" | Property-sheet tabs: raised tabs with clipped corners, the selected one 2 px taller |
| `TabPage` | tab | label |  | TabPage("General") { … } |
| `Taskbar` | hstack |  |  | The grey taskbar along the bottom: StartButton, TaskbarButton…, Spacer, Tray |
| `TaskbarButton` | button | label | systemImage: "app" | A window's taskbar button (160 px, icon + caption); .selected() for the active window: pressed and dithered |
| `TextBox` | textfield | placeholder |  | Sunken white edit control |
| `ToolBar` | toolbar |  |  | A flat toolbar (the drive combo and 16 px buttons); a grip ridge at its left |
| `ToolBarButton` | button | label | iconOnly: true, variant: "toolbar" | A flat 23 × 22 toolbar button, raised on .state(.hover), sunken when .selected() |
| `ToolTip` | tooltip | text | placement: "bottom" | Pale yellow tooltip with a black border, below its target |
| `TrackBar` | slider |  |  | Trackbar with the pointed raised thumb: TrackBar(value: 3, in: 0...10, ticks: 10) |
| `Tray` | hstack |  |  | The sunken notification area at the right of the taskbar: TrayIcon… Clock |
| `TrayIcon` | icon | name |  | A 16 px tray icon |
| `TreeView` | tree |  |  | Folder tree with dotted lines and +/− boxes in a sunken white well |
| `TreeViewItem` | treeitem | label |  | TreeViewItem("Windows", systemImage: "folder") |
| `UpDown` | stepper | label |  | Spin box: UpDown("Copies", value: 2) |
| `Window` | card | title |  | A window drawn inside a Desktop: navy caption with the app icon, Minimize/Maximize, gap, Close. Window("Notepad", systemImage: "doc") { … } · .variant(.inactive / .dialog / .tool) |
| `WindowsLogo` | icon | name | name: "windowsLogo", variant: "logo" | The Windows logo of the Start button: the waving flag in red, green, blue and yellow (16 × 14), masked from SVG in the pack stylesheet |
| `Wizard` | card | title |  | Wizard page: the picture panel at left (systemImage:), title and body at right, actions: { < Back · Next > · Cancel } under an etched line |
| `Workspace` | zstack |  | alignment: "topLeading", variant: "paint" | Paint's dark grey workspace around the picture: Workspace { Canvas { … }.frame(width:height:) } |

<!-- end catalogue: win95 -->

## macos9 — Mac OS 9 (Platinum)

<!-- catalogue: macos9 — generate with `mockitdown elements macos9 --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Alert` | dialog | title | icon: "exclamationmark.triangle", severity: "caution", variant: "alert" | A modal alert with the Stop / Note / Caution icon: severity: .stop / .note / .caution; buttons:, primary: |
| `AppleMenu` | menu |  | caret: false, icon: "appleLogo" | The Apple menu at the left of the menu bar, titled with the six-colour Apple logo (the glyph appleLogo, masked from SVG in the pack stylesheet); open: true shows About This Computer and the Apple Menu Items |
| `ApplicationIcon` | label | title | icon: "app", kind: "application" | An application icon (the generic diamond) |
| `ApplicationMenu` | menu | label | caret: false, icon: "finder" | The Application menu at the right of the menu bar: the frontmost application's icon and name (the Finder's face by default; icon: "appleWorks", "quickTime" …) |
| `AsyncArrows` | progress |  | kind: "circular" | The chasing-arrows busy indicator |
| `Balloon` | tooltip | text |  | Balloon help: Balloon("Click to empty the Trash.") { target view }; placement: |
| `BevelButton` | button | label | variant: "bevel" | A square bevel button (toolbar-style); icon:, .selected() for the pressed state |
| `Button` | button | label |  | A Platinum push button. .variant(.default) (or DefaultButton) draws the default ring |
| `CheckBox` | checkbox | label |  | A Platinum check box; checked: true / .mixed |
| `ControlPanel` | card | title | variant: "panel" | A control panel window (platinum body); combine with Tabs, GroupBox, PopupMenu … |
| `ControlStrip` | toolbar |  |  | The Control Strip: ControlStripModule children; place at the bottom-left of the Desktop |
| `ControlStripModule` | button | icon | dropdown: true, iconOnly: true | One Control Strip module (icon + popup arrow) |
| `DefaultButton` | button | label | variant: "default" | The default push button with its thick outline (Return activates it) |
| `Desktop` | canvas |  |  | The Finder desktop, Mac OS 9's blue: a MenuBar first, then windows and icons placed with .position(x:y:) — the disks down the right edge, the Trash at the bottom right, the ControlStrip at the bottom left |
| `Dialog` | dialog | title | variant: "dialog" | A centred modal dialog (Mac OS 9 has no sheets) |
| `DisclosureTriangle` | accordion | title |  | A disclosure triangle with its label; expanded: true shows the content |
| `Disk` | label | title | icon: "archivebox", kind: "disk" | A hard disk icon |
| `DocumentIcon` | label | title | icon: "doc", kind: "document" | A document icon |
| `DocumentWindow` | card | title | variant: "document" | A document window |
| `EditText` | textfield | placeholder |  | An edit-text field (Toolbox name) |
| `Finder` | card | title | variant: "document" | A Finder window: Finder("Macintosh HD", systemImage: "hardDisk") draws the window's small icon before its title; put an InfoBar, then FinderIcon/Folder… (icon view) or a FinderList (list view) inside |
| `FinderIcon` | label | title |  | A Finder / desktop icon with its name below. icon: any icon name; .selected() inverts the name |
| `FinderList` | table |  |  | Finder list view: columns: ["Name", "Date Modified", "Size", "Kind"], rows:, sortColumn:, selectedRows: |
| `FloatingWindow` | card | title | variant: "utility" | A floating palette / utility window with a thin title bar |
| `Folder` | label | title | icon: "folder", kind: "folder" | A folder icon |
| `GroupBox` | card | title | variant: "group" | A primary group box (etched frame, title on the frame) |
| `InfoBar` | labeled | label, value |  | The Finder window header: InfoBar("12 items", "1.2 GB available") |
| `ListItem` | listitem | title |  | A list row |
| `ListView` | list |  |  | A list box (white, inset frame); Row/ListItem children, .selected() highlights |
| `LittleArrows` | stepper | label |  | The little up/down arrows control beside a number field |
| `MenuBar` | toolbar |  |  | The menu bar: AppleMenu(), Menu("File") …, Spacer(), Text(clock), ApplicationMenu("Finder") |
| `MenuItem` | menuitem | label |  | A menu item. shortcut: "⌘N", checked:, .disabled(), .highlighted() (the item under the pointer) |
| `MenuTitle` | menu | label | caret: false | A menu bar title; MenuTitle("File", open: true) { MenuItem(…) } shows its menu |
| `MetalWindow` | card | title | variant: "metal" | A brushed-metal window as QuickTime Player 4 and Sherlock 2 draw it: a grey gradient frame with rounded corners, the title centred without pinstripes; .inactive() greys the title |
| `ModalDialog` | card | title | variant: "dialog" | A modal dialog drawn in place (no title bar); use Dialog for a centred overlay |
| `MovableModalDialog` | card | title | variant: "movableModal" | A movable modal dialog: title bar without close box |
| `PasswordField` | textfield | placeholder | kind: "password" | A password field (bullets) |
| `PopupMenu` | select | label |  | A popup menu button with the double arrow; PopupMenu("Font:", items: […], selection:, open:) |
| `ProgressBar` | progress | label |  | A progress bar; value: 0…1, or no value for the (static) blue barber pole |
| `PullDownMenu` | menu | label | caret: false | A pull-down menu (menu bar title or bevel button menu) |
| `PushButton` | button | label |  | A Platinum push button |
| `RadioButton` | radio | label |  | A Platinum radio button |
| `RadioGroup` | radiogroup | label |  | RadioGroup("Size", items: […], selection:) |
| `RoundButton` | button | label | iconOnly: true, variant: "round" | A round metal button of QuickTime Player (play, pause, rewind …): RoundButton(icon: "qtPlay"); .controlSize(.large) for the play button |
| `Ruler` | divider |  | kind: "ruler" | AppleWorks's ruler above a word-processing document: inch marks with the margin and indent markers |
| `ScrollArea` | scroll |  | variant: "both" | A scrolling content area with Platinum scroll bars (arrows together at the bottom / right) |
| `SearchField` | textfield | placeholder | kind: "search" | A Sherlock-style search field |
| `SecondaryGroupBox` | card | title | variant: "secondary" | A secondary group box (lighter etched frame) |
| `Separator` | divider |  |  | An etched separator line |
| `Slider` | slider | label |  | A Platinum slider with the pointed thumb; Slider("Volume:", value: 0.4, ticks: 5) |
| `StickyNote` | stickynote | text |  | A Stickies note |
| `TabControl` | tabs | items | placement: "top" | Platinum tab control (Toolbox name) |
| `Tabs` | tabs | items | placement: "top" | Platinum tab control (as in the Appearance control panel); Tab("Fonts") { … } children |
| `TextField` | textfield | placeholder |  | An edit-text field with the inset frame; .state(.focused) draws the focus ring |
| `TimeBar` | hstack |  |  | QuickTime Player's time display: the elapsed time and the TimeSlider in the recessed LCD strip |
| `TimeSlider` | slider |  | kind: "time" | The movie's time slider: a thin groove with the playhead's triangle; value: 0…1 |
| `Toolbar` | toolbar |  |  | A window toolbar of BevelButtons (application-drawn, platinum) |
| `TrashIcon` | label | title | icon: "trash", kind: "trash", title: "Trash" | The Trash |
| `Window` | card | title | variant: "document" | A Platinum window: striped title bar, close box, zoom and collapse boxes. .inactive() greys the title bar |

<!-- end catalogue: macos9 -->

## cde — Solaris CDE

<!-- catalogue: cde — generate with `mockitdown elements cde --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `CalendarDay` | card | title |  | A day's square in CalendarMonth: its number in a small raised box, its appointments below; CalendarDay() an empty square, .selected() the day shown |
| `CalendarMonth` | grid |  | columns: 7, spacing: 0 | Calendar's month view: the seven day names (XmLabel) and a CalendarDay for each square |
| `DtComboBox` | select | label | variant: "combo" | CDE combo box |
| `DtIcon` | label | title |  | A File Manager / Application Manager icon: picture with its name below; .selected() |
| `DtIconButton` | button | label | variant: "icontop" | A button with its icon above the label (Style Manager) |
| `DtIconGrid` | hstack |  | alignment: "top", spacing: 14, wrap: true | Icon view of a folder |
| `DtSpinBox` | stepper | label |  | Spin box with up/down arrows |
| `DtTerm` | code | code | variant: "terminal" | dtterm terminal emulator; lines starting with "$ " are commands |
| `DtWindow` | card | title |  | A dtwm-framed window inside a Workspace (resize border, window-menu button, title, minimise and maximise), its frame in the active colour set; .variant(.inactive) for the others |
| `DtWindowIcon` | label | title |  | A minimised window: its icon in a raised square with the window's name below, down the workspace's left edge |
| `FrontPanel` | toolbar |  | variant: "frontpanel" | The CDE Front Panel: a handle at each end (the minimise button above the left one, the window menu above the right one), its controls with their subpanel arrows and the WorkspaceSwitch in the middle |
| `FrontPanelControl` | button | label | variant: "fpcontrol" | A Front Panel control (icon:) below its subpanel arrow; the label names it for readers |
| `FrontPanelIcon` | button | label | variant: "fpplain" | A Front Panel control without a subpanel (e.g. the clock) |
| `IconPath` | hstack |  | alignment: "top", spacing: 0 | The File Manager's iconic path: a folder icon for each folder from / down to the current one, joined by lines |
| `SolarisLogo` | icon | name | name: "solarisLogo", variant: "logo" | The Solaris logo of the default backdrop (the sun rising over its swoosh and the word SOLARIS), masked from SVG in the pack stylesheet |
| `StatusLine` | toolbar |  | variant: "status" | Sunken message/status line at the bottom of a main window |
| `SwitchControl` | button | label | variant: "switchctl" | Lock / Exit / busy-light controls beside the workspace buttons |
| `Workspace` | zstack |  | alignment: "topLeading" | The workspace filling the screen: the Solaris backdrop (the embossed Solaris logo tiled over the workspace colour); place windows and icons with .position(x:y:); an unpositioned FrontPanel stands centred along the bottom |
| `WorkspaceButton` | button | label | variant: "workspace" | A workspace button in the workspace buttons' colour set; .selected() presses in the current workspace |
| `WorkspaceSwitch` | grid |  | columns: 4, spacing: 3 | The workspace switch in the middle of the Front Panel, four columns: the lock, two workspace buttons and the busy light, then a Spacer, two more buttons and Exit |
| `XmArrowButton` | button | direction | variant: "arrow" | Arrow button |
| `XmCascadeButton` | button | label | variant: "cascade" | A menu-bar title; the first letter is the mnemonic; .selected() arms it |
| `XmComboBox` | select | label | variant: "combo" | Combo box: sunken text with an arrow button |
| `XmDialogShell` | dialog | title |  | A dialog window |
| `XmDrawingArea` | canvas |  |  | Free-form drawing area |
| `XmErrorDialog` | dialog | title | icon: "error", variant: "alert" | Error dialog |
| `XmForm` | vstack |  | alignment: "stretch", spacing: 8 | Form container |
| `XmFrame` | card | title | variant: "frame" | Etched-in frame with a title on its top edge |
| `XmInformationDialog` | dialog | title | icon: "information", variant: "alert" | Information dialog |
| `XmLabel` | text | content |  | Label |
| `XmList` | list |  |  | List; ListItem children, .selected() uses the select colour |
| `XmListItem` | listitem | title |  | An item of an XmList |
| `XmMainWindow` | vstack |  | alignment: "stretch", spacing: 0 | Main window: menu bar, work area, message line |
| `XmMenuBar` | toolbar |  | variant: "menubar" | Raised menu bar holding XmCascadeButtons / XmPulldownMenus |
| `XmMenuItem` | menuitem | label |  | A push-button gadget in a menu: shortcut:, checked:, .selected() (armed) |
| `XmMessageBox` | dialog | title | variant: "alert" | Message dialog: symbol on the left, message, separator, buttons |
| `XmNotebook` | tabs |  |  | Motif 2.1 notebook (tabs) |
| `XmOptionMenu` | select | label |  | Option menu: raised button with the small raised-bar indicator |
| `XmPanedWindow` | vstack |  | alignment: "stretch", spacing: 0 | Panes separated by sashes |
| `XmPopupMenu` | menu |  |  | A pop-up menu (no trigger) |
| `XmPulldownMenu` | menu | label | caret: false, variant: "cascade" | XmPulldownMenu("File", open: true) { MenuItem("Open...") … } |
| `XmPushButton` | button | label |  | Push button with a 2px bevel; .showAsDefault() adds the default ring |
| `XmQuestionDialog` | dialog | title | icon: "question", variant: "alert" | Question dialog |
| `XmRadioBox` | radiogroup | label |  | Radio box from items:/selection: (diamond indicators) |
| `XmRadioButton` | radio | label |  | One-of-many toggle: diamond indicator |
| `XmRowColumn` | vstack |  | alignment: "leading", spacing: 6 | Row/column container (use HStack for XmHORIZONTAL) |
| `XmScale` | slider | label | showValue: true | Scale: sunken trough, raised slider with a centre groove, value shown |
| `XmScrollBar` | slider | value | variant: "scrollbar" | Scroll bar with arrow buttons |
| `XmScrolledList` | list |  | variant: "scrolled" | List with a vertical scroll bar |
| `XmScrolledText` | textfield | label | kind: "multiline" | Multi-line text in a scrolled window |
| `XmScrolledWindow` | scroll |  |  | Scrolling region |
| `XmSeparator` | divider |  |  | Etched separator |
| `XmSpinBox` | stepper | label |  | Motif 2.1 spin box |
| `XmText` | textfield | label | kind: "multiline" | Multi-line text |
| `XmTextField` | textfield | label |  | Single-line text field (sunken, light text background) |
| `XmToggleButton` | checkbox | label |  | N-of-many toggle: square indicator, filled with the select colour when set |
| `XmWarningDialog` | dialog | title | icon: "warning", variant: "alert" | Warning dialog |

<!-- end catalogue: cde -->

## aqua — Mac OS X Aqua

<!-- catalogue: aqua — generate with `mockitdown elements aqua --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Alert` | dialog | title | icon: "app", variant: "alert" | An application-modal alert: application icon at the left, bold message, small informative text, buttons at the right with the pulsing default button |
| `AlertSheet` | dialog | title | icon: "app", variant: "sheet" | An alert presented as a sheet (NSBeginAlertSheet): icon, message and buttons sliding from the title bar |
| `AppMenu` | menu | label | caret: false | The application menu: the frontmost application's name in bold |
| `AppleMenu` | menu |  | caret: false, icon: "appleLogo" | The Apple menu at the far left of the menu bar, titled with the blue gel Apple logo (graphite in the dark appearance); open: true shows its items |
| `ApplicationIcon` | label | title | icon: "app", kind: "application" | An application icon: its own picture (icon:), else its name on a glossy tile in the colour given by color: |
| `BevelButton` | button | label | variant: "bevel" | A square bevel button (NSRegularSquareBezelStyle) for icons and image wells |
| `Bookmark` | button | label | variant: "bookmark" | An item of the bookmarks bar: Bookmark("News"); .variant(.folder) adds the small down arrow of a bookmarks folder |
| `BookmarksBar` | toolbar |  |  | Safari's bookmarks bar under the toolbar: the bookmarks book, then Bookmark items and folders |
| `Box` | card | title | variant: "box" | A group box: title above a sunken, slightly darker rounded box |
| `Browser` | hstack |  |  | The column browser (NSBrowser), as in the Finder's column view: BrowserColumn children |
| `BrowserCell` | listitem | title | chevron: true, icon: "folder" | A folder cell of a Browser column: icon, name and the black triangle at the right |
| `BrowserColumn` | list |  |  | One column of a Browser: BrowserCell (folders, with the triangle) and FileCell rows |
| `Button` | button | label | variant: "push" | A push button: the clear gel lozenge. .variant(.default) is the pulsing blue default button |
| `CheckBox` | checkbox | label |  | An Aqua check box: clear gel square, blue gel with the check mark when on; checked: true / .mixed |
| `ColorWell` | swatches |  |  | A row of colour wells / the Colors panel swatches |
| `ComboBox` | select | label | kind: "combo" | A combo box: a text field with a blue gel arrow button at the right |
| `ContextMenu` | menu |  |  | A contextual menu drawn open in place: ContextMenu { MenuItem(…) } |
| `DefaultButton` | button | label | variant: "default" | The default button: blue gel, slowly pulsing; Return activates it |
| `Desktop` | canvas |  |  | The Aqua desktop (the Jaguar blue wave). Put a MenuBar first (AppleMenu, AppMenu, the menus), then windows, icons and the Dock placed with .position(x:y:) |
| `DiskIcon` | label | title | icon: "archivebox", kind: "disk" | A hard disk icon |
| `Dock` | toolbar |  |  | The Dock: a translucent shelf of DockItem icons with a DockSeparator before the Trash |
| `DockItem` | button | label | iconOnly: true, variant: "dock" | An icon in the Dock: DockItem("Mail", icon: "mail") draws the pack's own picture; .running() adds the black triangle, .highlighted() shows the name above; an icon the pack does not draw is written on a glossy tile coloured by color: |
| `DockSeparator` | divider |  |  | The separator between applications and documents/Trash in the Dock |
| `DocumentIcon` | label | title | icon: "doc", kind: "document" | A document icon with the folded corner |
| `DocumentWindow` | card | title | variant: "document" | A document window (pinstriped, white content area) |
| `Drawer` | card | title | variant: "drawer" | A drawer sliding out of a window side (side: .trailing default, .leading); put it next to the Window in an HStack(spacing: 0) |
| `FileCell` | listitem | title | icon: "doc" | A file cell of a Browser column (no triangle) |
| `FinderIcon` | label | title | kind: "generic" | A Finder / desktop icon with its name below; icon: any icon name |
| `FolderIcon` | label | title | icon: "folder", kind: "folder" | A translucent blue Aqua folder; icon: draws another folder picture ("applications", "sharing") |
| `HelpButton` | button |  | label: "?", variant: "help" | The round help button with the question mark |
| `InfoBar` | labeled | label, value |  | The Finder window status text under the toolbar: InfoBar("6 items", "2.4 GB available") |
| `LevelIndicator` | progress | label |  | A capacity indicator (as in the Finder's disk info) |
| `ListItem` | listitem | title |  | A list row |
| `ListView` | list |  |  | A white list (single-column table) with blue selection |
| `Matrix` | radiogroup | label |  | NSMatrix of radio buttons (Interface Builder name) |
| `Menu` | menu | label |  | A menu; with no label it is a standalone (open) translucent menu |
| `MenuBar` | toolbar |  |  | The translucent menu bar: AppleMenu(), AppMenu("Finder"), MenuTitle("File") …, Spacer(), MenuExtra/Text(clock) |
| `MenuExtra` | label | title |  | A menu extra (status item) at the right of the menu bar: MenuExtra(icon: "speaker") or MenuExtra("Mon 9:41 AM") |
| `MenuItem` | menuitem | label |  | A menu item: shortcut: "⌘N", checked:, icon:, .disabled(), .highlighted() for the blue gel item under the pointer |
| `MenuTitle` | menu | label | caret: false | A menu bar title; MenuTitle("File", open: true) { MenuItem(…) } pulls its menu down |
| `MetalWindow` | card | title | variant: "metal" | A brushed-metal (textured) window, as in the media and camera applications |
| `OutlineItem` | treeitem | title |  | A row of an OutlineView |
| `OutlineView` | tree |  |  | An outline view with disclosure triangles |
| `Panel` | card | title | variant: "utility" | A utility panel (Fonts, Colors, Inspector): small title bar and small gel buttons |
| `PopUpButton` | select | label |  | A pop-up button: clear gel lozenge with the blue cap holding the double arrows; items:, selection:, open: |
| `PreferenceIcon` | label | title | kind: "pref" | A System Preferences pane icon: its own picture (icon:) with its name below, else the name on a glossy tile (color:) |
| `ProgressBar` | progress | label |  | Alias of ProgressIndicator |
| `ProgressIndicator` | progress | label |  | The Aqua progress bar: blue gel with moving barber stripes; no value: the indeterminate blue-and-white pole |
| `PullDownButton` | menu | label | variant: "pulldown" | A pull-down button: a gel lozenge with a single down arrow; open: true shows its menu |
| `PushButton` | button | label | variant: "push" | A push button (NSRoundedBezelStyle) |
| `RadioButton` | radio | label |  | An Aqua radio button: clear gel bead, blue with a dark dot when selected |
| `RadioGroup` | radiogroup | label |  | A radio matrix: RadioGroup("Show:", items: [...], selection:) |
| `RoundButton` | button | icon | variant: "round" | A round gel button (NSCircularBezelStyle); on a MetalWindow the transport buttons of a media player |
| `ScrollView` | scroll |  | variant: "vertical" | A scroll view with Aqua scroll bars: blue gel thumb, both arrows together at the bottom |
| `SearchField` | textfield | placeholder | kind: "search" | A search field: a rounded text field (Jaguar had no search-field control, so no magnifier; R-PACK-031.C5) |
| `SecureTextField` | textfield | placeholder | kind: "password" | A secure text field (bullets) |
| `SegmentedControl` | segmented | items |  | A segmented control (items:, selection:, label:); Jaguar had none, so it is drawn as a row of Aqua radio buttons (R-PACK-031.C5), except in a toolbar, where it keeps the Finder's gel View segments |
| `Separator` | divider |  |  | A separator line (NSBox separator) |
| `Sheet` | dialog | title | variant: "sheet" | A document-modal sheet sliding down from the title bar of the window drawn by the window chrome; buttons: [...], primary: |
| `Slider` | slider | label |  | An Aqua slider: thin gel track and the blue gel knob (pointed when ticks: is set) |
| `SourceItem` | listitem | title |  | A row of the Source list: SourceItem("Radio", icon: "radio"); .selected() for the chosen source |
| `SourceList` | list |  |  | iTunes's Source list: SourceItem rows, each with its icon, on white with the blue selection |
| `Spinner` | progress |  | kind: "circular" | The spinning (asynchronous) progress indicator with twelve grey spokes |
| `StatusDisplay` | card | title | variant: "lcd" | The LCD-style status display of a brushed-metal media application: title, subtitle and a progress |
| `Stepper` | stepper | label |  | The little arrows (NSStepper) beside a number field |
| `StickyNote` | stickynote | text |  | A Stickies note |
| `SystemMenu` | menu |  | caret: false, icon: "appleLogo" | Alias of AppleMenu: the Apple menu titled with the blue gel Apple logo |
| `TabView` | tabs | items | placement: "top" | An Aqua tab view: gel tab segments centred on the top edge of a sunken box; TabViewItem("General") { … } children |
| `TabViewItem` | tab | label |  | One tab of a TabView |
| `TableView` | table |  |  | A table view: gel column headers (the sorted one in blue), alternating blue-white rows when variant: .alternating; columns:, rows:, sortColumn:, selectedRows: |
| `Terminal` | code |  | variant: "terminal" | A Terminal window (black on white, Monaco) |
| `TextField` | textfield | placeholder |  | A text field with the inset frame; .state(.focused) draws the blue focus ring |
| `TextView` | textfield | placeholder | kind: "multiline" | A multi-line text view in an inset frame |
| `ToolTip` | tooltip | text |  | A help tag: pale yellow tooltip |
| `Toolbar` | toolbar |  |  | A window toolbar (NSToolbar): ToolbarButton items with large icons and labels below; the white toolbar toggle lozenge is drawn at the top right |
| `ToolbarButton` | button | label | variant: "toolbar" | A toolbar item: ToolbarButton("Home", icon: "house") |
| `UtilityWindow` | card | title | variant: "utility" | A utility window (NSPanel with the utility style) |
| `Window` | card | title | variant: "document" | An Aqua window: pinstriped body, title bar with the red/yellow/green gel buttons. .inactive() greys the buttons and title |

<!-- end catalogue: aqua -->

## winxp — Windows XP (Luna)

<!-- catalogue: winxp — generate with `mockitdown elements winxp --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AddressBar` | select | value | label: "Address", systemImage: "folder" | Address combo with its label: AddressBar("C:\\Documents and Settings") |
| `AllProgramsButton` | button | label | label: "All Programs" | All Programs ▸ with the green arrow |
| `BackButton` | button | label | label: "Back", systemImage: "arrow.left", variant: "toolbar" | Green round Back arrow |
| `Balloon` | tooltip | text | placement: "top" | Notification balloon pointing at its child: Balloon("Updates are ready", message: "…") { TrayIcon("shield") } |
| `BrandGlyph` | icon | name | name: "windowsLogo" | The Windows flag (ADR-16.D1) of the Welcome screen and About boxes, masked from SVG in the pack stylesheet |
| `CascadeMenu` | menu |  |  | A menu cascading from the Start menu (All Programs) or a menu: CascadeMenu { MenuItem("Windows Update", systemImage: "windows.update") } |
| `CategoryLink` | link | label |  | Control Panel category: CategoryLink("Appearance and Themes", systemImage: "photo") — 32 px icon and blue text |
| `CheckBox` | checkbox | label |  | 13 px box with the green check: CheckBox("Show hidden files", checked: true) |
| `Clock` | text | content | content: "10:42 AM" | Taskbar clock |
| `ColorBox` | swatches |  | variant: "paint" | Paint's colour box: the foreground and background colours, then 28 colours in two rows (colors:, selection:) |
| `ComboBox` | select | label |  | Drop-down combo with the blue arrow button: ComboBox("Size", items:, selection:) |
| `ContextMenu` | menu | label |  | Pop-up menu (white with the #316ac5 highlight) |
| `DateTimePicker` | datepicker | label |  | Date picker field with the drop-down arrow |
| `DefaultButton` | button | label | variant: "default" | The dialog's default (Enter) button |
| `Desktop` | canvas |  |  | The desktop with a sky-and-hill wallpaper; place windows and icons with .position(x:y:) |
| `DesktopIcon` | label | title |  | DesktopIcon("My Computer", systemImage: "computer") — 32 px icon over a white shadowed label; .selected() |
| `DialogBody` | vstack |  |  | Root of a dialog screen: the frame's title bar keeps only Close (and ? with .variant(.help)). |
| `DropDownList` | select | label |  | Drop-down list (not editable) |
| `FileIcon` | label | title |  | FileIcon("Budget.xls", systemImage: "doc") · .variant(.tiles) puts the name beside a 32 px icon |
| `FolderBar` | text | content |  | Outlook Express's blue bar naming the folder shown: FolderBar("Inbox") |
| `ForwardButton` | button | label | systemImage: "arrow.right", variant: "toolbar" | Green round Forward arrow |
| `Frame` | card | title |  | Group box: thin rounded frame with a blue caption (also GroupBox) |
| `GoButton` | button | label | label: "Go", systemImage: "go", variant: "toolbar" | The green Go arrow beside the address bar |
| `GroupHeader` | text | content |  | A group heading of Explorer's icon views, bold with the blue rule fading to the right: GroupHeader("Hard Disk Drives") |
| `IconView` | grid |  |  | Icons / Tiles view: a grid of FileIcon |
| `ListBox` | list |  |  | Single-selection list box with a sunken border |
| `ListView` | table |  |  | Details view: columns:, rows:, sortColumn:, selectedRows: |
| `LogOffButton` | button | label | label: "Log Off", systemImage: "key" | Start menu footer: Log Off |
| `MediaPlayer` | card | title |  | Windows Media Player 8's default skin: the blue rounded frame, the task list at the left, the transport along the bottom. MediaPlayer("Windows Media Player") { HStack { PlayerTaskList {…} NowPlaying {…} Playlist(…) {…} } PlayerStatus {…} TransportBar {…} } |
| `MenuBar` | toolbar |  |  | A classic menu bar: MenuBarItem("File")… |
| `MenuBarItem` | button | label | variant: "plain" | A menu bar title; .selected() when its menu is open |
| `MessageBox` | dialog | title |  | Modal message box: MessageBox("Disk Cleanup", message: "…", systemImage: "exclamationmark.triangle", severity: .warning, buttons: ["OK"]) |
| `MonthCalendar` | calendar |  |  | Month calendar with the blue title band |
| `MultilineTextBox` | textfield | text | kind: "multiline" | Multi-line edit control |
| `NotificationArea` | hstack |  |  | The light-blue tray at the right of the taskbar: TrayIcon… Clock |
| `NowPlaying` | vstack |  |  | The black Now Playing pane: the artist, then the title in large type, the visualisation below |
| `OptionButton` | radio | label |  | Radio button with the green dot (also RadioButton) |
| `PaintTool` | button | label | iconOnly: true, variant: "painttool" | A Paint tool, 25 × 25: systemImage: one of freeSelect, select, eraser, fill, pick, magnifier, pencil, brush, airbrush, text, line, curve, rectangle, polygon, ellipse, roundRect; .selected() is pressed |
| `PaintToolBox` | grid |  | columns: 2, spacing: 0, variant: "painttools" | Paint's tool box: sixteen PaintTools in two columns above the options box |
| `PaneHeader` | text | content |  | The caption over a pane, with its close box: PaneHeader("Folders") |
| `PasswordBox` | textfield | placeholder | kind: "password" | Password edit (black dots) |
| `PlayerStatus` | hstack |  |  | The status line under Now Playing in green: PlayerStatus { Text("Playing") Spacer() Text("01:24") } |
| `PlayerTask` | button | label |  | A task of the player's list, white bold text; .selected() underlined in orange |
| `PlayerTaskList` | vstack |  |  | The player's task list down its left side (Now Playing … Skin Chooser), the Windows flag at its foot |
| `Playlist` | list | title |  | The playlist pane at the right of Now Playing: Playlist("Sample Playlist") { PlaylistItem(…) } |
| `PlaylistItem` | listitem | title |  | A song of the playlist; .selected() is the one playing, in red |
| `PreviewPane` | vstack |  |  | Outlook Express's preview: the header block (PropertyRow From:, To:, Subject:) over the message text |
| `ProgressBar` | progress | label |  | Green block progress: ProgressBar(value: 0.6) |
| `PropertyRow` | labeled | label, value |  | A label: value line in a property sheet |
| `PushButton` | button | label |  | 75×23 rounded button; .variant(.default) draws the blue default-button glow, .state(.hover) the orange one |
| `QuickLaunch` | hstack |  |  | Quick Launch toolbar: small IconButtons beside Start |
| `RadioButtonList` | radiogroup | label |  | RadioButtonList("View", items: […], selection:) |
| `StartButton` | button | label | label: "start", systemImage: "start" | The green start button with the Windows flag (ADR-16.D1); .selected() while the Start menu is open |
| `StartMenu` | card | title |  | Two-column Start menu: StartMenu("Alex", avatar: "Alex") { StartMenuPrograms{…} StartMenuPlaces{…} } actions: { LogOffButton() TurnOffButton() } |
| `StartMenuItem` | listitem | title |  | StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet") — submenu: true draws the ▸ of My Recent Documents |
| `StartMenuPlaces` | vstack |  |  | The light-blue right column (My Documents, Control Panel, Help, Search, Run…) |
| `StartMenuPrograms` | vstack |  |  | The white left column of the Start menu (pinned and frequent programs) |
| `StatusBar` | hstack |  |  | Window status bar of sunken StatusBarPanels |
| `StatusBarPanel` | text | content |  | One status bar field |
| `SysLink` | link | label |  | Hyperlink text control |
| `SystemTray` | hstack |  |  | Alias of NotificationArea |
| `TabControl` | tabs |  | placement: "top" | Property-sheet tabs with the orange hot-track line on the selected tab |
| `TabPage` | tab | label |  | TabPage("General") { … } |
| `TaskLink` | link | label |  | TaskLink("Rename this file", systemImage: "pencil") |
| `TaskPane` | vstack |  |  | Explorer's blue common-tasks pane holding TaskPaneSections |
| `TaskPaneSection` | accordion | title | expanded: true | Collapsible task box: TaskPaneSection("File and Folder Tasks") { TaskLink(…) } · .variant(.special) for the dark-blue header |
| `Taskbar` | hstack |  |  | The blue taskbar: StartButton, QuickLaunch, TaskbarButton…, Spacer, NotificationArea |
| `TaskbarButton` | button | label | systemImage: "app" | A window's taskbar button; .selected() for the active window |
| `TextBox` | textfield | placeholder |  | Edit control with the #7f9db9 border |
| `Throbber` | icon | name | name: "windowsLogo", variant: "throbber" | The Windows flag on white at the right end of Explorer's and Outlook Express's menu bar: MenuBar { … Spacer() Throbber() } |
| `ToolBar` | toolbar |  |  | Explorer's Standard Buttons toolbar (flat buttons, raised on hover) |
| `ToolBarButton` | button | label | variant: "toolbar" | ToolBarButton("Search", systemImage: "search") |
| `ToolTip` | tooltip | text |  | Pale yellow tooltip |
| `TrackBar` | slider |  |  | Slider with the pointed thumb: TrackBar(value: 30, in: 0...100, ticks: 10) |
| `TransportBar` | hstack |  |  | The player's controls: round TransportButtons, the seek and volume sliders |
| `TransportButton` | button | label | iconOnly: true, variant: "transport" | A round blue player button: TransportButton(systemImage: "play") · .variant(.large) for Play |
| `TrayIcon` | icon | name |  | A 16 px notification icon |
| `TreeView` | tree |  |  | Folders tree with dotted lines and +/− boxes |
| `TreeViewItem` | treeitem | label |  | TreeViewItem("My Documents", systemImage: "folder") |
| `TurnOffButton` | button | label | label: "Turn Off Computer", systemImage: "power" | Start menu / Welcome screen: the red power button |
| `UpButton` | button | label | systemImage: "up", variant: "toolbar" | Up one level |
| `UpDown` | stepper | label |  | Spin box: UpDown("Copies", value: 2) |
| `UserTile` | listitem | title |  | A user picture and name on the Welcome screen: UserTile("Alex", subtitle: "Type your password", image: …) |
| `WelcomeBand` | hstack |  |  | Dark blue band at the top or bottom of the Welcome screen |
| `WelcomeScreen` | vstack |  |  | The blue Welcome (log-on) screen: header band, centre, footer band |
| `Window` | card | title |  | A Luna window drawn inside a Desktop: blue title bar with min/max/close. Window("My Computer", systemImage: "computer") { … } · .variant(.inactive / .dialog / .tool) |
| `WindowsLogo` | icon | name | name: "windowsLogo", variant: "logo" | The Windows XP flag (ADR-16.D1): four waving panes in red, green, blue and yellow, masked from SVG in the pack stylesheet |
| `Wizard` | card | title |  | Wizard page: white header band (title, subtitle:, systemImage:), body, and actions: { < Back · Next > · Cancel } |
| `Workspace` | zstack |  | alignment: "topLeading", variant: "paint" | Paint's grey workspace around the picture: Workspace { Canvas { … }.frame(width:height:) } |

<!-- end catalogue: winxp -->

## vista — Windows Vista (Aero)

<!-- catalogue: vista — generate with `mockitdown elements vista --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AllProgramsButton` | button | label | label: "All Programs" | All Programs with the arrow |
| `BackButton` | button | label | iconOnly: true, systemImage: "arrow.left" | Round glossy blue Back button |
| `Balloon` | tooltip | text | placement: "top" | Notification balloon pointing at its child: Balloon("Title", message: "…") { TrayIcon("shield") } |
| `BrandGlyph` | icon | name | name: "windowsLogo" | The Windows flag (ADR-16.D1) of the Welcome Center and About boxes, masked from SVG in the pack stylesheet |
| `BreadcrumbBar` | breadcrumb | items |  | Address bar as breadcrumbs: BreadcrumbBar(["Alex", "Documents", "Projects"]) |
| `CategoryLink` | link | label |  | Control Panel category with a 32 px icon |
| `CheckBox` | checkbox | label |  | Check box |
| `Clock` | text | content | content: "10:42 AM" | Taskbar clock |
| `ClockGadget` | text | content |  | Analog clock gadget (hands at 10:10); the text is the caption under the face, empty for none |
| `ComboBox` | select | label |  | Combo box |
| `CommandBar` | toolbar |  |  | Explorer's dark blue command bar: CommandButton("Organize", dropdown: true)… |
| `CommandButton` | button | label | variant: "command" | A command bar button (white text, glass on hover) |
| `CommandLink` | listitem | title | systemImage: "command.arrow" | Task dialog command link: green arrow, title and subtitle: |
| `ConsentBanner` | alert | title |  | UAC banner: coloured band with a shield: ConsentBanner("A program needs your permission", severity: .warning) |
| `ContextMenu` | menu | label |  | Pop-up menu with the icon gutter |
| `DateTimePicker` | datepicker | label |  | Date picker field |
| `DefaultButton` | button | label | variant: "default" | The default (Enter) button |
| `Desktop` | canvas |  |  | The desktop with the aurora wallpaper drawn in the stylesheet; place windows, icons and the Sidebar with .position(x:y:) |
| `DesktopIcon` | label | title |  | DesktopIcon("Computer", systemImage: "computer") — 48 px icon, white label; .selected() |
| `DetailsPane` | card | title |  | The gradient Details pane at the foot of Explorer: DetailsPane("Report.docx", subtitle:, systemImage:) { PropertyRow(…) } |
| `DialogBody` | vstack |  |  | Root of a dialog screen: the frame keeps only Close (and ? with .variant(.help)) |
| `DialogFooter` | hstack |  |  | The grey footer band of a dialog (buttons, a 'Details' expander) — last child of DialogBody |
| `DriveTile` | listitem | title |  | A drive in Computer: its icon, name, the capacity bar and the free space: DriveTile("Local Disk (C:)", subtitle: "14.2 GB free of 30.0 GB", systemImage: "drive") { ProgressBar(value: 0.53) } |
| `DropDownList` | select | label | variant: "dropdown" | Drop-down list drawn as a glossy button |
| `ExpandoButton` | button | label | systemImage: "chevron.down", variant: "expando" | Task dialog's 'See details' expander: round arrow button and its label |
| `FavoriteLink` | navitem | label |  | FavoriteLink("Documents", systemImage: "folder") |
| `FeedGadget` | text | content | content: "View headlines" | The Feed Headlines gadget: the dark panel with the feed symbol |
| `FileIcon` | label | title |  | FileIcon("Report.docx", systemImage: "doc") · .variant(.tiles) |
| `ForwardButton` | button | label | iconOnly: true, systemImage: "arrow.right" | Round glossy blue Forward button |
| `Frame` | card | title |  | Group box (also GroupBox) |
| `GadgetSidebar` | vstack |  |  | The translucent Sidebar along the right edge: ClockGadget, SlideShowGadget, FeedGadget… |
| `GroupHeader` | text | content |  | A group heading of Explorer's views, blue with the rule after it: GroupHeader("Hard Disk Drives (1)") |
| `IconView` | grid |  |  | Icons view: a grid of FileIcon |
| `InfoBar` | alert | title |  | The yellow information bar |
| `ListBox` | list |  |  | List box |
| `ListView` | table |  |  | Details view: columns:, TableRow children or rows:, sortColumn:, selectedRows: |
| `LockButton` | button | label | iconOnly: true, systemImage: "lock" | Amber lock button |
| `MainInstruction` | text | content |  | The big blue (#003399) main instruction of a task dialog or Aero wizard |
| `MediaPlayer` | card | title |  | Windows Media Player 11: the black glass frame, the tabs, the library and the transport along the bottom. MediaPlayer("Windows Media Player") { PlayerTabs {…} … TransportBar {…} } |
| `MenuBar` | toolbar |  |  | A classic menu bar |
| `MenuBarItem` | button | label | variant: "plain" | A menu bar title; .selected() when open |
| `MonthCalendar` | calendar |  |  | Month calendar |
| `MultilineTextBox` | textfield | text | kind: "multiline" | Multi-line edit |
| `NavigationBar` | hstack |  |  | The glass strip with Back/Forward, the breadcrumb and the search box |
| `NavigationPane` | sidebar | title |  | Explorer's left pane: NavigationPane("Favorite Links") { FavoriteLink(…) } |
| `NotesGadget` | stickynote | text |  | Notes gadget |
| `NotificationArea` | hstack |  |  | Tray at the right of the taskbar: TrayIcon… Clock |
| `OptionButton` | radio | label |  | Radio button (also RadioButton) |
| `PasswordBox` | textfield | placeholder | kind: "password" | Password edit |
| `PlayerTab` | button | label |  | A tab of the player, its arrow below; .selected() lit |
| `PlayerTabs` | hstack |  |  | The player's tabs along its top: PlayerTab("Now Playing") … PlayerTab("Media Guide") |
| `Playlist` | list | title |  | The player's List pane: Playlist("Unsaved List") { PlaylistItem(…) } |
| `PlaylistItem` | listitem | title |  | A song of the list; .selected() is the one playing |
| `PowerButton` | button | label | iconOnly: true, systemImage: "power" | Red power (sleep) button |
| `PowerMenuButton` | button | label | iconOnly: true, systemImage: "chevron.right" | The arrow opening the shut-down menu |
| `PreviewPane` | vstack |  |  | Windows Mail's preview: the header band (PropertyRow From:, To:, Subject:) over the message |
| `ProgressBar` | progress | label |  | Green glossy progress bar; .variant(.paused) yellow, .variant(.error) red |
| `PropertyRow` | labeled | label, value |  | A label: value property line |
| `PushButton` | button | label |  | Glossy push button; .state(.hover) light-blue, .variant(.default) blue border |
| `QuickLaunch` | hstack |  |  | Quick Launch toolbar |
| `RadioButtonList` | radiogroup | label |  | RadioButtonList("View", items: […], selection:) |
| `RefreshButton` | button | label | iconOnly: true, label: "Refresh", systemImage: "refresh" | The refresh button at the right end of the address bar |
| `SearchBox` | textfield | placeholder | kind: "search", placeholder: "Search" | Explorer search box (italic prompt, magnifier at the right) |
| `SeekBar` | slider |  |  | The player's thin seek bar above the transport: SeekBar(value: 40, in: 0...100) |
| `SlideShowGadget` | vstack |  |  | The Slide Show gadget: a framed Thumbnail on the Sidebar |
| `StartButton` | button | label | systemImage: "start" | Alias of StartOrb |
| `StartMenu` | card | title |  | Glass Start menu: StartMenu("Nathan", systemImage: "user.picture") { StartMenuPrograms{…} StartMenuPlaces{…} } — the user's picture framed above its top edge |
| `StartMenuItem` | listitem | title |  | StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet") — submenu: true draws the ▸ of Recent Items |
| `StartMenuPlaces` | vstack |  |  | The glass right pane (user folders, Control Panel, power buttons) |
| `StartMenuPrograms` | vstack |  |  | The white left pane (programs, All Programs, Start Search) |
| `StartOrb` | button | label | systemImage: "start" | The round glass Start orb with the Windows flag (ADR-16.D1); .selected() while the Start menu is open |
| `StartSearch` | textfield | placeholder | kind: "search", placeholder: "Start Search" | The search box at the foot of the Start menu |
| `StatusBar` | hstack |  |  | Status bar |
| `StatusBarPanel` | text | content |  | One status bar field |
| `SysLink` | link | label |  | Hyperlink text |
| `TabControl` | tabs |  | placement: "top" | Property-sheet tabs |
| `TabPage` | tab | label |  | TabPage("General") { … } |
| `TaskDialog` | dialog | title |  | Task dialog: white content (MainInstruction, text, CommandLinks) over a grey footer of buttons: TaskDialog("Caption", systemImage:) { … } actions: { … } |
| `Taskbar` | hstack |  |  | The black glass taskbar: StartOrb, QuickLaunch, TaskbarButton…, NotificationArea |
| `TaskbarButton` | button | label |  | A window's glass taskbar button; .selected() for the active window |
| `TextBox` | textfield | placeholder |  | Edit control |
| `Thumbnail` | label | title | variant: "sea" | A picture's thumbnail, drawn in the stylesheet (never a photograph), its name below: Thumbnail("Harbor at dawn").variant(.sea / .hills / .autumn / .flower / .desert / .winter) |
| `ToolBar` | toolbar |  |  | Windows Mail's light toolbar: ToolBarButton("Reply", systemImage: "reply")… |
| `ToolBarButton` | button | label | variant: "toolbar" | A toolbar button: icon then label, glass on hover |
| `ToolTip` | tooltip | text |  | Gradient tooltip |
| `TrackBar` | slider |  |  | Slider: TrackBar(value: 30, in: 0...100, ticks: 10) |
| `TransportBar` | hstack |  |  | The player's black glass controls: round TransportButtons and the volume |
| `TransportButton` | button | label | iconOnly: true, variant: "transport" | A round player button: TransportButton(systemImage: "next") · .variant(.large) the blue Play orb |
| `TrayIcon` | icon | name |  | A 16 px notification icon |
| `TreeView` | tree |  |  | Tree with the Vista hollow/filled triangles |
| `TreeViewItem` | treeitem | label |  | TreeViewItem("Documents", systemImage: "folder") |
| `UpDown` | stepper | label |  | Spin box |
| `WeatherGadget` | stat | label, value |  | Weather gadget: WeatherGadget("Harbor City", "21°", change: "H 24° L 15°", systemImage: "sun") |
| `Window` | card | title |  | An Aero glass window drawn inside a Desktop: Window("Pictures", systemImage: "photo") { … } · .variant(.inactive / .dialog / .tool) |
| `WindowsLogo` | icon | name | name: "windowsLogo", variant: "logo" | The Windows flag (ADR-16.D1): four waving panes in red, green, blue and yellow, masked from SVG in the pack stylesheet |
| `Wizard` | card | title |  | Aero wizard page: main instruction header, white body, grey footer actions: { Next · Cancel } |

<!-- end catalogue: vista -->

## amiga — Amiga Workbench

<!-- catalogue: amiga — generate with `mockitdown elements amiga --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `BoolGadget` | button | label |  | A boolean gadget: a bordered button |
| `CheckMarkItem` | menuitem | label, shortcut | checked: true | A menu item with its check mark at the left (checked: false hides it) |
| `Clock` | card | title | title: "Clock", variant: "clock" | The Clock tool: a small window with an analogue face (hands at ten past ten) |
| `DiskIcon` | label | title | icon: "disk", kind: "disk" | A 3.5-inch disk icon (a volume) |
| `DrawerIcon` | label | title | icon: "drawer", kind: "drawer" | A drawer icon (a directory) |
| `GuruMeditation` | dialog | message | inline: true, message: "Guru Meditation #00000004.0000AAC0", title: "Software Failure.  Press left mouse button to continue.", variant: "guru" | The Kickstart alert: red text on black inside a red border, "Software Failure.  Press left mouse button to continue." over "Guru Meditation #…" (message:) |
| `Menu` | menu | label | caret: false | A menu title of the MenuStrip; Menu("Workbench", open: true) { MenuItem(…) } shows its items, blue on white, the open title complemented |
| `MenuItem` | menuitem | label, shortcut |  | A menu item: MenuItem("Open", shortcut: "O") shows the Amiga key before the letter; .highlighted() complements it (orange on black); .disabled() ghosts it |
| `MenuStrip` | toolbar |  |  | The menu strip that replaces the screen title bar while the right mouse button is held: Menu titles, one of them open: true |
| `Preferences` | card | title | title: "Preferences", variant: "tool" | The Preferences tool: the colour sliders (PropGadget for red, green and blue) beside the four pens, and BoolGadget buttons |
| `ProjectIcon` | label | title | icon: "project", kind: "project" | A project icon (a document) |
| `PropGadget` | slider | label |  | A proportional gadget: a knob in a blue well (value: 0…1); also the scroll gadgets of a window |
| `RamDiskIcon` | label | title | icon: "ramdisk", kind: "ramdisk", title: "RAM DISK" | The RAM disk icon (RAM:) |
| `Requester` | dialog | message | buttons: ["Retry", "Cancel"], inline: true, primary: "Retry", title: "System Request", variant: "requester" | A system requester drawn in place: a window titled "System Request" with its text over the blue background and Retry and Cancel (buttons:) as BoolGadgets at the bottom corners |
| `ScreenTitleBar` | toolbar | title | title: "Workbench release." | The screen title bar across the top: white, the title and free memory (a Text child) in blue at the left, the screen depth gadgets at the right |
| `Separator` | divider |  |  | A dividing line |
| `Shell` | card | title | title: "AmigaShell", variant: "shell" | The AmigaShell (CLI) window: Text lines in Topaz, white on blue, the prompt "1.SYS:>" and an orange block cursor at the end of the last line |
| `StringGadget` | textfield | text |  | A string gadget: a framed text field with the orange cursor |
| `ToolIcon` | label | title | icon: "tool", kind: "tool" | A tool icon (a program): ToolIcon("Clock", icon: "clock") draws the tool's own icon (clock, notepad, calculator, shell, prefs, printer), else a generic program |
| `TrashcanIcon` | label | title | icon: "trashcan", kind: "trashcan", title: "Trashcan" | The Trashcan drawer of a disk |
| `Window` | card | title | variant: "workbench" | An Intuition window: white frame, title bar with the close gadget at the left and the two depth gadgets at the right, sizing gadget at the bottom right. .workbench and .drawer windows have proportional scroll gadgets on the right and bottom borders, .tool windows none; .inactive() leaves the title bar unfilled |
| `WorkbenchScreen` | canvas |  |  | The Workbench screen: the blue background under the ScreenTitleBar (or a MenuStrip while the right mouse button is held). Disk and RAM disk icons left unpositioned line up down the right edge; place windows and other icons with .position(x:y:) |

<!-- end catalogue: amiga -->

## appkit-classic — AppKit (macOS 14)

<!-- catalogue: appkit-classic — generate with `mockitdown elements appkit-classic --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AppMenu` | menu | label | caret: false | The menu named after the frontmost application, in bold |
| `AppleLogo` | icon | name | name: "apple.logo", variant: "logo" | The Apple logo, the pack's glyph appleLogo in the text colour; also Image(systemName: "apple.logo") |
| `AppleMenu` | menu |  | caret: false, icon: "apple.logo" | The Apple menu at the far left of the menu bar, titled with the Apple logo; open: true shows its items |
| `Desktop` | canvas |  |  | The macOS 14 desktop over its picture (rolling hills drawn in the stylesheet, never Apple's picture): MenuBar first, then windows, icons and the Dock placed with .position(x:y:) |
| `DesktopIcon` | label | title |  | A disk, folder or file on the desktop, its name below |
| `Dock` | hstack |  |  | The Dock: DockItem…, a DockSeparator, then folders and the Trash |
| `DockItem` | button | label | variant: "dock" | An icon in the Dock; .running() adds the dot under it |
| `DockSeparator` | divider |  |  | The line between the applications and the folders in the Dock |
| `FileIcon` | label | title |  | A file or folder in a Finder window's icon view, its icon over its name; .selected() |
| `MenuBar` | hstack |  |  | The menu bar inside a Desktop: AppleMenu(), AppMenu("Finder"), MenuBarMenu("File")…, Spacer(), MenuBarExtra("wifi")…, MenuBarClock("Mon Nov 23  9:41 AM") |
| `MenuBarClock` | text | content |  | The date and time at the right end of the menu bar |
| `MenuBarExtra` | icon | name |  | A status item at the right of the menu bar: MenuBarExtra("wifi") |
| `MenuBarMenu` | menu | label | caret: false | A menu of the menu bar; open: true shows its items |
| `NSAlert` | dialog | title | icon: "appkit.app", variant: "alert" | An alert: narrow and centred, the application's icon above the bold message, the informative text, and the buttons full width |
| `NSBox` | card | title | variant: "box" | A box: its title above a rounded, faintly filled box |
| `NSBrowser` | hstack |  |  | A column browser (the Finder's column view): NSBrowserColumn children |
| `NSBrowserCell` | listitem | title | chevron: true, icon: "folder" | A folder of an NSBrowser column: its icon, its name and the chevron |
| `NSBrowserColumn` | list |  | variant: "plain" | One column of an NSBrowser |
| `NSButton` | button | label | variant: "push" | A button: .variant(.push) (default), .default (the accent default button), .help (round ?), .disclosure (the square chevron button), .gradient (the small square +/- of a list's foot), .bevel (a large rounded square), .inline, .recessed; .inactive() as in a window that is not key |
| `NSColorWell` | color | color |  | A colour well: the colour in a rounded well with the arrow for the colour panel |
| `NSComboBox` | select | label | kind: "combo" | A combo box: a text field with the arrow button at the right |
| `NSDatePicker` | datepicker | label | variant: "field" | A date picker: the date in a text field with a stepper |
| `NSImageView` | image | name |  | An image view |
| `NSInspector` | card | title | variant: "inspector" | An inspector: a trailing column on the window background, separated by a hairline |
| `NSLevelIndicator` | progress | value | variant: "level" | A level indicator: discrete segments, green, yellow at the warning level and red at the critical one (value 0 to 1) |
| `NSMenu` | menu | label |  | A menu: the rounded translucent panel, the highlighted item in the accent colour |
| `NSMenuItem` | menuitem | label |  | An item of an NSMenu: its title, a shortcut:, a checkmark with checked:, a submenu |
| `NSOutlineItem` | treeitem | label |  | A row of an NSOutlineView; rows nested in it are its children |
| `NSOutlineView` | tree |  |  | An outline view: rows with disclosure triangles, the levels indented |
| `NSPanel` | card | title | variant: "panel" | A utility panel: a small title bar with small traffic lights |
| `NSPathControl` | breadcrumb | items |  | A path control: each folder's icon and name, separated by chevrons |
| `NSPopUpButton` | select | label | variant: "menu" | A pop-up button: the chosen item and the double arrows in a blue cap at the right |
| `NSPopover` | dialog | title | variant: "popover" | A popover: a rounded panel with its arrow pointing at its anchor |
| `NSProgressIndicator` | progress | label |  | A progress indicator: a thin bar in the accent colour; .variant(.spinning) is the spinning gear |
| `NSPullDownButton` | menu | label | variant: "pulldown" | A pull-down button: a title and a single chevron; open: true shows its menu |
| `NSRuleEditor` | vstack |  |  | A rule editor (as in a smart folder): rows of pop-up buttons and fields with − and + buttons at the right of each row |
| `NSScroller` | progress | value | variant: "horizontal" | An overlay scroller: the rounded knob (value: its length) on a thin track; .variant(.vertical) stands it up |
| `NSSearchField` | textfield | placeholder | kind: "search" | A search field: rounded, the magnifying glass first |
| `NSSecureTextField` | textfield | placeholder | kind: "password" | A secure text field: dots for the text |
| `NSSegmentedControl` | segmented | items |  | A segmented control: the selected segment raised in white on a grey track; in a toolbar the segments are plain icons |
| `NSSheet` | dialog | title | variant: "sheet" | A sheet: hangs from below the window's title bar over the dimmed window, with rounded corners |
| `NSSlider` | slider | label |  | A slider: a thin track, the accent fill and a round white knob; ticks: draws tick marks (the knob pointed); .variant(.circular) is the round knob |
| `NSSourceList` | list |  | variant: "sidebar" | A source list (the sidebar): grey section titles over rows with icons tinted in the accent colour and a rounded selection |
| `NSSplitView` | hstack |  |  | Panes side by side, divided by hairlines (thin dividers) |
| `NSStatusItem` | icon | name |  | A status item at the right of the menu bar |
| `NSStepper` | stepper | label |  | A stepper: the small up and down arrows beside a value |
| `NSSwitch` | toggle | label | variant: "switch" | A switch: the accent colour when on |
| `NSTabView` | tabs |  | placement: "top" | A tab view: the tabs as a segmented row centred on the top edge of a box |
| `NSTabViewItem` | tab | label |  | One tab of an NSTabView |
| `NSTableColumn` | tablecolumn | title |  | A column of an NSTableView: its header title |
| `NSTableRow` | tablerow |  |  | A row of an NSTableView: one view per column; .selected() |
| `NSTableView` | table |  |  | A table view: column headers with the sort indicator on the sorted column (sortColumn:), the selected rows in the accent colour (selectedRows: or .selected() on a row), alternating rows with .variant(.alternating) |
| `NSTextField` | textfield | placeholder |  | A text field: a square-cornered white field with a hairline frame; the focus ring with .state(.focused) |
| `NSTextView` | textfield | text | kind: "multiline" | A text view: the editable text area of a document window |
| `NSTokenField` | hstack |  |  | A token field: a text field holding Tag tokens as rounded blue capsules |
| `NSToolbar` | hstack |  |  | The unified title bar and toolbar of a window: the title (Text) and NSToolbarItem icons, plain without capsules, over a hairline; first in an NSWindow it carries the traffic lights |
| `NSToolbarItem` | button | label | variant: "toolbar" | A toolbar item: its icon alone, plain, with no capsule; .selected() shows it pressed |
| `NSVisualEffectView` | vstack |  | variant: "sidebar" | A view on a material: .variant(.sidebar), .menu, .popover, .hudWindow |
| `NSWindow` | card | title |  | A macOS 14 window: 10-point corners, the traffic lights, its title centred in the title bar; with an NSToolbar first it is a unified title bar and toolbar. .inactive() greys the lights and the title; .variant(.panel) is a utility panel's small title bar |
| `Window` | card | title |  | A window on the Desktop (the same as NSWindow): Window("Notes") { … }; .inactive() for a window behind the key window |
| `WindowToolbar` | hstack |  |  | A window's toolbar (the same as NSToolbar) |

<!-- end catalogue: appkit-classic -->

## atlassian — Atlassian

<!-- catalogue: atlassian — generate with `mockitdown elements atlassian --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Avatar` | avatar | name |  | Avatar: a person's initials or picture; size: "xsmall", "small", "medium", "large" or "xlarge", shape: "square", presence: "online", "busy" or "offline" |
| `AvatarGroup` | toolbar |  | variant: "avatars" | Avatar group: overlapping Avatar items; a Badge ends it with the number of the others |
| `Badge` | badge | text | variant: "default" | Badge: a number; .default, .primary, .important, .added or .removed, max: |
| `Banner` | alert | message | icon: "status.warning", severity: "warning", variant: "banner" | Banner: one line across the top of the page; severity: "warning", "error" or "announcement" (with icon: "status.error" or "megaphone") |
| `Board` | board |  |  | Jira's board: BoardColumn children side by side |
| `BoardColumn` | boardcolumn | title | addButton: false | Column of a Board: the status, the number of its cards (count:) and IssueCard children; addButton: true ends it with Create |
| `Breadcrumbs` | breadcrumb | items |  | Breadcrumbs: the path to the page, separated by slashes |
| `Button` | button | label | variant: "default" | Button: .default, .primary, .subtle, .warning, .danger, .discovery or .link; icon:, trailingIcon:, dropdown: true, selected: true, loading: true, size: "compact" |
| `ButtonGroup` | toolbar |  | variant: "group" | Button group: related buttons side by side |
| `Checkbox` | checkbox | label |  | Checkbox: label, checked: true |
| `DatePicker` | datepicker | label |  | Date picker: a field with the calendar icon; selection: "2026-12-18" |
| `DropdownItem` | menuitem | label |  | Item of a DropdownMenu |
| `DropdownMenu` | menu | label |  | Dropdown menu: a button or, with icon: only, an icon button opening DropdownItem entries |
| `DynamicTable` | table |  |  | Dynamic table: columns:, rows: or TableRow children, sortColumn:; variant: "bordered" for the ruled table inside a Confluence page |
| `EmptyState` | emptystate | title | icon: "search" | Empty state: title, description: and actions |
| `EndItem` | button | icon | iconOnly: true, variant: "nav" | Top nav end item: an icon button of the TopNavigation, e.g. EndItem("help") |
| `Flag` | toast | message | closable: true, icon: "status.information", position: "bottomLeading", severity: "information" | Flag: the toast at the bottom left: message, description:, actions:; severity: "information", "success", "warning" or "error" with the icon "status.…" of that name |
| `IconButton` | button | icon | iconOnly: true, variant: "default" | Icon button: an icon alone in a Button, e.g. IconButton("more", variant: "subtle") |
| `InlineMessage` | alert | title | icon: "status.warning", severity: "warning", variant: "inline" | Inline message: an icon, a bold title and secondary text inside the page |
| `IssueCard` | kanbancard | title | variant: "task" | Card of a work item on the Board: the summary, type: "story", "task", "bug", "epic" or "subtask", key:, labels: […], points:, priority: "highest", "high", "medium", "low" or "lowest", and assignee: |
| `Link` | link | label, destination |  | Link in the link colour |
| `Lozenge` | badge | text | variant: "default" | Lozenge: a status; .default, .success, .removed, .inprogress, .new or .moved, emphasis: "bold" for the filled one |
| `Main` | vstack |  | alignment: "stretch" | Navigation system, main: the page's content on the default surface |
| `Modal` | dialog | title | closable: true | Modal dialog: title, body, footer: buttons at the right |
| `NavigationItem` | navitem | label |  | Side nav menu item: icon:, selected: true, badge:, nested NavigationItem children with expanded: true; .flyout opens a panel, .external another app |
| `NavigationSection` | section | title |  | Side nav menu section with its heading |
| `PageHeader` | card | title |  | Page header: breadcrumbs:, the title with icon:, actions: at the right, and a bar of filters below |
| `PageLayout` | hstack |  | alignment: "stretch", spacing: 0 | Navigation system, layout: the area under the TopNavigation, holding the SideNavigation and Main |
| `PageTree` | tree |  |  | Confluence's page tree: PageTreeItem branches and leaves |
| `PageTreeItem` | treeitem | label | icon: "page" | Page of a PageTree: label, selected: true, expanded:, hasChildren: true, nested PageTreeItem children |
| `Popup` | card | title | variant: "popup" | Popup: a floating panel on the overlay surface |
| `ProgressBar` | progress | label |  | Progress bar: value: 0…1; .default, .success or .inverse |
| `Radio` | radio | label |  | Radio: label, checked: true |
| `SearchField` | textfield | placeholder | kind: "search" | Text field with the search icon |
| `SectionMessage` | alert | title | icon: "status.information", severity: "information" | Section message: title, message:, actions:; severity: "information", "warning", "error", "success" or "discovery" with the icon "status.…" of that name |
| `Select` | select | label |  | Select: label, value:, options:, open: true |
| `SideNavigation` | sidebar | title |  | Navigation system, side nav: header:, NavigationItem and NavigationSection children, footer:; 320 px wide, or width: |
| `Spinner` | progress |  | kind: "spinner" | Spinner; size: "small", "medium" or "large" |
| `SplitButton` | toolbar |  | variant: "split" | Split button: a Button joined to an IconButton with its menu |
| `Tabs` | tabs | items | placement: "top" | Tabs: Tab children or items:, the selected one underlined |
| `Tag` | chip | label | variant: "tag" | Tag: a label with an outline, color: "blue", "green", "orange", "purple", "red", "teal", "magenta" or "yellow", removable: true |
| `TextArea` | textfield | label | kind: "multiline" | Text area: label, value:, placeholder:, rows: |
| `Textfield` | textfield | label |  | Text field: label, value:, placeholder:, required: true, helper:, error: |
| `Toggle` | toggle | label |  | Toggle: the track with its check mark or cross |
| `Tooltip` | tooltip | text |  | Tooltip: a short text on the bold neutral colour beside its anchor |
| `TopNavigation` | appbar | title | logo: "atlassian", navigationIcon: "app.switcher" | Navigation system, top nav: the app switcher, product: "jira", "confluence" or "atlassian" (its logo) and the product's name, search: in the centre with a primary Button beside it, EndItem icons, notifications: and the profile's avatar: |

<!-- end catalogue: atlassian -->

## beos — BeOS R5

<!-- catalogue: beos — generate with `mockitdown elements beos --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `BAlert` | dialog | message | buttons: ["OK"], icon: "alert-info", primary: "OK", severity: "info", variant: "alert" | A BAlert: its icon at the left on a darker strip (icon: alert-info, alert-idea, alert-warning, alert-stop, with severity info, idea, warning or stop), the message, the buttons at the bottom right; centred on the screen, inline: true draws it in place |
| `BBox` | card | title | variant: "box" | A BBox: an etched frame with its label on the top edge |
| `BButton` | button | label |  | A BButton: rounded at its corners with the 3-D bevel; .defaultButton() (or variant default) outlines the default button in a darker frame |
| `BCheckBox` | checkbox | label |  | A BCheckBox: a sunken white box, crossed with the blue-grey mark when on (isOn: true) |
| `BColorControl` | hstack |  |  | A BColorControl: the ramps of grey, red, green and blue in a sunken frame, the children (the Red, Green and Blue fields) at its right |
| `BListView` | list |  |  | A BListView: rows on white in a sunken frame, the selected row grey |
| `BMenuField` | select | label |  | A BMenuField: its label at the left of a pop-up menu button showing the choice with a down arrow at its right |
| `BOutlineListView` | tree |  |  | A BOutlineListView: a BListView whose items open and close with triangles |
| `BRadioButton` | radio | label |  | A BRadioButton: a sunken round button, its centre the blue-grey mark when chosen (isOn: true) |
| `BScrollBar` | slider |  | orientation: "horizontal", variant: "scrollbar" | A BScrollBar: a grey trough with arrows at both ends and a bevelled knob carrying three grip lines (orientation: horizontal or vertical) |
| `BSlider` | slider | label |  | A BSlider: a sunken bar filled to its value with a bevelled knob |
| `BStatusBar` | progress | label |  | A BStatusBar: its label above the bar at the left and its text at the right, the bar filled in blue |
| `BTabView` | tabs |  | placement: "top" | A BTabView: its tabs along the top, the chosen one joined to the panel below |
| `BTextControl` | textfield | label |  | A BTextControl: its label at the left of a sunken white field (text:); .focused() draws the field's frame in the keyboard navigation blue |
| `BeMenu` | menu | label | caret: false, icon: "beos-logo" | The Be menu: the BeOS logo at the top of the Deskbar; open: true drops its items to the left of the Deskbar (About BeOS, Find…, the folders Applications, Demos and Preferences with .submenu()) |
| `Deskbar` | vstack |  |  | The Deskbar at the top right of the screen: the Be menu (BeMenu, the BeOS logo) on top, the replicant tray with the clock (DeskbarTray) below it, then one DeskbarItem per running application |
| `DeskbarClock` | text | content | content: "7:17 PM" | The Deskbar's clock, at the right of the tray |
| `DeskbarItem` | label | title | icon: "application" | A running application in the Deskbar: its small icon and name (icon: tracker, netpositive, styled-edit, mediaplayer, pulse, terminal, people, mail, preferences); .selected() for the active one |
| `DeskbarTray` | hstack |  |  | The replicant tray below the Be menu: a sunken strip holding the tray's icons at its left and the clock (DeskbarClock) at its right |
| `Desktop` | canvas |  |  | The BeOS desktop: the blue background behind the windows, the Deskbar at its top right when left unpositioned; place DesktopIcons, windows and menus with .position(x:y:) |
| `DesktopIcon` | label | title | icon: "document" | An icon on the desktop: the 32-point icon over its name in white (icon: volume, home, folder, trash, bookmark, netpositive, document, application, query); .selected() inverts the name |
| `MenuBar` | toolbar |  |  | A window's menu bar across the top of its frame: MenuTitle children in black on the menu grey |
| `MenuTitle` | button | label | variant: "menutitle" | A menu's title in a window's menu bar; .highlighted() while its menu is open |
| `TrackerIcon` | label | title | icon: "document" | A file or folder in a Tracker window's icon view: the 32-point icon over its name; .selected() inverts the name |
| `TrackerWindow` | card | title |  | A Tracker window: the folder's name in the tab, the menu bar File, Window and Attributes, the files in the list view (a Table with the columns Name, Size and Modified) or as TrackerIcons; subtitle: the count of items at the bottom left beside the horizontal scroll bar |
| `Window` | card | title |  | A BeOS window: its title in the tab at the top left, only as wide as the title, with the close box at the tab's left and the zoom box at its right; .focused() makes the tab yellow; the grey frame holds the content (a MenuBar first); .variant("document") a white text area with a scroll bar |
| `Workspaces` | card | title | title: "Workspaces" | The Workspaces window: the screen's nine workspaces as small desktops, the current one first; its children are small windows drawn in the first |

<!-- end catalogue: beos -->

## blackberry — BlackBerry

<!-- catalogue: blackberry — generate with `mockitdown elements blackberry --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ActivityIndicator` | progress |  | kind: "circular" | The busy indicator: a ring turning in the blue highlight |
| `AppIcon` | label | title | icon: "folder" | An application's icon with its name; in the Dock and the IconGrid only the focused icon's name shows, and the focused icon (.selected()) is framed by the blue highlight |
| `Banner` | hstack |  |  | The status banner across the top of the screen, on the dark gradient: the time, the date and the carrier (Text) at the left, then after a Spacer the Indicators: new messages, the signal with the network type and the battery at the right; kind: "home" is the Home screen's taller banner with the time in large type |
| `ButtonField` | button | label |  | A button: its word on a light grey gradient in a thin rounded frame, in the blue highlight when focused (.selected()) |
| `CheckboxField` | checkbox | label |  | A check box: a small square white box in a grey frame, a tick in it when on (isOn: true), its label at the right |
| `Dialog` | dialog | message | icon: "alert-question" | A dialog in the middle of the screen: a rounded grey box, its glyph (icon: alert-info, alert-question, alert-warning, alert-error, alarm) at the left of the message and the buttons stacked below it, the first focused |
| `Dock` | hstack |  |  | The Home screen's dock: a row of application icons along the bottom on a dark translucent band; the focused AppIcon (.selected()) is framed by the blue highlight and its name shows above the dock |
| `EditField` | textfield | label |  | An edit field: its label (To:, Subject:) and the text on a thin underline; kind: "multiline" for several lines |
| `GaugeField` | progress | label |  | A gauge: a sunken grey track filled with the blue highlight (value: 0 to 1), its label above |
| `HomeScreen` | canvas |  |  | The Home screen of the 480 x 360 screen: the Banner across the top over the dark wallpaper, then the full IconGrid of the applications or, at the bottom, the Dock row with the focused icon's name above it |
| `IconGrid` | vstack |  |  | The full grid of the applications, opened with the menu key on the Home screen: rows of six AppIcons on a dark translucent panel, the focused icon's name above them |
| `Indicator` | label | title |  | An indicator of the banner: its glyph (icon: msg-unread, bbm, signal, battery, alarm) and its text, a count or the network type; kind: "signal" puts the network type before the bars |
| `LabelField` | text | content |  | A line of text, wrapping; **bold** for a sender's name, as in BlackBerry Messenger's conversations |
| `ListField` | list |  |  | A list on white: one ListRow per item with a thin rule between them, the focused row in the blue highlight; there is no touch, so focus is shown by the highlight alone |
| `ListRow` | listitem | title |  | A row of a list: its glyph (icon:) at the left, the title in bold over the subtitle, the detail (a time) at the right; .selected() is the focused row in the blue highlight; kind: "date" is a grey date separator |
| `MainScreen` | canvas |  |  | An application's screen: the Banner, the application's TitleBar and its fields below on white; an unpositioned MenuPopup opens at the right of the screen, the full height of it, and a Dialog sits in the middle |
| `MenuItem` | menuitem | label |  | An item of the MenuPopup: its glyph (icon:) and its name, in the blue highlight when focused (.selected()) |
| `MenuPopup` | menu |  | caret: false, open: true | The menu of the BlackBerry key: a white list at the right of the screen, the full height of it, each MenuItem with its glyph, the focused item (.selected()) in the blue highlight, Dividers between groups |
| `ObjectChoiceField` | select | label |  | A choice field: its label at the left, the value at the right with a small down arrow |
| `RadioButtonField` | radio | label |  | A radio button: a small white circle in a grey frame, a dark dot in it when chosen (checked: true) |
| `SeparatorField` | divider |  |  | A thin grey rule between fields |
| `TitleBar` | appbar | title |  | An application's title bar under the banner, a light grey gradient: the application's glyph (logo:) and its title in bold at the left, a subtitle below it, and its children (a count, a date) at the right |

<!-- end catalogue: blackberry -->

## catalyst — Mac Catalyst

<!-- catalogue: catalyst — generate with `mockitdown elements catalyst --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `NSToolbar` | hstack |  |  | The window's toolbar (UITitlebar's NSToolbar): written first in the screen, before the root view, it moves the navigation bar's title and items into the unified toolbar; on its own it is drawn as a bar |
| `UIAction` | menuitem | label |  | A menu item: its title, a symbol (systemImage:) and its shortcut (shortcut:) |
| `UIActivityIndicatorView` | progress | label |  | An activity indicator: the spinning spokes |
| `UIAlertController` | dialog | title | variant: "alert" | An alert controller: preferredStyle: .alert (the default) or .actionSheet; UIAlertAction buttons (Button with role:) |
| `UIBarButtonItem` | button | label | iconOnly: true, variant: "borderless" | A bar button item: its symbol alone in a navigation bar or a toolbar |
| `UIButton` | button | label |  | A button: in the Mac idiom a push button, in the iPad idiom its configuration's look; .variant(.gray) is filled with grey, .tinted with a light tint, .filled with the full tint, .plain and .borderless have no fill |
| `UICollectionView` | grid |  |  | A collection view in a grid: columns: the number of columns, UICollectionViewCell items |
| `UICollectionViewCell` | card | title |  | A collection view cell: a rounded tile with its image (systemImage:) and its title |
| `UIColorWell` | color | color |  | A colour well: the colour in a ring that opens the colour picker |
| `UIDatePicker` | datepicker | label | variant: "compact" | A date picker: .variant(.compact) (the default), .inline for the calendar, .wheels for the wheels; the Mac idiom has no wheels, so .compact and .wheels are its date field |
| `UIImageView` | image | name |  | An image view: a symbol (systemImage:) or a picture |
| `UILabel` | text | content |  | A label: its text in the body style |
| `UIMenu` | menu | label |  | A menu: its title and UIAction items, drawn open with open: true |
| `UINavigationBar` | appbar | title |  | A navigation bar on its own: the title centred, bar button items at either end (leading:, trailing:) |
| `UINavigationController` | navstack |  |  | A navigation controller: its view controller's title and bar button items in the navigation bar, inside the window below the title bar; with NSToolbar first in the screen, in the unified toolbar (R-PACK-041.C5) |
| `UIPageControl` | pagination |  |  | A page control: one dot per page (numberOfPages:), the current page (currentPage:, from 1) filled |
| `UIPickerView` | select | label | variant: "wheel" | A picker view: the spinning wheel in the iPad idiom; the Mac idiom has none, so it is drawn as a pop-up button |
| `UIProgressView` | progress | label | variant: "linear" | A progress view: the thin bar filled up to its progress (value:) |
| `UISearchBar` | textfield | placeholder | kind: "search" | A search bar: the magnifying glass and the placeholder in a rounded field |
| `UISegmentedControl` | segmented | items |  | A segmented control: the selected segment raised on a grey track |
| `UISlider` | slider |  |  | A slider: the track with the knob; in the Mac idiom the Mac's thin track and round knob |
| `UISplitViewController` | split |  |  | A split view controller: the sidebar (primary), the supplementary and the secondary columns; in the Mac idiom the sidebar floats as macOS draws it |
| `UIStackView` | vstack |  |  | A stack view of arranged subviews, one above the other; HStack for a horizontal one |
| `UIStepper` | stepper | label |  | A stepper: in the Mac idiom the small up and down arrows beside the value |
| `UISwitch` | toggle | label |  | A switch: a check box beside its label in the Mac idiom, the green switch in the iPad idiom |
| `UITabBarController` | tabs |  | placement: "bottom" | A tab bar controller: in the iPad idiom the floating tab bar; in the Mac idiom a segmented control at the top of the window |
| `UITableView` | list |  | variant: "plain" | A table view: .variant(.plain) (the default), .grouped or .insetGrouped; .sidebar for a split view's sidebar |
| `UITableViewCell` | listitem | title |  | A table view cell: its text, detailText: as the secondary text, an image (systemImage:) and the disclosure indicator (chevron: true) |
| `UITextField` | textfield | placeholder | variant: "roundedRect" | A text field: .variant(.roundedRect) (the default) or .line, .bezel, .none |
| `UITextView` | textfield | text | kind: "multiline" | A text view: several lines of editable text |
| `UIToolbar` | toolbar |  |  | A toolbar: bar button items in a row along the bottom of a view |

<!-- end catalogue: catalyst -->

## chakra — Chakra UI

<!-- catalogue: chakra — generate with `mockitdown elements chakra --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | vstack |  | alignment: "stretch", spacing: 0, variant: "outline" | Accordion: AccordionItem children; variant .outline (default), .subtle, .enclosed or .plain; size "sm", "md" or "lg" |
| `AccordionItem` | accordion | title |  | Accordion item: its trigger and, when expanded: true, its content; icon: |
| `ActionBar` | toolbar |  | variant: "actionbar" | Action bar: the floating bar at the foot of the page while rows are selected: ActionBarSelection, Separator and Button children |
| `ActionBarSelection` | text | content |  | The dashed box of an ActionBar telling how many are selected |
| `Alert` | alert | title | severity: "info", variant: "subtle" | Alert: title, description:, status .info (default), .success, .warning, .error or .neutral; variant .subtle (default), .surface, .outline or .solid; size "sm", "md" or "lg" |
| `Avatar` | avatar | name | size: "md", variant: "subtle" | Avatar: name gives the initials; image:, icon:; variant .subtle (default), .solid or .outline; size "2xs" to "2xl"; shape .full (default), .rounded or .square; colorPalette: |
| `AvatarGroup` | toolbar |  | variant: "avatars" | Avatar group: overlapping Avatar children, each ringed in the page colour; overflow: adds a count |
| `Badge` | badge | text | size: "sm", variant: "subtle" | Badge: variant .subtle (default), .solid, .outline, .surface or .plain; size "xs", "sm" (default), "md" or "lg"; colorPalette:, icon: |
| `Blockquote` | labeled | label | variant: "subtle" | Blockquote: the quotation beside its bar, cite: below; variant .subtle (default), .solid or .plain; colorPalette: |
| `Box` | vstack |  | alignment: "stretch", spacing: 0 | Box: a plain block; padding, background and border by modifiers |
| `Breadcrumb` | breadcrumb | items | variant: "plain" | Breadcrumb: the path, the last item the current page; variant .plain (default) or .underline; size "sm" to "lg" |
| `Button` | button | label | variant: "solid" | Button: variant .solid (default), .subtle, .surface, .outline, .ghost or .plain; size "2xs" (24), "xs" (32), "sm" (36), "md" (40, the default), "lg" (44), "xl" (48) or "2xl" (64); colorPalette:, icon:, trailingIcon:, loading: |
| `ButtonGroup` | toolbar |  | variant: "buttons" | Button group: buttons in a row, 8 points apart; attached: true joins them |
| `Card` | card | title | variant: "outline" | Card: title, description:, content and actions: (the footer); variant .outline (default), .elevated or .subtle; size "sm", "md" or "lg" |
| `Center` | zstack |  |  | Center: its content in the middle of it |
| `ChakraProvider` | vstack |  | alignment: "stretch" | The provider around an application: draws nothing of its own; colorPalette: sets the palette of everything in it |
| `Checkbox` | checkbox | label | variant: "solid" | Checkbox: label, checked: true or .mixed; variant .solid (default), .outline or .subtle; size "xs" to "lg" |
| `CheckboxCard` | listitem | title | checked: false, variant: "outline" | Checkbox card: a card with icon:, label and description:, its check box at the end and addon: (text) in a band below; checked: true; variant .outline (default), .surface, .subtle or .solid |
| `CheckboxGroup` | section | label |  | Checkbox group: Checkbox or CheckboxCard children under a label |
| `CloseButton` | button |  | icon: "x", iconOnly: true, variant: "ghost" | Close button: a ghost IconButton with the x icon; size as Button |
| `Code` | badge | text | size: "sm", variant: "subtle" | Inline code: variants, sizes and colorPalette: as Badge |
| `Collapsible` | accordion | title | variant: "collapsible" | Collapsible: a trigger and the content it shows, open: true |
| `ColorPicker` | swatches | label |  | Colour picker: label, value: (the colour chosen) among swatches: |
| `Combobox` | select | label | variant: "outline" | Combobox: a text input with a listbox of Option children, open: true; variants and sizes as Input |
| `Container` | vstack |  | alignment: "stretch" | Container: the page column, centred, at most 1440 points wide with 32-point sides (16 on a phone) |
| `DataList` | list |  | orientation: "vertical", variant: "subtle" | Data list: DataListItem children; orientation .vertical (default) or .horizontal; variant .subtle (default) or .bold; size "sm" to "lg" |
| `DataListItem` | labeled | label, value |  | Data list item: label and value, or content as the value |
| `Dialog` | dialog | title | closable: true | Dialog: title, description: or content, actions: at the end of the footer, the close trigger; size "xs" to "xl" |
| `Drawer` | dialog | title | closable: true, variant: "drawer" | Drawer: a panel at the end of the screen over the backdrop, with title, content and actions:; placement: .start |
| `Editable` | textfield | text | trailingIcon: "pencil", variant: "editable" | Editable text: its text with the edit trigger; state: .focused shows the input |
| `EmptyState` | emptystate | title |  | Empty state: indicator: (an icon), title, description: and actions:; size "sm", "md" or "lg" |
| `Field` | section | label |  | Field: label above one control, helperText: below it; invalid: true with errorText: in red in its place; required: true marks the label; orientation: .horizontal puts the label beside the control |
| `Fieldset` | section | legend |  | Fieldset: a legend, helperText: and the Fields of a form below each other |
| `FileUpload` | dropzone | label |  | File upload: the drop zone with its label and hint:; FileUploadItem children are the files chosen |
| `FileUploadItem` | listitem | title | icon: "file-text" | File of a FileUpload: name, subtitle: (its size) |
| `Flex` | hstack |  | spacing: 0 | Flex: children in a row without a gap; gap:, align: |
| `Grid` | grid |  |  | Grid: GridRow children or columns: n; gap: |
| `HStack` | hstack |  |  | Horizontal stack: gap:, alignment: |
| `Heading` | text | content | font: "title3" | Heading: size "xs" to "7xl" (default "xl", 20 points) |
| `Highlight` | text | content | variant: "subtle" | Highlight: text whose words between ** are marked in the palette; variant .subtle (default), .solid or .text |
| `HoverCard` | card | title | variant: "hovercard" | Hover card: what a link shows on hover, on a panel with its arrow |
| `IconButton` | button | icon | iconOnly: true, variant: "solid" | Icon button: a square Button holding an icon; variants and sizes as Button; rounded: .full |
| `Input` | textfield | placeholder | variant: "outline" | Input: variant .outline (default), .subtle or .flushed; size "2xs" to "2xl"; state: .focused; invalid: true |
| `InputGroup` | textfield | placeholder | variant: "outline" | Input group: an Input with startElement: and endElement: (icons) inside it or startAddon: and endAddon: (text) joined to it |
| `Kbd` | kbd | keys | variant: "raised" | Keyboard key: a key or a list of keys; variant .raised (default), .outline, .subtle or .plain; size "sm", "md" or "lg" |
| `Link` | link | label, destination | variant: "plain" | Link: variant .plain (default) or .underline; colorPalette: |
| `List` | list |  |  | List: ListItem children; variant .marker draws bullets (as: .ol numbers), without it rows |
| `ListItem` | listitem | title |  | List item: title, subtitle:, icon: or avatar:, trailing: |
| `Menu` | menu | label | variant: "outline" | Menu: a trigger button and, with open: true, its MenuItem, MenuSeparator and MenuItemGroup children; variant of the trigger, size "sm" or "md" |
| `MenuItem` | menuitem | label |  | Menu item: label, icon:, command: (its shortcut), checked:, role: .destructive |
| `MenuItemGroup` | section | title |  | Menu item group: a small label above its MenuItem children |
| `MenuSeparator` | divider |  |  | Menu separator |
| `NativeSelect` | select | label | variant: "outline" | Native select: the browser's own select in Chakra's trigger; variants .outline (default), .subtle, .plain or .ghost |
| `NumberInput` | textfield | label | kind: "number", trailingIcon: "chevron.up.down", variant: "outline" | Number input: a number with the increment and decrement triggers inside its end; variants and sizes as Input |
| `Option` | text | content |  | Option of a Select, NativeSelect or Combobox |
| `Pagination` | pagination |  | variant: "ghost" | Pagination: count: pages, page:; variant .ghost (default), .outline or .solid; size "xs" to "lg" |
| `PasswordInput` | textfield | placeholder | kind: "password", trailingIcon: "eye", variant: "outline" | Password input: hidden characters and the button that shows them; variants and sizes as Input |
| `PinInput` | kbd | keys | variant: "outline" | Pin input: a box for each character of keys, "" for an empty one; size as Input, attached: true joins the boxes |
| `Popover` | card | title | variant: "popover" | Popover: title and content on a panel with its arrow; size "xs" to "lg" |
| `Progress` | progress | label | variant: "outline" | Progress: value: 0 to 100 (none: indeterminate), label:, showValue: true; variant .outline (default) or .subtle; size "xs" to "xl"; shape .square, .rounded (default) or .full; striped: true |
| `ProgressCircle` | progress |  | kind: "circular" | Progress circle: value: 0 to 100, showValue: true in its centre; size "xs" to "xl" |
| `Radio` | radio | label |  | Radio of a RadioGroup |
| `RadioCard` | listitem | title | checked: false, variant: "outline" | Radio card: one choice as a card with icon:, label and description:, its radio mark at the end and addon: (text) in a band below; checked: true; variant .outline (default), .surface, .subtle or .solid |
| `RadioCardGroup` | section | label |  | Radio card group: RadioCard children side by side under a label; orientation: .vertical stacks them |
| `RadioGroup` | radiogroup | label | variant: "solid" | Radio group: Radio children or options:, value:; orientation .horizontal, variant .solid (default), .outline or .subtle |
| `RatingGroup` | rating | value |  | Rating group: value: of count: (5); size "xs" to "lg" |
| `SegmentGroup` | segmented | items |  | Segment group: items, value:; size "xs" to "lg" |
| `Select` | select | label | variant: "outline" | Select: a trigger and, with open: true, its listbox of Option children; placeholder:, value:, variant .outline (default), .subtle or .ghost, size "xs" to "lg" |
| `Separator` | divider | label | variant: "solid" | Separator: variant .solid (default), .dashed or .dotted; size "xs" to "lg"; orientation .vertical; label: |
| `SimpleGrid` | grid |  | columns: 2, spacing: 16 | Simple grid: columns: n equal columns, gap: |
| `Skeleton` | skeleton |  | variant: "pulse" | Skeleton: lines:, avatar: true, image: true, or shape: .circle or .rectangle; variant .pulse (default) or .shine |
| `Slider` | slider | label | variant: "outline" | Slider: label:, value:, min:, max:; variant .outline (default) or .solid; size "sm" to "lg" |
| `Spinner` | progress |  | kind: "spinner" | Spinner: size "xs" to "xl", label:; colorPalette: |
| `Stack` | vstack |  | alignment: "stretch", spacing: 8 | Stack: children below each other, gap: 8; direction .row: use HStack |
| `Stat` | stat | label, value |  | Stat: label, value, change: as a badge with its arrow, caption: (the help text), icon:, trend:; size "sm", "md" or "lg" |
| `Status` | text | content |  | Status: a dot in the palette before its text; value: .success, .warning, .error or .info, or colorPalette:; size "sm", "md" or "lg" |
| `Steps` | steps | steps | variant: "solid" | Steps: titles, step: (counted from 0); variant .solid (default) or .subtle; size "xs" to "lg"; orientation .vertical |
| `Switch` | toggle | label | variant: "solid" | Switch: label, checked: true; variant .solid (default) or .raised; size "xs" to "lg" |
| `Tab` | tab | label |  | Tab of Tabs: its trigger (label, icon:) and content |
| `Table` | table |  | variant: "line" | Table: columns:, rows: or TableRow children; variant .line (default) or .outline; size "sm" to "lg"; striped: true, interactive: true; selectable: true with selectedRows: |
| `Tabs` | tabs | items | placement: "top", variant: "line" | Tabs: Tab children or items, value:; variant .line (default), .subtle, .enclosed, .outline or .plain; size "sm", "md" or "lg"; orientation .vertical, fitted: true |
| `Tag` | chip | label | variant: "surface" | Tag: label, icon: or avatar:, closable: true; variant .surface (default), .subtle, .solid or .outline; size "sm" to "xl"; colorPalette: |
| `TagsInput` | section | label | variant: "outline" | Tags input: label above an input holding a Tag for each value and a TagsInputField for the next |
| `TagsInputField` | text | content | variant: "placeholder" | The text input of a TagsInput, showing its placeholder |
| `Text` | text | content |  | Text: textStyle: "2xs" to "7xl", "label" or .font(.title3); color: "fg.muted", "fg.subtle", "fg.error" …, fontWeight: .normal, .medium, .semibold or .bold |
| `Textarea` | textfield | placeholder | kind: "multiline", variant: "outline" | Textarea: several lines of text (rows:); variants and sizes as Input |
| `Timeline` | timeline |  | variant: "solid" | Timeline: TimelineItem children; variant .solid (default), .subtle, .outline or .plain; size "sm" to "xl" |
| `TimelineItem` | timelineitem | title |  | Timeline item: title, description:, icon: in its indicator, time:, colorPalette:; content below |
| `Toast` | toast | title |  | Toast: title, description:, type: .info, .success, .warning, .error or .loading; action:, closable: true |
| `Tooltip` | tooltip | content |  | Tooltip: content over its trigger; placement, always with its arrow |
| `TreeView` | tree |  | variant: "subtle" | Tree view: TreeItem children, nested ones a branch; variant .subtle (default) or .solid; size "xs", "sm" or "md" |
| `VStack` | vstack |  |  | Vertical stack: gap:, alignment: |

<!-- end catalogue: chakra -->

## fluent-web — Fluent UI React

<!-- catalogue: fluent-web — generate with `mockitdown elements fluent-web --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | vstack |  | alignment: "stretch", spacing: 0, variant: "accordion" | Accordion: AccordionItem children; collapsible: and multiple: are not drawn |
| `AccordionItem` | accordion | header |  | Accordion item: its header and, when expanded: true, its panel; icon:, size .small to .extraLarge |
| `Avatar` | avatar | name |  | Avatar: name gives the initials and a colour; image:, icon:; size: 16 to 128 (default 32); shape .circular or .square; presence: .available, .busy, .away, .doNotDisturb, .offline or .outOfOffice draws the PresenceBadge |
| `AvatarGroup` | toolbar |  | variant: "avatars" | Avatar group: overlapping Avatar children, an overflow count: at the end; layout .stack or .spread |
| `Badge` | badge | text | color: "brand", variant: "filled" | Badge: appearance .filled (default), .ghost, .outline or .tint; color .brand, .danger, .important, .informative, .severe, .subtle, .success or .warning; size .tiny to .extraLarge; shape .circular, .rounded or .square |
| `Body1` | text | content | font: "body" | Text in Fluent's Body1 preset (14 points) |
| `Body1Strong` | text | content | font: "body", weight: "semibold" | Text in Fluent's Body1Strong preset (14 points, semibold) |
| `Body2` | text | content | font: "callout" | Text in Fluent's Body2 preset (16 points) |
| `Breadcrumb` | breadcrumb | items |  | Breadcrumb: the path, chevrons between the items, the last one current; size .small to .large |
| `Button` | button | label | variant: "secondary" | Button: appearance .secondary (default), .primary, .outline, .subtle or .transparent; size .small (24), .medium (32) or .large (40); icon:, iconPosition:, shape .rounded, .circular or .square |
| `Caption1` | text | content | font: "footnote" | Text in Fluent's Caption1 preset (12 points) |
| `Caption2` | text | content | font: "caption2" | Text in Fluent's Caption2 preset (10 points) |
| `Card` | card | title | variant: "filled" | Card: CardHeader, a CardPreview or content, CardFooter; appearance .filled (default), .filledAlternative, .outline or .subtle; size .small, .medium or .large; selected: true |
| `CardFooter` | hstack |  | spacing: 8 | Card footer: the card's buttons in a row |
| `CardHeader` | listitem | title | variant: "card" | Card header: image: (an icon or avatar), header (the title), description:, action: at the end |
| `CardPreview` | image | name |  | Card preview: a picture at the card's full width |
| `Carousel` | tabs |  | placement: "bottom", variant: "carousel" | Carousel: CarouselSlide children, one shown at a time, with the navigation dots and the previous and next buttons below |
| `CarouselSlide` | tab | label |  | Carousel slide: its content; the label names it in the dots |
| `ChannelHeader` | card | title | variant: "channel" | A Teams channel's header: the team's square avatar: (team:), the channel's name, the tabs (TabList) below or beside it and headerActions: at the end |
| `Checkbox` | checkbox | label |  | Checkbox: label, checked: true or .mixed; shape .circular |
| `Combobox` | select | label | variant: "editable" | Combobox: a text input with a listbox of Option children; placeholder:, value: |
| `CompoundButton` | listitem | title | variant: "secondary" | Compound button: a large button with secondaryContent: below its label and an icon: before them; appearance as Button |
| `CounterBadge` | badge | count | color: "danger", kind: "counter", variant: "filled" | Counter badge: count:, overflowCount: (99+); color .brand or .danger (default), .important, .informative; dot: true |
| `DataGrid` | table |  | variant: "grid" | Data grid: columns:, rows: or TableRow children (Persona, Badge, PresenceBadge and other views in cells); selectionMode: .multiselect adds the check boxes, selectedRows: [1]; sortColumn: marks the sorted column |
| `DatePicker` | datepicker | label |  | Date picker (@fluentui/react-datepicker-compat): an Input with the calendar button; value: |
| `Dialog` | dialog | title |  | Dialog: title, content and actions:; modalType .modal or .alert |
| `Display` | text | content | font: "display" | Text in Fluent's Display preset (68 points) |
| `Divider` | divider | label |  | Divider: a line with an optional label in it; vertical: true, appearance .default, .subtle, .brand or .strong |
| `Drawer` | card | title | variant: "drawer" | Drawer: a panel at the start or end of the page (position: .start or .end) with its title, a close button and content; type .inline or .overlay |
| `Dropdown` | select | label |  | Dropdown: a button with a listbox of Option children; placeholder:, value: |
| `Field` | section | label |  | Field: a label above one control, hint: below it, validationMessage: in place of the hint with validationState: .error, .warning or .success; required: true marks the label |
| `FluentProvider` | vstack |  | alignment: "stretch" | The theme's root: theme: .webLight (the default, also .webDark) or .teams (Teams' brand ramp, light or dark as the mockup's appearance); the same as .theme(.teams) on the screen |
| `Image` | image | name |  | Image: src or a name; shape .square, .rounded or .circular, bordered: true, fit: |
| `Input` | textfield | placeholder |  | Input: appearance .outline (default), .underline, .filledDarker or .filledLighter; contentBefore: and contentAfter: an icon; a focused one shows the brand underline |
| `InteractionTag` | chip | label | variant: "interaction" | Interaction tag: a tag whose primary part and dismiss button are each a button |
| `LargeTitle` | text | content | font: "largeTitle" | Text in Fluent's LargeTitle preset (40 points) |
| `Link` | link | label, destination |  | Link: inline: true for one inside text, appearance .subtle; disabled: |
| `List` | list |  |  | List: ListItem children; navigationMode:, selectionMode: .single or .multiselect |
| `ListItem` | listitem | title |  | List item: title, subtitle:, icon: or avatar:, selected: true |
| `Menu` | menu | label |  | Menu: a trigger and its MenuList of MenuItem, MenuDivider and MenuGroupHeader children; open: true draws the list |
| `MenuButton` | button | label | dropdown: true, variant: "secondary" | Menu button: a button with the menu's chevron |
| `MenuDivider` | divider |  |  | Menu divider |
| `MenuGroupHeader` | text | content | font: "caption" | Menu group header: a small heading inside a menu |
| `MenuItem` | menuitem | label |  | Menu item: label, icon:, secondaryContent: (a shortcut), checked: |
| `MessageBar` | alert | title | severity: "info" | Message bar: intent .info (default), .success, .warning or .error; title and body, actions: at the end, layout .singleline or .multiline |
| `Nav` | sidebar |  | variant: "nav" | Nav (the navigation of @fluentui/react-nav): NavItem, NavCategory and NavSectionHeader children, selectedValue: |
| `NavCategory` | navitem | label |  | Nav category: a NavItem holding NavItem children, expanded: true |
| `NavDrawer` | sidebar |  | variant: "drawer" | Nav drawer: a Nav in a drawer at the page's left edge (inline), with an optional header: |
| `NavItem` | navitem | label |  | Nav item: label, icon:, selected: true; a NavCategory's NavItem children |
| `NavSectionHeader` | text | content | font: "caption" | Nav section header: a small heading between groups of a Nav |
| `OfficeShell` | card | title | variant: "word" | An Office application around a document: the title bar in the app's colour with its mark (app: .word, .excel or .powerpoint), the document's name and search, the ribbon: below it and the document's page as content |
| `Option` | text | content |  | Option of a Combobox or Dropdown |
| `Page` | vstack |  | alignment: "leading" | The document's page inside an OfficeShell: a white sheet with the page's margins on the grey canvas, its children the document's content |
| `Persona` | listitem | title | avatar: true | Persona: an avatar from the name, the name, secondaryText: and tertiaryText:; presence: draws the PresenceBadge; size .small to .huge |
| `Popover` | card |  | variant: "popover" | Popover: content in a surface with the beak; open over the screen with .popover() |
| `PresenceBadge` | badge |  | kind: "presence", variant: "available" | Presence badge: status .available, .busy, .away, .doNotDisturb, .offline or .outOfOffice, as a coloured circle with its mark |
| `ProgressBar` | progress |  |  | Progress bar: value: 0…1 (none: indeterminate); thickness .medium or .large; color .brand, .error, .warning or .success |
| `Radio` | radio | label |  | Radio of a RadioGroup |
| `RadioGroup` | radiogroup | label |  | Radio group: Radio children or options:, value:, layout .horizontal |
| `RailItem` | navitem | label |  | App bar item of a TeamsShell: its icon above its label; selected: true (with the icon's _filled form), badge: |
| `Rating` | rating | value |  | Rating: value: of max: (5); color .neutral, .brand or .marigold; size |
| `SearchBox` | textfield | placeholder | kind: "search" | Search box: an Input with the search icon and a dismiss button |
| `Skeleton` | skeleton |  |  | Skeleton: lines:, avatar: true; animation .wave (default) or .pulse |
| `Slider` | slider |  |  | Slider: value:, min:, max:, step:; size .small or .medium |
| `SpinButton` | textfield | label | kind: "number", trailingIcon: "chevron.up.down" | Spin button: a number with the up and down buttons inside the field |
| `Spinner` | progress |  | variant: "ring" | Spinner: label:, labelPosition:; size .tiny to .huge |
| `SplitButton` | button | label | split: true, variant: "secondary" | Split button: the primary action joined to a menu button |
| `Subtitle1` | text | content | font: "headline" | Text in Fluent's Subtitle1 preset (20 points) |
| `Subtitle2` | text | content | font: "subheadline" | Text in Fluent's Subtitle2 preset (16 points) |
| `Switch` | toggle | label |  | Switch: label, checked: true; labelPosition .before or .after |
| `Tab` | tab | label |  | Tab of a TabList: label, icon: |
| `TabList` | tabs |  | placement: "top", variant: "transparent" | Tab list: Tab children, selectedValue:; appearance .transparent (default), .subtle, .subtle-circular or .filled-circular; size .small, .medium or .large; vertical: true |
| `Table` | table |  | variant: "table" | Table: columns:, rows: or TableRow children; size .extraSmall, .small or .medium |
| `Tag` | chip | label | variant: "filled" | Tag: appearance .filled (default), .outline or .brand; size .extraSmall, .small or .medium; icon:, avatar:, dismissible: true |
| `TagPicker` | section | label | variant: "tagpicker" | Tag picker: a label above an input holding a Tag for each choice and a TagPickerInput for the next |
| `TagPickerInput` | text | content | variant: "placeholder" | The text input of a TagPicker, showing its placeholder |
| `TaskPane` | card | title | closable: true, variant: "taskpane" | An Office add-in's task pane beside the document: its title with the add-in's icon:, a close button and the add-in's content |
| `TeachingPopover` | card | title | variant: "teaching" | Teaching popover: a brand-coloured popover that teaches a feature, with its title and actions:; appearance .brand (default) |
| `TeamsShell` | card | search | variant: "teams" | The Teams application around a tab or a chat: the title bar with the Teams mark, back and forward, search: in the centre and the user's avatar:, and the app bar (rail:) of RailItem children down the left edge; the content to the right |
| `Text` | text | content |  | Text: weight:, size: 100 to 1000, italic:, the typography presets Display, LargeTitle, Title1 to Title3, Subtitle1, Subtitle2, Body1, Body1Strong, Body2, Caption1 and Caption2, or .font(.title3) |
| `Textarea` | textfield | placeholder | kind: "multiline" | Textarea: several lines of text; resize: is ignored |
| `Title1` | text | content | font: "title" | Text in Fluent's Title1 preset (32 points) |
| `Title2` | text | content | font: "title2" | Text in Fluent's Title2 preset (28 points) |
| `Title3` | text | content | font: "title3" | Text in Fluent's Title3 preset (24 points) |
| `Toast` | toast | message |  | Toast: intent .info, .success, .warning or .error; title, body:, subtitle:, action: |
| `ToggleButton` | button | label | kind: "toggle", variant: "secondary" | Toggle button: checked: true draws it pressed |
| `Toolbar` | toolbar |  | variant: "fluent" | Toolbar: ToolbarButton, ToolbarToggleButton and ToolbarDivider children; size .small, .medium or .large |
| `ToolbarButton` | button | label | iconOnly: true, variant: "subtle" | Toolbar button: an icon button of a Toolbar (iconOnly: false shows its name) |
| `ToolbarDivider` | divider |  | orientation: "vertical" | Toolbar divider: a vertical line between groups of a Toolbar |
| `ToolbarToggleButton` | button | label | iconOnly: true, kind: "toggle", variant: "subtle" | Toolbar toggle button: checked: true draws it pressed |
| `Tooltip` | tooltip | content |  | Tooltip: content over its trigger; appearance .normal or .inverted (default), withArrow: true |
| `Tree` | tree |  |  | Tree: TreeItem children, flat or nested; appearance .subtle (default) or .transparent |
| `TreeItem` | treeitem | label |  | Tree item: label, icon:, expanded: true, selected: true; nested TreeItem children make it a branch |

<!-- end catalogue: fluent-web -->

## flutter — Flutter

<!-- catalogue: flutter — generate with `mockitdown elements flutter --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ActionChip` | chip | label | variant: "assist" | A chip that does something: icon: |
| `AppBar` | appbar | title | variant: "small" | A 56-point app bar: leading:, the title at its start (centerTitle: true in the middle), actions:. At phone-ios the title is centred beside fewer than two actions, as Flutter does on iOS; color: .inversePrimary is the new project's bar |
| `BottomNavigationBar` | tabs |  | placement: "bottom" | The older bottom bar: 56 points high, the selected item in the primary colour without a pill; BottomNavigationBarItem children, currentIndex: |
| `BottomNavigationBarItem` | tab | label |  | One item of a BottomNavigationBar or a CupertinoTabBar: its label, icon: and badge: |
| `BottomSheet` | dialog | title | variant: "sheet" | A sheet from the foot of the screen with rounded top corners and its drag handle |
| `ButtonSegment` | label | title |  | One segment of a SegmentedButton, with an icon: |
| `Card` | card | title | variant: "elevated" | A card, elevated by default: .variant(.filled) as Card.filled, .outlined as Card.outlined |
| `Center` | vstack |  | alignment: "center", spacing: 0 | Its child in the middle of the space it fills |
| `CheckboxListTile` | checkbox | title |  | A list row with a Checkbox at its end: title, value: |
| `ChoiceChip` | chip | label | variant: "filter" | One chip of a set with one choice, checked when .selected() |
| `CircleAvatar` | avatar | name |  | A 40-point circle with initials, an icon: or an image: |
| `Column` | vstack |  | alignment: "center", spacing: 0 | Children one below the other, centred: mainAxisAlignment:, crossAxisAlignment: .start, .center, .end or .stretch, spacing: |
| `Container` | vstack |  | alignment: "stretch", spacing: 0 | A box around its child: color: paints it with a colour role (.primaryContainer, .surfaceContainer, …); .padding, .frame and .cornerRadius for the rest |
| `CupertinoActionSheet` | dialog | title | variant: "action-sheet" | The iOS action sheet: title, message:, CupertinoActionSheetAction children, the one with role: .cancel apart below |
| `CupertinoActionSheetAction` | button | label |  | A button of a CupertinoActionSheet: isDefaultAction:, isDestructiveAction:, role: .cancel for the one apart |
| `CupertinoActivityIndicator` | progress |  |  | The iOS spinner |
| `CupertinoAlertDialog` | dialog | title | variant: "alert" | The iOS alert: title, content:, CupertinoDialogAction children side by side, stacked from three |
| `CupertinoButton` | button | label | size: "large", variant: "plain" | An iOS button: text (.plain, the default), .tinted or .filled; sizeStyle: .small, .medium or .large (the default) |
| `CupertinoContextMenu` | menu |  | caret: false | A preview (child:) lifted off the page over its CupertinoContextMenuAction children |
| `CupertinoContextMenuAction` | menuitem | label |  | One command of a CupertinoContextMenu: trailingIcon:, isDestructiveAction: |
| `CupertinoDatePicker` | datepicker |  | variant: "wheel" | The iOS date wheels: initialDateTime:, displayedComponents: .date or .hourAndMinute for one of the two |
| `CupertinoDialogAction` | button | label |  | A button of a CupertinoAlertDialog: isDefaultAction: bold, isDestructiveAction: red |
| `CupertinoListSection` | section | header | variant: "base" | Rows on white between hairlines under a small header; .variant(.insetGrouped) inset with rounded corners under a bold header; footer: |
| `CupertinoListTile` | listitem | title | variant: "base" | An iOS row: icon: (iconColor: for a coloured tile) or leading:, title, subtitle:, additionalInfo:, trailing: or chevron: true; .variant(.notched) as CupertinoListTile.notched |
| `CupertinoNavigationBar` | appbar | title |  | A 44-point bar with its middle: title centred, leading: and trailing:; .state(.scrolled) with the bar's ground and hairline, once content is under it |
| `CupertinoNavigationBarBackButton` | button | label | icon: "chevron.left", variant: "back" | The back button: a chevron and the previous page's title |
| `CupertinoPageScaffold` | vstack |  | alignment: "stretch", spacing: 0 | An iOS page: a navigation bar, then the content; grouped grey behind a CupertinoListSection |
| `CupertinoPicker` | select |  | variant: "wheel" | The iOS wheel: Text children or options:, selection: |
| `CupertinoSearchTextField` | textfield | placeholder | icon: "magnifyingglass", kind: "search", placeholder: "Search" | The grey search field with its magnifying glass: text: |
| `CupertinoSlider` | slider |  |  | The iOS slider: value:, min: and max: |
| `CupertinoSlidingSegmentedControl` | segmented | items |  | The iOS segmented control, its selection a raised white segment: a list of labels, groupValue: |
| `CupertinoSliverNavigationBar` | appbar | title | variant: "largeTitle" | A bar with a large title below its buttons, until the page scrolls: largeTitle:, leading:, trailing: |
| `CupertinoSwitch` | toggle | label |  | The iOS switch, green when on: value: |
| `CupertinoTabBar` | tabs |  | placement: "bottom" | The 50-point tab bar: BottomNavigationBarItem children, currentIndex: |
| `CupertinoTabScaffold` | vstack |  | alignment: "stretch", spacing: 0 | An iOS app with tabs: the selected tab's page, then a CupertinoTabBar |
| `CupertinoTextField` | textfield | placeholder |  | A bordered text field: its placeholder:, text:, prefixIcon:, suffixIcon: |
| `DataColumn` | tablecolumn | title |  | A column of a DataTable |
| `DataRow` | tablerow |  |  | A row of a DataTable: its cells |
| `DataTable` | table |  |  | A table: columns: and rows:, or DataColumn and DataRow children |
| `Drawer` | dialog | title | variant: "drawer" | A drawer over the page, from its start: ListTile children |
| `DropdownButton` | select | label | variant: "underline" | The older dropdown: the value over a thin line with an arrow; DropdownMenuItem children, value: |
| `DropdownMenu` | select | label | variant: "outlined" | An outlined field that opens a menu of DropdownMenuEntry children: value:, open: true shows the menu |
| `DropdownMenuEntry` | label | title |  | One choice of a DropdownMenu |
| `DropdownMenuItem` | label | title |  | One choice of a DropdownButton |
| `Expanded` | vstack |  | alignment: "stretch", spacing: 0 | Its child over the space a Row or a Column has left |
| `ExpansionTile` | accordion | title |  | A list row that opens to show its children: initiallyExpanded: |
| `FilledButton` | button | label | variant: "filled" | The button for the main action: .variant(.tonal) as FilledButton.tonal, icon: |
| `GridView` | grid |  |  | A grid: crossAxisCount: columns, mainAxisSpacing: between the cells |
| `ListTile` | listitem | title |  | A list row: leading:, title, subtitle:, trailing: |
| `ListView` | scroll |  |  | A scrolling list: ListTile and other children; scrollDirection: .horizontal for a row |
| `MaterialBanner` | alert | message |  | A message across the top of the page with its actions: below |
| `NavigationBar` | tabs |  | placement: "bottom" | The Material 3 navigation bar at the foot of a Scaffold: NavigationDestination children, selectedIndex: |
| `NavigationDestination` | tab | label |  | One destination of a NavigationBar: its label, icon: and badge: |
| `NavigationDrawer` | dialog | title | variant: "drawer" | The Material 3 drawer: NavigationDrawerDestination children, the chosen one .selected() |
| `NavigationDrawerDestination` | navitem | label |  | One destination of a NavigationDrawer |
| `NavigationRailDestination` | navitem | label |  | One destination of a NavigationRail |
| `Padding` | vstack |  | alignment: "stretch", spacing: 0 | Eight points of space around its child; .padding(…) for another amount |
| `PopupMenuButton` | menu | label | caret: false, icon: "more_vert" | The three-dot button and its menu: PopupMenuItem children, open: true shows them |
| `PopupMenuItem` | menuitem | label |  | One command of a PopupMenuButton |
| `Radio` | radio |  |  | A radio button alone: selected: true when chosen |
| `RadioListTile` | radio | title |  | A list row with a Radio before its title: selected: true for the chosen one |
| `Row` | hstack |  | spacing: 0 | Children side by side: mainAxisAlignment: .start, .center, .end, .spaceBetween, .spaceAround or .spaceEvenly, crossAxisAlignment:, spacing:. In this pack Row is Flutter's, not the core's list row (ListTile) |
| `SearchAnchor` | textfield | placeholder | kind: "search", variant: "searchbar" | A search bar that opens a view of suggestions (SearchAnchor.bar): its hint, text: |
| `SegmentedButton` | segmented | items |  | Two to five joined segments, the selected one checked: ButtonSegment children or a list of labels, selected: |
| `SimpleDialog` | dialog | title | variant: "simple" | A dialog offering a choice: SimpleDialogOption children |
| `SimpleDialogOption` | listitem | title |  | One choice of a SimpleDialog |
| `SingleChildScrollView` | scroll |  |  | A page that scrolls when it is taller than the screen |
| `SizedBox` | vstack |  | alignment: "stretch", spacing: 0 | A box of a given size, with .frame(width:height:); empty, a gap between its neighbours |
| `SliverAppBar` | appbar | title | variant: "large" | An app bar that collapses as the page scrolls, expanded: .variant(.medium), .large (the default) or .small |
| `SnackBar` | toast | message | variant: "fixed" | A message across the foot of the screen, above the navigation bar: action: its button; .variant(.floating) inset with rounded corners |
| `Stack` | zstack |  | alignment: "topLeft" | Children drawn over one another from the top left; alignment: .center, .bottomRight, … places them |
| `Step` | listitem | title |  | One step of a Stepper: its title and subtitle: |
| `Stepper` | steps | steps | orientation: "vertical" | The steps of a process, one below the other: Step children or a list of titles, currentStep: (from 0); type: .horizontal in a row. Given a label and a value it is the core's number stepper |
| `SwitchListTile` | toggle | title |  | A list row with a Switch at its end: title, subtitle:, value: |
| `TabBar` | tabs | items | placement: "top", variant: "primary" | The tabs below an AppBar: .variant(.primary) (the default), .secondary or .scrollable; Tab children or a list of labels, selection: |
| `TabBarView` | vstack |  | alignment: "stretch", spacing: 0 | The page of the selected tab, filling the Scaffold below its TabBar |
| `TextField` | textfield | label | variant: "underline" | A text field, Flutter's default an underline without a fill: .variant(.outlined) for an OutlineInputBorder, .filled for filled: true; labelText:, hintText:, helperText:, errorText:, prefixIcon:, suffixIcon: |
| `TextFormField` | textfield | label | variant: "underline" | A TextField that validates in a Form; the same arguments |
| `Wrap` | hstack |  | spacing: 8, wrap: true | Children in a row that breaks into lines: spacing: between them |

<!-- end catalogue: flutter -->

## gem — Atari ST GEM

<!-- catalogue: gem — generate with `mockitdown elements gem --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Alert` | dialog | title | icon: "exclamation", variant: "alert" | A GEM alert box: the exclamation, question or stop icon (icon:), the title (the first argument) on the first line and the message (message:) under it, and up to three exit buttons (buttons:, primary: the default, drawn with a thick border); centred on the screen |
| `ControlPanel` | card | title | title: "Control Panel", variant: "accessory" | The Control Panel desk accessory: time and date, the key-repeat and double-click sliders, the palette's colour boxes with their red, green and blue sliders, the key click and bell switches |
| `DefaultButton` | button | label | variant: "default" | The default exit button (Return chooses it): a thick border |
| `Desktop` | canvas |  |  | The GEM Desktop: the green desktop (dark: the grey dither of the monochrome monitor) under the MenuBar; unpositioned DriveIcon stack down the left from the top, the TrashIcon at the bottom left; place windows and other icons with .position(x:y:) |
| `DesktopInfo` | dialog | title | buttons: ["OK"], icon: "atari-logo", inline: true, message: "TOS \u00b7 Copyright \u00a9 1985, 86, 87, 88, 89 Atari Corp., Digital Research, Inc. All Rights Reserved.", primary: "OK", title: "GEM, Graphics Environment Manager", variant: "about" | The Desktop Info box of the Desk menu: the GEM title, the Atari logo and the copyright lines |
| `Dialog` | dialog | title | variant: "modal" | A GEM dialog box, centred on the screen (inline: true draws it in place): a thick black frame round a thin one, white inside |
| `DriveIcon` | label | kind, title | icon: "drive", title: "FLOPPY DISK" | A drive on the desktop: the file-drawer bitmap with its drive letter, its label in a white box below; DriveIcon("C", "HARD DISK"); .selected() inverts it |
| `ExitButton` | button | label |  | An exit (or selectable) button: a rectangle; .selected() inverts it |
| `FileIcon` | label | title | icon: "document" | A document or other file in a desktop window |
| `FolderIcon` | label | title | icon: "folder" | A folder in a desktop window, its name below |
| `InfoLine` | text | content | content: "123456 bytes used in 12 items." | The info line under a window's title bar |
| `ItemSelector` | dialog | title | buttons: ["OK", "Cancel"], inline: true, primary: "OK", title: "ITEM SELECTOR", variant: "selector" | The GEM file selector: the title ITEM SELECTOR, a Directory field, the file list with its scroll bar, a Selection field, OK and Cancel; folders listed with a diamond before their names |
| `MenuBar` | toolbar |  |  | The white menu bar across the top of the screen: MenuTitle children (Desk, File, View, Options) |
| `MenuItem` | menuitem | label |  | A menu item; checked: true draws the check mark, .disabled() lays the grey dither over it, .highlighted() inverts it |
| `MenuSeparator` | divider |  |  | A menu's separator: GEM's disabled row of dashes |
| `MenuTitle` | menu | label | caret: false | A menu title; GEM drops the menu when the pointer rests on it: MenuTitle("File", open: true) { MenuItem(…) } draws it dropped, the title inverted |
| `ProgramIcon` | label | title | icon: "program" | A program (.PRG, .TOS, .TTP) in a desktop window |
| `Slider` | slider | label |  | A GEM slider: a white box in a dithered well |
| `TrashIcon` | label | title | icon: "trash", title: "TRASH" | The trash can at the bottom left of the desktop |
| `Window` | card | title |  | A GEM window: the close box at the left of the title bar, the mover dithered while the window is active with the title centred on it, the full box at the right; an InfoLine first, scroll arrows and dithered slider wells on the right and bottom, the size box at the bottom right; .inactive() leaves the mover white |

<!-- end catalogue: gem -->

## geos — GEOS (Commodore 64)

<!-- catalogue: geos — generate with `mockitdown elements geos --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AppScreen` | canvas |  |  | The screen of a running GEOS application (geoWrite, geoPaint): white, the application's MenuBar at the top left and its DocumentTitle at the top right; place the rest with stacks or .position(x:y:) |
| `BorderArea` | hstack |  |  | The border along the bottom of the deskTop, below a rule: files dragged here wait while disks are swapped; the PrinterIcon and WasteBasket stand at its right |
| `Clock` | text | content | content: "11/29/88  12:04 PM" | The date and time in a box at the top right of the deskTop |
| `DeskAccessory` | card | title |  | A desk accessory (Calculator, Note Pad, Alarm Clock) open over an application: a box with its striped title bar and close box and the solid drop shadow |
| `DeskTop` | canvas |  |  | The GEOS deskTop: the 50 % dither under the MenuBar at the top left and the Clock at the top right; an unpositioned Notepad stands in the centre, DriveIcon children down the right edge and the BorderArea along the bottom of the screen |
| `DialogBox` | dialog | title | variant: "box" | A GEOS dialog box: white, a black border and a solid black drop shadow at its bottom right; its buttons (buttons:) are IconButtons, rounded labelled boxes (OK, CANCEL, YES, NO, OPEN, DISK) |
| `DocumentTitle` | card | title |  | An application's title bar at the top right of the screen: the document's name in a box on a striped bar |
| `DriveIcon` | label | title, kind | icon: "disk" | A disk drive at the right edge of the deskTop: the disk icon, the drive letter (kind:) and the disk's name below; .selected() inverts the open disk's name |
| `FileIcon` | label | title | icon: "document" | A file on a notepad page: its 24 × 21 icon (icon: geowrite, geopaint, desktop, geos-boot, preferences, calculator, notepad, picture; a document by default), its name below; .selected() inverts it |
| `GeoPaintToolbox` | vstack |  |  | geoPaint's tool palette down the left of the screen: IconButton tools (icon: tool-move, tool-select, tool-pencil, tool-line, tool-brush, tool-text, tool-rect, tool-frect, tool-oval, tool-foval, tool-eraser, tool-fill) two by two, the selected one inverted, then the color and Undo buttons |
| `GeosInfo` | dialog | title | buttons: ["OK"], icon: "commodore-logo", inline: true, message: "Copyright 1988 Berkeley Softworks", primary: "OK", title: "GEOS 64 Version 2.0", variant: "about" | The geos menu's GEOS info box: the Commodore logo, the version and the copyright line |
| `IconButton` | button | icon, label |  | A GEOS icon: a picture (the first argument, as in the geoPaint toolbox), or a rounded box with a bold label (label: OK, CANCEL, YES, NO, OPEN, DISK); .selected() inverts it |
| `MenuBar` | toolbar |  |  | The horizontal menu bar: a box at the top left of the screen as wide as its titles, the titles separated by dotted rules |
| `MenuItem` | menuitem | label |  | A menu item, each separated from the next by a dotted rule; .highlighted() inverts it, .disabled() greys it |
| `MenuTitle` | menu | label | caret: false | A menu title; MenuTitle("file", open: true) { MenuItem(…) } draws its menu open below it, the title inverted |
| `Notepad` | card | title, subtitle | subtitle: "8 files    124 K bytes used    41 K bytes free" | The disk notepad: the disk's name on the striped title bar with the close box at its right, the files and bytes on the line below; its NotepadPage holds the files |
| `NotepadPage` | hstack | kind |  | A page of the notepad: up to eight file icons in two rows of four, the page number (the first argument) at the bottom, the dog-eared lower-left corner that turns the page |
| `PatternPalette` | hstack |  |  | geoPaint's pattern palette along the bottom of the screen: IconButton patterns (icon: pattern-black, pattern-white, pattern-grey, pattern-dots, pattern-lines, pattern-columns, pattern-diagonal, pattern-bricks), the current one inverted |
| `PrinterIcon` | label | title | icon: "printer", title: "Commodore" | The printer in the border area, the selected printer driver's name below |
| `Ruler` | divider |  |  | geoWrite's ruler: tick marks every eighth and quarter of an inch across the page |
| `TextField` | textfield | label, text |  | A text field of a dialog box: a black-bordered box with the text and the cursor |
| `WasteBasket` | label | title | icon: "wastebasket", title: "waste basket" | The waste basket at the right of the border area |

<!-- end catalogue: geos -->

## ionic — Ionic

<!-- catalogue: ionic — generate with `mockitdown elements ionic --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `IonAccordion` | accordion | title |  | An accordion: its header item and, when open (expanded: true), its content |
| `IonAccordionGroup` | vstack |  | alignment: "stretch", spacing: 0, variant: "accordiongroup" | A group of accordions; value: names the open one |
| `IonActionSheet` | dialog | title | variant: "action-sheet" | An action sheet: header: and buttons: rising from the bottom, the cancel button apart in the iOS mode |
| `IonAlert` | dialog | title | variant: "alert" | An alert: header:, subHeader:, message: and buttons:, centred over a scrim |
| `IonApp` | vstack |  | alignment: "stretch", spacing: 0 | The app's root: fills the device and holds the tabs, the split pane or a page |
| `IonAvatar` | avatar | name |  | An avatar: a round picture (src:) or the initials of name: |
| `IonBackButton` | button | label | kind: "back", label: "Back", systemImage: "chevron.left", variant: "clear" | The back button: the chevron and the previous page's title in the iOS mode, the arrow alone in the Material mode |
| `IonBadge` | badge | text | color: "primary" | A badge: its text on a coloured ground; color: |
| `IonBreadcrumbs` | breadcrumb | items |  | Breadcrumbs: the path's items with separators, the last one current |
| `IonButton` | button | label | variant: "solid" | A button: fill: .solid, .outline or .clear, expand: .block or .full, shape: .round, size: .small or .large, color:; icon: alone for an icon button |
| `IonButtons` | hstack |  | spacing: 0 | A group of toolbar buttons (slot start, end, primary or secondary) |
| `IonCard` | card | title |  | A card: an image:, then IonCardHeader and IonCardContent; title: and subtitle: as a shorthand |
| `IonCardContent` | vstack |  | alignment: "leading", spacing: 8 | A card's content |
| `IonCardHeader` | vstack |  | alignment: "leading", spacing: 4 | A card's header: its subtitle and title |
| `IonCardSubtitle` | text | content | variant: "cardsubtitle" | A card's subtitle: small capitals in the iOS mode |
| `IonCardTitle` | text | content | variant: "cardtitle" | A card's title |
| `IonCheckbox` | checkbox | label |  | A check box: round in the iOS mode, square in the Material mode |
| `IonChip` | chip | label |  | A chip: grey, outline: true for an outlined one, color:, icon: |
| `IonCol` | vstack |  | alignment: "leading" | A grid column: size: 1 to 12 of the row's 12 columns, else an equal share |
| `IonContent` | scroll |  |  | The page's scrolling content; color: .light gives the grouped background inset lists sit on |
| `IonDatetime` | calendar |  |  | A date and time picker shown inline: the month and its days; value: the chosen date |
| `IonFab` | vstack |  | alignment: "center", position: "bottom", side: "end", spacing: 8 | A floating action button's container: vertical: .bottom or .top, horizontal: .end, .start or .center |
| `IonFabButton` | fab | icon | inline: true | A floating action button: its icon on a primary circle; size: .small |
| `IonFooter` | vstack |  | alignment: "stretch", spacing: 0 | The page's footer, holding a toolbar |
| `IonGrid` | vstack |  | alignment: "stretch", spacing: 0 | The grid: rows of columns on a 12-column layout (fixed: true caps its width) |
| `IonHeader` | vstack |  | alignment: "stretch", spacing: 0 | The page's header, holding its toolbars; collapse: .condense makes it the iOS mode's large title inside IonContent, which the Material mode hides; translucent: true blurs the content under the iOS bar |
| `IonIcon` | icon | name |  | An Ionicon: its outline form in the iOS mode, its sharp form in the Material mode |
| `IonImg` | image | name |  | An image (src:, alt:) |
| `IonInput` | textfield | label |  | A text input: label: and placeholder:, labelPlacement: .floating, .stacked or .fixed, fill: .outline or .solid in the Material mode |
| `IonItem` | listitem | title |  | An item: its label, start: and end: content, note:, detail: true for the chevron, button: true for a tappable row |
| `IonItemDivider` | text | content | variant: "divider" | A divider between groups of items: its label on a shaded band |
| `IonItemOption` | button | label | color: "primary", variant: "option" | An option behind a sliding item: a coloured button the item's height |
| `IonItemSliding` | hstack |  | alignment: "center", spacing: 0 | A sliding item shown slid open: the item, then its options |
| `IonLabel` | text | content |  | An item's label |
| `IonList` | list |  |  | A list of items; inset: true rounds it and sets it in from the edges, lines: .none, .inset or .full draws the item lines |
| `IonListHeader` | text | content | variant: "listheader" | A list's header: bold in the iOS mode, its button: at the end |
| `IonLoading` | dialog | message | variant: "loading" | A loading indicator: its spinner and message in a box over the page |
| `IonMenu` | sidebar | title | variant: "menu" | The side menu: its header and list of pages, beside the content in an IonSplitPane |
| `IonMenuButton` | button |  | iconOnly: true, kind: "menu", systemImage: "line.3.horizontal", variant: "clear" | The menu button: three lines that open the side menu |
| `IonModal` | dialog | title | variant: "sheet" | A modal: a card stacked over the page in the iOS mode (variant card), or a sheet from the bottom (variant sheet) |
| `IonNote` | text | content | variant: "note" | A note: grey secondary text, at an item's end |
| `IonPopover` | dialog | title | variant: "popover" | A popover: a small menu pointing at its trigger |
| `IonProgressBar` | progress |  |  | A progress bar: value: 0 to 1, type: .indeterminate |
| `IonRadio` | radio | label |  | A radio: a check mark in the iOS mode, a circle in the Material mode |
| `IonRadioGroup` | radiogroup | label |  | A group of radios; value: names the checked one |
| `IonRange` | slider | label |  | A range: the track and the knob, pin: true for the value, ticks: true with snaps: |
| `IonRefresher` | progress |  | kind: "spinner" | The refresher pulled down above the content: its spinner while it refreshes |
| `IonRow` | hstack |  | alignment: "top", spacing: 0 | A grid row |
| `IonSearchbar` | textfield | placeholder | kind: "search", placeholder: "Search" | A search bar: grey and rounded in the iOS mode, a raised field in the Material mode; showCancelButton: .always |
| `IonSegment` | segmented |  |  | A segment: a grey bar with a raised selection in the iOS mode, tabs with an underline in the Material mode; value: names the selected one |
| `IonSegmentButton` | text | content |  | A segment's button: its label, value: when it differs |
| `IonSelect` | select | label |  | A select: its label and value, the chevron after them; interface: .alert, .actionSheet or .popover |
| `IonSkeletonText` | skeleton |  | lines: 1 | A skeleton line standing in for loading text; animated: true |
| `IonSpinner` | progress |  | kind: "spinner" | A spinner: the iOS mode's lines, the Material mode's circle; name: .lines, .circular, .dots, .crescent |
| `IonSplitPane` | split |  |  | The split pane: the menu beside the content on a wide screen |
| `IonTabBar` | tabs |  | placement: "bottom" | A tab bar on its own: its IonTabButtons, icon above label |
| `IonTabButton` | tab | label |  | A tab: its icon above its label (icon:, badge:), holding the tab's page |
| `IonTabs` | tabs |  | placement: "bottom" | Tabs with the tab bar at the bottom: each IonTabButton holds its page; selection: names the selected tab |
| `IonTextarea` | textfield | label | kind: "multiline" | A multi-line text input |
| `IonThumbnail` | image | name | variant: "thumbnail" | A thumbnail: a square picture, 56 points in an item |
| `IonTitle` | text | content | font: "headline" | A toolbar's title; size: .large is the iOS mode's large title (34 points, bold) |
| `IonToast` | toast | message |  | A toast: a short message with an optional button, at the bottom (position: .top, .middle) |
| `IonToggle` | toggle | label |  | A toggle: the iOS switch in the iOS mode, the Material switch in the Material mode |
| `IonToolbar` | appbar | title |  | A toolbar: the title centred in the iOS mode and leading in the Material mode, buttons in start: and end: (primary:, secondary:), a color: background |

<!-- end catalogue: ionic -->

## irix — IRIX 6.5

<!-- catalogue: irix — generate with `mockitdown elements irix --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AboutIrix` | card | title | title: "About This System" | The About This System window: the SGI logo at its top left, then the machine, its processor and memory, and the IRIX version |
| `Alert` | dialog | message, title | buttons: ["OK"], icon: "info", primary: "OK", severity: "info", title: "Desktop", variant: "alert" | A Motif message box in a 4Dwm frame titled by title: (or by the first argument when message: is given): its icon at the left (icon: info, warning, error, help), the message, the buttons along the bottom; inline: true draws it in place |
| `CameraIcon` | label | title | icon: "camera", kind: "device", title: "camera" | The video capture tool on the desktop: the camera over its name; .iconSize(_:) scales it |
| `CdromIcon` | label | title | icon: "cdrom", kind: "device", title: "CDROM" | The CD-ROM drive on the desktop: the drive with its disc over the name; .iconSize(_:) scales it |
| `ContentViewer` | vstack |  |  | The Content Viewer pane at the bottom of a Directory View: a dark grey pane previewing the selected file |
| `Desk` | card | title |  | One desk in the Desktop Overview: its name over a small picture of the desktop; .selected() for the current desk |
| `DeskWindow` | vstack |  |  | A window's outline inside a Desk; size it with .frame(width:height:) |
| `DesktopOverview` | card | title | title: "Desks Overview" | The Desks Overview window: a MenuBar first spans its top (Overview, Desk, Window, Help), then the desks (Desk) as small labelled rectangles in a row, each holding its windows' outlines (DeskWindow), the current desk (.selected()) outlined in yellow |
| `DirectoryView` | card | title |  | A Directory View, the file manager: a 4Dwm window with its menu bar, the path field with the drop pocket at its left, the icon-size roller (a vertical Thumbwheel) at the left of the IconView, an optional ContentViewer pane at the bottom; subtitle: the count of files shown, along the bottom |
| `DumpsterIcon` | label | title | icon: "dumpster", kind: "file", title: "dumpster" | The dumpster on the desktop, where files are dragged to be removed; .iconSize(_:) scales it |
| `FileIcon` | label | title | icon: "file", kind: "file" | A file: the vector page icon over its name (icon: file, image, movie, jot, winterm, executable); .iconSize(_:) scales it |
| `FolderIcon` | label | title | icon: "folder", kind: "file" | A folder: the vector folder icon over its name, on the desktop or in a Directory View; .iconSize(_:) scales it |
| `HomeIcon` | label | title | icon: "home", kind: "file" | The user's home folder on the desktop, named for the user: the vector folder icon over its name; .iconSize(_:) scales it |
| `IconView` | hstack |  |  | The icons of a Directory View in rows on its teal ground (FolderIcon, FileIcon) |
| `IrixDesktop` | canvas |  |  | The IRIX Interactive Desktop: the blue background; an unpositioned Toolchest stands at its top left and unpositioned desktop icons line up down its right edge; place windows with .position(x:y:) |
| `JotWindow` | card | title |  | The window of jot, the IRIX text editor: a 4Dwm window, its menu bar (a MenuBar first: File, Edit, Search, Format, Help) over the white text |
| `MenuBar` | toolbar |  |  | A window's Motif menu bar: MenuTitle children, Help at the right |
| `MenuTitle` | button | label | variant: "menutitle" | A menu's title in a window's menu bar, its mnemonic underlined; .highlighted() while its menu is open |
| `MicIcon` | label | title | icon: "mic", kind: "device", title: "microphone" | The audio capture tool on the desktop: the microphone over its name; .iconSize(_:) scales it |
| `MinimizedIcon` | label | title | icon: "executable", variant: "minimized" | A minimised application on the desktop: a square grey tile holding its picture, its name in a bar below (icon: one of the pack's icons) |
| `OptionMenu` | select | label |  | A Motif option menu: a raised button holding the choice and the small bar that marks an option menu |
| `SgiLogo` | icon | name | name: "sgiLogo", variant: "logo" | The SGI logo of the IRIX 6.5 era: the cube of interlocking tubes |
| `SystemManager` | card | title |  | The System Manager window: a MenuBar first (File, Help), then the categories in the teal pane at the left (a VStack: the heading, then Links with their bullets, .selected() green for the chosen one) and the chosen category's page at the right (a VStack of its tasks); subtitle: the status line along the bottom |
| `Thumbwheel` | slider | label | orientation: "horizontal", variant: "thumbwheel" | SGI's thumbwheel: a ribbed wheel seen edge on, in a sunken slot, with its home button (orientation: horizontal or vertical; showValue: true writes the value beside it) |
| `Toolchest` | card | title | title: "Toolchest" | The Toolchest at the top left of the desktop: a title bar over a vertical menu of ToolchestMenu titles (Desktop, Selected, Find, System, Help and the user's applications), each opening a submenu; .inactive() greys its title bar |
| `ToolchestMenu` | menu | label | caret: false | One title of the Toolchest, a raised Motif button with the drawer at its right; open: true drops its submenu at its right (MenuItems, .submenu() for one leading on, a nested ToolchestMenu cascading further); the System menu opens with the SGI logo (SgiLogo) |
| `WinTerm` | card | title |  | A winterm terminal window: a 4Dwm window whose content is the shell's text in the fixed-width font |
| `Window` | card | title |  | A 4Dwm window: the bevelled frame with its resize corners, the title bar with the window-menu button at its left, the title, and the minimise and maximise buttons at its right; the active window's frame and title bar in the khaki title colour, .inactive() grey; a MenuBar first in its content spans the top |

<!-- end catalogue: irix -->

## mantine — Mantine

<!-- catalogue: mantine — generate with `mockitdown elements mantine --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Accordion` | vstack |  | alignment: "stretch", spacing: 0, variant: "default" | Accordion: AccordionItem children; variant .default, .contained, .filled or .separated; radius: |
| `AccordionItem` | accordion | title |  | Accordion item: its control (title, icon:) and, with expanded: true, its panel |
| `ActionIcon` | button | icon | iconOnly: true, variant: "filled" | Action icon: a square button holding an icon; variants as Button; size "xs" (18), "sm" (22), "md" (28, the default), "lg" (34) or "xl" (44); color:, radius: |
| `ActionIconGroup` | toolbar |  | variant: "buttongroup" | Action icon group: ActionIcon children joined in a row |
| `Alert` | alert | title | variant: "light" | Alert: title, message: (or content), icon:; variant .light (default), .filled, .outline, .default, .transparent or .white; color:, radius:, withCloseButton: true |
| `Anchor` | link | label, href |  | Anchor: a link in the primary colour; size: as Text, c: a palette, underline: .always |
| `AppShell` | vstack |  | alignment: "stretch", spacing: 0 | App shell: AppShellHeader across the top, AppShellNavbar, AppShellMain and AppShellAside side by side, AppShellFooter across the foot; fills the screen |
| `AppShellAside` | vstack |  | alignment: "stretch", spacing: 12 | Aside of an AppShell: a column at its end behind a line, 280 points wide |
| `AppShellFooter` | hstack |  | spacing: 16 | Footer of an AppShell: one row across its foot behind a line |
| `AppShellHeader` | hstack |  | spacing: 16 | Header of an AppShell: one row across its top, 60 points high, behind a line |
| `AppShellMain` | vstack |  | alignment: "stretch", spacing: 16 | Main area of an AppShell: the page's content, 16 points inside |
| `AppShellNavbar` | sidebar |  |  | Navigation bar of an AppShell: NavLink children; title:, header: and footer:, width: (260) |
| `Autocomplete` | select | label | variant: "default" | Autocomplete: a text input with suggestions, open: true; arguments as Select |
| `Avatar` | avatar | name | variant: "light" | Avatar: name gives the initials, src:, icon:; variant .light (default), .filled, .outline, .default, .transparent or .white; size "xs" (16), "sm" (26), "md" (38, the default), "lg" (56) or "xl" (84); color:, radius: |
| `AvatarGroup` | toolbar |  | variant: "avatars" | Avatar group: overlapping Avatar children, each ringed in the page colour |
| `Badge` | badge | text | variant: "filled" | Badge: capitals on a pill; variant .filled (default), .light, .outline, .dot, .default, .white, .transparent or .gradient; size "xs" to "xl"; color:, radius:, icon: |
| `Blockquote` | labeled | content |  | Blockquote: the quotation on its palette's light ground beside its bar, cite: below; color:, icon: is not drawn |
| `Box` | vstack |  | alignment: "stretch", spacing: 0 | Box: a plain block; padding, background and border by modifiers |
| `Breadcrumbs` | breadcrumb | items |  | Breadcrumbs: the path, the last item the current page |
| `Burger` | button |  | icon: "line.3.horizontal", iconOnly: true, variant: "burger" | Burger: the menu button's three lines; opened: true draws the cross; size "xs" to "xl" |
| `Button` | button | label | variant: "filled" | Button: variant .filled (default), .light, .outline, .subtle, .default, .white, .transparent or .gradient; size "xs" (30), "sm" (36, the default), "md" (42), "lg" (50), "xl" (60) or "compact-xs" to "compact-xl"; color:, radius:, leftSection: and rightSection: (icons), loading: |
| `ButtonGroup` | toolbar |  | variant: "buttongroup" | Button group: buttons joined in a row; orientation .vertical stacks them |
| `Calendar` | calendar |  | firstWeekday: 1 | Calendar: one month, its weeks from Monday (firstWeekday: 0 from Sunday); value: the day chosen |
| `Card` | card | title |  | Card: title, subtitle:, image:, content and actions:; withBorder: true, shadow: .xs to .xl, padding of 16; radius: |
| `CardSection` | vstack |  | alignment: "stretch", spacing: 8 | Card section: content that reaches the Card's edges; withBorder: true draws its line |
| `Center` | zstack |  |  | Center: its content in the middle of it |
| `Checkbox` | checkbox | label | variant: "filled" | Checkbox: label, checked: true or .indeterminate; variant .filled (default), .outline or .light; size "xs" to "xl"; color:, radius:, error: true |
| `CheckboxCard` | listitem | title | checked: false | Checkbox card: a bordered card to choose, its check box before title and description:; checked: true |
| `CheckboxGroup` | section | label |  | Checkbox group: Checkbox children below each other under a label; description: |
| `Chip` | chip | label | variant: "outline" | Chip: a choice as a pill, checked: true with its tick; variant .outline (default), .light or .filled; size "xs" to "xl"; color:, radius: |
| `ChipGroup` | toolbar |  | variant: "plain" | Chip group: Chip children in a row |
| `CloseButton` | button |  | icon: "xmark", iconOnly: true, variant: "close" | Close button: the cross alone; size as ActionIcon |
| `Code` | badge | text | variant: "code" | Inline code; color: gives it a palette's ground (a block of code is a CodeBlock) |
| `CodeHighlight` | code | code | lineNumbers: false | Code highlight: code, language: |
| `Collapse` | accordion | title | variant: "collapse" | Collapse: a control and the content it shows, opened: true |
| `ColorInput` | textfield | label | icon: "circle.fill", variant: "default" | Color input: a colour's value beside its swatch, drawn in the palette of color:; arguments as TextInput |
| `ColorPicker` | swatches | label |  | Color picker: the swatches: a colour is chosen from, value: the one chosen |
| `Container` | vstack |  | alignment: "stretch", spacing: 16 | Container: the page column, centred, 960 points wide at most (size "xs" 540, "sm" 720, "lg" 1140, "xl" 1320) |
| `CopyButton` | button | label | variant: "filled" | Copy button: copies a value; copied: true shows it done, in teal, as the documentation's example does |
| `DataList` | list |  |  | Data list: DataListItem children, label beside value |
| `DataListItem` | labeled | label, value |  | Data list item: label and value |
| `DateInput` | datepicker | label | firstWeekday: 1, variant: "default" | Date input: a date typed or chosen; arguments as DatePickerInput |
| `DatePicker` | datepicker | label | firstWeekday: 1 | Date picker: label, value: and the time of the core's DatePicker; .datePickerStyle(.graphical) shows the month, its weeks from Monday |
| `DatePickerInput` | datepicker | label | firstWeekday: 1, variant: "default" | Date picker input: label, value: (2026-12-15), placeholder:; arguments as TextInput |
| `Dialog` | dialog | title | closable: true, variant: "corner" | Dialog: a small panel at the corner of the page, which stays usable: title, message:, content and actions: |
| `Divider` | divider |  | variant: "solid" | Divider: label:, orientation .vertical, variant .solid (default), .dashed or .dotted, size "xs" to "xl" |
| `Drawer` | dialog | title | closable: true, position: "left", variant: "drawer" | Drawer: a panel at the side of the dimmed page, position: .right (or .left, the default); size as Modal |
| `Dropzone` | dropzone | label |  | Dropzone: where files are dropped: label, hint:, icon: |
| `EmptyState` | emptystate | title |  | Empty state: icon:, title, description: and actions |
| `Fieldset` | section | legend | variant: "default" | Fieldset: a legend in the border around its inputs; variant .default, .filled or .unstyled |
| `FileButton` | button | label | variant: "filled" | File button: a button that opens the file chooser; arguments as Button |
| `FileInput` | textfield | label | variant: "default" | File input: the file's name or a placeholder; arguments as TextInput |
| `Flex` | hstack |  | spacing: 0 | Flex: children in a row without a gap; gap:, align: |
| `Grid` | grid |  | spacing: 16 | Grid: GridRow children or columns: n; gutter: 16 |
| `Group` | hstack |  | spacing: 16 | Group: children in a row, gap: 16 without it; justify by a Spacer() |
| `Highlight` | text | content |  | Highlight: text whose words between ** are marked; color: |
| `HoverCard` | card | title | variant: "hovercard" | Hover card: what a target shows on hover, on the same panel |
| `Image` | image | src |  | Image: src, radius:, fit by .resizable().scaledToFill() |
| `Indicator` | zstack |  |  | Indicator: a dot (or label: by a Badge) at the corner of its content; color:, size of 10 points; processing: true |
| `InputField` | text | content | variant: "placeholder" | The text field inside a TagsInput or PillsInput, showing its placeholder |
| `JsonInput` | textfield | label | kind: "multiline", variant: "default" | JSON input: a Textarea for JSON in the monospaced font; error: when it does not parse |
| `Kbd` | kbd | keys |  | Keyboard key: a key or a list of keys; size "xs" to "xl" |
| `List` | list |  |  | List: ListItem children; type .unordered draws bullets and .ordered numbers, without it rows; size "xs" to "xl" |
| `ListItem` | listitem | title |  | List item: title, subtitle:, icon: in the bullet's place, trailing: |
| `Loader` | progress |  | kind: "spinner", variant: "oval" | Loader: type .oval (default), .bars or .dots; size "xs" (18), "sm" (22), "md" (36), "lg" (44) or "xl" (58); color: |
| `LoadingOverlay` | zstack |  | emphasis: true | Loading overlay: a loader over its dimmed content; visible: false takes it away |
| `MantineProvider` | vstack |  | alignment: "stretch" | The provider around an application: draws nothing of its own; primaryColor: (or color:) sets the palette of everything in it |
| `Mark` | text | content |  | Mark: highlighted text; color: one of the palettes, yellow without it |
| `Menu` | menu | label | variant: "default" | Menu: its target button and, with opened: true, its MenuLabel, MenuItem and MenuDivider children; variant of the target |
| `MenuDivider` | divider |  |  | Line between MenuItem children |
| `MenuItem` | menuitem | label |  | Menu item: label, icon:, rightSection: (its shortcut), color: .red for a dangerous one, disabled: true |
| `MenuLabel` | text | content | variant: "menulabel" | Label above some MenuItem children |
| `Modal` | dialog | title | closable: true, variant: "dialog" | Modal: title, content and actions: over the dimmed page; size "xs" (320), "sm" (380), "md" (440, the default), "lg" (620) or "xl" (780); radius: |
| `MultiSelect` | select | label | variant: "default" | Multi select: value: a list, each drawn as a Pill in the input; other arguments as Select |
| `NativeSelect` | select | label | variant: "default" | Native select: the browser's own select in Mantine's input; arguments as Select |
| `NavLink` | navitem | label | variant: "light" | Nav link: label, icon:, badge:, selected: true (or active:), nested NavLink children with expanded: true (or opened:); variant .light (default), .filled or .subtle; color: |
| `Notification` | toast | title | closable: true, position: "bottomTrailing" | Notification: title, message:, icon: in a round of the palette or else a bar at its side, color:, with its close button |
| `NumberInput` | textfield | label | kind: "number", trailingIcon: "selector", variant: "default" | Number input: a number with the two steps inside its end; prefix:, suffix:; arguments as TextInput |
| `Option` | text | content |  | Option of a Select, MultiSelect, Autocomplete or NativeSelect |
| `Pagination` | pagination |  |  | Pagination: total: pages, value: the current one; size "xs" (22) to "xl" (44), "md" (32) the default; color:, radius: |
| `Paper` | card | title | variant: "paper" | Paper: a ground for anything; withBorder: true, shadow: .xs to .xl, radius: |
| `PasswordInput` | textfield | label | kind: "password", trailingIcon: "eye", variant: "default" | Password input: hidden characters and the button that shows them; arguments as TextInput |
| `Pill` | chip | label | variant: "pill" | Pill: a value in a gray pill, withRemoveButton: true; size "xs" to "xl" |
| `PillGroup` | toolbar |  | variant: "plain" | Pill group: Pill children in a row |
| `PillsInput` | section | label | variant: "default" | Pills input: the input TagsInput and MultiSelect are made of: Pill children and an InputField |
| `PinInput` | kbd | keys |  | Pin input: a box for each character of keys, "" for an empty one; size as TextInput; error: true |
| `Popover` | card | title | variant: "popover" | Popover: content on a bordered panel with the arrow that points at its target |
| `Progress` | progress | label |  | Progress: value: 0 to 100; size "xs" (3) to "xl" (16), "md" (8) the default; color:, radius:, striped: true, label:, showValue: true |
| `Radio` | radio | label | variant: "filled" | Radio: label, checked: true; size "xs" to "xl"; color: |
| `RadioCard` | listitem | title | checked: false | Radio card: a bordered card to choose, its radio before title and description:; checked: true |
| `RadioGroup` | radiogroup | label | variant: "filled" | Radio group: Radio children or options:, value:; orientation .horizontal; variant .filled (default), .outline or .light; size "xs" to "xl" |
| `RangeSlider` | slider |  |  | Range slider: value: [from, to], min:, max:; size "xs" to "xl"; color: |
| `Rating` | rating | value |  | Rating: value: of count: (5); size "xs" to "xl"; color: |
| `RingProgress` | progress |  | kind: "circular" | Ring progress: value: 0 to 100, label: or showValue: true in its centre; 120 points wide, .frame(width:) for another size; color: |
| `SegmentedControl` | segmented | items |  | Segmented control: data, value:; size "xs" to "xl"; color: fills the chosen segment; fullWidth by .frame(maxWidth: .infinity) |
| `Select` | select | label | variant: "default" | Select: label, value:, placeholder:, Option children or data:, open: true shows the options with the chosen one ticked; arguments as TextInput |
| `SemiCircleProgress` | progress |  | variant: "accessoryCircular" | Semicircle progress: value: 0 to 100, label: or showValue: true at its foot; 200 points wide, .frame(width:) for another size; color: |
| `SimpleGrid` | grid |  | columns: 2, spacing: 16 | Simple grid: cols: n equal columns, 16 points apart (spacing:) |
| `Skeleton` | skeleton |  |  | Skeleton: lines:, avatar: true, image: true, or shape: .circle or .rectangle |
| `Slider` | slider |  |  | Slider: value:, min:, max:, label:; size "xs" to "xl"; color: |
| `Spoiler` | vstack |  | alignment: "leading", spacing: 4 | Spoiler: long content cut, with the link that shows the rest written as an Anchor below |
| `Spotlight` | dialog |  | variant: "spotlight" | Spotlight: the command palette over the page: a SpotlightSearch, SpotlightAction children, SpotlightGroup around some of them and SpotlightFooter |
| `SpotlightAction` | listitem | title |  | Action of a Spotlight: title, description:, icon:, selected: true, trailing: |
| `SpotlightFooter` | hstack |  | spacing: 16 | Foot of a Spotlight, dimmed behind a line |
| `SpotlightGroup` | section | title |  | Actions of a Spotlight under a small label |
| `SpotlightSearch` | textfield | placeholder | kind: "search", variant: "unstyled" | The search field at the top of a Spotlight: placeholder:, value: |
| `Stack` | vstack |  | alignment: "stretch", spacing: 16 | Stack: children below each other, gap: 16 without it; align: |
| `Stat` | stat | label, value |  | Stat: label, value, change: with its arrow, caption:, icon: |
| `Stepper` | steps | steps |  | Stepper: titles or [title:, description:], active: (counted from 0); size "xs" to "xl"; orientation .vertical, color:. Given a label or a value and no steps it is the core's number stepper |
| `Switch` | toggle | label | variant: "switch" | Switch: label, checked: true, description:; size "xs" to "xl"; color:, radius: |
| `Table` | table |  |  | Table: columns:, rows: or TableRow children; striped: true, withTableBorder: true, withColumnBorders: true, highlightOnHover; selectable: true with selectedRows: |
| `Tabs` | tabs | items | placement: "top", variant: "default" | Tabs: TabsTab (or Tab) children or items, value:; variant .default (a line), .outline or .pills; orientation .vertical; color:, radius: |
| `TabsTab` | tab | label |  | Tab of Tabs: its label, icon: and the panel's content |
| `TagsInput` | section | label | variant: "default" | Tags input: label and description: above an input holding a Pill for each value and an InputField for the next; error: true |
| `Text` | text | content |  | Text: size: "xs" (12) to "xl" (20), "md" (16) the default; fw: 400 to 900, c: "dimmed", "bright" or a palette, tt: .uppercase |
| `TextInput` | textfield | label | variant: "default" | Text input: label, description: (above the input), placeholder:, value:, error: (its text in red below), required: (or withAsterisk:); variant .default, .filled or .unstyled; size "xs" (30) to "xl" (60), "sm" (36) the default; leftSection:, rightSection: |
| `Textarea` | textfield | label | kind: "multiline", variant: "default" | Textarea: several lines of text (rows:); arguments as TextInput |
| `ThemeIcon` | button | icon | iconOnly: true, variant: "filled" | Theme icon: an icon on a coloured ground, not a button; variants as Button; size as ActionIcon; color:, radius: |
| `TimeInput` | datepicker | label | kind: "time", variant: "default" | Time input: label, value: ("09:30"); arguments as TextInput |
| `Timeline` | timeline |  |  | Timeline: TimelineItem children, active: true on those reached, whose bullets and lines are filled; color: |
| `TimelineItem` | timelineitem | title |  | Timeline item: title, description:, icon: in its bullet, active: true, time:, color:; content below |
| `Title` | text | content | level: 1 | Title: order: 1 (34 points, the default) to 6 (14), or size:; c: a palette |
| `Tooltip` | tooltip | label |  | Tooltip: label over its target; position: .top (default), .bottom, .left or .right; color: |
| `Tree` | tree |  |  | Tree: TreeItem children, nested ones a branch |

<!-- end catalogue: mantine -->

## news — NeWS

<!-- catalogue: news — generate with `mockitdown elements news --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ArrayItem` | segmented | items |  | Choices side by side in a frame, the chosen one white on black: ArrayItem(["Thin", "Thick", "Grid"], selection: "Thick") |
| `Backgammon` | card | title | kind: "window", title: "Backgammon" | Sun's Backgammon: a LiteWindow with the panel of buttons and messages (BackgammonPanel) over the board (BackgammonBoard), each outlined |
| `BackgammonBoard` | card | title, subtitle | subtitle: "computer 0", title: "you 0" | The Backgammon board, 600 by 400 points: the two players' names, each with its score, down the left edge, and 24 BackgammonPoints in two halves of six either side of the bar, the upper row from the left, then the lower |
| `BackgammonPanel` | hstack |  |  | The panel over the Backgammon board: its LiteButtons in rows, then the messages (Text) on lines of their own after a Divider() |
| `BackgammonPoint` | badge | size, variant | size: 0, variant: "gold" | A point of the Backgammon board with the pieces on it: BackgammonPoint(3, .gold), one to five of them, .gold or .brown; BackgammonPoint() is empty |
| `ColorCube` | card | title | kind: "window", title: "32 Hues & 10 Saturations at Intensity= 1" | The Color Cube demo: 32 hues across and 10 saturations down, as the 225 colours of the screen show them |
| `Console` | card | title | kind: "window", title: "Console", variant: "end" | The console: a ScrollWindow with the system's messages, the grey caret after the last of them |
| `CycleItem` | checkbox | label |  | A check box of the toolkit, the check standing out of its box: CycleItem("Play Forever", isOn: true) |
| `ItemPanel` | vstack |  |  | A panel of the toolkit's items: LiteButton, CycleItem, ArrayItem, SliderItem, TextItem and MessageItem, their labels bold |
| `LiteButton` | button | label |  | A button of the toolkit: its label in a capsule; .highlighted() while it is pressed |
| `LiteIcon` | label | title | icon: "workstation" | A closed window: a white square of 64 points, its picture over its name, which is the host's for a terminal (icon: another of the pack's pictures) |
| `LiteMenu` | menu | label | caret: false | A pop-up menu: MenuItem and LiteMenu children, centred. Without a title it is the menu itself, as it pops up under the mouse; with one it is an item of the menu that holds it, followed by =>, and open: true shows it pulled right over its parent |
| `LiteWindow` | card | title | kind: "window" | A window of the Lite toolkit: a white border of 14 points between two thin outlines, the title centred in it in italic, the circular close control at the top left and the stretch control at the bottom right. The window in use is told only by being drawn last; .closed() draws it as its icon |
| `LoadAverage` | card | title | kind: "window", title: "load average" | psload: the load over the last ten minutes as a graph in a LiteWindow, over the rule at its middle (a Sparkline of the loads; without one the machine is idle) |
| `MenuItem` | menuitem | label |  | An item of a LiteMenu: .submenu() for one that opens a menu, followed by =>; .highlighted() for the chosen one, white on black with the menu's pointer over its left end |
| `MessageItem` | labeled | label, value |  | A message of the toolkit: its bold label before its text: MessageItem("Message:", "Button Pressed!") |
| `NewsDesktop` | canvas |  |  | The workstation's screen: the plain blue-green desktop with the windows, clocks, icons and menus it holds. What is not placed stands at its top left corner, moved from there by .offset(x:y:); .position(x:y:) places a centre. Icons (LiteIcon, a .closed() window) that are not placed line up along the bottom edge from the left, as the root menu's Tidy does |
| `RootMenu` | menu |  | caret: false | The menu of the desktop, NeWS's launcher. Without items it shows its seven: Applications, Demos, All Windows, SunView1, User Interface, Repair and Exit NeWS, each opening a submenu |
| `RoundClock` | canvas | hour, minute | level: 6, side: 37, variant: "fancy" | roundclock, a round canvas directly on the desktop, with no window: RoundClock(hour: 6, minute: 37). The fancy one has a white face in a grey ring, a yellow mark at twelve and two broad blue hands; variant: .plain has twelve ticks and thin hands. Best square |
| `ScrollWindow` | card | title | kind: "window", variant: "start" | A LiteWindow whose right and bottom borders are scroll bars: a grey trough, an arrow at each end and a white box as the thumb, at the start; variant: .end puts the vertical thumb at the end, as after scrolling to the last line |
| `SliderItem` | slider | label | showValue: true | A slider of the toolkit: its bold label before a thin line, the value above the mark that hangs from it: SliderItem("Lines:", value: 10, in: [0, 60]) |
| `Terminal` | code | code | title: "sun terminal emulator", variant: "terminal" | psterm, the terminal emulator: a LiteWindow with the session in the fixed-width font and the cursor, a black block, after its last line. The title names the terminal it emulates: sun, h19, vt100 |
| `TextItem` | textfield | label |  | A text field of the toolkit: its bold label before the text, which stands on a rule: TextItem("Record File", text: "/tmp/NeWS.journal") |

<!-- end catalogue: news -->

## newton — Apple Newton

<!-- catalogue: newton — generate with `mockitdown elements newton --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AppIcon` | label | title | icon: "note" | An application in the Extras drawer: its 32-point icon above its name (icon: names, dates, note, calculator, clock, connection, prefs, help, inbox, outbox, works, formulas, styles, setup, calls, time-zones, dock, extensions); .selected() inverts the name |
| `ButtonBar` | hstack |  |  | The button bar along the bottom of the screen: the ButtonBarItems Names, Dates, Extras, Undo, Find and Assist, each an icon above its name, then the KeyboardButton and the ButtonBarClock at the right |
| `ButtonBarClock` | text | content | content: "10:42" | The time at the right end of the button bar |
| `ButtonBarItem` | label | title | icon: "extras" | A button of the button bar: its icon above its name (icon: names, dates, extras, undo, find, assist); .selected() inverts it while its application is open |
| `CheckBox` | checkbox | label |  | A check box: a square, a check mark in it when on (isOn: true), its label at the right |
| `CloseBox` | button | label | label: "Close", variant: "close" | The close box: an X in a circle, at the right of a StatusBar or the bottom right of a slip |
| `DateHeader` | text | content |  | Dates' header across the top of the day: the date in bold between the arrows to the previous and next day |
| `ExtrasDrawer` | vstack |  |  | The Extras drawer: its FolderTab (the folder of icons shown) across the top, the AppIcons in rows of four with their names, and its StatusBar along the bottom |
| `FolderTab` | label | title | title: "Unfiled Notes" | The folder tab at the top right of an application: the folder shown (Unfiled Notes, All Icons) on a tab above a rule across the screen, with the down arrow of its list |
| `Ink` | text | content |  | Handwriting left as ink: the words in a pen-like hand, as the Newton keeps unrecognised writing |
| `InputLine` | textfield | label |  | An input line: its label in bold at the left, the text written on a dotted line after it |
| `Keyboard` | kbd | keys | keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "del", "tab", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]", "caps", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'", "return", "shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/", "shift", "opt", "space", "\u2190", "\u2192"] | The keyboard slip: the typewriter keyboard's keys in five rows in a slip with rounded corners |
| `KeyboardButton` | label | title | icon: "keyboard", title: "" | The keyboard button at the right of the button bar, which opens the Keyboard slip |
| `MessagePad` | canvas |  |  | The MessagePad's screen: the open application (a Notepad, the ExtrasDrawer, Dates' day) fills it above the ButtonBar along its bottom; slips and the Keyboard float over it with .position(x:y:) |
| `NewtonInfo` | dialog | title | icon: "newton-logo", inline: true, message: "\u00a9 1992\u20131997 Apple Computer, Inc.", title: "Newton OS 2.1", variant: "about" | The About slip of the Extras drawer's info button: the Newton logo, the version and the copyright |
| `Note` | vstack |  |  | A note on the Notepad's lined page: its NoteRule (the date) first, then typed Text and handwritten Ink |
| `NoteRule` | text | content | content: "11/23" | The rule above a note: a bar across the page with the note's date in a tab at its left |
| `Notepad` | vstack |  |  | The Notepad: a lined page under its FolderTab (the folder at the top right), its Notes one below the other, each under a NoteRule carrying its date, and the StatusBar along its bottom |
| `Picker` | select | label |  | A picker: its label preceded by a diamond, the choice after it; open: true shows its list in a bordered box with a check mark on the chosen item |
| `RadioButton` | radio | label |  | A radio button: a circle, filled when chosen (isOn: true), its label at the right |
| `Slip` | dialog | title |  | A slip: a floating box in a thick black border with rounded corners, its title at the top and the close box (an X in a circle) at its bottom right; centred over the screen, inline: true draws it in place |
| `StatusBar` | hstack |  |  | An application's status bar along its bottom: the clock (Icon("clock")) at the left, the application's TextButtons and Pickers, then the action (envelope) and filing (folder) buttons and the CloseBox at the right |
| `TextButton` | button | label |  | A text button: its word in a rounded rectangle with a one-point border; .selected() inverts it |

<!-- end catalogue: newton -->

## palm — Palm OS

<!-- catalogue: palm — generate with `mockitdown elements palm --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Alert` | dialog | title | icon: "alert-info", variant: "alert" | An alert: a modal form at the bottom of the screen, its title across the top in a black bar, the icon at the left (icon: alert-info, alert-confirm, alert-warning, alert-error), the message and its buttons along the bottom; inline: true draws it in place |
| `AppIcon` | label | title | icon: "memo" | An application in the Launcher: its icon above its name (icon: address, calc, datebook, expense, hotsync, mail, memo, prefs, security, todo, welcome); .selected() inverts the name |
| `BatteryGauge` | progress |  | value: 0.8 | The battery gauge in the Launcher's title: a small battery filled to its charge (value: 0 to 1) |
| `Button` | button | label |  | A button: its word in a rounded rectangle with a one-pixel frame; .selected() inverts it while it is tapped |
| `CategoryTrigger` | button | label | label: "All", variant: "popup" | The category pop-up trigger at the right of a form's title: a down triangle before the category's name (All, Business, Personal, Unfiled) |
| `CheckBox` | checkbox | label |  | A check box: a square frame, a check mark in it when on (isOn: true), its label at the right |
| `Field` | textfield | label |  | A text field: its text on a dotted grey line, a label in bold before it; kind: "multiline" lines every row, as Memo Pad's page |
| `Form` | vstack |  |  | A form, the screen of an application: its FormTitle first, then its fields, lists and tables, and its Buttons along the bottom (after a Spacer) |
| `FormTitle` | toolbar | title |  | The form's title: the title in white bold in a black tab at the top left, a black rule continuing across the rest of the top; its children (a CategoryTrigger, the BatteryGauge, PushButtons) sit at the right, above the rule |
| `Keyboard` | kbd | keys | keys: ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "\u2190", "tab", "a", "s", "d", "f", "g", "h", "j", "k", "l", "'", "\u21b5", "cap", "z", "x", "c", "v", "b", "n", "m", ",", ".", "-", "shift", "space", "/", "abc", "123", "Int'l"] | The on-screen keyboard: its keys in four rows in a frame, the abc, 123 and Int'l choices at the end |
| `Launcher` | vstack |  |  | The Applications launcher: its FormTitle (the time, the BatteryGauge and the CategoryTrigger at the right), then the AppIcons in rows of four with their names below |
| `List` | list |  |  | A list: rows of text, the selected one inverted; .variant("popup") frames it as the list a PopupTrigger opens |
| `MenuBar` | toolbar |  |  | The menu bar, dropped over the form's title by the silkscreen's Menu icon: MenuTitles in a framed bar, one open (open: true) with its MenuItems |
| `MenuItem` | menuitem | label |  | A menu item; shortcut: the letter written after the command stroke, drawn at the item's right; .highlighted() inverts it |
| `MenuTitle` | menu | label | caret: false | A menu's title in the MenuBar; open: true drops its MenuItems below it, the title inverted |
| `PalmInfo` | dialog | title | icon: "palm-logo", inline: true, message: "\u00a9 1994\u20132000 Palm, Inc.", title: "Palm OS 3.5", variant: "about" | The Palm OS splash shown at a reset: the Palm logo, the version and the copyright |
| `PalmScreen` | canvas |  |  | The Palm V's face: the 160 x 160 screen (320 x 320 points) showing the open Form or the Launcher, above the SilkscreenArea; an unpositioned MenuBar drops over the title at the top left, an Alert sits at the bottom of the screen, and the Keyboard floats over it with .position(x:y:) |
| `PopupTrigger` | button | label | variant: "popup" | A pop-up trigger: a down triangle before the current choice, which opens a List over the form |
| `PushButton` | button | label | variant: "push" | A push button: its word or icon in a square box, inverted when selected (.selected()); a PushButtonGroup sets them side by side |
| `PushButtonGroup` | hstack |  |  | Push buttons side by side, their frames touching, only the selected one inverted |
| `ScrollBar` | slider |  | orientation: "vertical", variant: "scrollbar" | A scroll bar: an upright grey track with the up and down arrows at its ends and a black car showing the position (value: 0 to 1) |
| `SelectorTrigger` | button | label | variant: "selector" | A selector trigger: the value (a date, a time) in a dotted grey box; tapping it opens a dialog |
| `SilkscreenArea` | hstack |  |  | The silkscreen below the screen, printed in dark grey: the Applications and Menu icons at the left, the Graffiti writing area with its letter and number halves, the Calc and Find icons at the right |
| `Table` | table |  |  | A table: rows of cells with no grid, each row's text cells on a dotted grey line, as Date Book's day and To Do's items |

<!-- end catalogue: palm -->

## perq — PERQ

<!-- catalogue: perq — generate with `mockitdown elements perq --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ArrowPad` | shape |  |  | The four arrows round a dot that move the character in its grid |
| `ButtonLegend` | vstack |  |  | What the four buttons of the tablet's puck do, at the bottom left of the screen: four Text (upper left, upper right, lower left, lower right) joined by lines to a diamond of four dots |
| `CircuitChip` | card | title, part |  | An integrated circuit of a drawing: a framed box with its type and its part number in the middle and its PinRow down the two sides |
| `CircuitSymbol` | shape |  |  | A small sign of a DP drawing: .ground a triangle, .ring the inversion at a pin, .connector a pointed tag for a connector, .handle the black square on a wire that is selected |
| `ConfirmBox` | card | title | title: "CONFIRM" | The box that asks to confirm an action: the black band reading CONFIRM over YES and NO, one per line; the answer picked is .highlighted() |
| `DrawingPackage` | zstack |  | alignment: "topLeading" | DP, the Drawing Package: its PerqWindow windows placed with .offset(x:y:), the ButtonLegend at the bottom left and the StatusLine rows along the bottom |
| `FontChar` | text | content |  | A character of the font; .selected() inverts it |
| `FontEditor` | zstack |  | alignment: "topLeading" | The Font Editor's screen: its name at the top, a FontGrid with one character enlarged and its FontWidthLine, OptionBox, ConfirmBox and PosWindow panels, the ArrowPad, FontLabels and the FontTable; place them with .offset(x:y:) |
| `FontGrid` | zstack |  | alignment: "topLeading" | One character enlarged: a grid of 8-point squares on its base line; its black pixels are FontPixels |
| `FontLabels` | hstack |  |  | The strip of small labels above the FontTable, 32 points apart: characters and their codes in octal |
| `FontPixels` | shape |  |  | A run of black pixels of a FontGrid, 8 points a pixel: .frame(width:height:) and .offset(x:y:) |
| `FontTable` | grid |  | columns: 15 | The font's characters, 15 to a row; the one being edited is .selected(). variant: .large sets them as a 45-point font, each in a cell 51 points wide |
| `FontWidthLine` | shape |  |  | The dotted line that marks the character's width on a FontGrid, held by the round handle at its foot |
| `LogicGate` | card | title, part |  | A gate of a DP drawing with its type inside and its part number at its upper right, 37 points square unless given a frame: .and, .nand, .or or .nor, the inverting ones with a ring at the output |
| `MenuItem` | menuitem | label |  | A command of a PopUpMenu, centred, or of an OptionBox or ConfirmBox, at the left; .highlighted() inverts the one under the pointer, .selected() the one chosen |
| `OptionBox` | card | title |  | A box of the Font Editor's panel: the black band with its name over its choices (MenuItem, the one in force .selected()) or its value (Text) |
| `Pepper` | card | title, time | title: "Pepper V1.4" | Pepper, the text editor, over the whole screen: the title line, a PepperStatus and a PepperFile |
| `PepperField` | labeled | label, value |  | A text Pepper holds, in braces: the one to search for, its replacement, what was killed and what is selected |
| `PepperFile` | card | title |  | The file being edited: its number and name in a white box on a band of the 50 % pattern, with the black bar that stands for the whole file and the mark of the part shown, over the text beside its margin |
| `PepperLine` | text | content |  | A line of the text; .selected() inverts what the mouse has selected, caret: true puts the black caret after it |
| `PepperStatus` | vstack |  |  | Pepper's status: the mode's line, then PepperField rows in two columns |
| `PerqScreen` | zstack |  | alignment: "topLeading" | The whole 768 x 1024 display, white: a POS program owns it. With a TitleLine and a ShellLog it is the command screen, framed by a hairline; a PopUpMenu, pointer or window is placed over it with .offset(x:y:) from the top-left corner |
| `PerqWindow` | card | title |  | A window of DP: a border of the 50 % pattern round the drawing, the close box (a cross) at its upper left corner, the resize box at its upper right, a split box at its lower left, the file's name and the grid in white gaps of the lower border. variant: .magnified shows the drawing at twice the size, its letters unchanged; a ZStack(alignment: .topLeading) holds a drawing placed with .offset(x:y:). Later windows lie over earlier ones |
| `PinRow` | labeled | label, value |  | Two opposite pins of a CircuitChip: the name at its left side and the one at its right |
| `PopUpMenu` | card | title | title: "Pick a command:" | The shell's pop-up menu: a black band with the title, a wavy rule where the list begins, the commands centred one per line and the small scroll bar in the black band at its foot. Give it a height and the list is cut off there, to be scrolled; scrollCursor: true hangs the scroll-shaped cursor on the bar |
| `PosWindow` | card | title |  | The window most POS programs draw: a black band with its title in white over a white rectangle with a hairline frame; detail: is set at the band's right |
| `ShellLine` | text | content |  | One line of the log: .output (the default) what a program writes, .command typed after the dithered prompt arrow, .listing file names in columns of 20 characters (\t moves to the next), .prompt the arrow alone; caret: true puts the underline caret after it |
| `ShellLog` | vstack |  | alignment: "leading" | The shell's log under the title line: its ShellLine rows, 13 points apart; spaces are kept, so tables are set with them |
| `SignalName` | text | content |  | A word of a DP drawing, such as the signal a wire carries; .selected() inverts it |
| `StatusLine` | text | content |  | A status line at the foot of a program's screen, such as DP's command and the file it asks for |
| `TitleLine` | card | title, system, time | subtitle: "POS F.1  a-boot", title: "sys:User>Guest>" | The black line across the top of the screen: the current path (or the program) at its left, the system and the boot name near its centre, the date and time (or the program running) right of them, in white |
| `Wire` | shape |  |  | A wire of a DP drawing, one point thick: .frame(width:height:) with 1 as one of the two, placed with .offset(x:y:). DP draws by inverting, so where two wires cross or meet the point is white |

<!-- end catalogue: perq -->

## riscos — RISC OS 3

<!-- catalogue: riscos — generate with `mockitdown elements riscos --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ActionButton` | button | label |  | An action button: a light grey box with a black border |
| `BumpIcon` | button | icon | variant: "bump" | A bump icon beside a writable icon: a light blue box with a white arrow ("arrow-left", "arrow-right", "arrow-up", "arrow-down") |
| `CheckIcon` | checkbox | label |  | A check (option) icon: a small white square, starred in dark blue when on (isOn: true) |
| `DefaultActionButton` | button | label | variant: "default" | The default action button (Return chooses it): an extra black outline round the action button |
| `Desktop` | canvas |  |  | The RISC OS desktop: the mid grey pinboard behind the windows, the IconBar along the bottom when left unpositioned; place windows, menus and pinned icons with .position(x:y:) |
| `Dialogue` | dialog | title | variant: "dialogue" | A dialogue box: a window with its back and close icons and title, the icons on its light grey work area, its action buttons at the bottom right (actions:); centred on the screen, inline: true draws it in place |
| `DiscIcon` | label | title | icon: "floppy", kind: "device", title: ":0" | A disc or filing system on the left of the icon bar, its name below: DiscIcon(":0") the floppy drive, DiscIcon("HardDisc4", icon: "harddisc"), DiscIcon("RAM", icon: "ramdisc"), DiscIcon("Apps", icon: "apps") |
| `ErrorBox` | dialog | message | buttons: ["OK", "Cancel"], primary: "OK", title: "Error from Filer", variant: "error" | An error box: "Error from …" as its title, the message centred, OK and Cancel; centred on the screen, inline: true draws it in place |
| `FilerIcon` | label | title | icon: "file-text" | A file, directory or application in a Filer window (or pinned on the desktop): the large icon (icon: directory, application, file-text, file-obey, file-basic, file-sprite, file-draw, file-data, or an application's own) over its name; .selected() inverts the name |
| `FilerWindow` | card | title |  | A Filer window: the directory's path as its title, the window furniture of Window, the FilerIcon children in rows of large icons on the light grey work area |
| `IconBar` | hstack |  |  | The icon bar along the bottom of the screen, light grey under a black rule: the disc and filing system icons (DiscIcon) at the left, the applications' icons (IconBarIcon) at the right, the Acorn (TaskManagerIcon) last |
| `IconBarIcon` | label | title | icon: "application" | A running application's icon on the icon bar (icon: edit, draw, paint, calc, alarm, help, configure, palette); a title below it when given |
| `Menu` | menu | label | caret: false | A RISC OS menu, popped up at the pointer by the middle button: Menu("Edit", open: true) { MenuItem(…) } draws its title in a grey bar above the items; Divider() separates groups; closed, it is a menu button |
| `MenuItem` | menuitem | label |  | A menu item, black on white: checked: true draws the tick at its left, .submenu() the arrow at its right of an item leading to a submenu or a dialogue box, .highlighted() inverts it |
| `OptionIcon` | radio | label |  | An option (radio) icon: a diamond, its centre green when chosen (isOn: true) |
| `SaveBox` | dialog | message | buttons: ["OK"], icon: "file-text", inline: true, primary: "OK", title: "Save as:", variant: "save" | The save dialogue: the file's icon to drag to a Filer window, the writable name (the first argument) and OK; icon: the file type's icon |
| `Slider` | slider | label |  | A slider: a red bar in a white box with a black border, as in !Configure |
| `TaskManager` | card | title | title: "Task Manager" | The Task Manager's window (the Acorn icon's Task display): the application tasks, then the memory, each a ProgressView with its size as currentValueLabel and a red bar |
| `TaskManagerIcon` | label | title | icon: "acorn-logo" | The Acorn logo at the right end of the icon bar: the Task Manager's icon |
| `Toolbox` | vstack |  |  | Draw's toolbox down the left of its window: ActionButton(icon:) children (tool-line, tool-polygon, tool-curve, tool-closed-curve, tool-move, tool-rect, tool-ellipse, tool-text, tool-select); .selected() marks the tool in use |
| `Window` | card | title |  | A RISC OS window: from the left of its title bar the back and close icons, the title centred, the toggle-size icon at the right; scroll bars on the right and bottom with arrows at both ends, the adjust-size icon at the bottom right; .focused() gives the window with the input focus its cream title bar; .variant("document") a white work area |
| `WritableIcon` | textfield | text |  | A writable icon: white with a black border; .focused() shows the red caret |

<!-- end catalogue: riscos -->

## slds — Salesforce Lightning

<!-- catalogue: slds — generate with `mockitdown elements slds --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Activity` | timeline |  |  | Activity Timeline of ActivityItem entries |
| `ActivityItem` | timelineitem | title |  | Activity Timeline item; icon: "standard:task", "standard:event", "standard:email" or "standard:log_a_call" gives its colour |
| `AppLauncher` | card | title | title: "App Launcher" | App Launcher: the panel the waffle opens, holding AppTile items |
| `AppTile` | listitem | title |  | App Launcher tile: the app's icon, name and description |
| `Avatar` | avatar | name |  | Avatar: a user's initials or picture; size: "x-small", "small", "medium" or "large" |
| `Badge` | badge | text | variant: "default" | Badge: .default, .inverse, .lightest, .success, .warning or .error |
| `Button` | button | label | variant: "neutral" | Button: .neutral, .brand, .outline-brand, .destructive, .text-destructive, .success, .stateful (selected: true shows the check mark) or .base |
| `ButtonGroup` | toolbar |  | variant: "group" | Button Group: joined buttons |
| `ButtonIcon` | button | icon | iconOnly: true, variant: "border-filled" | Button Icon: .border-filled, .border, .bare, .container or .brand, e.g. ButtonIcon("settings") |
| `ButtonMenu` | menu | label |  | Menu: a button or, with icon: only, an icon button opening a dropdown of MenuItem entries |
| `Card` | card | title |  | Card: header with icon: and actions:, body, and footer: { Link("View All") } |
| `Checkbox` | checkbox | label |  | Checkbox: label, checked: true |
| `Combobox` | select | label |  | Combobox (picklist): label, value:, options:, open: true |
| `DataTable` | table |  |  | Data Table: columns:, rows: or TableRow children; selectable: true, selectedRows: [1], sortColumn: "Name"; RowActions() ends a row |
| `DatePicker` | datepicker | label |  | Datepicker: an input with the event icon; selection: "2026-12-18" |
| `ExpandableSection` | accordion | title | expanded: true | Expandable Section of a record's details |
| `GlobalHeader` | appbar | search | search: "Search\u2026" | Global Header: the Salesforce logo, the global search in the centre, HeaderAction icons, the notifications bell and the user's avatar at the right |
| `HeaderAction` | button | icon | iconOnly: true, variant: "header" | Global Actions item: an icon button of the GlobalHeader, e.g. HeaderAction("setup") |
| `Highlights` | hstack |  | alignment: "top" | Compact layout of a record: RecordField items in a row under the PageHeader |
| `Input` | textfield | label |  | Input: label, value:, placeholder:, required: true, helpText:, error: |
| `Link` | link | label, destination |  | Link in the brand colour |
| `ListView` | card | title |  | List View: object:, the list's name with its switcher, info:, actions: and a ListViewFilters row over a DataTable |
| `ListViewFilters` | appbar |  | search: "Search this list\u2026" | Row of a ListView with the list's search field and its ButtonIcon controls |
| `MediaObject` | listitem | title |  | Media Object (tile): an object icon beside a title and its details |
| `Modal` | dialog | title | closable: true | Modal: title in the header, body, footer: buttons, the close button above its corner |
| `NavigationBar` | appbar | title | navigationIcon: "utility:apps" | Global Navigation (context bar): the App Launcher's waffle, the app's name and its NavigationTab items |
| `NavigationItem` | navitem | label |  | Link of a VerticalNavigation; selected: true marks the current page |
| `NavigationTab` | button | label | variant: "navigation" | Item of the NavigationBar; selected: true underlines the current tab, menu: true adds its chevron |
| `PageBody` | vstack |  | alignment: "stretch" | The page below the navigation bar, on the Cosmos background: 12px gutters and gaps |
| `PageHeader` | card | title | variant: "record" | Page Header: object:, title, icon: and actions:, with Highlights below (record); .objectHome and .relatedList for the other layouts |
| `Path` | steps | steps |  | Path: the stages as chevrons; current: is the index of the current stage, the ones before it are complete |
| `Pill` | chip | label | removable: true, variant: "pill" | Pill: a selected record or value with its remove button |
| `ProgressBar` | progress | label |  | Progress Bar: value: 0…1 (or total:) |
| `Radio` | radio | label |  | Radio: label, checked: true |
| `RecordField` | labeled | label, value | variant: "read" | Record Layout item (record form): .read shows label over value, .edit the value in an input |
| `RecordLayout` | grid | columns | columns: 2 | Record Layout: RecordField items in columns, each label over its value |
| `RowActions` | button | icon | icon: "utility:down", iconOnly: true, size: "x-small", variant: "border-filled" | Row-level actions: the button with a down arrow at the end of a DataTable row |
| `ScopedNotification` | alert | message |  | Scoped Notification: a message inside a region; severity: "info", "success", "warning" or "error" |
| `ScopedTabs` | tabs | items | placement: "top", variant: "scoped" | Scoped Tabs: the boxed tabs of a region of a page |
| `SearchInput` | textfield | placeholder | kind: "search" | Input of type search |
| `Spinner` | progress |  | kind: "spinner" | Spinner: the ring of dots shown while a region loads; size: "small", "medium" or "large" |
| `StandardIcon` | icon | name |  | Standard object icon on its coloured tile: StandardIcon("standard:account") |
| `Tabs` | tabs | items | placement: "top", variant: "default" | Tabs: .default (underlined) or .scoped (boxed) |
| `Textarea` | textfield | label | kind: "multiline" | Textarea: label, value:, placeholder:, rows: |
| `Toast` | toast | message | closable: true, position: "top", variant: "info" | Toast: .success, .error, .warning or .info, at the top of the page |
| `Toggle` | toggle | label | offText: "Inactive", onText: "Active" | Checkbox Toggle: the track with its check mark over Active or Inactive |
| `Tooltip` | tooltip | text |  | Tooltip: the text in a dark bubble over its anchor |
| `Tree` | tree |  |  | Tree: TreeItem branches and leaves |
| `VerticalNavigation` | sidebar | title |  | Vertical Navigation: sections of NavigationItem links |
| `VerticalNavigationSection` | section | title |  | Titled group of a VerticalNavigation |

<!-- end catalogue: slds -->

## visi-on — Visi On

<!-- catalogue: visi-on — generate with `mockitdown elements visi-on --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `ArchiveItem` | listitem | title, kind, date |  | A line of Archives: the name (13 characters), Folder or Document, the date and time; .selected() inverts the line. ArchiveItem("[ NEW ]") is the line that makes a new one |
| `Archives` | card | title, path | status: "[ARCHIVES]/", subtitle: "Archives", title: "Archives" | Archives, the file manager: the path in an inverted line, then the folders and documents as ArchiveItem rows, over its prompt and commands |
| `CalcSheet` | spreadsheet | rows |  | The worksheet: lettered columns 72 points wide and numbered rows, black on white, the cells white on black; cell: is the selected one, inverted with its column and row, and entry: what the entry line at the foot shows after its name |
| `CalcWindow` | card | title | subtitle: "Calc", title: "Calc" | Visi On Calc: a CalcSheet over the prompt and Calc's commands; variant: .full fills the screen |
| `ClosedWindow` | card | title |  | A window set aside by CLOSE: a white box with the V and its name, cut off at the screen's edge. On a VisiOnScreen the boxes stack down the upper right corner. variant: .system leaves the V out |
| `Command` | menuitem | label |  | A command of a window or of GlobalCommands; .highlighted() inverts the one under the pointer |
| `GlobalCommands` | card |  |  | The commands that apply to every window, black on white along the bottom of the screen: HELP, CLOSE, OPEN, FULL, FRAME, OPTIONS, TRANSFER and STOP unless its own Command items are given, as to invert the one picked with .highlighted(). message: adds the line above it in which Visi On asks what to do next |
| `GraphWindow` | card | title | subtitle: "Graph", title: "Graph" | Visi On Graph: one of the core charts (LineChart, AreaChart, BarChart, PieChart), in white lines and hatching on black with its legend at the right, over the prompt and Graph's commands |
| `HelpTopic` | listitem | title |  | A subject of the Help window after its triangle; choosing the triangle shows the subject. .selected() inverts the triangle |
| `Pointer` | shape |  |  | The mouse pointer, an arrow pointing up, white with a black edge; place it with .offset(x:y:) |
| `Ruler` | text | content | content: "L...+T...1T...+T...2T...+T...3T...+T...4T...+T...5T...+T...6T...R" | Word's ruler: the left margin L, dots, a plus every half inch, a tab stop T and the inch |
| `ServiceItem` | listitem | title |  | A line of the Services window: an application after the V; variant: .system is a service of Visi On itself, such as Archives, without the V and after a blank line. .selected() inverts it |
| `ServicesWindow` | card | title | subtitle: "Services", title: "Services" | The Services window of the Applications Manager: what is installed, as ServiceItem rows, over the prompt Services and the commands start, install, remove, Printing, Drives, messages and exit, as many as fit; commands: gives others |
| `VisiLogo` | shape |  |  | The VisiCorp V alone, in the colour of the text, 63 x 54 points unless given a frame |
| `VisiOnScreen` | zstack |  | alignment: "topLeading" | The whole 640 x 400 screen: the striped desktop. Windows are placed on it with .offset(x:y:) from the top-left corner, later ones over earlier ones; GlobalCommands finds its place along the bottom and ClosedWindow boxes stack down the upper right corner |
| `VisiOnWindow` | card | title |  | A window: the V and the name in a white title bar, the black interior, then the prompt line (prompt:) and the command line (commands: { Command("create") }), black on white. .inactive() draws it with the single frame of a window that is not the active one. variant: .system leaves the V out, as Visi On does for its own windows (Services, Archives, Help) and for a window the user named; .full fills the screen without a frame or a title, as FULL does |
| `WordParagraph` | text | content |  | A paragraph of a WordText: **bold**, *italic* text as Word showed it, .underline() for an underlined one; caret: true puts the underline caret after it |
| `WordStatus` | hstack |  |  | Word's status fields, white on black in a white line: Overtype or Insert, the page, the line, Text, and the document's name, each a Text |
| `WordText` | vstack |  | alignment: "leading" | The text of a Word document, white on black between white margins; its lines are 22 points apart, the right margin marks each paragraph's end and, below the text, the lines that are empty |
| `WordWindow` | card | title | subtitle: "Word", title: "Word" | Visi On Word: WordStatus, Ruler and WordText over the prompt and Word's commands; variant: .full fills the screen |

<!-- end catalogue: visi-on -->

## wince — Windows CE (Pocket PC)

<!-- catalogue: wince — generate with `mockitdown elements wince --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `Button` | button | label |  | A push button: its word on grey in a one-pixel black frame, inverted while pressed (.selected()) |
| `CheckBox` | checkbox | label |  | A check box: a square white box in a black frame, a check in it when on (isOn: true) |
| `ComboBox` | select | label |  | A combo box: the choice in a white box with the grey arrow button at its right |
| `CommandBar` | toolbar |  |  | The command bar along the bottom of the screen, grey: NewMenu at the left, the CommandBarMenus, the CommandBarButtons and, after a Spacer, the InputPanelButton at the right |
| `CommandBarButton` | button | label |  | A button of the command bar: its icon on the bar's grey, sunken when selected (.selected()) |
| `CommandBarMenu` | menu | label | caret: false | A menu name in the command bar; open: true opens its MenuItems upwards, over the program, the name inverted |
| `DateTimePicker` | datepicker | label |  | A date picker: the date in a white box with the arrow button at its right, which drops a month calendar |
| `DayStrip` | hstack |  |  | Calendar's header under the navigation bar: the date, then the week's day letters (Text), the day shown selected (.selected()) in the dark blue |
| `Edit` | textfield | label |  | An edit box: white in a one-pixel black frame; kind: "multiline" for several lines; .variant("document") is a program's document area, borderless to the screen's edges, as in Pocket Word and Notes |
| `InputPanel` | kbd | keys | keys: ["123", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "=", "\u2190", "Tab", "q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]", "CAP", "a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'", "Shift", "z", "x", "c", "v", "b", "n", "m", ",", ".", "/", "\u21b5", "Ctl", "\u00e1\u00fc", "`", "\\", " ", "\u2193", "\u2191", "\u2190", "\u2192"] | The input panel's keyboard above the command bar: 60 white keys in five rows on grey, 160 points tall |
| `InputPanelButton` | button |  | icon: "sip", kind: "sip" | The input-panel button at the right of the command bar: the keyboard with its up arrow, sunken while the InputPanel is up (.selected()) |
| `ListView` | list |  |  | A list view: rows of text with their icons on white, the selected row in the dark blue with white text |
| `MessageBox` | dialog | title | icon: "alert-info", variant: "messagebox" | A message box: a framed box in the middle of the screen, its title in a blue bar across its top, the icon at the left of the message (icon: alert-info, alert-question, alert-warning, alert-error) and the buttons below |
| `NavigationBar` | appbar | title | logo: "windows-logo" | The navigation bar across the top of the screen, a dark blue gradient: the Start flag and the title in white bold at its left, then its children at the right: the connectivity and speaker icons (Icon("connectivity"), Icon("speaker")), the time (Text) and, in dialogs and settings, the OkButton |
| `NewMenu` | menu | label | caret: false, kind: "new", label: "New" | New at the left of the command bar, with the up arrow that opens the list of new items |
| `Notification` | dialog | title | icon: "reminder", variant: "notification" | A notification: a white bubble below the navigation bar pointing up at it, its title in bold, the message and its buttons (Snooze, Dismiss) |
| `OkButton` | button | label | label: "ok", variant: "ok" | The ok button at the right of the navigation bar: "ok" in white in a circle; kind: "close" draws the close X of a program instead |
| `PocketPC` | canvas |  |  | The Pocket PC's 240 x 320 screen (480 x 640 points): the NavigationBar across the top, the open program or the TodayScreen, an InputPanel when it is up, and the CommandBar along the bottom; an unpositioned StartMenu drops below the navigation bar at the left, a MessageBox sits in the middle and a Notification under the bar |
| `RadioButton` | radio | label |  | A radio button: a white circle in a black frame, a black dot in it when chosen (checked: true) |
| `RecentPrograms` | hstack |  |  | The Start menu's top row: the icons of the programs used last (MenuItem(icon:) each), on a grey band |
| `ScrollBar` | slider |  | orientation: "vertical", variant: "scrollbar" | A scroll bar: an upright grey track with its arrow buttons at its ends and the grey thumb in a frame (value: 0 to 1) |
| `StartMenu` | menu |  | caret: false, open: true | The Start menu, dropped from the Start flag below the navigation bar: a white framed list with the RecentPrograms first, the programs with their icons, and Programs, Settings, Find and Help after a Divider |
| `TabControl` | tabs |  | placement: "bottom" | A tabbed form: its pages, the tabs at the bottom of the form above the command bar, the selected one white and joined to its page (Tab children) |
| `TodayItem` | listitem | title |  | A row of the Today screen: its icon at the left, its text (title, subtitle) beside it; kind: "date" is the date row at the top, in bold |
| `TodayScreen` | vstack |  |  | The Today screen under the navigation bar, on white: the date row (TodayItem kind: "date") with the Windows flag, the owner's row, then the Calendar, Inbox and Tasks rows, each a TodayItem with its icon, lines between them |
| `TreeView` | tree |  |  | A tree view: items with the plus and minus boxes of their branches and dotted lines |

<!-- end catalogue: wince -->

## xerox-alto — Xerox Alto

<!-- catalogue: xerox-alto — generate with `mockitdown elements xerox-alto --markdown --own` -->

| Element | Role | Arguments | Defaults | Notes |
|---|---|---|---|---|
| `AltoScreen` | zstack |  | alignment: "topLeading" | The whole 606 x 808 display, white: an Alto program owns it and draws no window frame. Holds one program (Executive, Neptune, Bravo or SmalltalkScreen), or parts placed with .position(x:y:) |
| `Bravo` | card | title, status | title: "READY: Select operand or type command" | Bravo, widely regarded as the first WYSIWYG editor: its command line and status line across the top, then one or more BravoWindow |
| `BravoHeading` | text | content |  | A heading of a Bravo document, in bold; .selected() underlines it, .highlighted() inverts it |
| `BravoParagraph` | text | content |  | A justified paragraph of a Bravo document; Text views inside it run on in the line, so one of them can be .selected() (underlined) or .highlighted() (inverted) |
| `BravoWindow` | card | title |  | A Bravo window: a black bar the screen's width with the document's name in white, over its formatted text |
| `BrowserItem` | listitem | title |  | A name in a browser pane; .selected() inverts it (shades it grey in a browser that is not the active window) |
| `BrowserPane` | list |  |  | A list pane of the browser, its names between two short wavy rules; its BrowserItem rows, the chosen one .selected() |
| `CodePane` | vstack |  | alignment: "leading" | The browser's lower pane: the method's text, one Text per line, the first opening with the method's name in bold |
| `DirectoryPath` | text | content |  | The directory and the file names listed, e.g. DirectoryPath("DP0:<SysDir.> \\*.\\*") |
| `Executive` | card | title, subtitle |  | The Executive, the command interpreter: a window of 16 lines across the top of a white screen. The title is its version, the subtitle the disk's line, detail the date and the free pages; ExecutiveLine rows inside |
| `ExecutiveLine` | text | content |  | One line of the Executive: .command is typed after the > prompt, .output (the default) what a program answers, .listing file names in columns (\t moves to the next), .prompt the last line, its > with the caret |
| `FileEntry` | listitem | title |  | A file name; .selected() inverts it, scrollCursor: true puts the double-headed scroll cursor in the scroll area beside it |
| `FileList` | list |  |  | The file names of a panel, between ~~ BEGINNING ~~ and ~~~~~ END ~~~~~ (cut off when the list is longer than its box) |
| `MenuItem` | menuitem | label |  | A command of a pop-up menu; .highlighted() inverts the one under the pointer |
| `Neptune` | vstack |  |  | Neptune, the file manager: first the Start button, then NeptuneMessage, the Quit, Clear and Type buttons and two NeptunePanel |
| `NeptuneButton` | button | label |  | A Neptune button: a thick frame of the 50 % pattern round its centred bold label; .start is the large square one |
| `NeptuneMessage` | vstack |  | alignment: "leading" | Neptune's message box: the state in bold, then what the Red, Yellow and Blue mouse buttons do |
| `NeptunePanel` | card | title |  | One disk: its name, a PanelHeader, the DirectoryPath and its FileList. The second panel of a Neptune mirrors the first |
| `PanelCount` | labeled | label, value |  | A count of the panel header, e.g. PanelCount("Pages", 1609) |
| `PanelHeader` | vstack |  |  | A panel's framed counts: Pages, Files listed, Files selected, Delete, Copy/Rename and Copy (PanelCount), and the Log button |
| `PopUpMenu` | menu |  |  | A pop-up menu: a black-framed white column of centred commands |
| `SmalltalkBrowser` | card | title | title: "Classes" | The system browser: four BrowserPane (class categories, classes, message categories, messages) above a CodePane. The item chosen in each pane is inverted while the browser is the active window, shaded grey while another SmalltalkWindow follows it on the SmalltalkScreen |
| `SmalltalkScreen` | zstack |  | alignment: "topLeading" | The Smalltalk-76 screen: a 50 % dither on which windows overlap; place them with .position(x:y:), the active one last |
| `SmalltalkWindow` | card | title |  | A Smalltalk window: a black-framed white rectangle, its name in bold in a white framed tab above the top-left corner |

<!-- end catalogue: xerox-alto -->

## Revision history

| Version | Date | Change |
|---|---|---|
| 0.2.0 | 2026-11-24 | Page created |
| 0.2.1 | 2026-11-24 | Pack table and element catalogues generated from the shipped packs |
| 0.3.0 | 2026-11-24 | Platform and retro packs added |
| 0.3.1 | 2026-12-15 | Audit (#199): the table and the catalogue sections regenerated for every visible pack (28 packs added since 0.5.0) |
