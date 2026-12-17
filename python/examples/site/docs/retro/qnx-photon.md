# QNX Photon

The **qnx-photon** pack imitates the **Photon microGUI** of **QNX 6.2.1** (2003), the windowing system
of QNX Software Systems' real-time operating system QNX Neutrino. QNX announced the release at
Embedded World in Nürnberg on **18 February 2003**, as the new edition of its development suite QNX
Momentics, and wrote that "QNX Momentics v6.2.1 is shipping now".[^pr621] QNX's own documentation of
6.2.1 calls Photon "a graphical microkernel": a small Photon server with "a team of cooperating
processes around it", among them the graphics drivers, the fonts and pwm, the Photon window manager,
which is "entirely optional" on an embedded device.[^photon-arch] How Photon stood beside the other
desktops of its years is told on the History page [The mainstream desktop](../history/mainstream-desktop.md#qnx-and-photon).

[Select it](../tour.md#choosing-a-pack) with `import Photon` (also `QNX` and `PhotonMicroGUI`) or
`pack="qnx-photon"`. The default device, `desktop`, is a window of **800 × 600** points, as in the
other desktop packs; `wide` and `tablet` are 1024 × 768 in a window. The `screen` device is the whole
**1024 × 768** screen with chrome `none`, the size of GUIdebook's screenshots of 6.2.1,[^gbg] and
`phone` the **640 × 480** screen, which the documentation of phgrafx, Photon's display
configuration, gives as the default: "The default setting is 256 color with a 640*480
resolution".[^phgrafx] phgrafx offers colour depths of 1, 4, 8, 15, 16, 24 and 32 bits; the pack
draws Photon in full colour, as the screenshots show it. A `Desktop` holds the windows, placed with
`.position(x:y:)`, the `Shelf` down the right edge and the `Taskbar` along the bottom.

Elements:

- the desktop: `Desktop`, its lavender backdrop; `Shelf` with `ShelfSection` (`.variant(.collapsed)`
  shows its plus and hides its items) and `ShelfItem`, each a button with its icon in a grey cell;
  `Taskbar` with `LaunchMenu` (`open: true` opens it upward), a `TaskButton` per window
  (`.selected()` is the window with the focus) and `TaskbarClock` in its sunken field. 6.2.1 put no
  icons on the desktop: the shelf holds the applications;[^gbg]
- windows: `Window` and `PtWindow`, as pwm draws them: a dark outline round a grey border, the
  window-menu button at the left of the title bar, the title centred,[^pwm] minimise and maximise
  together at the right and close apart; `.focused()` draws the title bar in its blue, the others pale
  blue; `.variant(.dialog)` keeps only the close button; `StatusBar` of sunken fields;
- Photon's widgets, under the names of QNX's widget library:[^photon-arch] `PtButton`
  (`.variant(.default)`), `PtToggleButton`, `PtText`, `PtList`, `PtComboBox`, `PtScrollbar`,
  `PtSlider`, `PtProgress`, `PtTree`, `PtDivider`, `PtPanelGroup` with `Tab`, `PtToolbar`, `PtLabel`,
  `PtSeparator`, `PtMenuBar` with `PtMenuButton` and `PtMenu`, `PtAlert` and `PtTerminal`, the pterm
  terminal.

The look follows pwm's documentation, which lists the window operations (minimise, maximise, raise,
lower, close) and centres the title by default,[^pwm] and the screenshots.[^gbg] The Launch menu of
the examples holds the items of pwm's own desktop menu, from the sample configuration in the same
page (Terminal, Graphics Config..., Desktop Config..., Shelf Config..., Shutdown...):[^pwm] the pack
found no source that lists the Launch menu of 6.2.1 as it shipped. The letters are a **stand-in**:
Photon drew its own fonts, which the pack does not copy; it names Helvetica, Arial and Liberation
Sans, and Courier New for the terminal, and falls back to the installed sans-serif. No font is
downloaded. Every icon is the pack's own sixteen-point drawing, not a copy of QNX's; icons it has no
drawing for are shown as their words. Shared examples are drawn in Photon's forms: switches as
crossed check boxes, tabs slanted, selections in dark blue, trees in grey-green. The people, files,
figures and dates of the examples are invented. QNX and Photon microGUI are trademarks of BlackBerry Limited.[^qnx-tm]

## Where the colours come from

The colours were measured in GUIdebook's screenshots of QNX 6.2.1, at 1024 × 768 in full
colour:[^gbg] the desktop and its shelf and taskbar, the title bars of windows with and without the
focus, the Welcome window, the File Manager, Voyager, the terminal and the dialogs. Photon had **no dark mode**:
`appearance: dark` turns the greys round (a grey of level *n* becomes 255 − *n*) and
keeps the blue title bars, the desktop, the selection and the terminal; the colours marked "the
pack's own" were chosen for it.

| Token | Light | Dark | Source |
|---|---|---|---|
| `desktop` | `#b0b2d9` | `#b0b2d9` | the desktop's lavender[^gbg] |
| `title-top`, `title-bottom` | `#6695e9`, `#4776ca` | the same | the title bar of the window with the focus, shaded from top to bottom[^gbg] |
| `title-edge` | `#2a59ad` | the same | the dark line under the focused title bar[^gbg] |
| `title-fg` | `#000065` | the same | the title's navy letters[^gbg] |
| `title-off-top`, `title-off-bottom` | `#bbcbe3`, `#a4b4cc` | the same | the title bars of the other windows[^gbg] |
| `welcome-top`, `welcome-bottom`, `warning`, `color-yellow`, `chart-4` | `#f9da5b`, `#ecbf40` | the same | the yellow title bar of the Welcome window[^gbg] |
| `panel` | `#d9d9d9` | `#262626` | the taskbar and the shelf[^gbg] |
| `shelf-icon` | `#cccccc` | `#333333` | the cell behind each shelf icon[^gbg] |
| `bg`, `surface`, `frame`, `chrome-bg`, `menu-bg`, `menubar-bg` | `#d8d8d8` | `#272727` | the body of a window[^gbg] |
| `border`, `frame-dark`, `field-border` | `#4b4b4b` | `#b4b4b4` | the dark outline of windows and widgets[^gbg] |
| `frame-outer` | `#c0c0c0` | `#3f3f3f` | the strip of buttons and the outer border[^gbg] |
| `bevel-light` | `#ffffff` | `#000000` | the white line along the top and left of a button[^gbg] |
| `bevel-dark`, `menu-fg-3` | `#b0b0b0` | `#4f4f4f` | the grey line along its bottom and right; text that cannot be chosen[^gbg] |
| `btn-top`, `btn-bottom` | `#ebebeb`, `#c3c3c3` | `#141414`, `#3c3c3c` | a button's face, shaded from top to bottom[^gbg] |
| `scroll-track` | `#c3c3c3` | `#3c3c3c` | the trough of a scroll bar[^gbg] |
| `divider`, `menu-sep`, `grid-line`, `color-gray` | `#a6a6a6` | `#595959` | the separators[^gbg] |
| `surface-2` | `#f4f4f4` | `#0b0b0b` | the fields[^gbg] |
| `field-bg`, `paper`, `code-bg` | `#ffffff` | `#000000` | the text fields and the pages of Voyager[^gbg] |
| `list-bg` | `#f8f8f8` | `#070707` | the lists of the File Manager[^gbg] |
| `header`, `surface-3` | `#cecece` | `#313131` | the headers of a list's columns[^gbg] |
| `fg`, `fg-2`, `ink`, `chrome-fg`, `menu-fg`, `menu-fg-2`, `menubar-fg`, `marquee`, `code-fg`, `code-fn` | `#000000` | `#ffffff` | the black letters[^gbg] |
| `fg-3`, `code-comment` | `#6b6b6b` | `#949494` | text of less weight; the pack's own grey |
| `selection`, `menu-sel`, `menubar-sel`, `accent`, `link`, `code-kw`, `color-indigo` | `#0000a0` | `#0000a0` (`accent`, `link`, `code-kw`: `#8ab0ff`; `color-indigo`: `#8080ff`) | the dark blue of the selected file in the file selector;[^gbg] the menus' highlight was not seen in a screenshot and takes the same blue; the light blues of the dark appearance are the pack's own |
| `on-selection`, `on-menu-sel`, `on-accent`, `on-callout` | `#ffffff` | `#ffffff` (`on-accent`: `#000000`) | the white letters on the selection[^gbg] |
| `tree-selection`, `accent-soft` | `#8ea29b` | `#4e625b` | the grey-green of the selected row of the File Manager's tree;[^gbg] the dark one the pack's own |
| `task-active` | `#f9f4e4` | `#3a3424` | the cream of the taskbar button of the window with the focus;[^gbg] the dark one the pack's own |
| `term-bg`, `term-fg`, `term-prompt` | `#000000`, `#9d9d9d` | the same | the terminal's grey letters on black[^gbg] |
| `info`, `color-blue`, `chart-1`, `code-type` | `#4776ca` | the same (`code-type`: `#8ab0ff`) | the title bars' blue[^gbg] |
| `note` | `#ffffe0` | `#40401c` | the pack's own pale yellow for notes |
| `danger`, `callout`, `color-red`, `chart-2` | `#cc0000` | the same (`danger`: `#ff6060`, for red letters on the dark greys) | the pack's own |
| `success`, `color-green`, `chart-3` | `#008000` | the same (`success`: `#40c040`, for green letters on the dark greys) | the pack's own |
| `color-orange` | `#ff8000` | the same | the pack's own |
| `color-mint` | `#33cc99` | the same | the pack's own |
| `color-teal`, `code-num` | `#008080` | the same (`code-num`: `#40c0c0`) | the pack's own |
| `color-cyan`, `chart-5` | `#00a0c0` | the same | the pack's own |
| `color-purple`, `chart-6` | `#800080` | `#c060c0` | the pack's own |
| `color-pink` | `#ff6699` | the same | the pack's own |
| `color-brown` | `#996633` | the same | the pack's own |
| `code-str` | `#a00000` | `#ff8080` | the pack's own |
| `map-land`, `map-water`, `map-park`, `map-road` | `#e8e0c8`, `#99bbdd`, `#99cc88`, `#ffffff` | `#3a3628`, `#203850`, `#284828`, `#505050` | the pack's own, for the shared map examples |

**What the sources do not settle.** The screenshots show two selection colours, the dark blue of the
file selector and the grey-green of the File Manager's tree; the pack uses each where the
screenshots show it. The Welcome window's title bar is yellow while the other title bars are blue,
so the pack draws every focused title bar blue and keeps the yellow as the tokens `welcome-top` and
`welcome-bottom`. The terminal's
title bar has one button more than other windows (to the back); the pack draws every window alike.

## The desktop

The whole 1024 × 768 screen: the shelf down the right edge with its Applications section open,
Utilities closed and Configure open, the taskbar along the bottom with the Launch button, a button for
the Welcome window pressed in and the clock; the Welcome window in front with the focus, its blue
title bar, a PtPanelGroup of two tabs and its PtButtons.

```mockitdown pack="qnx-photon" device="screen" chrome="none" title="The Photon desktop" source="true" appearance="both"
// QNX 6.2.1 (2003) and its Photon microGUI on a 1024 x 768 screen in 32-bit colour: the shelf down the right edge
// with its Applications, Utilities and Configure sections, the taskbar along the bottom with the Launch button, a
// button for each window and the clock, and the Welcome window open in front with the focus (its title bar blue,
// the window-menu button at its left, minimise and maximise together at its right, close apart). Photon 6.2.1 put
// no icons on the desktop: programs start from the shelf and the Launch menu.
import Photon

Desktop() {
  Window("Welcome to QNX Momentics") {
    HStack(spacing: 10) {
      Image(systemName: "welcome").font(.largeTitle)
      VStack(alignment: .leading, spacing: 6) {
        Text("Welcome to QNX 6.2.1").font(.headline)
        Text("The QNX Neutrino RTOS runs every driver, file system and the Photon microGUI as a process of its own, outside the microkernel.")
        Text("Start a program from the shelf at the right or from the Launch menu at the bottom left.")
      }
    }
    PtPanelGroup() {
      Tab("Getting started") {
        PtToggleButton("Show this window at startup", isOn: true)
        PtLabel("Read the Quickstart Guide in the Helpviewer.")
      }
      Tab("What's new") {
        PtLabel("The System Profiler, Eclipse 2.0 and multilayer graphics for Photon.")
      }
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity)
    HStack(spacing: 8) {
      Spacer()
      PtButton("Helpviewer")
      PtButton("Close").variant(.default)
    }
  }
  .focused()
  .frame(width: 520, height: 330)
  .position(x: 420, y: 300)
  Shelf {
    ShelfSection("Applications") {
      ShelfItem("Help", icon: "helpviewer")
      ShelfItem("File Manager", icon: "filemanager")
      ShelfItem("Terminal", icon: "terminal")
      ShelfItem("Voyager", icon: "voyager")
      ShelfItem("Editor", icon: "editor")
      ShelfItem("Media Player", icon: "mediaplayer")
      ShelfItem("Installer", icon: "installer")
    }
    ShelfSection("Utilities") {
      ShelfItem("Calculator", icon: "calculator")
    }
    .variant(.collapsed)
    ShelfSection("Configure") {
      ShelfItem("Mouse", icon: "mouse")
      ShelfItem("Graphics", icon: "graphics")
      ShelfItem("Appearance", icon: "appearance")
      ShelfItem("Screen Saver", icon: "screensaver")
      ShelfItem("Time & Date", icon: "timedate")
      ShelfItem("Shelf", icon: "shelf")
      ShelfItem("Localization", icon: "localization")
      ShelfItem("Network", icon: "network")
    }
  }
  Taskbar {
    LaunchMenu()
    TaskButton("Welcome to QNX Momentics", icon: "welcome").selected()
    Spacer()
    TaskbarClock("Wed-19 10:42AM")
  }
}
```

## Programs running

A pterm terminal with the focus in front of the Voyager web browser, whose title bar is pale; the
Launch menu open upward over the taskbar with the items of pwm's desktop menu,[^pwm] and a taskbar
button for each window. Voyager's tool bar holds PtButtons with arrows and a PtComboBox for the
address.

```mockitdown pack="qnx-photon" device="screen" chrome="none" title="Voyager and a terminal" source="true" appearance="both"
// Programs running under Photon on QNX 6.2.1: a pterm terminal has the focus (its title bar blue) in front of the
// Voyager web browser, whose title bar is pale; the Launch menu is open above the taskbar with the items of
// pwm's own desktop menu (Terminal, the three Config... entries and Shutdown...); the taskbar holds a button for
// each window and the shelf runs down the right edge.
import Photon

Desktop() {
  Window("Voyager - QNX Software Systems") {
    PtMenuBar() {
      PtMenuButton("File")
      PtMenuButton("Edit")
      PtMenuButton("View")
      PtMenuButton("Go")
      PtMenuButton("Bookmarks")
      PtMenuButton("Help")
    }
    HStack(spacing: 4) {
      PtButton(icon: "arrow-left")
      PtButton(icon: "arrow-right")
      PtButton(icon: "refresh")
      PtButton(icon: "home")
      PtComboBox("Location:", selection: "http://www.qnx.com/") { Text("http://www.qnx.com/") }
        .frame(maxWidth: .infinity)
    }
    VStack(alignment: .leading, spacing: 8) {
      Text("QNX Momentics 6.2.1").font(.title)
      Text("The development suite for the QNX Neutrino RTOS and the Photon microGUI, on QNX Neutrino, Windows or Solaris hosts.")
      Link("What's new in 6.2.1", destination: "http://www.qnx.com/")
      Link("Download the evaluation", destination: "http://www.qnx.com/")
      Spacer()
    }
    .padding(10)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .background(.paper)
  }
  .frame(width: 600, height: 440)
  .position(x: 360, y: 250)
  Window("ttyp0: sh") {
    PtTerminal("# uname -r\n6.2.1\n# pidin -f an | head -6\n   pid name\n     1 procnto\n     2 slogger\n     4 io-net\n     6 devb-eide\n# ")
  }
  .focused()
  .frame(width: 470, height: 230)
  .position(x: 590, y: 500)
  Shelf {
    ShelfSection("Applications") {
      ShelfItem("Help", icon: "helpviewer")
      ShelfItem("File Manager", icon: "filemanager")
      ShelfItem("Terminal", icon: "terminal")
      ShelfItem("Voyager", icon: "voyager")
      ShelfItem("Editor", icon: "editor")
    }
    ShelfSection("Utilities") {
      ShelfItem("Calculator", icon: "calculator")
    }
    .variant(.collapsed)
    ShelfSection("Configure") {
      ShelfItem("Graphics", icon: "graphics")
      ShelfItem("Shelf", icon: "shelf")
    }
    .variant(.collapsed)
  }
  Taskbar {
    LaunchMenu(open: true) {
      MenuItem("Terminal", systemImage: "terminal")
      Divider()
      MenuItem("Graphics Config...")
      MenuItem("Desktop Config...")
      MenuItem("Shelf Config...")
      Divider()
      MenuItem("Shutdown...")
    }
    TaskButton("Voyager - QNX Software Systems", icon: "voyager")
    TaskButton("ttyp0: sh", icon: "terminal").selected()
    Spacer()
    TaskbarClock("Wed-19 10:47AM")
  }
}
```

## The Photon File Manager

pfm, the Photon File Manager of 6.2.1,[^pfm] as GUIdebook's screenshot shows it:[^gbg] the menu
bar with Bookmarks, the tool bar, the Path and Filter combo boxes, the directory tree (a PtTree, which
QNX names as the File Manager's own[^photon-arch]) beside the list of files with a divider between
them, and the status bar counting the items.

```mockitdown pack="qnx-photon" device="screen" chrome="none" title="Photon File Manager" source="true" appearance="both"
// The Photon File Manager of QNX 6.2.1 (pfm): its menu bar with Bookmarks, the tool bar, the Path and Filter
// combo boxes, the directory tree beside the list of files with a divider between them, and the status bar
// counting the items.
import Photon

Desktop() {
  Window("Photon File Manager") {
    PtMenuBar() {
      PtMenuButton("File")
      PtMenuButton("Edit")
      PtMenuButton("Go")
      PtMenuButton("Bookmarks")
      PtMenuButton("Help")
    }
    PtToolbar {
      PtButton("Up", icon: "up")
      PtButton("Home", icon: "home")
      PtButton("Refresh", icon: "refresh")
      PtSeparator()
      PtButton("Cut", icon: "cut")
      PtButton("Copy", icon: "copy")
      PtButton("Paste", icon: "paste")
      PtSeparator()
      PtButton("New", icon: "new")
      PtButton("Print", icon: "print")
      Spacer()
    }
    HStack(spacing: 8) {
      PtComboBox("Path:", selection: "/home/nathan") { Text("/"); Text("/home"); Text("/home/nathan") }
        .frame(maxWidth: .infinity)
      PtComboBox("Filter:", selection: "*") { Text("*"); Text("*.c"); Text("*.txt") }
        .frame(width: 140)
    }
    PtDivider {
      PtTree {
        TreeItem("/", expanded: true) {
          TreeItem("bin")
          TreeItem("dev")
          TreeItem("etc")
          TreeItem("home", expanded: true) {
            TreeItem("nathan").selected()
          }
          TreeItem("usr")
          TreeItem("var")
        }
      }
      .frame(width: 180, maxHeight: .infinity)
      Table(columns: ["Filename", "Size", "Date", "Owner", "Group"]) {
        TableRow { Label("..", icon: "folder"); Text(""); Text("Feb 19 10:12"); Text("root"); Text("root") }
        TableRow { Label("projects", icon: "folder"); Text(""); Text("Feb 18 17:40"); Text("nathan"); Text("users") }
        TableRow { Label("photos", icon: "folder"); Text(""); Text("Feb 12 09:03"); Text("nathan"); Text("users") }
        TableRow { Label("momentics-6.2.1.tar", icon: "document"); Text("162.4MB"); Text("Feb 18 16:22"); Text("nathan"); Text("users") }.selected()
        TableRow { Label("profile", icon: "document"); Text("1.2KB"); Text("Jan 30 11:47"); Text("nathan"); Text("users") }
        TableRow { Label("todo.txt", icon: "document"); Text("640B"); Text("Feb 19 09:58"); Text("nathan"); Text("users") }
        TableRow { Label("motor.c", icon: "document"); Text("18.3KB"); Text("Feb 17 14:31"); Text("nathan"); Text("users") }
        TableRow { Label("motor.h", icon: "document"); Text("2.1KB"); Text("Feb 17 14:31"); Text("nathan"); Text("users") }
        TableRow { Label("Makefile", icon: "document"); Text("890B"); Text("Feb 17 13:05"); Text("nathan"); Text("users") }
      }
      .frame(maxWidth: .infinity, maxHeight: .infinity)
    }
    .frame(maxWidth: .infinity, maxHeight: .infinity)
    StatusBar {
      Text("16 items, 165.8MB")
      Text("1 selected, 162.4MB")
    }
  }
  .focused()
  .frame(width: 800, height: 600)
  .position(x: 440, y: 360)
  Shelf {
    ShelfSection("Applications") {
      ShelfItem("Help", icon: "helpviewer")
      ShelfItem("File Manager", icon: "filemanager").selected()
      ShelfItem("Terminal", icon: "terminal")
      ShelfItem("Voyager", icon: "voyager")
    }
    ShelfSection("Utilities") {
      ShelfItem("Calculator", icon: "calculator")
    }
    .variant(.collapsed)
    ShelfSection("Configure") {
      ShelfItem("Mouse", icon: "mouse")
      ShelfItem("Graphics", icon: "graphics")
    }
    .variant(.collapsed)
  }
  Taskbar {
    LaunchMenu()
    TaskButton("Photon File Manager", icon: "filemanager").selected()
    Spacer()
    TaskbarClock("Wed-19 10:52AM")
  }
}
```

[^pr621]: "QNX Rolls Out New Edition of QNX Momentics Development Suite", press release, QNX Software Systems, Embedded World, Nürnberg, 18 February 2003: "QNX Momentics v6.2.1 is shipping now"; the System Profiler, Eclipse 2.0 and a multilayer graphics API for the Photon microGUI; development on Windows, Solaris or QNX Neutrino hosts. Internet Archive copy. <https://web.archive.org/web/20030306142909/http://www.qnx.com:80/news/pr/feb18_03_momentics.html> (checked 2026-12-17).
[^photon-arch]: "The Photon microGUI", QNX Neutrino System Architecture, QNX Momentics 6.2.1 documentation: "a graphical microkernel"; the GUI structured as a graphical "microkernel" process "with a team of cooperating processes around it"; the window manager "entirely optional"; the widget library with PtButton, PtText, PtComboBox, PtTree (used by the File Manager), PtDivider, PtPanelGroup, PtMenuBar, PtMenuButton, PtToolbar and PtTerminal. Internet Archive copy. <https://web.archive.org/web/20040326124914/http://www.qnx.com:80/developers/docs/momentics621_docs/neutrino/sys_arch/photon.html> (checked 2026-12-17).
[^pwm]: "pwm", QNX Neutrino Utilities Reference, QNX Momentics 6.2.1 documentation: the Photon Window Manager; the title "centered" by default (option -a); the window operations; the sample desktop menu with Terminal, Graphics Config..., Desktop Config..., Shelf Config... and Shutdown.... Internet Archive copy. <https://web.archive.org/web/20040327160752/http://www.qnx.com:80/developers/docs/momentics621_docs/neutrino/utilities/p/pwm.html> (checked 2026-12-17).
[^phgrafx]: "phgrafx", QNX Neutrino Utilities Reference, QNX Momentics 6.2.1 documentation: the display configuration; colour depths of 32, 24, 16, 15, 8, 4 and 1 bits; "The default setting is 256 color with a 640*480 resolution". Internet Archive copy. <https://web.archive.org/web/20040504075123/http://www.qnx.com:80/developers/docs/momentics621_docs/neutrino/utilities/p/phgrafx.html> (checked 2026-12-17).
[^pfm]: "pfm", QNX Neutrino Utilities Reference, QNX Momentics 6.2.1 documentation: the Photon File Manager and its options. Internet Archive copy. <https://web.archive.org/web/20040504073625/http://www.qnx.com:80/developers/docs/momentics621_docs/neutrino/utilities/p/pfm.html> (checked 2026-12-17).
[^gbg]: "QNX 6.2.1", GUIdebook screenshot gallery: the desktop empty and full, the first start with the Welcome window, the File Manager, the Voyager browser, the terminal, the dialogs and the settings, each at 1024 × 768; the display settings offering 800 × 600 to 1600 × 1200. Colours measured by the pack's author in these screenshots. <https://guidebookgallery.org/screenshots/qnx621> (checked 2026-12-17).
[^qnx-tm]: "Copyright and trademarks", QNX Software Development Platform 8.0 documentation, BlackBerry: QNX and Photon microGUI among the trademarks of BlackBerry Limited. <https://www.qnx.com/developers/docs/8.0/com.qnx.doc.neutrino.getting_started/topic/copyright.html> (checked 2026-12-17).
