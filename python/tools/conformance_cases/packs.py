"""The cases drawn from the packs: role-*, pack-* and <pack>-screen."""

from __future__ import annotations

import json
import re

from mockitdown.packs import registry

from .model import REFERENCE, SHARED, Case, reference

#: Own elements per pack-<id>-own-<n> case.
CHUNK = 12


def _kebab(name: str) -> str:
    return re.sub(r"(?<=[a-z0-9])(?=[A-Z])", "-", name).lower()


def role_cases() -> list[Case]:
    """One case per base element, named role-<role>-<element>: the Reference sample, unmodified."""
    out = []
    for el in sorted(reference("base")["elements"], key=lambda e: (e["role"], e["name"])):
        out.append(Case(f"role-{el['role']}-{_kebab(el['name'])}",
                        f"base element {el['name']} (role {el['role']})", el["sample"], {"device": "fit"}))
    return out


PACK_SCREEN = """\
@Screen(title: "Settings")
VStack(alignment: .leading, spacing: 12) {
  Text("Account").font(.title2)
  TextField("Name", text: "Ana Lima")
  Toggle("Notifications", isOn: true)
  Checkbox("Weekly digest", checked: true)
  ProgressView("Sync", value: 0.6)
  HStack {
    Button("Cancel")
    Spacer()
    Button("Save", role: .primary)
  }
}
.padding()
"""


def pack_cases() -> list[Case]:
    """pack-<id> for every shipped pack (hidden ones included), then pack-<id>-own-<n> chunks."""
    reg = registry(())
    out = []
    for pid in sorted(reg.ids()):
        out.append(Case(f"pack-{pid}", f"a small settings screen in the {pid} pack", PACK_SCREEN,
                        {"pack": pid}))
    for pid in sorted(reg.ids()):
        ref = REFERENCE / f"{pid}.json"
        if pid == "base" or not ref.is_file():
            continue  # base is covered element by element
        own = [e for e in reference(pid)["elements"] if e["own"]]
        for i in range(0, len(own), CHUNK):
            part = own[i:i + CHUNK]
            names = ", ".join(e["name"] for e in part)
            body = "VStack(alignment: .leading, spacing: 12) {\n" + "".join(
                f"  {e['sample']}\n" for e in part) + "}\n.padding()"
            out.append(Case(f"pack-{pid}-own-{i // CHUNK + 1}", f"{pid} own elements: {names}", body,
                            {"pack": pid, "device": "fit"}))
    return out


#: <pack>-screen cases: a pack's complete example of its system, the gallery pattern of that name
#: (`shared/patterns/<pattern>.mockitdown`, rendered with its index entry's device and chrome).
SCREEN_PATTERNS: dict[str, str] = {
    "amiga-screen": "amiga-desktop",  # R-PACK-019.C10
    "gem-screen": "gem-desktop",  # R-PACK-022.C10
    "geos-screen": "geos-desktop",  # R-PACK-023.C10
    "riscos-screen": "riscos-desktop",  # R-PACK-024.C10
    "newton-screen": "newton-desktop",  # R-PACK-026.C10
    "palm-screen": "palm-desktop",  # R-PACK-027.C10
    "wince-screen": "wince-desktop",  # R-PACK-028.C10
    "blackberry-screen": "blackberry-desktop",  # R-PACK-029.C10
    "beos-screen": "beos-desktop",  # R-PACK-025.C10
    "win1-screen": "win1-calendar-cardfile",  # R-PACK-020.C10
    "news-screen": "news-desktop",  # R-PACK-039.C14
    "apple2-desktop-screen": "apple2-desktop-desktop",  # R-PACK-052.C6
    "win2-screen": "win2-desktop",  # R-PACK-008.C20
    "gsos-screen": "gsos-desktop",  # R-PACK-021.C11
    "nls-screen": "nls-desktop",  # R-PACK-032.C5
    "xerox-alto-screen": "xerox-alto-desktop",  # R-PACK-036.C13
    "perq-screen": "perq-desktop",  # R-PACK-037.C12
    "xerox-star-screen": "xerox-star-desktop",  # R-PACK-008.C14
    "lisa-screen": "lisa-desktop",  # R-PACK-008.C16
    "visi-on-screen": "visi-on-desktop",  # R-PACK-038.C12
    "mac-classic-screen": "mac-classic-desktop",  # R-PACK-008.C18
    "nextstep-screen": "nextstep-desktop",  # R-PACK-008.C22
    "openstep-screen": "openstep-desktop",  # R-PACK-050.C7
    "psion-screen": "psion-desktop",  # R-PACK-051.C7
    "magic-cap-screen": "magic-cap-desktop",  # R-PACK-056.C6
    "win31-screen": "win31-desktop",  # R-PACK-008.C24
    "ms-bob-screen": "ms-bob-desktop",  # R-PACK-057.C6
    "win95-screen": "win95-desktop",  # R-PACK-008.C26
    "globalview-screen": "globalview-desktop",  # R-PACK-055.C6
    "os2-screen": "os2-desktop",  # R-PACK-054.C6
    "macos9-screen": "macos9-desktop",  # R-PACK-008.C28
    "aqua-screen": "aqua-desktop",  # R-PACK-008.C32
    "winxp-screen": "winxp-desktop",  # R-PACK-008.C34
    "qnx-photon-screen": "qnx-photon-desktop",  # R-PACK-053.C6
    "vista-screen": "vista-desktop",  # R-PACK-008.C36
    "fluent-screen": "fluent-desktop",  # R-PACK-008.C38
    "swiftui-screen": "swiftui-mac-desktop",  # R-PACK-008.C39
    "swiftui-mac-settings": "swiftui-mac-settings",  # R-PACK-048.C9
    "swiftui-mac-documents": "swiftui-mac-documents",  # R-PACK-048.C12
    "swiftui-home-screen": "swiftui-iphone-desktop",  # R-PACK-008.C39
    "android-screen": "android-desktop",  # R-PACK-008.C40
    "gtk-screen": "gtk-desktop",  # R-PACK-008.C41
    "kde-plasma-screen": "kde-plasma-desktop",  # R-PACK-008.C42
    "slds-record-page": "slds-record-page",  # R-PACK-034.C12
    "atlassian-board": "atlassian-board",  # R-PACK-035.C12
    "fluent-web-teams-tab": "fluent-web-teams-tab",  # R-PACK-042.C9
    "chakra-dashboard": "chakra-dashboard",  # R-PACK-044.C9
    "mantine-app-shell": "mantine-app-shell",  # R-PACK-045.C9
    "cde-screen": "cde-desktop",  # R-PACK-008.C30
    "irix-screen": "irix-desktop",  # R-PACK-033.C12
    "appkit-desktop": "appkit-desktop",  # R-PACK-040.C10
    "catalyst-mac-idiom": "catalyst-mac-idiom",  # R-PACK-041.C7
    "catalyst-ipad-idiom": "catalyst-ipad-idiom",  # R-PACK-041.C2
    "ionic-tabs-ios": "ionic-tabs-ios",  # R-PACK-043.C9
    "ionic-tabs-md": "ionic-tabs-md",  # R-PACK-043.C9
    "flutter-cupertino": "flutter-cupertino",  # R-PACK-046.C7
}


