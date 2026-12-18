# The modern desktop

By 2007 the desktop of the [previous page](mainstream-desktop.md) was complete: windows, menus,
icons, a taskbar or a Dock, and glass drawn by the graphics card. What changed afterwards came mostly
from outside it. The iPhone and the tablets that followed taught people to touch a screen; phones and
laptops gained screens so fine that single pixels could no longer be seen; and more and more programs
ran in a web browser. Each change reached the desktop, and each had to be squared with programs that
had been written for a mouse, a keyboard and a coarser screen.[^b8ux][^retina]

Two threads run through this page. One is the look. Around 2012 the shine, shadows and imitation
materials of the previous decade gave way to flat colour and plain type, and a few years later
translucency came back, this time as a frosted material that takes on the colours behind it.[^nng-flat][^ios7][^yosemite][^fluent]
The other is the toolkit: the set of ready-made parts that programs are built from. Microsoft,
Apple, GNOME and KDE each renewed theirs, and toolkits that run on every system, Qt and Avalonia, grew
up beside them.[^winui][^swiftui][^gtk4][^qt6][^av-about] This page follows the systems, shows each
one that has a pack in a mockup drawn with it, and ends with what they now share: screens of every
density, dark mode, and touch.

## Words used on this page

- **Skeuomorphism**: making things on the screen look like the physical objects they stand for, with
  realistic textures, shadows and gradients: a notepad with paper and a torn edge, a button that seems
  to stand out of the screen.[^nng-skeu]
- **Flat design**: the opposite style, with plain areas of colour, simple shapes and type, and no
  imitation of depth or material. Its critics point out that without shadows and outlines it can be
  hard to tell what can be clicked.[^nng-flat][^nng-flat-ui]
- **Toolkit** (or **UI framework**): the library a program uses to make its windows, buttons, lists
  and menus. A program written with a system's own toolkit looks and behaves like the rest of that
  system and gets its improvements for free; a program written with a toolkit for several systems can
  be built once for all of them.
- **Native and self-drawn**: some toolkits for several systems ask each system to draw the controls,
  or imitate its look closely; others draw every control themselves, so that the program looks the
  same everywhere.[^qstyle][^av-docs]
- **Design system**: a written set of rules and ready-made parts, colours, type, spacing, controls and
  the reasons behind them, that a company publishes so that everything built with it looks and
  behaves alike. Fluent, Material and the GNOME Human Interface Guidelines are examples.[^fluent][^material][^adw]
- **High resolution and scaling**: a screen with many more pixels in the same space. To keep text the
  same size, the system draws everything larger by a scale factor; a program that does not know about
  scaling is stretched like a photograph and looks blurred.[^retina][^dpi]
- **Dark mode**: a setting that turns light backgrounds dark and dark text light, across the system
  and the programs that follow it.[^mojave][^wintheme]
- **Material**: in today's design systems, a kind of surface with its own look, such as Microsoft's
  Mica and Acrylic or Apple's Liquid Glass, often translucent or tinted by what lies behind it.[^mica][^liquidglass]

## Windows 7

Windows 7 went on sale on 22 October 2009. Microsoft presented it as simpler: a redesigned taskbar
that showed a small preview of each window when the pointer rested on its button, and Snap, which
filled half the screen with a window dragged to its left or right edge.[^win7] It kept Vista's
glass and added Windows Touch, so that a person with a touch screen could use their fingers to
scroll, zoom and move things.[^win7] Microsoft later described Windows 7 as the first mainstream
operating system for computers other than phones to build multitouch into the system itself.[^b8ux]

## Windows 8 and Metro

Touch was the reason for what came next. Writing in May 2012, a few months before Windows 8 was
released, the Windows team explained that a desktop built for the mouse, with small targets and
menus, works poorly with fingers, and that touch would become the main way many people used
Windows: they called it "an incredibly important long-term bet".[^b8ux] Their answer was a second
kind of program. Apps in the **Metro style**, which grew out of the design of Windows Media Center
and Windows Phone, filled the screen, had large plain tiles and type in place of window frames and
buttons, and came from a store; the Start screen of live tiles replaced the Start menu.[^b8ux][^win8-arrives]

The old desktop stayed, because it ran the programs people already had, and those programs were
designed for a mouse and keyboard.[^b8ux] So Windows 8, released in October 2012, had two
environments side by side, which Microsoft called "no compromise": the same computer could be used
by touch or with a mouse.[^win8-arrives][^win8-reimagined] The desktop itself was flattened to
match: the team wrote that the faux-realistic glass of Aero now looked dated, and that they had
"moved beyond Aero Glass".[^b8ux]

Many people missed the Start menu. Windows 8.1, a year later, brought back the Start button and let
a person start at the desktop instead of the Start screen.[^win81]

## KDE Plasma

KDE 4.0, released on 11 January 2008, replaced the KDE desktop of the previous page with
**Plasma**, a new desktop shell holding the panel, the menu and the widgets on the desktop, together
with the Oxygen artwork and a window manager, KWin, that could composite windows with the graphics
card.[^kde4] Plasma 5 followed on 15 July 2014, built on Qt 5, with **Breeze**, which KDE described
as "a high-contrast, flat theme", in light and dark variants, and better support for high-resolution
screens.[^plasma5] Plasma 6, released with KDE's applications on 28 February 2024, moved to Qt 6,
made Wayland, the newer way of drawing a Linux desktop, the default, and let the panel float by
default, a little above the edge of the screen.[^kde6]

