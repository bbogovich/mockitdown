# Palm OS (Palm OS 3.5)

The **palm** pack imitates **Palm OS 3.5** on the **Palm V** (1999). The 160 × 160 greyscale screen is drawn at
two points a pixel, 320 × 320 points, so every one-pixel rule is two points wide: ink (`#101010`) on the
grey-green LCD (`#B8C4A8`) with two greys between them. The **dark** appearance is the backlight's inverted
screen, light ink on dark. Below the screen the **silkscreen** is printed in dark grey: the Applications and
Menu icons at the left, the Graffiti writing area with its letter and number halves, and the Calc and Find
icons at the right. The Palm V's aluminium case is drawn round the face; pictures are dithered to ink on the
screen, and icons are the pack's own.

Every application is a **form**: its title sits in a black tab at the top left, white and bold, with a black
rule across the rest of the top and the category trigger at the right. **Buttons** are rounded rectangles with
a one-pixel frame, **push buttons** square boxes side by side with the selected one inverted, **pop-up
triggers** a down triangle before the choice, **selector triggers** a dotted grey box, and **fields** are
written on dotted grey lines. The **menu bar** drops over the title from the top, one menu open, each command's
stroke and letter at its right. **Alerts** are modal forms at the bottom of the screen with their title in a
black bar.