MAC_PANELS = """VStack(spacing: 16) {
  OpenPanel("Documents", message: "Choose a survey to import.", prompt: "Import") {
    Table(columns: ["Name", "Date Modified"], rows: [["Harbour.csv", "9 Nov 2026"]], selectedRows: [0])
  }
  SavePanel("Harbour survey", location: "Documents", accessoryView: { Picker("Format", selection: "PDF") { Text("PDF") } })
  SavePanel("Harbour survey", location: "Desktop") { List { Text("Surveys") } }
}"""
MAC_TABLE = """VStack(spacing: 16) {
  Table(columns: ["Name", "Size"], sortColumn: "Size", sortOrder: .reverse) {
    DisclosureTableRow(["Surveys", "--"], isExpanded: true) {
      DisclosureTableRow(["Autumn", "--"], isExpanded: true) { TableRow { Text("Harbour"); Text("2.1 MB") } }
      TableRow { Text("Estuary"); Text("1.8 MB") }.selected()
    }
    DisclosureTableRow(["Photos", "--"], isExpanded: false) { TableRow { Text("Pier"); Text("3 MB") } }
  }
  Table(columns: ["Name", "Size"], rows: [["Estuary", "1.8 MB"]], sortColumn: 0, sortOrder: .forward)
  DisclosureTableRow(["Alone", "--"], isExpanded: false) { TableRow { Text("Pier") } }
}"""

MAC_DATES = """VStack(spacing: 16) {
  DatePicker("Starts", selection: "2026-11-23T15:30").datePickerStyle(.graphical)
  DatePicker("Due", selection: "2026-02-01", displayedComponents: .date).datePickerStyle(.graphical)
  DatePicker("At", selection: "2026-11-09T00:59", displayedComponents: [.hourAndMinute]).datePickerStyle(.graphical)
}"""


def mac_cases() -> list[Case]:
    """What the macOS entry of ``swiftui`` adds to the markup (R-PACK-048.C10, C12, C18)."""
    options = {"pack": "swiftui", "platform": "macos", "device": "fit"}
    return [Case("swiftui-mac-panels", "swiftui: the open panel, the compact and the expanded save panel", MAC_PANELS, options),
            Case("swiftui-mac-table", "swiftui: disclosure table rows, their levels and the sorted column", MAC_TABLE, options),
            Case("swiftui-mac-dates", "swiftui: a Mac's graphical date pickers, the month and the clock", MAC_DATES, options),
            Case("catalyst-mac-dates", "catalyst: the graphical date pickers of the Mac idiom", MAC_DATES, {"pack": "catalyst", "device": "desktop"})]