```mockitdown pack="kde-plasma" device="wide" chrome="none" appearance="both" title="KDE Plasma 6: Dolphin and the floating panel"
// KDE Plasma 6 in Breeze: Dolphin open on Pictures over the wallpaper, the panel floating above the bottom edge with
// its launcher, tasks, system tray and clock.
import Plasma

PlasmaDesktop {
  DesktopFile("Home", icon: "kde.folder.home").position(x: 54, y: 50)
  DesktopFile("Trash", icon: "kde.trash").position(x: 54, y: 140)
  BreezeWindow {
    WindowDecoration("Pictures — Dolphin", icon: "kde.dolphin")
    ToolBar {
      ToolButton(icon: "kde.symbol.back")
      ToolButton(icon: "kde.symbol.forward").disabled()
      ToolButton(icon: "kde.symbol.icons.view")
      ToolButton(icon: "kde.symbol.down")
      Spacer().frame(width: 60)
      Breadcrumb(["Home", "Pictures"])
      ToolButton("Split", icon: "kde.symbol.split")
      ToolButton(icon: "kde.symbol.search")
      ToolButton(icon: "kde.symbol.menu")
    }
    HStack(spacing: 0) {
      PlacesPanel {
        Section("Places") {
          PlacesItem("Home", icon: "kde.symbol.home")
          PlacesItem("Desktop", icon: "kde.symbol.desktop")
          PlacesItem("Documents", icon: "kde.symbol.documents")
          PlacesItem("Downloads", icon: "kde.symbol.downloads")
          PlacesItem("Music", icon: "kde.symbol.music")
          PlacesItem("Pictures", icon: "kde.symbol.pictures").selected()
          PlacesItem("Videos", icon: "kde.symbol.videos")
          PlacesItem("Trash", icon: "kde.symbol.trash")
        }
        Section("Devices") {
          PlacesItem("Internal Drive", icon: "kde.symbol.drive")
        }
      }
      FolderView(columns: 4) {
        FolderItem("Holidays", icon: "kde.folder.pictures")
        FolderItem("Screenshots", icon: "kde.folder.pictures")
        FolderItem("Wallpapers", icon: "kde.folder.pictures")
        FolderItem("Scans", icon: "kde.folder.documents")
      }
    }
    FolderSummary("4 folders")
  }
  .frame(width: 900, height: 520)
  .position(x: 700, y: 330)
  FloatingPanel {
    KickoffButton()
    TaskButton("System Settings", icon: "kde.system.settings")
    TaskButton("Discover", icon: "kde.discover")
    TaskButton("Dolphin", icon: "kde.dolphin").variant(.running).selected()
    TaskButton("Kate", icon: "kde.kate")
    TaskButton("Konsole", icon: "kde.konsole")
    Spacer()
    SystemTray {
      Image(systemName: "kde.symbol.volume")
      Image(systemName: "kde.symbol.bluetooth")
      Image(systemName: "kde.symbol.wired")
      Image(systemName: "kde.symbol.up")
    }
    PanelClock("17:30", "23 Nov 2026")
    ShowDesktopButton()
  }
}
```

Drawn with the [KDE Plasma pack](../packs/kde-plasma.md): the Dolphin file manager in the Breeze
style, its places along the left, and the panel floating above the bottom edge of the screen with the
application launcher, the open programs, the system tray and the clock.

## GNOME 3, GTK 4 and libadwaita

GNOME took a different road. GNOME 3.0, released in 2011, did away with the panel of program buttons
and the menu of earlier versions: a person pressed **Activities**, moved the pointer into the top-left
corner or pressed the Windows key, and the **Activities Overview** showed every open window at once,
with a dash of favourite programs and a search for programs and files.[^gnome3] GNOME 40 of March 2021
laid the overview out in two directions, the workspaces side by side and the grid of programs
below them.[^gnome40]

The toolkit changed too. GTK 4, released on 16 December 2020 after four years of work, renewed how
programs built with it draw, take input and lay out their parts.[^gtk4]
A year later, on 31 December 2021, came **libadwaita** 1.0, a library that adds to GTK 4 the
parts that GNOME's own design guidelines call for, so that a program built with it looks and behaves
like the rest of GNOME; it replaced an earlier library, libhandy.[^adw] GNOME 42 in March 2022 added
a setting that asks programs to use a dark style, which most of GNOME's own programs
follow.[^gnome42][^gnome42-news]

```mockitdown pack="gtk" device="wide" chrome="none" appearance="both" title="GNOME: the Activities overview"
// GNOME's Activities overview: the top bar, the search entry, the workspace with Text Editor and its icon, the next
// workspace at the right edge, and the dash with the pinned applications. Text Editor is running, so it has a dot.
import Adwaita

Shell {
  TopBar {
    ActivitiesButton().selected()
    TopBarClock("Nov 23", "5:30 PM")
    SystemStatus {
      Image(systemName: "gnome.symbol.wired")
      Image(systemName: "gnome.symbol.volume")
      Image(systemName: "gnome.symbol.power")
    }
  }
  Overview {
    OverviewSearch()
    Workspaces {
      Workspace {
        ShellWindow {
          ToolbarView {
            HeaderBar("Garden notes", start: {
              Button(icon: "gnome.symbol.new.tab")
            }) {
              Button(icon: "gnome.symbol.menu")
            }
            TextView("Tomatoes: water every second day.\nBeans: thin out the seedlings.\nOrder seeds for spring.")
          }
        }
        .frame(width: 820, height: 500)
        .position(x: 720, y: 420)
        PreviewIcon("gnome.text.editor").position(x: 720, y: 680)
      }
      Workspace()
    }
    Dash {
      DashItem("Web", icon: "gnome.web")
      DashItem("Calendar", icon: "gnome.calendar")
      DashItem("Files", icon: "gnome.files")
      DashItem("Software", icon: "gnome.software")
      DashItem("Text Editor", icon: "gnome.text.editor").variant(.running)
      DashItem("Calculator", icon: "gnome.calculator")
      ShowAppsButton()
    }
  }
}
```

Drawn with the [GTK 4 pack](../packs/gtk.md): the Activities overview, with the search field at the
top, a text editor in the first workspace, the edge of the next workspace at the right and the dash of
favourite programs below; the editor's header bar, which holds its buttons and title, is drawn by the
program itself in the libadwaita style.

## From skeuomorphism to flat design

In the years after the iPhone, many programs for phones and computers imitated real things: paper,
leather, wood, metal, glass.[^nng-skeu] Around 2012 the fashion turned. The Nielsen Norman Group,
which studies how people use software, dates the popularity of flat design to that time and describes
it as a reaction against three-dimensional, skeuomorphic and realistic styles.[^nng-flat] Microsoft's
Metro was one source of it.[^b8ux]

