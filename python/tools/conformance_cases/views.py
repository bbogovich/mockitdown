"""The cases of what a mockup draws: annotate-*, overlay-*, chart-*, shape-*, control-*, present-*, image-* and
period-*."""

from __future__ import annotations

from mockitdown.packs import registry

from .model import SVG_URI, Case

ANN_FORM = """VStack(alignment: .leading, spacing: 12) {
  TextField("To", text: "ana@example.com")%s
  Button("Send")%s
}
.padding()
.frame(width: 360)"""


def annotate_cases() -> list[Case]:
    def form(a: str, b: str = "") -> str:
        return ANN_FORM % (a, b)

    out = [
        Case("annotate-callout", "a numbered callout on the default corner", form(".callout(1)")),
        Case("annotate-callout-label", "a callout with a label", form('.callout(1, "Recipient")')),
        Case("annotate-callout-two", "two callouts in one figure (anchors 1 and 2)",
             form(".callout(1)", ".callout(2, alignment: .topTrailing)")),
        Case("annotate-callout-color", "a callout colour", form(".callout(1, color: .blue)")),
        Case("annotate-callout-label-side", "labelSide overrides the label direction",
             form('.callout(1, "Left", alignment: .bottomTrailing, labelSide: .leading)')),
        Case("annotate-annotation-alias", "`.annotation` is an alias of `.callout`", form(".annotation(3)")),
        Case("annotate-pointer-hand", "a hand pointer", form("", ".pointer(.hand)")),
        Case("annotate-cursor-alias", "`.cursor` is an alias of `.pointer`", form("", ".cursor(.ibeam)")),
        Case("annotate-drag-select", "a selection rectangle", form(".dragSelect()")),
        Case("annotate-marquee-color", "`.marquee` with a colour", form(".marquee(.green)")),
        Case("annotate-highlight", "a focus ring", form("", ".highlight()")),
        Case("annotate-tap", "a touch indicator", form("", ".tap(alignment: .center)")),
        Case("annotate-stacked", "callout, pointer and highlight on one view",
             form("", '.highlight().pointer(.hand).callout(2, "Send")')),
        Case("annotate-free-elements", "Callout, Pointer and SelectionRect placed on a canvas",
             'Canvas(height: 200) {\n  StickyNote("Idea", color: .yellow).position(x: 100, y: 90)\n'
             '  SelectionRect().frame(width: 160, height: 120).position(x: 100, y: 90)\n'
             '  Pointer(.arrow).position(x: 190, y: 150)\n  Callout(1, "Selected").position(x: 260, y: 40)\n}\n'
             '.frame(width: 360)'),
        Case("annotate-position-zstack", "`.position(x:y:)` inside a ZStack",
             'ZStack { Color(.gray).frame(width: 200, height: 120); Text("Here").position(x: 40, y: 30) }'),
        Case("annotate-in-dialog", "a callout inside a dialog is emitted after the dialog's layer",
             'VStack { Text("Behind") }\n.alert("Delete?", isPresented: true) {\n  Button("Cancel")\n'
             '  Button("Delete", role: .destructive).callout(1)\n}'),
        Case("annotate-overlay-callouts", "a Dialog, a Toast and a floating action button keep their callouts, "
             "one presented through `.overlay` (R-ANN-001.C6)",
             'VStack(spacing: 12) {\n  Text("Inbox")\n  Dialog("Rename") { TextField("Name"); Button("OK") }.callout(1)\n'
             '  Toast("Saved").callout(2)\n  FloatingActionButton("plus").callout(3)\n}\n'
             '.frame(width: 360)\n.overlay { Toast("Copied", position: .top).callout(4) }'),
        Case("annotate-dialog-contents", "a callout on a button inside a Dialog follows the dialog's layer "
             "(R-ANN-003.C3, C6)",
             'VStack { Text("Behind")\n  Dialog("Delete?") { Text("This cannot be undone.")\n'
             '    Button("Delete", role: .destructive).callout(1) }\n}'),
        Case("annotate-component-views", "a callout on a component of two views is drawn once, on the first, "
             "attached to that view's own element (R-ANN-001.C4, R-ANN-003.C1, C2)",
             'struct Pair: View {\n  var body: some View {\n    Text("first")\n    Text("second")\n  }\n}\n'
             'Pair().callout(1)'),
    ]
    for kind in ("arrow", "ibeam", "grab", "crosshair", "touch"):
        out.append(Case(f"annotate-pointer-{kind}", f"pointer kind {kind}", form("", f".pointer(.{kind})")))
    for c in out:
        c.options.setdefault("device", "fit")
    return out


