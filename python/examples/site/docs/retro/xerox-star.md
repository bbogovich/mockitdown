# Xerox Star

The **xerox-star** pack imitates the **Xerox 8010 Information System — "Star"** (1981), one of the
first computers sold with a graphical user interface. Its 1-bit, black-on-white bitmapped screen
shows a light grey stippled **desktop** with white **pictogram icons** (documents, folders, printers,
in- and out-baskets, file drawers, printers); documents, record files and folders carry their names
inside the pictogram, the others in a box below the picture. Opened icons become **windows** whose
header is a band of black and white lines with the name in a box at its centre and a row of command
buttons such as `?`, `Close` or `Show Properties` below it, and the opened icon stays on the desktop as
a white **ghost**. Application windows are **tiled**, never overlapping one another, and open at the left
so that they do not cover the icons; only property and option sheets lie over them. There are no application menus: the system is document-centric, and
the **universal commands** — Move, Copy, Delete, Show Properties (PROPS), Again, Undo, Help — are keys
on the keyboard that act on whatever is selected. **Property sheets** are forms with boxed text fields
and rows of choice boxes in which the chosen value is shown in reverse video. Text uses the stack
`Helvetica`, Arial, sans-serif; document pages use a serif.

How the Star was designed, and what it took from the Alto, is told on the History page [Research and first
products](../history/research.md#the-xerox-star).

[Select it](../tour.md#choosing-a-pack) with `import XeroxStar` (also `Star8010`, `Xerox`) or `pack="xerox-star"`. Elements:
`Desktop`, `IconRow`/`IconColumn`, `DesktopIcon` (pictograms named `"Document"`, `"Folder"`,
`"Printer"`, `"InBasket"`, `"OutBasket"`, `"FileDrawer"`, `"Directory"`, `"Calculator"`, …),
`StarWindow` with `WindowCommand`s, `PropertySheet`/`OptionSheet`, `PropertyField`, `FieldBox`,
`ChoiceButtons`, `ChoiceButton`, `OnOffBox`, `CommandKeys`, `MessageLine`, `DocumentPage`, `Heading`,
`Paragraph`, `Frame`, `FolderList`/`FolderEntry`, `ScrollBar`, `PopUpMenu` and `Confirmation`. The
dark appearance inverts the 1-bit screen (white on black). `CommandWindow`, `ChoiceProperty` and
`TextProperty` come from [`mockups/xerox-star/star.mockitdown`](https://github.com/bbogovich/mockitdown/blob/main/python/examples/site/docs/mockups/xerox-star/star.mockitdown) (a [component file](../components.md#importing-a-component-library)).

## The desktop

The Star desktop as the day starts: the message line across the top of the screen, the icons in
columns down the right, and the **Projects** folder open in a window at the top left, its icon a ghost.
The original Star had no waste basket; the DELETE key removes what is selected. Star showed no logo on
its screen. This is the gallery's `xerox-star-desktop` example.

```mockitdown source="true" chrome="none" title="Xerox Star desktop" appearance="both" height="808"
// The Xerox Star 8010 (1981): the desktop as the day starts. The message line runs across the top of the
// screen; the icons stand in columns down the right of the stippled desktop, documents and folders named
// inside their pictograms, the baskets, the file drawer and the printer named below theirs; the Projects
// folder is open in a window at the top left, where Star opens a window so that it does not cover the
// icons, and its icon stays on the desktop as a ghost while it is open. The original Star had no waste
// basket: the DELETE key removes what is selected.
import XeroxStar

VStack(alignment: .stretch, spacing: 0) {
  MessageLine {
    Text("")
  }
  Desktop {
    HStack(alignment: .top, spacing: 0) {
      StarWindow("Projects") {
        HStack(alignment: .top, spacing: 0) {
          FolderList {
            FolderEntry("Budget 1982", icon: "Document", detail: "6 Pages, 12-Mar-81")
            FolderEntry("Office move", icon: "Document", detail: "2 Pages, 11-Mar-81").selected()
            FolderEntry("Price list", icon: "Record", detail: "48 Records, 10-Mar-81")
            FolderEntry("Sales by region", icon: "Graphics", detail: "1 Page, 9-Mar-81")
            FolderEntry("Status reports", icon: "Folder", detail: "7 Items, 6-Mar-81")
            FolderEntry("Training schedule", icon: "Document", detail: "3 Pages, 4-Mar-81")
            FolderEntry("Travel policy", icon: "Document", detail: "4 Pages, 2-Mar-81")
          }
          .frame(maxWidth: .infinity)
          ScrollBar(value: 0)
        }
        .frame(maxHeight: .infinity)
      } headerAction: {
        WindowCommand("?")
        WindowCommand("Close")
      }
      .frame(width: 636, height: 404)
      .padding(.leading, 2)
      Spacer()
      IconColumn {
        DesktopIcon("Out", icon: "OutBasket")
        DesktopIcon("In", icon: "InBasket")
        DesktopIcon("Sales Files", icon: "FileDrawer")
        DesktopIcon("Directory", icon: "Directory")
      }
      .padding(.trailing, 24)
      IconColumn {
        DesktopIcon("Projects", icon: "Folder").disabled()
        DesktopIcon("Q3 Report", icon: "Document").selected()
        DesktopIcon("Customers", icon: "Record")
        DesktopIcon("Calculator", icon: "Calculator")
      }
      .padding(.trailing, 24)
      IconColumn {
        DesktopIcon("Blank Document", icon: "Document")
        DesktopIcon("Blank Folder", icon: "Folder")
        DesktopIcon("Memo to Staff", icon: "Document")
        DesktopIcon("Printer 2", icon: "Printer")
      }
    }
    .padding(.top, 14)
    .padding(.trailing, 20)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
  }
}
```

## Applications running

The **document editor** with the Q3 Report (a heading, text and a bar chart in a graphics frame,
printed in black, white and a halftone) tiled above the **Customers** record file shown as a table. A
paragraph is selected and PROPS has opened its property sheet over the windows. This is the gallery's
`xerox-star-running` example; `xerox-star-records` shows records processing with a record's form and
a filter's option sheet.

```mockitdown source="true" chrome="none" title="Xerox Star with the document editor and a record file" appearance="both" height="808"
// The Xerox Star 8010 (1981) at work: the document editor and records processing. The Q3 Report is open
// in the document editor at the top left, a page with a heading, text and a bar chart in a graphics frame;
// the Customers record file is open as a table in the window tiled below it, for Star tiles its
// application windows so that they never overlap. A paragraph is selected and PROPS has opened its
// property sheet, which, like every property and option sheet, may lie over the windows and the desktop.
// The two opened icons stay on the desktop as ghosts.
import XeroxStar

VStack(alignment: .stretch, spacing: 0) {
  MessageLine {
    Text("Paragraph properties: make the changes, then select Done.")
  }
  Desktop {
    HStack(alignment: .top, spacing: 0) {
      VStack(alignment: .stretch, spacing: 0) {
        StarWindow("Q3 Report") {
          HStack(alignment: .top, spacing: 0) {
            DocumentPage {
              Heading("Third Quarter Report")
              Paragraph("Orders rose eleven per cent over the second quarter, and for the first time the western region led the company in new accounts.")
              Frame("Orders by region") {
                BarChart(values: [[412, 305, 288], [431, 340, 462]], labels: ["East", "Central", "West"], seriesNames: ["Q2", "Q3"], height: 150)
              }
              Paragraph("Copies of this report are in the Sales Files drawer.")
            }
            .frame(maxWidth: .infinity)
            ScrollBar(value: 0)
          }
          .frame(maxHeight: .infinity)
        } headerAction: {
          WindowCommand("?")
          WindowCommand("Close")
          WindowCommand("Show Properties")
        }
        .frame(height: 470)
        StarWindow("Customers") {
          HStack(alignment: .top, spacing: 0) {
            Table(columns: ["Name", "City", "Region", "Orders"], rows: [
              ["Allied Mills", "Rochester", "East", "42"],
              ["Bayside Supply", "Oakland", "West", "57"],
              ["Carver & Sons", "Dayton", "Central", "18"],
              ["Delta Freight", "Memphis", "Central", "23"],
              ["Evans Office", "Portland", "West", "35"]
            ])
            .frame(maxWidth: .infinity)
            ScrollBar(value: 0)
          }
          .frame(maxHeight: .infinity)
        } headerAction: {
          WindowCommand("?")
          WindowCommand("Close")
          WindowCommand("Show Properties")
        }
        .frame(height: 300)
      }
      .frame(width: 636)
      Spacer()
      IconColumn {
        DesktopIcon("Out", icon: "OutBasket")
        DesktopIcon("In", icon: "InBasket")
        DesktopIcon("Sales Files", icon: "FileDrawer")
        DesktopIcon("Printer 2", icon: "Printer")
      }
      .padding(.trailing, 24)
      IconColumn {
        DesktopIcon("Q3 Report", icon: "Document").disabled()
        DesktopIcon("Customers", icon: "Record").disabled()
        DesktopIcon("Projects", icon: "Folder")
        DesktopIcon("Calculator", icon: "Calculator")
      }
    }
    .padding(.top, 2)
    .padding(.leading, 2)
    .padding(.trailing, 44)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)

    VStack {
      PropertySheet("Paragraph Properties") {
        PropertyField("Alignment") {
          ChoiceButtons(items: ["Flush Left", "Centered", "Flush Right", "Justified"], selection: "Justified")
        }
        PropertyField("Line height") {
          ChoiceButtons(items: ["Single", "1 1/2", "Double"], selection: "Single")
        }
        PropertyField("Space before") {
          FieldBox("6").frame(width: 60)
          Text("points")
        }
        PropertyField("Space after") {
          FieldBox("12").frame(width: 60)
          Text("points")
        }
        PropertyField("Keep on page") {
          OnOffBox("With next paragraph")
        }
      } headerAction: {
        WindowCommand("?")
        WindowCommand("Done")
        WindowCommand("Cancel")
        WindowCommand("Defaults")
      }
      .frame(width: 452)
    }
    .padding(.leading, 548)
    .padding(.top, 452)
  }
}
```

## The desktop, annotated

The Star desktop with its icons, one icon selected, and two opened windows. The callouts mark a
pictogram icon (#1), the selection shown in reverse video (#2), a window header with its name (#3) and
its commands (#4), and the message line where Star prompts the user (#5).

```mockitdown source="true" chrome="none" title="Star desktop"
import XeroxStar
import "xerox-star/star" as star

VStack(alignment: .stretch, spacing: 0) {
  MessageLine {
    Text("Select destination for MOVE, or press STOP.")
  }
  .callout(5, alignment: .trailing, inset: true)
  Desktop {
    VStack(alignment: .leading, spacing: 0) {
      IconRow {
        DesktopIcon("In", icon: "InBasket").callout(1, alignment: .topLeading)
        DesktopIcon("Out", icon: "OutBasket")
        DesktopIcon("Printer 2", icon: "Printer")
        DesktopIcon("Sales Files", icon: "FileDrawer")
        DesktopIcon("Directory", icon: "Directory")
      }
      IconRow {
        DesktopIcon("Q3 Report", icon: "Document").selected().callout(2, alignment: .bottomTrailing)
        DesktopIcon("Memos", icon: "Folder")
        DesktopIcon("Price List", icon: "Record")
        DesktopIcon("Calculator", icon: "Calculator")
      }
      .padding(.top, 18)
    }
    .padding(18)

    VStack {
      CommandWindow(title: "Memos", commands: ["Show Properties", "Close"]) {
        FolderList {
          FolderEntry("Budget meeting", icon: "Document", detail: "12-Mar-81")
          FolderEntry("Travel policy", icon: "Document", detail: "2-Mar-81").selected()
          FolderEntry("Office move", icon: "Document", detail: "18-Feb-81")
          FolderEntry("Old memos", icon: "Folder", detail: "4 items")
        }
        Spacer()
      }
      .frame(width: 340, height: 190)
      .callout(3, alignment: .topLeading)
    }
    .padding(.leading, 560)
    .padding(.top, 60)

    VStack {
      CommandWindow(title: "Q3 Report", commands: ["Show Properties", "Close"]) {
        HStack(alignment: .top, spacing: 0) {
          DocumentPage {
            Heading("Third Quarter Report")
            Paragraph("Orders rose eleven per cent over the second quarter. The western region led for the first time.")
          }
          .frame(maxWidth: .infinity)
          ScrollBar(value: 0)
        }
        .frame(maxHeight: .infinity)
      }
      .frame(width: 520, height: 250)
      .callout(4, alignment: .topTrailing)
    }
    .padding(.leading, 300)
    .padding(.top, 300)
  }
}
```

## A document window

Documents are what-you-see-is-what-you-get pages. This window holds a heading, paragraphs, a table and
a bar chart in an anchored `Frame`, with the scroll bar's arrow and page boxes on the right. Below the
window is the strip of universal-command keys (`CommandKeys`) that replace application menus.

```mockitdown source="true" chrome="window" title="Q3 Report" width="900" height="700" appearance="both"
import XeroxStar

VStack(alignment: .stretch, spacing: 0) {
  HStack(alignment: .top, spacing: 0) {
    DocumentPage {
      Heading("Third Quarter Report")
      Paragraph("Orders rose eleven per cent over the second quarter, and for the first time the western region led the company in new accounts. The figures below are in thousands of dollars.")
      Table(columns: ["Region", "Q1", "Q2", "Q3"], rows: [
        ["East", "412", "398", "431"],
        ["Central", "305", "322", "340"],
        ["West", "288", "351", "462"]
      ])
      Frame("Graphics frame: Orders by region") {
        BarChart(values: [[412, 305, 288], [398, 322, 351], [431, 340, 462]],
                 labels: ["East", "Central", "West"], seriesNames: ["Q1", "Q2", "Q3"], height: 170)
      }
      Paragraph("Copies of this report are in the Sales Files drawer.")
    }
    .frame(maxWidth: .infinity)
    ScrollBar(value: 0)
  }
  .frame(maxHeight: .infinity)
  HStack {
    Spacer()
    CommandKeys()
    Spacer()
  }
  .padding(8)
  .border(.black)
}
```

## A property sheet

Selecting a paragraph and pressing PROPS opens its property sheet. `ChoiceButtons` show every value
with the chosen one reversed; `FieldBox` holds typed values; `OnOffBox` is a boolean property; the
header carries the sheet's `Done`, `Cancel` and `Defaults` commands.

```mockitdown source="true" chrome="none" title="Paragraph properties" width="900" height="560"
import XeroxStar
import "xerox-star/star" as star

Desktop {
  VStack {
    PropertySheet("Paragraph Properties") {
      ChoiceProperty(label: "Alignment", items: ["Flush Left", "Centered", "Flush Right", "Justified"], selection: "Justified")
      ChoiceProperty(label: "Line height", items: ["Single", "1 1/2", "Double", "Triple"], selection: "Single")
      TextProperty(label: "Space before", value: "6", unit: "points")
      TextProperty(label: "Space after", value: "12", unit: "points")
      TextProperty(label: "Left margin", value: "1.0", unit: "inches")
      PropertyField("Keep") {
        OnOffBox("With next paragraph", checked: true)
        OnOffBox("On same page")
      }
      PropertyField("Tab stops") {
        FieldBox("1.5, 3.0, 4.5").state(.focused).frame(width: 200)
      }
      ChoiceProperty(label: "Language", items: ["English", "French", "German"], selection: "English")
    } headerAction: {
      WindowCommand("Done")
      WindowCommand("Cancel")
      WindowCommand("Defaults")
    }
    .frame(width: 620)
  }
  .padding(.leading, 130)
  .padding(.top, 60)
}
```

## Folder contents and a pop-up menu

An opened folder lists its contents with their pictograms and dates. Some icons offer a few extra
commands from a pop-up menu in the window header.

```mockitdown chrome="window" title="Sales Files" width="760" height="420"
import XeroxStar

HStack(alignment: .top, spacing: 0) {
  VStack(alignment: .stretch, spacing: 0) {
    HStack {
      Text("Drawer \"Sales Files\" — 6 objects").font(.headline)
      Spacer()
      PopUpMenu("Drawer", open: true) {
        MenuCommand("Show References")
        MenuCommand("Sort by Date").selected()
        MenuCommand("Sort by Name")
        MenuCommand("Expunge").disabled()
      }
    }
    .padding(8)
    FolderList {
      FolderEntry("1981 Forecast", icon: "Document", detail: "Jones · 3-Jan-81")
      FolderEntry("Customer List", icon: "Record", detail: "Lee · 9-Feb-81")
      FolderEntry("Q1 Report", icon: "Document", detail: "Jones · 4-Apr-81")
      FolderEntry("Q2 Report", icon: "Document", detail: "Jones · 6-Jul-81").selected()
      FolderEntry("Regional Charts", icon: "Graphics", detail: "Ortiz · 7-Jul-81")
      FolderEntry("Archive", icon: "Folder", detail: "24 objects")
    }
    Spacer()
  }
  .frame(maxWidth: .infinity, maxHeight: .infinity)
  ScrollBar(value: 0)
}
.frame(maxHeight: .infinity)
```

## A confirmation

Star asks before an irreversible command. The `Confirmation` box appears over the window, and the
message line repeats the prompt.

```mockitdown source="true" chrome="none" title="Confirm delete" width="760" height="420" appearance="both"
import XeroxStar
import "xerox-star/star" as star

VStack(alignment: .stretch, spacing: 0) {
  MessageLine {
    Text("DELETE: 3 objects selected. Confirm or press STOP.")
  }
  Desktop {
    VStack(alignment: .leading, spacing: 12) {
      IconRow {
        DesktopIcon("Q1 Report", icon: "Document").selected()
        DesktopIcon("Q2 Report", icon: "Document").selected()
        DesktopIcon("Old memos", icon: "Folder").selected()
        DesktopIcon("Printer 2", icon: "Printer")
      }
    }
    .padding(20)
  }
}

Confirmation("Delete", message: "Delete the 3 selected objects? Deleted objects cannot be retrieved.",
             icon: "exclamationmark.triangle", buttons: ["Cancel", "Confirm"], primary: "Confirm")
```