Apple followed in June 2013 with iOS 7, which it called "completely redesigned": plain type, a new
palette, and distinct layers made visible with translucency and motion.[^ios7] On the Mac, OS X
Yosemite, announced in June 2014, brought what Apple called a "fresh, modern look", with translucent
elements that take on the look of the desktop behind them.[^yosemite] On the web, Bootstrap, a set
of ready-made parts for web pages, announced with version 3 in August 2013 that it
had "gone flat";[^bootstrap3] in June 2014 Google introduced Material Design, flat colour with a
little shadow to show which surface lies above which.[^material][^android-l]

Flat design had a cost. In a study published in 2017 the Nielsen Norman Group found that people took
longer to find things they could click, and were less sure of them, when those things had no visual
signs of being clickable; it recommended a "flat 2.0" that keeps subtle shadows and outlines.[^nng-flat-ui][^nng-flat]
The packs below show this middle way: controls are flat, but keep a faint edge, a shade or a colour
that says what can be pressed.

## AppKit and the Mac, Snow Leopard to Sonoma

**AppKit** is the Mac's toolkit from the NeXT years, under the Aqua look of the previous page. Mac
OS X 10.6 Snow Leopard, on sale from 28 August 2009 for $29, changed little on the surface; Apple
described it as hundreds of refinements, and made it half the size of its predecessor.[^snowleopard]
OS X Lion in July 2011 took ideas from the iPad: new Multi-Touch gestures on the trackpad, programs
that fill the whole screen, Mission Control, which shows everything running, and Launchpad, a grid
of programs like the iPhone's home screen.[^lion]

The look changed with Yosemite in 2014, which made the Mac flat and translucent in the style of iOS
7.[^yosemite] macOS Mojave in 2018 added **Dark Mode** for the whole system, with a way for programs to
follow it.[^mojave] macOS 11 Big Sur, released in November 2020, was what Apple called its biggest
update to design in more than a decade.[^bigsur][^bigsur-rel] The last version drawn before the
next change, macOS 14 Sonoma, came on 26 September 2023 and added widgets on the desktop.[^sonoma]

<div class="history-compare" markdown>

```mockitdown pack="aqua" width="420" height="300" appearance="both" title="Print"
VStack(alignment: .leading, spacing: 12) {
  PopUpButton("Printer:", items: ["Lighthouse LaserWriter"], selection: "Lighthouse LaserWriter").frame(width: 300)
  CheckBox("Collated", checked: true)
  CheckBox("Reverse page order")
  SegmentedControl(label: "Layout:", items: ["1-up", "2-up", "4-up"], selection: 0)
  ProgressIndicator("Preparing pages…", value: 0.55)
  Spacer()
  HStack(spacing: 12) {
    Spacer()
    Button("Cancel")
    DefaultButton("Print")
  }
}
.padding(18)
.frame(maxWidth: .infinity, maxHeight: .infinity)
```

```mockitdown pack="appkit-classic" width="420" height="300" appearance="both" title="Print"
import AppKit

VStack(alignment: .leading, spacing: 12) {
  NSPopUpButton("Printer:", items: ["Lighthouse LaserWriter"], selection: "Lighthouse LaserWriter").frame(width: 300)
  Checkbox("Collated", isOn: true)
  Checkbox("Reverse page order")
  NSSegmentedControl(["1-up", "2-up", "4-up"], selection: "1-up")
  NSProgressIndicator(value: 0.55).frame(width: 260)
  Spacer()
  HStack(spacing: 12) {
    Spacer()
    NSButton("Cancel")
    NSButton("Print").variant(.default)
  }
}
.padding(18)
.frame(maxWidth: .infinity, maxHeight: .infinity)
```

</div>

Drawn with the [Mac OS X Aqua pack](../retro/aqua.md) and the [AppKit pack](../packs/appkit-classic.md):
the same print panel twice, with a pop-up menu, check boxes, a segmented control, a progress bar and
two buttons. Aqua's gel buttons, striped progress bar and pinstriped window became the flat controls,
plain fill and system blue of macOS 14.

## Windows 10 and 11, Fluent and WinUI 3

Windows 10, available from 29 July 2015, brought back the Start menu and was meant to run on PCs,
tablets, phones, the Xbox and the HoloLens headset alike.[^win10] In May 2017, announcing Windows 10's Fall
Creators Update, Microsoft introduced the **Fluent Design System**, built from five ideas: light,
depth, motion, material and scale.[^fluent] Its materials returned to
translucency: Acrylic, a frosted surface that blurs what lies behind it, and later **Mica**, an opaque
surface tinted by the colours of the desktop picture.[^mica]

Windows 11 was announced on 24 June 2021 with a "simplified" design and the Start button moved to
the centre of the taskbar, and was available from 5 October 2021.[^win11][^win11-ga] Its
programs are made with **WinUI 3**, which Microsoft now recommends for new Windows desktop programs and
which brings the Fluent design to them; it is part of the Windows App SDK, whose version 1.0 was
released on 16 November 2021.[^winui][^appsdk] Windows lets a person choose a light or a dark theme,
and programs follow it.[^wintheme]

```mockitdown pack="fluent" chrome="none" appearance="both" height="800" title="Windows 11: Settings, light and dark"
// Windows 11 on the 1280 x 800 desktop: Settings open at Personalization > Colors, where a person chooses light or
// dark and turns transparency on or off, its navigation pane on Mica; the taskbar with Start at the centre.
import WinUI

VStack(spacing: 0) {
  Desktop {
    DesktopIcon("Recycle Bin", systemImage: "recycle.bin").position(x: 40, y: 44)
    Window("Settings", systemImage: "windows.settings") {
      NavigationView {
        AutoSuggestBox("Find a setting")
        NavigationViewItem("Home", icon: "Home")
        NavigationViewItem("System", icon: "System")
        NavigationViewItem("Bluetooth & devices", icon: "Devices")
        NavigationViewItem("Network & internet", icon: "Network")
        NavigationViewItem("Personalization", icon: "Personalization").selected()
        NavigationViewItem("Apps", icon: "Apps")
        NavigationViewItem("Accounts", icon: "Accounts")
        NavigationViewItem("Accessibility", icon: "Accessibility")
      } content: {
        ScrollViewer {
          StackPanel(spacing: 4) {
            BreadcrumbBar(["Personalization", "Colors"]).variant(.title).padding(.bottom, 16)
            SettingsCard("Choose your mode", description: "Change the colors that appear in Windows and your apps", icon: "Theme") {
              ComboBox(items: ["Light", "Dark", "Custom"], selection: "Dark")
            }
            SettingsCard("Transparency effects", description: "Windows and surfaces appear translucent", icon: "Brightness") {
              ToggleSwitch(isOn: true)
            }
            SettingsCard("Accent color", icon: "Personalization") {
              ComboBox(items: ["Manual", "Automatic"], selection: "Manual")
            }
          }
          .padding(.horizontal, 32)
          .padding(.vertical, 24)
        }
      }
    }
    .frame(width: 920, height: 560)
    .position(x: 620, y: 330)
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  Taskbar {
    WidgetsButton("72°F", subtitle: "Sunny", systemImage: "weather")
    TaskbarApps {
      StartButton()
      TaskbarSearch()
      TaskbarPin("Task View", systemImage: "taskview")
      TaskbarPin("File Explorer", systemImage: "file.explorer")
      TaskbarPin("Microsoft Edge", systemImage: "edge")
      TaskbarButton("Settings", systemImage: "windows.settings").selected()
    }
    NotificationArea {
      TrayIcon("chevron.up")
      TrayIcon("wifi")
      TrayIcon("speaker.wave.2")
      Clock("3:05 PM", subtitle: "11/29/2026")
    }
  }
}
```

