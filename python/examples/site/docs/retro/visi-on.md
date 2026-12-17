# Visi On

The **visi-on** pack imitates **VisiCorp Visi On 1.0** (1983), the first graphical environment for MS-DOS on the IBM PC to be released, with its
Applications Manager. It ran on the CGA's 640 × 200 screen, one bit deep, whose pixels were about twice as tall as
wide, so the pack's screen is 640 × 400 points: a horizontal and a vertical rule are both two points thick and a letter
stands 8 × 16. The letters are the reader's fixed-width font (Menlo first) stretched upwards; nothing is downloaded.

How Visi On came to be, and why it looks as it does, is told on the History page [Research and first
products](../history/research.md#visi-on).

[Select it](../tour.md#choosing-a-pack) with `import VisiOn` (also `VisiCorp` or `ApplicationsManager`) or
`pack="visi-on"` on the fence. Elements:

- the screen: `VisiOnScreen`, the striped desktop; `GlobalCommands`, the line along the bottom that applies to every
  window (`message:` adds the line above it); `ClosedWindow`, a window set aside, stacked down the upper right corner;
  `Pointer`;
- windows: `VisiOnWindow` with its prompt line (`prompt:`) and its command line
  (`commands: { Command("create"); Command("revise") }`), `ServicesWindow` with `ServiceItem`, `Archives` with
  `ArchiveItem`, `HelpTopic` for the Help window;
- applications: `WordWindow` with `WordStatus`, `Ruler` and `WordText` of `WordParagraph`; `CalcWindow` with `CalcSheet`;
  `GraphWindow` around any of the core charts: the points of a line are its series' symbol, a cross, a star and so on;
- `VisiLogo`, the VisiCorp V alone.

A window is drawn as the active one; `.inactive()` gives it the single frame of the others. Applications carry the V
before their name; `variant: .system` leaves it out, as Visi On does for Services, Archives and Help, and
`variant: .full` fills the screen without a frame, as the command FULL does. A window that names no commands of its own
shows those of its application. `.highlighted()` inverts a command and `.selected()` a line. Windows are placed with
`.offset(x:y:)` from the screen's top-left corner.

Visi On had no dark appearance, so `appearance: dark` shows the same screen. Shared examples are drawn as the inside of
a window, white on black: fields white, charts in white lines and hatching, pictures dithered, icons as their words
except the arrows, a switch as a framed box, white when on. The folders, documents and figures are
invented.

## The desktop

The Services window, which lists what is installed, behind Archives, the file manager.

```mockitdown
// VisiCorp Visi On (1983) on the IBM PC, as it looks with no application running: the striped desktop and the
// command line that applies to every window along the bottom. Behind is the Services window of the Applications
// Manager with what is installed, an application after the VisiCorp V; over it, active, Archives, the file
// manager, with the user's folders and documents, the one under the pointer inverted.
import VisiOn

VisiOnScreen {
  ServicesWindow {
    ServiceItem("Tutorial")
    ServiceItem("Word")
    ServiceItem("Graph")
    ServiceItem("Convert to Graph")
    ServiceItem("Calc")
    ServiceItem("Convert to Calc")
    ServiceItem("Archives", variant: .system)
  }
  .inactive()
  .frame(width: 290, height: 214)
  .offset(x: 10, y: 122)
  Archives {
    ArchiveItem("[ NEW ]")
    ArchiveItem("wastebasket", kind: "Folder", date: "01/03/84 09:12:40")
    ArchiveItem("Sales", kind: "Folder", date: "01/09/84 10:14:15").selected()
    ArchiveItem("Budget 1984", kind: "Document", date: "01/12/84 16:40:02")
    ArchiveItem("Letter", kind: "Document", date: "01/16/84 11:05:31")
    ArchiveItem("Forecast", kind: "Document", date: "01/18/84 14:22:08")
  }
  .frame(width: 592, height: 234)
  .offset(x: 40, y: 53)
  Pointer().offset(x: 468, y: 139)
  GlobalCommands {
    Command("HELP")
    Command("CLOSE")
    Command("OPEN")
    Command("FULL")
    Command("FRAME")
    Command("OPTIONS")
    Command("TRANSFER")
    Command("STOP")
  }
}
```

## Applications running

Word and Graph with the Services window, the active one, in front, and Calc and its worksheet set aside by `CLOSE`.

```mockitdown
// Visi On (1983) with three windows over one another: Visi On Word with a letter, Visi On Graph with the sales it
// speaks of, a line for each store under its own symbol, its command line scrolled to the end, and, active and in
// front, the Services window, from which the next application is started. CLOSE has set Calc and its worksheet aside
// in the upper right corner.
import VisiOn

VisiOnScreen {
  ClosedWindow("Calc")
  ClosedWindow("Budget", variant: .system)
  WordWindow {
    WordStatus {
      Text("Overtype")
      Text("Page 1")
      Text("Line 1")
      Text("Text")
      Text("Document: Letter")
    }
    Ruler()
    WordText {
      WordParagraph("Dear Mr. Halvorsen,", caret: true)
      WordParagraph("")
      WordParagraph("Here are the figures you asked for. All three stores did well in *June*, and **Tacoma** has had its best month since we opened.")
    }
  }
  .inactive()
  .frame(width: 408, height: 200)
  .offset(x: 38, y: 8)
  GraphWindow(commands: {
    Command("Annotate")
    Command("Edit")
    Command("Print")
    Command("erase")
    Command("rescale")
    Command("file")
    Command("quit.")
  }) {
    LineChart(series: [[42, 48, 61, 74, 90], [60, 55, 68, 66, 78], [20, 31, 28, 45, 52]],
              seriesNames: ["Tacoma", "Salem", "Astoria"], labels: ["Feb", "Mar", "Apr", "May", "Jun"], fromZero: true)
      .padding(.leading, 60)
  }
  .inactive()
  .frame(width: 446, height: 260)
  .offset(x: 170, y: 92)
  ServicesWindow {
    ServiceItem("Tutorial")
    ServiceItem("Word")
    ServiceItem("Graph")
    ServiceItem("Convert to Graph")
    ServiceItem("Calc")
    ServiceItem("Convert to Calc")
    ServiceItem("Archives", variant: .system)
  }
  .frame(width: 232, height: 240)
  .offset(x: 0, y: 138)
  Pointer().offset(x: 81, y: 334)
  GlobalCommands()
}
```