DETAILS = """var tint = Color.green
VStack {
  ProgressView().progressViewStyle(.circular)
  ColorPicker("Accent", selection: .red)
  ColorPicker("Tint", selection: $tint)
  ColorPicker("Own colour", selection: "#0a7d5c")
  ColorPicker("None chosen")
  HStack { Image(systemName: "drop"); Image(systemName: "drop.fill"); Image(systemName: "questionmark") }
}
.alert("New folder", isPresented: true) {
  TextField("Name", text: "")
  Button("Cancel", role: .cancel)
  Button("Create")
}"""


COLOURS = """VStack {
  Color(red: 0.9, green: 0.3, blue: 0.2).frame(width: 40, height: 20)
  Color(red: 0.9, green: 0.3, blue: 0.2, opacity: 0.5).frame(width: 40, height: 20)
  Text("Blue").foregroundStyle(Color(.blue))
  Text("Green").foregroundStyle(Color(red: 0, green: 0.5, blue: 0))
  HStack { DatePicker("Starts", selection: "2026-11-23"); DatePicker("Ends", selection: "2026-11-24").datePickerStyle(.compact) }
  Chart {
    PointMark(x: .value("Wind", 12), y: .value("Waves", 1.4))
    PointMark(x: .value("Wind", 3), y: .value("Waves", 0.4))
    PointMark(x: .value("Wind", 25), y: .value("Waves", 2.9))
  }
  .frame(height: 120)
}
.datePickerStyle(.graphical)"""

MENU_KEYS = """Desktop {
  MenuBar {
    CommandMenu("Format", open: true) {
      Button("Bold").keyboardShortcut("b")
      Button("Italic").keyboardShortcut("i", modifiers: [.command, .shift])
      Button("Plain")
    }
  }
}
.frame(width: 320, height: 140)"""


def detail_cases() -> list[Case]:
    """The chosen colour of a ColorPicker, the drop and the question mark, an alert that asks for a text (R-PACK-014);
    colours by their parts, a picker style written on a container, PointMarks by their x, menu-bar shortcuts (#216)."""
    return [Case("swiftui-details", "swiftui: a circular spinner, chosen colours, drops, an alert's text field", DETAILS,
                 {"pack": "swiftui", "device": "phone"}),
            Case("swiftui-colours-styles", "swiftui: Color(red:green:blue:), .datePickerStyle on a container, PointMarks by x",
                 COLOURS, {"pack": "swiftui", "device": "phone"}),
            Case("swiftui-mac-menu-keys", "swiftui: keyboardShortcut on the Buttons of a hand-written menu-bar menu", MENU_KEYS,
                 {"pack": "swiftui", "platform": "macos", "device": "fit"})]


WATCH_CONTROLS = """Form {
  Slider(value: 2, in: [0, 5], step: 1)
  Slider(value: 0.3) { Text("Volume") } minimumValueLabel: { Image(systemName: "speaker") } maximumValueLabel: { Image(systemName: "bell") }
  Stepper("Lengths", value: 12)
  TextFieldLink("Add Note")
  DatePicker("Starts", selection: "2026-11-09", displayedComponents: [.date])
  DatePicker("At", selection: "2026-11-09T17:05:30", displayedComponents: [.hourAndMinute])
  DatePicker("At", selection: "2026-11-09T17:05:30", displayedComponents: [.hourMinuteAndSecond])
  DatePicker("Both", selection: "2026-01-31T00:59")
}"""

WATCH_SCREENS = """VStack {
  NowPlayingView("Low <Tide>", artist: "Harbour Lights", isPlaying: true, progress: 0.425)
  NowPlayingView()
  WKNotificationScene("High Water", body: "Slack at <10:40>", systemImage: "bell.fill") { Text("Pier 4"); Button("Snooze") {} }
  WKNotificationScene("High Water", body: "Slack at 10:40", date: "5m ago").variant(.shortLook)
  List { Text("A"); Text("B") }.listStyle(.carousel)
  List { Text("A"); Text("B") }.listStyle(.elliptical)
}"""


def watch_cases() -> list[Case]:
    """What the watchOS entry of ``swiftui`` adds to the markup (R-PACK-048.C4)."""
    options = {"pack": "swiftui", "platform": "watchos", "device": "fit"}
    return [Case("swiftui-watch-controls", "swiftui: the slider, the stepper and the date wheels of a watch", WATCH_CONTROLS, options),
            Case("swiftui-watch-screens", "swiftui: Now Playing, a notification's two looks, the watch's list styles", WATCH_SCREENS, options)]


def screen_cases() -> list[Case]:
    patterns = SHARED / "patterns"
    index = {p["id"]: p for p in json.loads((patterns / "index.json").read_text(encoding="utf-8"))["patterns"]}
    out = []
    for name, pid in SCREEN_PATTERNS.items():
        entry = index[pid]
        options = {"pack": entry["packs"][0]}
        options.update({k: entry[k] for k in ("device", "chrome") if k in entry})
        body = (patterns / entry["file"]).read_text(encoding="utf-8")
        out.append(Case(name, f"{entry['packs'][0]}: {entry['title']} (the gallery example {pid})", body, options))
    return out