Drawn with the [Fluent pack](../packs/fluent.md): Windows 11's Settings open at the page where a
person chooses light or dark and turns transparency on or off, over the desktop, with the taskbar's
Start button and programs at the centre. Compare the glass frames of the
[Windows Vista pack](../retro/vista.md).

## SwiftUI and Liquid Glass

In June 2019 Apple introduced **SwiftUI**, a new way to build the interface of a program for all its
systems at once, iPhone, iPad, Mac, Watch and TV: the programmer describes what should be on the
screen in a few lines of the Swift language, and the system works out how to draw it on each
device.[^swiftui] AppKit remained beside it on the Mac.

In June 2025 Apple announced **Liquid Glass**, a translucent material that, in Apple's words,
"reflects and refracts its surroundings", for every one of its systems at once, macOS 26 Tahoe
included; Apple's head of interface design called it the company's broadest software design update
ever.[^liquidglass] Controls, toolbars, sidebars and the Dock were redesigned in it, and Apple gave
programmers new ways in SwiftUI, UIKit and AppKit to adopt the new look.[^liquidglass]

```mockitdown pack="swiftui" platform="macos" device="desktop" chrome="none" appearance="both" title="macOS 26: a SwiftUI program in Liquid Glass"
// macOS 26 with Liquid Glass: a SwiftUI app's window, its glass sidebar holding the traffic lights and its toolbar
// buttons in glass capsules, over the wallpaper, with the menu bar above and the glass Dock below.
import SwiftUI

Desktop {
  MenuBar {
    AppleMenu()
    AppMenu("Field Notes")
    MenuBarMenu("File")
    MenuBarMenu("Edit")
    MenuBarMenu("View")
    MenuBarMenu("Window")
    MenuBarMenu("Help")
    Spacer()
    MenuBarExtra("wifi")
    MenuBarExtra("magnifyingglass")
    MenuBarExtra("switch.2")
    MenuBarClock("Mon Nov 23  9:41 AM")
  }
  Window("Field Notes") {
    HStack(alignment: .top, spacing: 0) {
      List(selection: "Birds") {
        Section("Notebooks") {
          Label("All Notes", systemImage: "book")
          Label("Birds", systemImage: "star")
          Label("Weather", systemImage: "cloud")
          Label("Tides", systemImage: "drop")
        }
      }
      .listStyle(.sidebar)
      .frame(width: 180)
      VStack(alignment: .leading, spacing: 0) {
        WindowToolbar {
          Text("Birds").font(.headline)
          Spacer()
          ControlGroup {
            Button("New Note", systemImage: "square.and.pencil")
            Button("Share", systemImage: "square.and.arrow.up")
          }
          ControlGroup {
            Button("Search", systemImage: "magnifyingglass")
          }
        }
        Form {
          TextField("Title", text: "Heron at the weir")
          DatePicker("Seen", selection: "2026-11-23", displayedComponents: .date)
          Picker("Notebook", selection: "Birds") { Text("Birds"); Text("Weather") }
          Toggle("Share with the club", isOn: true)
        }
        .formStyle(.columns)
        .padding()
        Spacer()
      }
      .frame(maxWidth: .infinity)
    }
  }
  .frame(width: 760, height: 420)
  .position(x: 600, y: 350)
  Dock {
    DockItem("Finder", systemImage: "apple.finder").running()
    DockItem("Safari", systemImage: "apple.safari")
    DockItem("Mail", systemImage: "apple.mail")
    DockItem("Photos", systemImage: "apple.photos")
    DockItem("Calendar", systemImage: "apple.calendar")
    DockItem("Notes", systemImage: "apple.notes").running()
    DockItem("System Settings", systemImage: "apple.system.settings")
    DockSeparator()
    DockItem("Downloads", systemImage: "apple.folder.downloads")
    DockItem("Trash", systemImage: "apple.trash")
  }
  .position(x: 640, y: 763)
}
```

Drawn with the [SwiftUI for macOS pack](../packs/swiftui-macos.md): a notebook program in macOS 26,
its sidebar a pane of glass holding the window's three buttons, its toolbar buttons in glass capsules,
over the desktop picture, with the menu bar above and the Dock below.

## Mac Catalyst

At the same event in June 2019 Apple let iPad programs come to the Mac: a developer could open an
iPad project and tick a single box to add the Mac's windows and menus.[^swiftui] The technology was
named **Mac Catalyst** when it shipped with macOS Catalina on 7 October 2019, to "easily build Mac
versions" of iPad programs.[^catalina] With Big Sur in 2020 these programs took on the new Mac design
automatically.[^bigsur-rel] A Catalyst program can either use the Mac's own controls or keep the
iPad's, scaled down; the mockup shows the second.