def overlay_cases() -> list[Case]:
    base = 'VStack(spacing: 8) { Text("Screen content"); Button("Open") }'
    out = [
        Case("overlay-alert", "`.alert` with actions and a message",
             base + '\n.alert("Sign out?", isPresented: true) {\n  Button("Cancel")\n'
             '  Button("Sign Out", role: .destructive)\n} message: {\n  Text("You will need your password.")\n}'),
        Case("overlay-sheet", "`.sheet` presented over the screen",
             base + '\n.sheet(isPresented: true) { VStack { Text("Sheet"); Button("Done") } }'),
        Case("overlay-confirmation-dialog", "`.confirmationDialog`",
             base + '\n.confirmationDialog("Delete photo?", isPresented: true) {\n  Button("Delete", role: .destructive)\n'
             '  Button("Cancel")\n}'),
        Case("overlay-overlay", "`.overlay` with alignment",
             'Color(.blue).frame(width: 200, height: 100).overlay(alignment: .topTrailing) { Badge("New") }'),
        Case("overlay-background-content", "`.background { … }` content stands in `__under`, beneath `__base` "
             "(R-REND-004.C9)",
             'Text("Front").padding(8).background { Color(.gray).opacity(0.3) }'),
        Case("overlay-badge", "`.badge(n)` on a row", 'List { Row("Inbox", systemImage: "tray").badge(3) }'),
        Case("overlay-toast", "a toast element", 'VStack { Text("Saved list"); Toast("Saved") }'),
        Case("overlay-dialog-element", "a Dialog element", 'Dialog("Rename") { TextField("Name"); Button("OK") }'),
        Case("overlay-fab", "a floating action button", 'VStack { Text("List"); FloatingActionButton("plus") }'),
        Case("overlay-navigation", "NavigationStack with title and toolbar",
             'NavigationStack {\n  List { Row("Wi-Fi", detail: "Home", chevron: true) }\n'
             '  .navigationTitle("Settings")\n'
             '  .toolbar { ToolbarItem(placement: .topBarTrailing) { Button("Edit") } }\n}'),
    ]
    for c in out:
        c.options.setdefault("device", "phone")
        c.options.setdefault("pack", "swiftui")
    return out