How Palm made a pocket computer that sold, and taught its owners Graffiti, is told on the History page
[Handhelds](../history/handhelds.md#palm-os-and-graffiti).

[Select it](../tour.md#choosing-a-pack) with `import PalmOS` (also `Palm`, `PalmPilot`) or `pack="palm"`. Every device is the whole 320 × 440
face with no chrome, for a `PalmScreen` holding the open `Form` or the `Launcher` above the `SilkscreenArea`;
an unpositioned `MenuBar` drops over the title and an `Alert` sits at the bottom of the screen. A form starts
with its `FormTitle` (with a `CategoryTrigger`, a `BatteryGauge` or `PushButton`s at the right) and is built
from `Field`, `List`, `Table`, `ScrollBar`, `Button`, `PushButton` and `PushButtonGroup`, `CheckBox`,
`PopupTrigger` and `SelectorTrigger`; menus are `MenuTitle`s of `MenuItem`s, and `Keyboard` is the on-screen
keyboard. `PalmInfo` is the splash with the Palm logo. Shared examples are drawn with the pack's own icons and
controls; those a 1999 handheld could not show (dashboards, tables of data, kanban boards, chat, web shops,
admin consoles, the desktop calendar, mail client and list-and-detail layouts) are not offered for it.

## The Launcher

The Applications launcher showing the category All: the time in the title tab with the battery gauge, the
applications in rows of four, and the silkscreen below the screen. This is the gallery's `palm-desktop` example.

```mockitdown source="true" device="phone" chrome="none" title="The Applications launcher" appearance="both" height="440"
// Palm OS 3.5 on the Palm V's 160 x 160 screen, drawn at two points a pixel: the Applications launcher
// showing the category All, the time in the title tab with the battery gauge beside it and the category
// trigger at the right, the built-in applications in rows of four with their names, and the silkscreen
// below the screen: the Applications and Menu icons, the Graffiti area, the Calc and Find icons.
import PalmOS

PalmScreen {
  Launcher {
    FormTitle("10:42 am") {
      BatteryGauge(value: 0.8)
      Spacer()
      CategoryTrigger("All")
    }
    AppIcon("Address", icon: "address")
    AppIcon("Calc", icon: "calc")
    AppIcon("Date Book", icon: "datebook")
    AppIcon("Expense", icon: "expense")
    AppIcon("HotSync", icon: "hotsync")
    AppIcon("Mail", icon: "mail")
    AppIcon("Memo Pad", icon: "memo")
    AppIcon("Prefs", icon: "prefs")
    AppIcon("Security", icon: "security")
    AppIcon("To Do List", icon: "todo")
    AppIcon("Welcome", icon: "welcome")
  }
  SilkscreenArea()
}
```

## Memo Pad running

Memo Pad full screen above the silkscreen: a memo on its dotted lines beside the scroll bar, and the menu bar
dropped over the title with the Record menu open. This is the gallery's `palm-running` example.

```mockitdown source="true" device="phone" chrome="none" title="Memo Pad with the Record menu" appearance="both" height="440"
// Memo Pad running on Palm OS 3.5, full screen above the silkscreen: a memo open for editing under its
// title tab "Memo 3 of 12" with the category Personal at the right, its lines written on dotted rules
// beside the scroll bar, Done and Details... along the bottom, and the menu bar dropped over the title
// with the Record menu open, each command's stroke and letter at its right.
import PalmOS

PalmScreen {
  Form {
    FormTitle("Memo 3 of 12") {
      Spacer()
      CategoryTrigger("Personal")
    }
    HStack(spacing: 2) {
      Field(text: "Books to read\n- The Cuckoo's Egg\n- Neuromancer\n- Snow Crash\n- The Soul of a New Machine\n- Hackers\nAsk Ana for the cradle", kind: "multiline", rows: 10)
      ScrollBar(value: 0)
    }
    Spacer()
    HStack(spacing: 6) {
      Button("Done")
      Button("Details...")
    }
  }
  MenuBar {
    MenuTitle("Record", open: true) {
      MenuItem("New Memo", shortcut: "N")
      MenuItem("Delete Memo...", shortcut: "D")
      MenuItem("Beam Memo", shortcut: "B")
    }
    MenuTitle("Edit")
    MenuTitle("Options")
  }
  SilkscreenArea()
}
```

## Date Book

Date Book's day view: the week's days as push buttons in the title, the day's hours with their appointments,
and the view buttons beside New, Details... and Go to.

```mockitdown source="true" device="phone" chrome="none" title="Date Book's day view" height="440"
// Date Book running on Palm OS 3.5: the day view of Tuesday, November 23, 1999, the date in the title tab
// and the week's days as push buttons at the right with Tuesday selected, the day's hours from 8:00 with its
// appointments on dotted lines, and along the bottom the Day, Week, Month and Agenda view buttons (Day
// selected) beside New, Details... and Go to.
import PalmOS

PalmScreen {
  Form {
    FormTitle("Nov 23, 99") {
      Spacer()
      PushButtonGroup {
        PushButton("S")
        PushButton("M")
        PushButton("T").selected()
        PushButton("W")
        PushButton("T")
        PushButton("F")
        PushButton("S")
      }
    }
    Table(rows: [["8:00", "Staff meeting"], ["9:00", ""], ["10:00", "Call Ana re: the cradle"], ["11:00", ""], ["12:00", "Lunch with the sales team"], ["1:00", ""], ["2:00", ""], ["3:00", "Dentist"], ["4:00", ""], ["5:00", ""], ["6:00", ""]])
    Spacer()
    HStack(spacing: 2) {
      PushButtonGroup {
        PushButton(icon: "day").selected()
        PushButton(icon: "week")
        PushButton(icon: "month")
        PushButton(icon: "agenda")
      }
      Button("New")
      Button("Details...")
      Button("Go to")
    }
  }
  SilkscreenArea()
}
```

## Alerts and controls

```mockitdown source="true" device="fit" title="An alert, the splash and the controls"
import PalmOS

HStack(alignment: .top, spacing: 16) {
  VStack(alignment: .leading, spacing: 8) {
    Alert("Delete Memo", message: "Delete selected memo?", icon: "alert-confirm", buttons: ["OK", "Cancel"], inline: true)
    PalmInfo()
  }
  VStack(alignment: .leading, spacing: 8) {
    PushButtonGroup { PushButton("Low"); PushButton("Medium").selected(); PushButton("High") }
    PopupTrigger("Unfiled")
    SelectorTrigger("Tue 11/23/99")
    CheckBox("Private", isOn: true)
    Field("Name:", text: "Ana Lima").frame(width: 200)
    Button("Done")
  }
}
```