```mockitdown pack="catalyst" menubar="true" app="Field Notes" appearance="both" title="Mac Catalyst: an iPad program on the Mac"
import UIKit
@Screen(title: "Field Notes")

NSToolbar()
UISplitViewController {
  UITableView(selection: "Birds") {
    Section("Notebooks") {
      Label("All Notes", systemImage: "book")
      Label("Birds", systemImage: "leaf")
      Label("Weather", systemImage: "cloud")
    }
  }
  .variant(.sidebar)
  .navigationTitle("Field Notes")
} detail: {
  Form {
    Section("Heron at the weir") {
      UILabel("Grey heron fishing below the weir for twenty minutes, then off upstream.")
      UIStepper("Birds seen", value: 1)
      UISwitch("Share with the club", isOn: true)
    }
    UIButton("Add Photo")
  }
  .navigationTitle("Birds")
}
.userInterfaceIdiom(.pad)
```

Drawn with the [Mac Catalyst pack](../packs/catalyst.md): the same notebook as an iPad program on the
Mac, with the iPad's grouped rows, stepper and switch in a Mac window under the Mac's menu bar.

## Qt

Qt began in 1990, when two programmers in Trondheim, Norway, Haavard Nord and Eirik Chambe-Eng,
needed one way to write a program's interface for several systems; their company, Troll Tech,
released it publicly on 20 May 1995.[^qthist] KDE was built on it, as the previous page told. Nokia
bought Trolltech in 2008, and Qt 4.5 in 2009 became available under the LGPL, a licence that lets
programs that are not themselves free use it; after Digia, The Qt Company has looked after it since
2014.[^qthist] Qt 6 was released on 8 December 2020.[^qt6]

Qt's widgets ask a **style** to draw nearly everything, so that a Qt program can look like its
neighbours on Windows or the Mac; **Fusion** is Qt's own style, the same on every system.[^qstyle]

```mockitdown pack="qt" width="560" height="380" appearance="both" title="Preferences"
import QtWidgets

VBoxLayout(spacing: 8) {
  GroupBox("Appearance") {
    HBoxLayout(spacing: 8) {
      Label("Style:")
      ComboBox(items: ["Fusion", "Windows"], currentText: "Fusion").frame(width: 120)
      Label("Color scheme:")
      ComboBox(items: ["Auto", "Light", "Dark"], currentText: "Auto").frame(width: 100)
      Spacer()
    }
    CheckBox("Use style's standard palette", checked: true)
  }
  GroupBox("Export") {
    RadioButton("PDF", checked: true)
    RadioButton("Plain text")
    HBoxLayout(spacing: 8) {
      Label("Resolution (dpi):")
      SpinBox(value: 300).frame(width: 90)
      Spacer()
    }
  }
  ProgressBar(value: 64)
  HBoxLayout(spacing: 8) {
    Spacer()
    PushButton("Cancel")
    PushButton("OK", default: true)
  }
}
.padding(9)
```

Drawn with the [Qt pack](../packs/qt.md): a dialog in the Fusion style, whose choice of style and of a
light or dark colour scheme is the choice described above; its controls keep a faint gradient and an
outline.

## Avalonia

Avalonia comes from the other direction. It began as Perspex, Steven Kirk's project to build a modern
interface toolkit for .NET, Microsoft's programming platform, and has been free under the MIT licence
from the start; its first commit is dated 5 December 2013.[^av-about][^av-commit] It ran on several
systems from 2014, took the XAML language for describing screens in 2015, was renamed Avalonia in
2016, and gained a company to back it, in Tallinn, in 2019.[^av-about][^av-ten] Avalonia 11 was
released on 5 July 2023,[^av11] and Avalonia 12, which kept 11's Fluent look and added a few
controls, on 7 April 2026.[^av12] Unlike Qt's native styles, Avalonia draws every control with its own
engine, so a program looks the same on every system; only the window's frame belongs to the
system.[^av-docs]

<div class="history-compare" markdown>

```mockitdown pack="avalonia" width="400" height="330" chrome="macos" title="Expenses"
import Avalonia

StackPanel(spacing: 12) {
  TextBlock("New expense", classes: "h4")
  TextBox("Train to Utrecht", label: "Description")
  ComboBox(label: "Category", items: ["Travel", "Meals"], selectedItem: "Travel").frame(maxWidth: .infinity)
  ToggleSwitch("Billable to client", isChecked: true)
  HStack {
    Spacer()
    Button("Cancel")
    Button("Add", classes: "accent")
  }
}
.padding(20)
```

```mockitdown pack="avalonia" width="400" height="330" chrome="kde" appearance="dark" title="Expenses"
import Avalonia

StackPanel(spacing: 12) {
  TextBlock("New expense", classes: "h4")
  TextBox("Train to Utrecht", label: "Description")
  ComboBox(label: "Category", items: ["Travel", "Meals"], selectedItem: "Travel").frame(maxWidth: .infinity)
  ToggleSwitch("Billable to client", isChecked: true)
  HStack {
    Spacer()
    Button("Cancel")
    Button("Add", classes: "accent")
  }
}
.padding(20)
```

</div>

Drawn with the [Avalonia pack](../packs/avalonia.md): one form, drawn by Avalonia's own Fluent theme,
in a Mac window and in a KDE window in the dark; only the title bars differ.

## Web applications and design systems

Over these years more and more everyday programs, mail, documents, chat, ran in the browser. Their
makers needed a look that worked on any system and any screen, and many took it from the ready-made
parts of a design system: Bootstrap, rebuilt "mobile first" for its version 3 in 2013, or Google's
Material Design from 2014.[^bootstrap3][^material] Electron, whose version 1.0 came in May 2016, let
the same web pages be packaged as a desktop program for Windows, the Mac and Linux.[^electron] The
packs of the Web group draw such design systems; their history is not told here.

## High-resolution screens, dark mode and touch

**Screens.** Apple's MacBook Pro with Retina display of June 2012 had more than five million pixels,
220 to the inch, which Apple said the eye could not tell apart at a normal distance.[^retina] To keep
everything the same size, the system draws it twice as large. On Windows the same change took years:
programs written for the old fixed size are stretched by the system and look blurred, and Microsoft
added ways for programs to adapt to each screen in Windows 8.1 and again in Windows 10.[^dpi] KDE's
Plasma 5 of 2014 took the physical size of the screen into account.[^plasma5]