def chart_cases() -> list[Case]:
    specs = [
        ("bar-series", 'BarChart(title: "Revenue", series: [[42, 51, 48, 63], [35, 39, 44, 52]], '
                       'seriesNames: ["2026", "2025"], labels: ["Q1", "Q2", "Q3", "Q4"])'),
        ("bar-horizontal", 'BarChart(title: "Tickets", values: [42, 31, 18, 12], labels: ["A", "B", "C", "D"], '
                           'horizontal: true, showValues: true)'),
        ("bar-stacked", 'BarChart(series: [[5, 6, 7], [3, 3, 4]], seriesNames: ["Crew", "Gear"], '
                        'labels: ["W1", "W2", "W3"], stacked: true)'),
        ("line", 'LineChart(title: "Users", subtitle: "Weekly", series: [[12, 14, 13, 17], [8, 9, 9, 11]], '
                 'seriesNames: ["Web", "iOS"], labels: ["W1", "W2", "W3", "W4"])'),
        ("line-decimals", 'LineChart(values: [0.5, 1.25, 0.75, 2.125, 1.5])'),
        ("line-negative", 'LineChart(values: [-3, 2, -1, 4, 0])'),
        ("area-stacked", 'AreaChart(series: [[2, 3, 4], [1, 1, 2]], seriesNames: ["A", "B"], '
                         'labels: ["Jun", "Jul", "Aug"], stacked: true)'),
        ("combo", 'ComboChart(series: [[120, 150, 170], [80, 95, 110]], seriesNames: ["Visits", "Orders"], '
                  'labels: ["Jun", "Jul", "Aug"])'),
        ("pie", 'PieChart(title: "Traffic", values: [48, 27, 15, 10], labels: ["Search", "Direct", "Social", "Email"])'),
        ("donut", 'DonutChart(title: "Budget", values: [68, 32], labels: ["Spent", "Left"], unit: "68%")'),
        ("gauge", 'GaugeChart(title: "Uptime", value: 99.2, min: 95, max: 100, unit: "%")'),
        ("scatter", 'ScatterChart(points: [[12, 3.9], [18, 4.2], [25, 4.4], [9, 3.1]])'),
        ("scatter-labels", 'VStack {\n  ScatterChart(values: [3, 5, 2], labels: ["Mon", "Tue", "Wed"])\n'
                           '  ScatterChart(values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], labels: ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"])\n}'),
        ("bubble", 'BubbleChart(points: [[10, 40, 30], [25, 60, 80], [40, 35, 20]])'),
        ("radar", 'RadarChart(series: [[4, 3, 5, 2, 4], [3, 4, 3, 4, 3]], seriesNames: ["Ana", "Ben"], '
                  'labels: ["Design", "Code", "Research", "Ops", "Writing"])'),
        ("heatmap", 'Heatmap(matrix: [[1, 3, 5], [2, 6, 8], [0, 4, 9]], labels: ["8", "10", "12"], '
                    'yLabels: ["Mon", "Tue", "Wed"])'),
        ("funnel", 'FunnelChart(values: [1200, 640, 310, 140], labels: ["Visited", "Started", "Verified", "Paid"])'),
        ("treemap", 'Treemap(values: [42, 23, 15, 9], labels: ["Video", "Photos", "Apps", "Docs"])'),
        ("candlestick", 'CandlestickChart(points: [[100, 108, 98, 106], [106, 110, 101, 103], [103, 104, 95, 97]], '
                        'labels: ["Mon", "Tue", "Wed"])'),
        ("sparkline", 'Sparkline([3, 5, 2, 6, 4])'),
        ("candlestick-values", 'CandlestickChart(values: [3, 5, 2, 6, 4], labels: ["a", "b", "c", "d", "e"])'),
        ("bubble-series", 'BubbleChart(series: [[3, 5, 2], [4, 1, 6]], seriesNames: ["A", "B"])'),
        ("heatmap-series", 'Heatmap(series: [[3, 5, 2], [4, 1, 6]], labels: ["x", "y", "z"])'),
        ("empty-bar", 'BarChart()'),
        ("empty-pie", 'DonutChart(values: [])'),
        ("empty-scatter", 'ScatterChart()'),
        ("empty-heatmap", 'Heatmap()'),
        ("empty-sparkline", 'Sparkline()'),
        ("series-colours", 'VStack {\n  BarChart(series: [[1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8]], '
                           'seriesNames: ["a", "b", "c", "d", "e", "f", "g"], labels: ["Q1", "Q2"])\n'
                           '  LineChart(series: [[1, 3, 2], [2, 1, 4]], labels: ["x", "y", "z"]).tint(.red)\n}'),
        ("kind", 'Chart(kind: .line, values: [3, 5, 2, 6, 4])'),
        ("marks", 'Chart {\n  BarMark(x: .value("Day", "Mon"), y: .value("Steps", 6200))\n'
                  '  BarMark(x: .value("Day", "Tue"), y: .value("Steps", 8400))\n'
                  '  BarMark(x: .value("Day", "Wed"), y: .value("Steps", 7100))\n}'),
    ]
    out = [Case(f"chart-{n}", f"chart: {n}", src, {"device": "fit", "pack": "swiftui"} if n == "marks" else {"device": "fit"},
                diagnostics=n.startswith("empty-"))  # R-REND-012.C7: a chart without data warns
           for n, src in specs]
    out.append(Case("chart-dark-mui", "chart colours in a pack, dark", specs[0][1],
                    {"device": "fit", "pack": "mui", "appearance": "dark"}))
    return out


