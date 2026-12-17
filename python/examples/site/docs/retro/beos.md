# BeOS R5

The **beos** pack imitates **BeOS R5** (2000), Be Incorporated's media operating system, with its file
manager, the **Tracker**, and its **Deskbar**. The screen is 1024 × 768 points in 32-bit colour, so the pack's
period has no fixed palette and pictures are shown as they are; icons are the pack's own, drawn in BeOS's full
colours with black outlines. The desktop is blue (`#336698`); panels and controls are grey (`#D8D8D8`) with
white and dark grey bevels; text is set in the Swiss-style sans of the system (Swis721 BT, with sans-serif
fallbacks). BeOS R5 had one look, so the **dark** appearance repeats the light one.

How Be built BeOS and what became of it is told on the History page [The mainstream
desktop](../history/mainstream-desktop.md#beos).

Every window carries its title in a **tab** at its top left, only as wide as the title: the close box at the
tab's left and the zoom box at its right. The tab is **yellow** (`#FFCB00`) for the window with the focus and
light grey (`#E8E8E8`) for the others; menus live in each window's menu bar. The **Deskbar** stands at the top
right of the screen: the BeOS logo of the **Be menu** on top, the replicant tray with the clock below it, then one
entry per running application. Buttons are rounded at their corners, the default one in a darker frame; check
boxes and radio buttons take the blue-grey mark; scroll bars have arrows at both ends and a knob carrying three
grip lines; a menu field shows its choice with a down arrow.

[Select it](../tour.md#choosing-a-pack) with `import BeOS` (also `BeAPI`, `InterfaceKit`, `Tracker`) or `pack="beos"`. The default device is
the whole 1024 × 768 screen with no chrome, for a `Desktop` holding `DesktopIcon`s, `Window`s (`.focused()` for
the one with the focus, `.variant("document")` for a text area) with a `MenuBar` of `MenuTitle`s,
`TrackerWindow`s (a `Table` with the columns Name, Size and Modified, or `TrackerIcon`s; `subtitle:` the count of
items) and the `Deskbar` of the `BeMenu`, the `DeskbarTray` with its `DeskbarClock`, and `DeskbarItem`s; the
Deskbar falls into its place at the top right when it is not positioned. The Interface Kit's controls are
`BButton` (`.defaultButton()`), `BCheckBox`, `BRadioButton`, `BTextControl`, `BMenuField`, `BSlider`,
`BStatusBar`, `BAlert`, `BTabView`, `BListView`, `BOutlineListView`, `BScrollBar`, `BColorControl` and `BBox`;
`Workspaces` draws the Workspaces window. Shared examples are drawn with the pack's own icons and controls.

## The desktop

The boot volume, home, two bookmarks and the Trash on the blue desktop; the home folder open in a Tracker
window's list view with the focus, the Applications folder behind it in the icon view, and the Deskbar with the
Be menu, the tray and the clock, and the Tracker. This is the gallery's `beos-desktop` example.

```mockitdown source="true" chrome="none" title="The BeOS R5 desktop" appearance="both" height="768"
// The BeOS R5 desktop on the 1024 x 768 screen: the boot volume, home, two bookmarks and the Trash on the blue
// desktop, the home folder open in a Tracker window's list view (Name, Size, Modified) with the focus, the
// Applications folder behind it in the icon view, and the Deskbar at the top right: the BeOS logo of the Be
// menu, the tray with the mail icon and the clock, and the Tracker running.
import BeOS

Desktop {
  DesktopIcon("Personal Edition", icon: "volume").position(x: 50, y: 34)
  DesktopIcon("home", icon: "home").position(x: 140, y: 34)
  DesktopIcon("Welcome to BeOS", icon: "netpositive").position(x: 240, y: 34)
  DesktopIcon("BeOS Cool Stuff", icon: "netpositive").position(x: 350, y: 34)
  DesktopIcon("Trash", icon: "trash").position(x: 450, y: 34)
  DesktopIcon("The World of Be", icon: "bookmark").position(x: 140, y: 104)
  DesktopIcon("Register BeOS 5", icon: "bookmark").position(x: 250, y: 104)
  TrackerWindow("Applications", subtitle: "12 items") {
    MenuBar { MenuTitle("File"); MenuTitle("Window") }
    TrackerIcon("BeMail", icon: "mail")
    TrackerIcon("Clock", icon: "clock")
    TrackerIcon("MediaPlayer", icon: "mediaplayer")
    TrackerIcon("NetPositive", icon: "netpositive")
    TrackerIcon("People", icon: "people")
    TrackerIcon("Pulse", icon: "pulse")
    TrackerIcon("StyledEdit", icon: "styled-edit")
    TrackerIcon("Terminal", icon: "terminal")
  }
  .frame(width: 420, height: 230)
  .position(x: 690, y: 250)
  TrackerWindow("home", subtitle: "7 items") {
    MenuBar { MenuTitle("File"); MenuTitle("Window"); MenuTitle("Attributes") }
    Table {
      TableColumn("Name"); TableColumn("Size"); TableColumn("Modified")
      TableRow { Label("config", systemImage: "folder"); Text("-"); Text("Fri, Mar 24 2000, 07:15 PM") }
      TableRow { Label("mail", systemImage: "folder"); Text("-"); Text("Sat, Mar 25 2000, 10:02 AM") }
      TableRow { Label("people", systemImage: "folder"); Text("-"); Text("Sat, Mar 25 2000, 10:04 AM") }
      TableRow { Label("queries", systemImage: "folder"); Text("-"); Text("Mon, Mar 27 2000, 09:30 AM") }
      TableRow { Label("Desktop", systemImage: "folder"); Text("-"); Text("Mon, Mar 27 2000, 09:31 AM") }
      TableRow { Label("Notes", systemImage: "doc"); Text("2 K"); Text("Tue, Mar 28 2000, 04:12 PM") }.selected()
      TableRow { Label("Budget", systemImage: "doc"); Text("6 K"); Text("Wed, Mar 29 2000, 11:47 AM") }
    }
  }
  .focused()
  .frame(width: 480, height: 250)
  .position(x: 330, y: 420)
  Deskbar {
    BeMenu()
    DeskbarTray { Icon("mail"); DeskbarClock("7:17 PM") }
    DeskbarItem("Tracker", icon: "tracker")
  }
}
```

## Applications running

NetPositive, the web browser, has the focus — its tab is yellow — with a page of BeNews open; StyledEdit holds a
to-do list behind it, its tab grey. The Be menu is open from the BeOS logo, dropped to the left of the Deskbar,
which lists the running applications below the tray.

```mockitdown source="true" chrome="none" title="NetPositive, StyledEdit and the Be menu" appearance="both" height="768"
// Applications running on BeOS R5: NetPositive, the web browser, has the focus (its tab yellow) with a page of
// BeNews open; StyledEdit, the text editor, holds a to-do list behind it (its tab grey); the Be menu is open
// from the BeOS logo, dropped to the left of the Deskbar, which lists the running applications below the tray.
import BeOS

Desktop {
  DesktopIcon("Personal Edition", icon: "volume").position(x: 50, y: 34)
  DesktopIcon("home", icon: "home").position(x: 140, y: 34)
  DesktopIcon("Trash", icon: "trash").position(x: 230, y: 34)
  Window("To do") {
    MenuBar { MenuTitle("File"); MenuTitle("Edit"); MenuTitle("Font"); MenuTitle("Document") }
    Text("Thursday")
    Text("- Mount the Zip disk and back up home")
    Text("- Try the OpenGL teapot demo")
    Text("- Mail the photos to Anna with BeMail")
    Text("- Install the BeOS 5 update from BeDepot")
    Text("- Order a second CPU for the BeBox")
    Spacer()
  }
  .variant("document")
  .frame(width: 360, height: 230)
  .position(x: 210, y: 500)
  Window("BeNews: Welcome to BeOS 5") {
    MenuBar { MenuTitle("File"); MenuTitle("Edit"); MenuTitle("Go"); MenuTitle("Bookmarks"); MenuTitle("View") }
    HStack(spacing: 8) {
      Icon("netpositive")
      BTextControl("", text: "http://www.be.com/").frame(width: 300)
      Icon("back")
      Icon("forward")
      Icon("stop")
      Icon("home")
      Spacer()
    }
    VStack(alignment: .leading, spacing: 8) {
      Text("Welcome to BeOS 5").font(.title)
      Text("BeOS 5 Personal Edition is free: download it, install it beside Windows and boot straight into the media OS.")
      Link("Download BeOS 5 Personal Edition", destination: "http://www.be.com/")
      Divider()
      Text("BeNews").font(.headline)
      Text("Thirty new applications reached BeDepot this week, among them a sound editor, a mail client and a game of Minesweeper.")
      Link("Read more on BeDepot", destination: "http://www.bedepot.com/")
      Text("Developers: the BeOS 5 SDK and the Be Book are on the CD and on the web.")
      Spacer()
    }
    .padding(10)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .background(.paper)
  }
  .focused()
  .frame(width: 560, height: 400)
  .position(x: 480, y: 300)
  Deskbar {
    BeMenu(open: true) {
      MenuItem("About BeOS")
      MenuItem("Find…")
      MenuItem("Show Replicants")
      MenuItem("Configure Be Menu…")
      Divider()
      MenuItem("Restart")
      MenuItem("Shut Down")
      Divider()
      MenuItem("Recent Documents").submenu()
      MenuItem("Recent Applications").submenu()
      Divider()
      MenuItem("Applications", systemImage: "folder").submenu().highlighted()
      MenuItem("Demos", systemImage: "folder").submenu()
      MenuItem("Preferences", systemImage: "folder").submenu()
    }
    DeskbarTray { Icon("mail"); DeskbarClock("10:42 AM") }
    DeskbarItem("Tracker", icon: "tracker")
    DeskbarItem("NetPositive", icon: "netpositive")
    DeskbarItem("StyledEdit", icon: "styled-edit")
  }
}
```

## MediaPlayer and Pulse

MediaPlayer plays a clip with its position slider, its transport buttons and the volume, while Pulse shows the
load of the two processors.

```mockitdown source="true" chrome="none" title="MediaPlayer and Pulse" height="768"
// MediaPlayer on BeOS R5 playing a clip of waves on a beach, with its position slider and transport buttons and
// the volume, while Pulse shows the load of the two processors; the Deskbar lists both applications.
import BeOS

Desktop {
  DesktopIcon("Personal Edition", icon: "volume").position(x: 50, y: 34)
  DesktopIcon("home", icon: "home").position(x: 140, y: 34)
  DesktopIcon("Trash", icon: "trash").position(x: 230, y: 34)
  Window("Pulse") {
    BStatusBar("CPU 1", value: 0.62, currentValueLabel: "62%")
    BStatusBar("CPU 2", value: 0.38, currentValueLabel: "38%")
    HStack { BCheckBox("CPU 1", isOn: true); BCheckBox("CPU 2", isOn: true) }
  }
  .frame(width: 220, height: 140)
  .position(x: 820, y: 330)
  Window("waves.mpg") {
    MenuBar { MenuTitle("File"); MenuTitle("View"); MenuTitle("Settings") }
    Canvas {
      Rectangle().fill("#7fb2e5").frame(width: 400, height: 240).position(x: 200, y: 120)
      Rectangle().fill("#2f6f9f").frame(width: 400, height: 70).position(x: 200, y: 150)
      Rectangle().fill("#e8d49a").frame(width: 400, height: 60).position(x: 200, y: 210)
      Ellipse().fill("#fff2a8").frame(width: 46, height: 46).position(x: 320, y: 50)
      Ellipse().fill("#ffffff").frame(width: 180, height: 14).position(x: 160, y: 182)
    }
    .frame(width: 400, height: 240)
    BSlider("00:00:12:99", value: 0.32)
    HStack(spacing: 6) {
      BButton("<<")
      BButton("Stop")
      BButton("Play").defaultButton()
      BButton(">>")
      Spacer()
      BSlider("Volume", value: 0.7).frame(width: 100)
    }
  }
  .focused()
  .frame(width: 430, height: 384)
  .position(x: 420, y: 330)
  Deskbar {
    BeMenu()
    DeskbarTray { Icon("mail"); DeskbarClock("10:15 AM") }
    DeskbarItem("Tracker", icon: "tracker")
    DeskbarItem("MediaPlayer", icon: "mediaplayer")
    DeskbarItem("Pulse", icon: "pulse")
  }
}
```

## Controls and alerts

A preferences panel in the Interface Kit's controls: a tab view, boxes, menu fields, radio buttons, check boxes,
a text control, the colour control and buttons; an alert with its icon on the darker strip at the left.

```mockitdown source="true" device="fit" title="Interface Kit controls and an alert"
import BeOS

VStack(alignment: .leading, spacing: 16) {
  Window("Backgrounds") {
    BTabView {
      Tab("Workspace") {
        HStack(alignment: .top, spacing: 12) {
          BBox("Preview") {
            Workspaces().frame(width: 150, height: 110)
          }
          VStack(alignment: .leading, spacing: 8) {
            BMenuField("Image:", selection: "None") { Text("None"); Text("Other…") }
            BRadioButton("Current Workspace", isOn: true)
            BRadioButton("All Workspaces")
            BCheckBox("Icon label background", isOn: true)
            BColorControl {
              VStack(alignment: .trailing, spacing: 4) {
                BTextControl("Red:", text: "51").frame(width: 90)
                BTextControl("Green:", text: "102").frame(width: 90)
                BTextControl("Blue:", text: "152").frame(width: 90)
              }
            }
          }
        }
      }
      Tab("Screen") { BMenuField("Resolution:", selection: "1024 x 768") { Text("640 x 480"); Text("1024 x 768") } }
    }
    HStack { BButton("Revert"); Spacer(); BButton("Apply").defaultButton() }
  }
  .focused()
  .frame(width: 640, height: 300)
  BAlert("Are you sure you want to shut down?", icon: "alert-warning", severity: "warning", inline: true, buttons: ["Cancel", "Shut Down"], primary: "Shut Down")
}
```