**Dark mode.** macOS Mojave made the whole Mac dark on request in 2018 and gave programs a way to
follow;[^mojave] Windows offers a light and a dark theme and recommends that programs follow the
person's choice;[^wintheme] GNOME 42 added its dark style in 2022,[^gnome42] and KDE's Breeze has come
in light and dark since 2014.[^plasma5]

**Touch.** Windows 7 accepted fingers, Windows 8 rebuilt Windows around them, and Windows 10 and 11
kept touch while bringing back the Start menu.[^win7][^b8ux][^win10] Apple kept touch off the Mac's
screen and brought gestures to its trackpads instead, and iPad programs to the Mac.[^lion][^catalina]

## The desktop today

StatCounter, which counts the systems of visitors to the websites that use it, gave these shares of
desktop computers worldwide for November 2026: Windows 76 %, macOS 16.1 % (listed as OS X 10.83 % and
macOS 5.27 %), Linux 6.12 % and ChromeOS 1.78 %.[^statcounter] The Desktop group of the User guide
lists its packs in this order: Windows first, then the Mac's three, then GNOME's and KDE's, then the
toolkits that run on all of them.

## Which came first

Claims that a system was "the first" are common in this story, and most need a qualification:

- **Multitouch on the desktop**: Microsoft calls Windows 7, of 2009, the first mainstream operating
  system for computers other than phones with multitouch in the system itself;[^b8ux] this is the
  maker's own claim, and this page found no independent source to compare it with.
- **Flat design**: Microsoft's Metro, the iOS 7 redesign and Bootstrap 3 all came between 2012 and
  2013;[^b8ux][^ios7][^bootstrap3] the Nielsen Norman Group dates the style's popularity to around
  2012 without naming a first.[^nng-flat]
- **Dark mode**: the dark themes of this page came in different years, Breeze in 2014, macOS in 2018,
  GNOME in 2022;[^plasma5][^mojave][^gnome42] Microsoft's documentation found here gives no year for
  Windows. This page names no first.

## Where the sources differ

**Windows 8's first day.** Microsoft's announcement of 25 October 2012 says Windows 8 was available
from the following day, 26 October;[^win8-arrives] Microsoft's lifecycle page gives a start date of
30 October 2012.[^win8-life] This page gives October 2012.

**Mac Catalyst's name.** Apple's announcement of June 2019 describes iPad programs coming to the Mac
without the name Mac Catalyst; the name appears when the technology shipped with macOS Catalina in
October 2019.[^swiftui][^catalina] The overview and this page date it to 2019.

**Qt's beginning.** The Qt project dates Qt to 1990, when it was conceived, and its first public
release to 20 May 1995.[^qthist] The overview gives Qt 6, the version the pack draws.

Some dates often repeated about this era are left out because no source opened for this page gives
them: the day GNOME 3.0 was released, the day OS X Yosemite became available, and the year Windows
gained its dark theme.

## Sources

Each source was opened, and the fact it supports checked, on the date given.