def shape_cases() -> list[Case]:
    """Shape framing (R-REND-014): circle, ellipse and capsule in a wide frame; stroke and shadow on a circle."""
    return [
        Case("shape-circle-frame", "a Circle in a wide frame", 'Circle().frame(width: 160, height: 96)', {"device": "fit"}),
        Case("shape-ellipse-frame", "an Ellipse in a wide frame", 'Ellipse().fill(Color.blue).frame(width: 160, height: 96)',
             {"device": "fit"}),
        Case("shape-capsule-frame", "a Capsule in a wide frame", 'Capsule().frame(width: 160, height: 96)', {"device": "fit"}),
        Case("shape-circle-stroke", "a stroked, shadowed Circle",
             'Circle().stroke(Color.red, lineWidth: 2).shadow(radius: 4).frame(width: 80, height: 40)', {"device": "fit"}),
        Case("shape-frame-zstack", "framed shapes in a taller ZStack, beside one without a frame",
             'ZStack(alignment: .bottomTrailing) { Rectangle().fill(Color.gray); Circle().frame(width: 40, height: 40) }'
             '.frame(width: 160, height: 96)', {"device": "fit"}),
        Case("shape-frame-one-axis", "shapes framed on one axis only",
             'VStack { Rectangle().frame(height: 12); Capsule().frame(width: 40)\n'
             '  HStack { Rectangle().frame(height: 12); Capsule().frame(width: 40) } }.frame(width: 160, height: 96)',
             {"device": "fit"}),
        Case("shape-in-ellipse", "a background in an Ellipse", 'Text("Tag").padding().background(Color.yellow, in: Ellipse())',
             {"device": "fit"}),
    ]


def control_cases() -> list[Case]:
    """SwiftUI control styles (R-PACK-014): every variant of the styled elements from its declared sample,
    plus the defaults and edge cases the clauses name."""
    els = registry().get("swiftui").elements
    out = []
    for n in ("ControlGroup", "DatePicker", "Form", "Gauge", "List", "Picker", "Toggle"):
        e = els[n]
        for variant in e.variants:
            out.append(Case(f"control-{n.lower()}-{variant.lower()}", f"swiftui {n} .{variant}",
                            f'{e.sample}.variant("{variant}")', {"device": "fit", "pack": "swiftui"}))
    out += [
        Case("control-button-glass", "swiftui glass buttons",
             'HStack { Button("Share", systemImage: "square.and.arrow.up").buttonStyle(.glass); '
             'Button("Done").buttonStyle(.glassProminent) }', {"device": "fit", "pack": "swiftui"}),
        Case("control-controlgroup-label", "a labelled ControlGroup menu",
             'ControlGroup("Format", systemImage: "star") { Button("Bold"); Button("Italic") }'
             '.controlGroupStyle(.menu)', {"device": "fit", "pack": "swiftui"}),
        Case("control-datepicker-default", "a DatePicker without selection", 'DatePicker("Starts")',
             {"device": "fit", "pack": "swiftui"}),
        Case("control-datepicker-components", "displayed components and a time in the selection",
             'VStack { DatePicker("Due", selection: "2026-03-05", displayedComponents: .date)\n'
             '  DatePicker("Alarm", selection: "2026-03-05T14:05", displayedComponents: .hourAndMinute)\n'
             '  DatePicker("Due", selection: "2026-03-05", displayedComponents: .date).datePickerStyle(.wheel)\n'
             '  DatePicker("Alarm", selection: "2026-03-05T00:00", displayedComponents: [.hourAndMinute])'
             '.datePickerStyle(.wheel) }', {"device": "fit", "pack": "swiftui"}),
        Case("control-form-columns-desktop", "a columns Form on macOS",
             f'{els["Form"].sample}.formStyle(.columns)', {"device": "desktop", "pack": "swiftui"}),
        Case("control-picker-first", "a Picker without selection shows the first option",
             'Picker("Flavor") { Text("Chocolate"); Text("Vanilla") }', {"device": "fit", "pack": "swiftui"}),
        Case("control-picker-tags", "tagged Picker options",
             'VStack { Picker("Size", selection: "m") { Text("Small").tag("s"); Text("Medium").tag("m") }\n'
             '  Picker("Size", selection: "m") { Text("Small").tag("s"); Text("Medium").tag("m") }.pickerStyle(.segmented)\n'
             '  Picker("Icon", selection: "b") { Image(systemName: "star").tag("a"); Image(systemName: "bell").tag("b") }'
             '.pickerStyle(.palette) }', {"device": "fit", "pack": "swiftui"}),
        Case("control-picker-empty", "Pickers without options",
             'VStack { Picker("Flavor"); Picker("Flavor").pickerStyle(.segmented); Picker("Flavor").pickerStyle(.wheel);'
             ' Picker("Flavor").pickerStyle(.inline) }', {"device": "fit", "pack": "swiftui"}),
        Case("control-list-selection", "a List selection outside the sidebar style",
             'List(selection: "Drafts") { Label("Inbox", systemImage: "tray"); Label("Drafts", systemImage: "doc") }'
             '.listStyle(.bordered)', {"device": "desktop", "pack": "swiftui"}),
        Case("control-picker-style-container", "a pickerStyle on a Form reaches its Picker, the Form keeps its style (#233)",
             'Form { Picker("Theme", selection: "Light") { Text("Light"); Text("Dark") }\n'
             '  Toggle("Sync", isOn: true) }.formStyle(.grouped).pickerStyle(.segmented)', {"device": "fit", "pack": "swiftui"}),
        Case("control-button-symbol-child", "a Button whose label is only Image(systemName:) is icon-only (#233)",
             'HStack { Button(action: {}) { Image(systemName: "gear") }\n'
             '  Button(action: {}) { Image(systemName: "gear"); Text("Settings") } }', {"device": "fit", "pack": "swiftui"}),
        Case("control-list-row-badge", "a Text's and a Label's badge in a List row are the row's count (#252)",
             'List { Text("Inbox").badge(4); Label("Drafts", systemImage: "doc").badge(10) }',
             {"device": "phone", "pack": "swiftui"}),
        Case("control-toolbar-watch-pinned", "on watchOS only the first automatic toolbar item shows, "
             "pinned beneath the navigation bar (#252)",
             'NavigationStack { List { Text("Inbox"); Text("Sent") }.navigationTitle("Mail").toolbar {\n'
             '  ToolbarItem { Button("Inbox", systemImage: "tray").badge(3) }\n'
             '  ToolbarItem { Button("Alerts", systemImage: "bell").badge(12) } } }', {"device": "watch", "pack": "swiftui"}),
    ]
    return out


def present_cases() -> list[Case]:
    """SwiftUI presentations and navigation (R-PACK-015): every element and variant from its declared sample,
    plus Button children as actions, the unlabelled split view columns, a lone Tab and the chrome forms."""
    els = registry().get("swiftui").elements
    sw = {"device": "fit", "pack": "swiftui"}
    out = [Case(f"present-{n.lower()}", f"swiftui {n}", els[n].sample, dict(sw))
           for n in ("Alert", "ConfirmationDialog", "Popover", "Sheet", "Tab", "TabView", "NavigationSplitView")]
    for n in ("TabView", "NavigationSplitView"):
        for variant in els[n].variants:
            out.append(Case(f"present-{n.lower()}-{variant.lower()}", f"swiftui {n} .{variant}",
                            f'{els[n].sample}.variant("{variant}")', dict(sw)))
    out += [
        Case("present-alert-children", "Button children of an Alert are its actions",
             'Alert("Save changes?") { Text("Your edits are not saved."); Button("Save"); '
             'Button("Don\'t Save", role: .destructive); Button("Cancel", role: .cancel) }', dict(sw)),
        Case("present-confirmation-children", "Button children of a ConfirmationDialog are its actions",
             'ConfirmationDialog("Delete note?") { Button("Delete", role: .destructive); Button("Cancel", role: .cancel) }',
             dict(sw)),
        Case("present-confirmation-tablet", "a ConfirmationDialog with iPadOS chrome",
             els["ConfirmationDialog"].sample, {"device": "tablet", "pack": "swiftui"}),
        Case("present-tab-alone", "a Tab outside a TabView", 'Tab("Search", systemImage: "magnifyingglass") { Text("Find") }',
             dict(sw)),
        Case("present-split-children", "unlabelled split view columns: first sidebar, last detail",
             'NavigationSplitView { List { Text("A") }.navigationTitle("Side"); Text("Detail").navigationTitle("Item") }',
             dict(sw)),
        Case("present-split-three", "three unlabelled columns", 'NavigationSplitView { Text("S"); Text("C"); Text("D") }',
             dict(sw)),
        Case("present-split-content", "sidebar, content and detail closures",
             'NavigationSplitView { List { Text("Inbox") }.navigationTitle("Mail") } content: '
             '{ List { Text("Hello") }.navigationTitle("Inbox") } detail: { Text("Hello, world") }',
             {"device": "tablet", "pack": "swiftui"}),
        Case("present-popover-modifier", "the .popover presentation draws an arrow",
             'Button("Filter").popover(isPresented: true) { Text("Filters") }', dict(sw)),
    ]
    return out