[^b8ux]: Jensen Harris, "Creating the Windows 8 user experience", Building Windows 8, Microsoft, 18 May 2012: Windows 7 as the first mainstream non-phone operating system with multitouch in the base system; touch as a long-term bet; Metro style from Windows Media Center and Windows Phone; the desktop kept for programs designed for mouse and keyboard; Aero's faux-realistic glass "looks dated"; "We have moved beyond Aero Glass". Internet Archive copy. <https://web.archive.org/web/20121102081138/http://blogs.msdn.com/b/b8/archive/2012/05/18/creating-the-windows-8-user-experience.aspx> (checked 2026-12-16).
[^retina]: "Apple Introduces All New MacBook Pro with Retina Display", Apple Newsroom, 11 June 2012: over 5 million pixels at 220 pixels per inch, individual pixels indistinguishable at a normal viewing distance. <https://www.apple.com/newsroom/2012/06/11Apple-Introduces-All-New-MacBook-Pro-with-Retina-Display/> (checked 2026-12-16).
[^nng-flat]: Kate Moran, "Flat Design: Its Origins, Its Problems, and Why Flat 2.0 Is Better for Users", Nielsen Norman Group, 27 September 2015: popular from around 2012, a reaction against 3D, skeuomorphic and realistic styles; flat 2.0 keeps subtle signifiers. <https://www.nngroup.com/articles/flat-design/> (checked 2026-12-16).
[^ios7]: "Apple Unveils iOS 7", Apple Newsroom, 10 June 2013: completely redesigned, refined typography, distinct functional layers, translucency and motion. <https://www.apple.com/newsroom/2013/06/10Apple-Unveils-iOS-7/> (checked 2026-12-16).
[^yosemite]: "Apple Announces OS X Yosemite", Apple Newsroom, 2 June 2014: a fresh, modern look; translucent elements that take on the look of the desktop; free from the Mac App Store in the autumn. <https://www.apple.com/newsroom/2014/06/02Apple-Announces-OS-X-Yosemite/> (checked 2026-12-16).
[^fluent]: Kevin Gallo, "Windows is home for developers with Windows 10 Fall Creators Update", Windows Developer Blog, Microsoft, 11 May 2017: the Fluent Design System and its five fundamentals, light, depth, motion, materials and scale. <https://blogs.windows.com/windowsdeveloper/2017/05/11/windows-home-developers-windows-10-fall-creators-update/> (checked 2026-12-16).
[^winui]: "WinUI 3", Microsoft Learn: the recommended native UI framework for new Windows desktop applications, bringing the Fluent Design System; part of the Windows App SDK. <https://learn.microsoft.com/en-us/windows/apps/winui/winui3/> (checked 2026-12-16).
[^swiftui]: "Apple unveils groundbreaking new technologies for app development", Apple Newsroom, 3 June 2019: SwiftUI for all of Apple's platforms; iPad apps brought to the Mac by checking a single box in Xcode. <https://www.apple.com/newsroom/2019/06/apple-unveils-groundbreaking-new-technologies-for-app-development/> (checked 2026-12-16).
[^gtk4]: "GTK 4.0", GTK Development Blog, 16 December 2020: four years of development; data transfers, event controllers, layout managers, render nodes, shaders. <https://blog.gtk.org/2020/12/16/gtk-4-0/> (checked 2026-12-16).
[^qt6]: "Qt 6.0 Released", Qt blog, The Qt Company, 8 December 2020. <https://www.qt.io/blog/qt-6.0-released> (checked 2026-12-16).
[^av-about]: "About Avalonia UI", AvaloniaUI: began as Perspex, Steven Kirk's project; MIT licensed; open source since 2013, cross-platform since 2014, XAML since 2015, named Avalonia in 2016; a company formed in Tallinn in 2019. <https://avaloniaui.net/about> (checked 2026-12-16).
[^nng-skeu]: Megan Chan, "Skeuomorphism", Nielsen Norman Group, 15 March 2024: interface elements that imitate their real-world counterparts, with realistic textures, shadows and gradients. <https://www.nngroup.com/articles/skeuomorphism/> (checked 2026-12-16).
[^nng-flat-ui]: Kate Moran, "Flat UI Elements Attract Less Attention and Cause Uncertainty", Nielsen Norman Group, 3 September 2017: users were slower and less certain finding clickable elements without signifiers. <https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/> (checked 2026-12-16).
[^qstyle]: "QStyle Class", Qt 6 documentation, The Qt Company: Qt's built-in widgets use QStyle to perform nearly all of their drawing, to look like the equivalent native widgets; the windows11, windowsvista, windows, fusion and macos styles. <https://doc.qt.io/qt-6/qstyle.html> (checked 2026-12-16).
[^av-docs]: "Welcome", Avalonia documentation, AvaloniaUI: Avalonia uses its own rendering engine to draw controls, so an app looks and behaves the same on every platform. <https://docs.avaloniaui.net/docs/welcome> (checked 2026-12-16).
[^material]: "Google I/O 2014: The keynote", Google, 25 June 2014: a new, consistent design approach called material design. <https://blog.google/products-and-platforms/platforms/android/google-io-2014-keynote/> (checked 2026-12-17).
[^android-l]: Jamal Eason, "Android L Developer Preview and Android Studio", Android Developers Blog, Google, 26 June 2014: material design and the material theme, introduced at Google I/O. <https://android-developers.googleblog.com/2014/06/android-l-developer-preview-and-android.html> (checked 2026-12-16).
[^adw]: Alice Mikhaylenko, "Libadwaita 1.0", 31 December 2021: a GTK 4 library implementing the GNOME Human Interface Guidelines, the successor of Libhandy. <https://blogs.gnome.org/alicem/2021/12/31/libadwaita-1-0/> (checked 2026-12-16).
[^dpi]: "High DPI Desktop Application Development on Windows", Microsoft Learn: desktop applications that do not handle DPI scaling appear blurry or incorrectly sized; Per-Monitor awareness introduced with Windows 8.1, version 2 with Windows 10 Creators Update. <https://learn.microsoft.com/en-us/windows/win32/hidpi/high-dpi-desktop-application-development-on-windows> (checked 2026-12-16).
[^mojave]: "Apple introduces macOS Mojave", Apple Newsroom, 4 June 2018: Dark Mode across the desktop, with an API for developers. <https://www.apple.com/newsroom/2018/06/apple-introduces-macos-mojave/> (checked 2026-12-16).
[^wintheme]: "Support Dark and Light themes in Win32 apps", Microsoft Learn: Windows supports Light and Dark themes; apps should follow the user's choice. <https://learn.microsoft.com/en-us/windows/apps/desktop/modernize/ui/apply-windows-themes> (checked 2026-12-16).
[^mica]: "Mica material", Microsoft Learn: an opaque, dynamic material that incorporates the theme and desktop wallpaper, for the background of long-lived windows; Acrylic as the translucent material. <https://learn.microsoft.com/en-us/windows/apps/design/style/mica> (checked 2026-12-16).
[^liquidglass]: "Apple introduces a delightful and elegant new software design", Apple Newsroom, 9 June 2025: Liquid Glass, a translucent material that "reflects and refracts its surroundings", across iOS 26, iPadOS 26, macOS Tahoe 26, watchOS 26 and tvOS 26; Alan Dye: "This is our broadest software design update ever." <https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/> (checked 2026-12-16).
[^win7]: "Microsoft Simplifies the PC With Windows 7", Microsoft, 22 October 2009: the redesigned taskbar with previews, Snap, and Windows Touch. <https://news.microsoft.com/source/2009/10/22/microsoft-simplifies-the-pc-with-windows-7/> (checked 2026-12-16).
[^win8-arrives]: "Windows 8 Arrives", Microsoft, 25 October 2012: Windows 8 available from 26 October, with the Windows Store and its new style of apps. <https://news.microsoft.com/source/2012/10/25/windows-8-arrives/> (checked 2026-12-16).
[^win8-reimagined]: "Windows reimagined. #Windows8", Windows Experience Blog, Microsoft, 25 October 2012: Windows 8 for touch or mouse and keyboard, "No compromise." <https://blogs.windows.com/windowsexperience/2012/10/25/windows-reimagined-windows8/> (checked 2026-12-16).
[^win81]: "Windows 8.1 now available!", Windows Experience Blog, Microsoft, 17 October 2013: the Start button is back; start at the Start screen or the desktop. <https://blogs.windows.com/windowsexperience/2013/10/17/windows-8-1-now-available/> (checked 2026-12-16).
[^kde4]: "KDE 4.0 Released", KDE, 11 January 2008: Plasma, the new desktop shell; KWin with compositing; the Oxygen artwork. <https://kde.org/announcements/4/4.0/> (checked 2026-12-16).
[^plasma5]: "New Plasma brings a cleaner interface on top of a new graphics stack", KDE, 15 July 2014: Plasma 5.0; Breeze, a high-contrast, flat theme in light and dark variants; better support for high-DPI displays; Qt 5. <https://kde.org/announcements/plasma/5/5.0/> (checked 2026-12-16).
[^kde6]: "KDE MegaRelease 6", KDE, 28 February 2024: Plasma 6 on Qt 6, Wayland by default, the panel floating by default. <https://kde.org/announcements/megarelease/6/> (checked 2026-12-16).
[^gnome3]: "GNOME 3.0 Release Notes", The GNOME Project: the Activities Overview, reached through the Activities button, the top-left hot corner or the Windows key; GNOME 3.2 planned for September or October 2011. Internet Archive copy of April 2011. <https://web.archive.org/web/20110426024642/http://library.gnome.org/misc/release-notes/3.0/> (checked 2026-12-16).
[^gnome40]: "GNOME 40 Release", GNOME Foundation, 24 March 2021: the first release with the new version numbers, and a new design for the Activities overview. <https://foundation.gnome.org/2021/03/24/gnome-40-release/> (checked 2026-12-16).
[^gnome42]: "Introducing GNOME 42", GNOME Release Notes, The GNOME Project: a global dark style preference, followed by most GNOME apps. <https://release.gnome.org/42/> (checked 2026-12-16).
[^gnome42-news]: "Introducing GNOME 42", GNOME Foundation, 23 March 2022. <https://foundation.gnome.org/2022/03/23/introducing-gnome-42/> (checked 2026-12-16).
[^snowleopard]: "Apple to Ship Mac OS X Snow Leopard on August 28", Apple Newsroom, 24 August 2009: hundreds of refinements; half the size of the previous version; $29 upgrade. <https://www.apple.com/newsroom/2009/08/24Apple-to-Ship-Mac-OS-X-Snow-Leopard-on-August-28/> (checked 2026-12-16).
[^lion]: "Mac OS X Lion Available Today From the Mac App Store", Apple Newsroom, 20 July 2011: new Multi-Touch gestures, full screen apps, Mission Control and Launchpad. <https://www.apple.com/newsroom/2011/07/20Mac-OS-X-Lion-Available-Today-From-the-Mac-App-Store/> (checked 2026-12-16).
[^bigsur]: "Apple introduces macOS Big Sur with a beautiful new design", Apple Newsroom, 22 June 2020: the biggest update to design in more than a decade. <https://www.apple.com/newsroom/2020/06/apple-introduces-macos-big-sur-with-a-beautiful-new-design/> (checked 2026-12-16).
[^bigsur-rel]: "macOS Big Sur is here", Apple Newsroom, 12 November 2020: Mac Catalyst apps automatically inherit the new design. <https://www.apple.com/newsroom/2020/11/macos-big-sur-is-here/> (checked 2026-12-16).
[^sonoma]: "macOS Sonoma is available today", Apple Newsroom, 26 September 2023: widgets on the desktop. <https://www.apple.com/newsroom/2023/09/macos-sonoma-is-available-today/> (checked 2026-12-16).
[^win10]: Terry Myerson, "Hello World: Windows 10 Available on July 29", Windows Experience Blog, Microsoft, 1 June 2015: brings back the Start menu; one platform for PCs, tablets, phones, Xbox and HoloLens. <https://blogs.windows.com/windowsexperience/2015/06/01/hello-world-windows-10-available-on-july-29/> (checked 2026-12-16).
[^win11]: Panos Panay, "Introducing Windows 11", Windows Experience Blog, Microsoft, 24 June 2021: a simplified design; "We put Start at the center". <https://blogs.windows.com/windowsexperience/2021/06/24/introducing-windows-11/> (checked 2026-12-16).
[^win11-ga]: "Windows 11: A new era for the PC begins today", Windows Experience Blog, Microsoft, 4 October 2021: available from 5 October. <https://blogs.windows.com/windowsexperience/2021/10/04/windows-11-a-new-era-for-the-pc-begins-today/> (checked 2026-12-16).
[^appsdk]: "Windows App SDK release channels", Microsoft Learn: version 1.0 released on 16 November 2021. <https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-channels> (checked 2026-12-16).
[^catalina]: "macOS Catalina is available today", Apple Newsroom, 7 October 2019: Mac Catalyst, which lets developers easily build Mac versions of their iPad apps. <https://www.apple.com/newsroom/2019/10/macos-catalina-is-available-today/> (checked 2026-12-16).
[^qthist]: "Qt History", Qt Wiki, The Qt Project: conceived in 1990 by Haavard Nord and Eirik Chambe-Eng in Trondheim; first public release on 20 May 1995; Nokia acquires Trolltech in 2008; Qt 4.5 under LGPL v2.1 in 2009; Digia in 2011 and 2012; The Qt Company in 2014. <https://wiki.qt.io/Qt_History> (checked 2026-12-16).
[^av-commit]: Steven Kirk (grokys), "Initial commit", AvaloniaUI/Avalonia on GitHub, 5 December 2013. <https://github.com/AvaloniaUI/Avalonia/commit/cd2b7530f5e3e0cea2c45c39bdc9a433149c2200> (checked 2026-12-16).
[^av-ten]: "10 years of Avalonia", Avalonia blog, AvaloniaUI: Perspex came from an earlier attempt at an open-source WPF; renamed Avalonia in 2016. <https://avaloniaui.net/blog/10-years-of-avalonia> (checked 2026-12-16).
[^av11]: "Release 11.0.0", AvaloniaUI/Avalonia on GitHub, AvaloniaUI, 5 July 2023. <https://github.com/AvaloniaUI/Avalonia/releases/tag/11.0.0> (checked 2026-12-16).
[^av12]: "Release 12.0.0", AvaloniaUI/Avalonia on GitHub, AvaloniaUI, 7 April 2026. <https://github.com/AvaloniaUI/Avalonia/releases/tag/12.0.0> (checked 2026-12-18).
[^bootstrap3]: Mark Otto, "Bootstrap 3 released", Bootstrap Blog, 19 August 2013: mobile first, and "With v3, we've gone flat." <https://blog.getbootstrap.com/2013/08/19/bootstrap-3-released/> (checked 2026-12-16).
[^electron]: "Electron 1.0", Electron Blog, 11 May 2016: cross-platform desktop apps with HTML, CSS and JavaScript. <https://www.electronjs.org/blog/electron-1-0> (checked 2026-12-16).
[^statcounter]: "Desktop Operating System Market Share Worldwide", StatCounter Global Stats, November 2026: Windows 76 %, OS X 10.83 %, Linux 6.12 %, macOS 5.27 %, Chrome OS 1.78 %. <https://gs.statcounter.com/os-market-share/desktop/worldwide> (checked 2026-12-16).
[^win8-life]: "Windows 8", Microsoft Lifecycle, Microsoft Learn: start date 30 October 2012. <https://learn.microsoft.com/en-us/lifecycle/products/windows-8> (checked 2026-12-16).