def image_cases() -> list[Case]:
    return [
        Case("image-pack-glyph-alias", "a pack without period rules draws its own glyph under every alias of a "
             "built-in icon (R-ASSET-005.C7)",
             'import atlassian\nHStack { Icon("calendar"); Icon("event"); Icon("calendar.today"); Icon("star") }'),
        Case("image-data-uri", "Image with a data: URI passes through",
             f'Image("{SVG_URI}").frame(width: 120, height: 90)'),
        Case("image-remote", "Image with an https URL is linked",
             'Image("https://example.com/photo.jpg").frame(width: 120, height: 90)'),
        Case("image-protocol-relative", "a protocol-relative URL is linked",
             'Image("//cdn.example.com/a.png").frame(width: 120, height: 90)'),
        Case("image-placeholder", "Image without a source draws a placeholder", 'Image().frame(width: 120, height: 90)'),
        Case("image-system-name", "Image(systemName:) draws a built-in icon",
             'HStack { Image(systemName: "star.fill"); Image(systemName: "trash"); Image(systemName: "bell") }'),
        Case("image-icon-names", "icon names of other families",
             'HStack { Icon("Add"); Icon("delete"); Icon("sap-icon://home") }'),
        Case("image-async", "AsyncImage with a URL", 'AsyncImage(url: "https://example.com/a.png").frame(width: 120, height: 90)'),
        Case("image-avatar", "Avatar with an image and with initials",
             f'HStack {{ Avatar("Ana Lima", image: "{SVG_URI}"); Avatar("Ben Okafor") }}'),
        Case("image-resizable", "image modifiers", f'Image("{SVG_URI}").resizable().aspectRatio(contentMode: .fill)'
             '.frame(width: 160, height: 90).clipShape(Circle())'),
        Case("table-min-device", "a table's columns named with the smallest device that draws them (minDevice)",
             'VStack {\n  Table(columns: ["Name", TableColumn("Email", alignment: .trailing, minDevice: "tablet"), '
             'TableColumn("Joined", minDevice: .desktop), TableColumn("Plan", minDevice: "phone")], '
             'rows: [["Ana", "ana@example.com", "May", 3]])\n'
             '  Table {\n    TableColumn("Name")\n    TableColumn("Email", minDevice: "tablet")\n'
             '    TableRow { Text("Ben"); Text("ben@example.com") }\n  }\n}', {"device": "phone"}),
        Case("grid-adaptive", "an adaptive grid column is never wider than the grid",
             'LazyVGrid(columns: [GridItem(.adaptive(minimum: 310))], spacing: 12) { Card("One"); Card("Two") }'),
    ]


def period_cases() -> list[Case]:
    """A pack's period rules (R-PACK-031, ADR-25), in win1: icons through its map, its own glyphs and the text
    fallback; pictures dithered to its palette in both appearances; the controls it draws as its own."""
    w1 = {"pack": "win1", "device": "fit"}
    return [
        Case("period-win1-icons", "win1: mapped icons draw its own glyphs, others fall back to text",
             'VStack(alignment: .leading) {\n  Label("Find", systemImage: "magnifyingglass")\n'
             '  HStack { Image(systemName: "calendar"); Image(systemName: "clock"); Image(systemName: "gear"); '
             'Image(systemName: "chevron.right") }\n'
             '  Button("Edit", systemImage: "pencil").labelStyle(.iconOnly)\n'
             '  Button("Share", systemImage: "square.and.arrow.up") {}\n'
             '  DialogIcon("exclamation")\n  TabView { Tab("Home", systemImage: "house") { Text("Welcome") } }\n}', w1),
        Case("period-win1-imagery", "win1: pictures are drawn through its palette dither, light and dark",
             f'HStack {{ Image("{SVG_URI}", alt: "Harbour").frame(width: 120, height: 90); '
             f'Avatar("Ana Lima", image: "{SVG_URI}") }}', {**w1, "appearance": "both"}),
        Case("period-win1-controls", "win1: a segmented picker, a toggle, a search field and a toast",
             'VStack(alignment: .leading) {\n  Picker("View", selection: "Week") { Text("Day"); Text("Week"); '
             'Text("Month") }.pickerStyle(.segmented)\n  Toggle("Work", isOn: true)\n  SearchField("Search")\n'
             '  Toast("Saved")\n}', {"pack": "win1", "device": "desktop"}),
    ]
