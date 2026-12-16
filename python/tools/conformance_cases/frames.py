"""The cases of what surrounds a mockup: appearance-*, device-*, chrome-* and option-*."""

from __future__ import annotations

from mockitdown.options import DEVICES
from mockitdown.render.chrome import CHROME_KINDS

from .model import Case, reference

APPEARANCE_BODY = 'VStack(spacing: 8) { Text("Appearance").font(.headline); Button("Continue"); Toggle("On", isOn: true) }'


def appearance_cases() -> list[Case]:
    out = [Case(f"appearance-{a}", f"appearance option {a}", APPEARANCE_BODY, {"appearance": a, "device": "fit"})
           for a in ("light", "dark", "auto", "both")]
    out.append(Case("appearance-screen-dark", "appearance from @Screen(appearance: .dark)",
                    "@Screen(appearance: .dark)\n" + APPEARANCE_BODY, {"device": "fit"}))
    out.append(Case("appearance-option-overrides-screen", "the appearance option overrides @Screen",
                    "@Screen(appearance: .dark)\n" + APPEARANCE_BODY, {"appearance": "light", "device": "fit"}))
    out.append(Case("appearance-default-dark", "default_appearance applies when nothing names one",
                    APPEARANCE_BODY, {"default_appearance": "dark", "device": "fit"}))
    out.append(Case("appearance-both-swiftui", "both appearances side by side in a phone frame",
                    APPEARANCE_BODY, {"appearance": "both", "pack": "swiftui"}))
    return out


DEVICE_BODY = 'VStack { Text("Device"); Spacer(); Button("OK") }'


def device_cases() -> list[Case]:
    out = [Case(f"device-{d}", f"device {d} ({w}×{h})", DEVICE_BODY, {"device": d})
           for d, (w, h) in DEVICES.items()]
    out += [
        Case("device-fit", "device fit: no fixed size (data-fit)", DEVICE_BODY, {"device": "fit"}),
        Case("device-screen", "device from @Screen(device: .tablet)", "@Screen(device: .tablet)\n" + DEVICE_BODY),
        Case("device-default", "default_device applies when nothing names one", DEVICE_BODY,
             {"default_device": "phone"}),
        Case("device-pack-default", "the pack's default device (swiftui: phone)", DEVICE_BODY, {"pack": "swiftui"}),
        Case("device-size", "width and height override the device size", DEVICE_BODY,
             {"device": "phone", "width": 320, "height": 480}),
        Case("device-width-only", "width alone keeps the device height", DEVICE_BODY,
             {"device": "desktop", "width": 900}),
    ]
    return out


def chrome_cases() -> list[Case]:
    body = 'VStack { Text("Window content"); Button("OK") }'
    out = [Case(f"chrome-{k}", f"chrome {k}", body, {"chrome": k, "device": "desktop", "title": "Chrome"})
           for k in CHROME_KINDS]
    out += [
        Case("chrome-auto-pack", "chrome auto takes the pack's chrome for the device (fluent: windows)", body,
             {"pack": "fluent", "title": "Auto"}),
        Case("chrome-browser-url", "browser chrome shows the url option", body,
             {"chrome": "browser", "url": "https://example.com/inbox", "title": "Inbox"}),
        Case("chrome-screen", "chrome from @Screen(chrome:)", '@Screen(chrome: "macos", title: "From source")\n' + body),
        Case("chrome-window-dialog", "window option emitted as data-window", body,
             {"pack": "win95", "window": "dialog", "title": "Dialog"}),
    ]
    return out + platform_cases()


def platform_cases() -> list[Case]:
    """SwiftUI's chrome per form (R-DEV-010): status bars, home indicators, the macOS title bar meeting the
    root view, the sidebar toggle, the windowed iPad app, Form automatic."""
    split = reference("swiftui")["elements"]
    split = next(e for e in split if e["name"] == "NavigationSplitView")["sample"]
    stack = ('NavigationStack { List { Text("Groceries"); Text("Errands") }.navigationTitle("Lists")\n'
             '  .toolbar { Button("Add", systemImage: "plus") {}; Button("Share", systemImage: "square.and.arrow.up") {} } }')
    plain = ('VStack { Text("Groceries") }.navigationTitle("Notes")\n'
             '  .toolbar { ToolbarItem(placement: .navigation) { Button("Back", systemImage: "chevron.left") {} }\n'
             '    Button("New", systemImage: "square.and.pencil") {} }')
    tabs = ('TabView { Tab("Home", systemImage: "house") { Text("Welcome") }; '
            'Tab("Search", systemImage: "magnifyingglass") { Text("Find") } }.tabViewStyle(.sidebarAdaptable)')
    sw = {"pack": "swiftui"}
    return [
        Case("chrome-swiftui-phone", "a split view on a phone: iOS status bar, home indicator", split,
             {**sw, "device": "phone"}),
        Case("chrome-swiftui-tablet", "a split view on a tablet: iPadOS status bar, home indicator, toggle", split,
             {**sw, "device": "tablet"}),
        Case("chrome-swiftui-desktop", "a split view on a desktop: macOS window, unified title bar", split,
             {**sw, "device": "desktop", "title": "Mail"}),
        Case("chrome-swiftui-windowed", "windowed: the iPad app window's traffic lights", split,
             {**sw, "device": "tablet", "windowed": True}),
        Case("chrome-swiftui-windowed-screen", "windowed from @Screen(windowed:)",
             "@Screen(windowed: true)\n" + split, {**sw, "device": "tablet"}),
        Case("chrome-swiftui-windowed-mac", "windowed needs iPadOS chrome: ignored with a warning", split,
             {**sw, "device": "desktop", "windowed": True}, diagnostics=True),
        Case("chrome-macos-stack", "a NavigationStack with a title and toolbar: unified title bar", stack,
             {**sw, "device": "desktop"}),
        Case("chrome-macos-toolbar", "a plain root's title and toolbar drawn in the title bar", plain,
             {**sw, "device": "desktop", "title": "App"}),
        Case("chrome-macos-tabs", "a sidebar-adaptable TabView: unified title bar", tabs, {**sw, "device": "desktop"}),
        Case("chrome-macos-plain", "a plain root: centred window title", 'VStack { Text("Hello") }',
             {**sw, "device": "desktop", "title": "Hello"}),
        Case("chrome-macos-base", "unified title bar in the base pack", stack, {"chrome": "macos", "device": "desktop"}),
        Case("chrome-split-toolbar", "a split column's title and toolbar in its header",
             'NavigationSplitView { List { Text("Inbox") }.navigationTitle("Mail") } detail: { Text("Message")'
             '.navigationTitle("Lunch").toolbar { Button("Reply", systemImage: "arrowshape.turn.up.left") {} } }',
             {**sw, "device": "desktop"}),
        Case("chrome-form-automatic", "Form defaults to automatic (columns on a Mac)",
             next(e for e in reference("swiftui")["elements"] if e["name"] == "Form")["sample"],
             {**sw, "device": "desktop"}),
        *menubar_cases(split),
        *watch_cases(),
        *vision_cases(),
        *tv_cases(),
    ]


def tv_cases() -> list[Case]:
    """SwiftUI's tv form (R-DEV-011.C4, C7, C8): the full screen inside its safe area, the tab bar at the top centre,
    focusable rows and capsules, a shelf with the focused poster, the Home Screen with the Top Shelf."""
    tv = {"pack": "swiftui", "device": "tv"}
    tabs = ('TabView {\n  Tab("Settings", systemImage: "gear") {\n    NavigationStack {\n      List {\n'
            '        Toggle("Subtitles", isOn: true).focused()\n        Picker("Audio", selection: "English") { Text("English"); Text("French") }\n'
            '        Button("Sign Out") {}\n      }\n      .navigationTitle("Settings")\n    }\n  }\n'
            '  Tab("Search", systemImage: "magnifyingglass") { Text("Search") }\n}')
    shelf = ('ScrollView {\n  VStack(alignment: .leading) {\n    Shelf("Films") {\n'
             '      PosterCard("Northern Lights") { Image(systemName: "sparkles") }.tint(.teal)\n'
             '      PosterCard("The Quiet Summit", subtitle: "2026") { Image(systemName: "star.fill") }.tint(.orange).focused()\n'
             '      PosterCard("Salt and Iron") { Image(systemName: "bolt") }.tint(.red)\n    }\n'
             '    HStack(spacing: 40) { Button("Play", systemImage: "play.fill") {}.focused(); Button("Trailer") {} }\n  }\n}')
    home = ('HomeScreen {\n  TopShelf("Harbour Lights", subtitle: "New episodes") { Circle().fill(.orange).frame(width: 200, height: 200) }\n'
            '  HomeDock {\n    AppIcon("TV", systemImage: "apple.tv").focused()\n    AppIcon("Music", systemImage: "apple.music")\n  }\n}')
    return [
        Case("device-swiftui-tv", "the tv form: the tab bar at the top centre, focusable rows, the focused row",
             tabs, {**tv, "appearance": "both"}),
        Case("chrome-swiftui-tv-shelf", "a shelf of posters on the TV, one focused; a focused button", shelf, tv),
        Case("chrome-swiftui-tv-home", "the Apple TV Home Screen: the Top Shelf and the apps", home, tv),
    ]


def vision_cases() -> list[Case]:
    """SwiftUI's vision form (R-DEV-011.C3, C6, C8): visionOS chrome (the room, the close button and the window bar),
    a root TabView as the tab bar ornament, the .bottomOrnament toolbar, the split view's sidebar on darker glass,
    Ornament, VolumeView and the Home View."""
    vo = {"pack": "swiftui", "device": "vision"}
    tabs = ('TabView {\n  Tab("Library", systemImage: "photo") {\n    NavigationStack {\n      List {\n'
            '        Toggle("Wi-Fi", isOn: true)\n        Button("Start") {}\n        TextField("Search", text: "")\n'
            '      }\n      .navigationTitle("Photos")\n      .toolbar {\n'
            '        ToolbarItem(placement: .topBarTrailing) { Button("Search", systemImage: "magnifyingglass") {} }\n'
            '        ToolbarItem(placement: .bottomOrnament) { Button("Years") {} }\n      }\n    }\n  }\n'
            '  Tab("Albums", systemImage: "rectangle.stack") { Text("Albums") }\n}')
    split = ('NavigationSplitView {\n  List {\n    Label("Artists", systemImage: "music.mic")\n'
             '    Label("Albums", systemImage: "square.stack").selected(true)\n  }\n  .navigationTitle("Library")\n'
             '} detail: {\n  VStack(spacing: 20) {\n    VolumeView("Globe") { Image(systemName: "globe") }\n'
             '    Ornament { Button("Play", systemImage: "play.fill") {} }.variant(.trailing)\n  }\n'
             '  .navigationTitle("Albums")\n}')
    home = ('TabView {\n  Tab("Apps", systemImage: "square.grid.3x3") {\n    HomeScreen { HomeGrid {\n'
            '      AppIcon("Music", systemImage: "apple.music")\n      AppIcon("Photos", systemImage: "apple.photos")\n'
            '    } }\n  }\n  Tab("People", systemImage: "person.2.fill") { Text("People") }\n}')
    return [
        Case("device-swiftui-vision", "the vision form: visionOS chrome, the tab bar and the bottom toolbar as ornaments",
             tabs, {**vo, "appearance": "both"}),
        Case("chrome-swiftui-vision-split", "a split view in a visionOS window: a volume and a trailing ornament",
             split, vo),
        Case("chrome-swiftui-vision-home", "the Home View on visionOS: no window, round icons", home, vo),
        Case("chrome-swiftui-vision-ornaments", "an Ornament on visionOS", next(
            e for e in reference("swiftui")["elements"] if e["name"] == "Ornament")["sample"], vo),
    ]


def watch_cases() -> list[Case]:
    """SwiftUI's watch form (R-DEV-011.C1, C2, C5): watchOS chrome, the root's title in the status row, a Picker
    drawn as a wheel under its label (formVariants), the case and the Digital Crown."""
    sw = {"pack": "swiftui", "device": "watch"}
    stack = ('NavigationStack { List { Toggle("Wi-Fi", isOn: true)\n'
             '  Picker("Size", selection: "M") { Text("S"); Text("M"); Text("L") }\n'
             '  Button("Start") {} }.navigationTitle("Timer") }')
    tabs = ('TabView { Tab("Now", systemImage: "heart") { NavigationStack { Text("72 BPM").navigationTitle("Heart") } }\n'
            '  Tab("Week", systemImage: "calendar") { Text("Week") } }.tabViewStyle(.verticalPage)')
    return [
        Case("device-swiftui-watch", "the watch form: watchOS chrome with the title, the Picker a wheel", stack, sw),
        Case("chrome-swiftui-watch-tabs", "a root TabView on the watch: its first page's title in the status row",
             tabs, {**sw, "appearance": "both"}),
        Case("chrome-swiftui-watch-face", "a WatchFace on the watch", next(
            e for e in reference("swiftui")["elements"] if e["name"] == "WatchFace")["sample"], sw),
        Case("chrome-swiftui-watch-split", "a NavigationSplitView on the watch: its sidebar's title in the status row, "
             "the page's container background on the frame",
             'NavigationSplitView {\n  List { Text("Heron") }.navigationTitle("Fleet")\n'
             '    .containerBackground(.blue.gradient, for: .navigation)\n} detail: {\n'
             '  Text("Detail").navigationTitle("Heron")\n}', sw),
        Case("chrome-swiftui-watch-selected-tab", "a root TabView on the watch: the selected page's title and background",
             'TabView(selection: "Week") {\n  Tab("Now", systemImage: "heart") { NavigationStack { Text("72").navigationTitle("Heart") } }\n'
             '  Tab("Week", systemImage: "calendar") { NavigationStack { Text("x").navigationTitle("Week")'
             '.containerBackground(.pink, for: .tabView) } }\n}.tabViewStyle(.verticalPage)', sw),
        Case("chrome-swiftui-watch-gauges", "the infograph face on the watch: the hands' angles, a gauge's value and the "
             "colours of its Gradient",
             'WatchFace("3:40") {\n  Complication("AQI") {\n    Gauge(value: 0.25, label: "AQI", currentValueLabel: "42")\n'
             '      .gaugeStyle(.accessoryCircular).tint(Gradient(colors: [.green, .yellow, .red]))\n  }\n'
             '  Complication("Timer") {\n    Gauge(value: 14, total: 60, label: "", currentValueLabel: "14:59")\n'
             '      .gaugeStyle(.accessoryLinearCapacity).tint(Gradient(colors: [.orange]))\n  }\n  .variant(.corner)\n}\n'
             '.variant(.infograph)', sw),
    ]


def menubar_cases(split: str) -> list[Case]:
    """The macOS menu bar (R-DEV-009): the option's spellings, the standard menus, .commands merged in, the
    open menu's rows, the warnings."""
    sw = {"pack": "swiftui", "device": "desktop"}
    v1 = split + ('\n.commands {\n  CommandMenu("Shapes") {\n'
                  '    Button("Circle").keyboardShortcut("c", modifiers: [.shift, .command])\n  }\n}')
    fmt = split + ('\n.commands {\n'
                   '  CommandGroup(replacing: .newItem) { Button("New Note").keyboardShortcut("n") }\n'
                   '  CommandGroup(after: .saveItem) { Button("Export as PDF…") {} }\n'
                   '  CommandMenu("Format") {\n'
                   '    Button("Bold").keyboardShortcut("b")\n'
                   '    Button("Copy Style", systemImage: "doc.on.doc").keyboardShortcut("c", modifiers: [.option, .command])\n'
                   '    Button("Strikethrough").keyboardShortcut("x", modifiers: [.control, .command])\n'
                   '    Divider()\n'
                   '    Toggle("Show Ruler", isOn: true)\n'
                   '    Button("Reset Style") {}.disabled(true)\n'
                   '    Section("Text") { Button("Larger").keyboardShortcut(.upArrow, modifiers: [.option, .command]) }\n'
                   '    Menu("Font") { Button("Bigger") {}; Button("Smaller") {} }.open()\n'
                   '  }\n}')
    return [
        Case("chrome-menubar-v1", "R-DEV-009 V1: the bar with Shapes before Window and File open", v1,
             {**sw, "menubar": "File"}),
        Case("chrome-menubar-true", "menubar=true: the bar with no menu open; the app name from the title", split,
             {**sw, "menubar": True, "title": "Mail"}),
        Case("chrome-menubar-screen", "@Screen(app:, menubar:) with the App menu open",
             '@Screen(app: "Notes", menubar: "Notes")\n' + split, sw),
        Case("chrome-menubar-commands", "CommandGroup edits and a CommandMenu with every row kind, opened by a submenu's .open()",
             fmt, {**sw, "menubar": True, "app": "Notes", "appearance": "dark"}),
        Case("chrome-menubar-edit", "the Edit menu open over a plain window in the base pack", 'VStack { Text("Hello") }',
             {"chrome": "macos", "device": "desktop", "menubar": "Edit", "title": "Hello"}),
        Case("chrome-menubar-phone", "menubar needs macOS chrome: ignored with a warning", split,
             {"pack": "swiftui", "device": "phone", "menubar": True}, diagnostics=True),
        Case("chrome-menubar-unknown", "a menubar title naming no menu and an unknown placement warn",
             split + '\n.commands { CommandGroup(after: .frobnicate) { Button("X") {} } }',
             {**sw, "menubar": "Frobnicate"}, diagnostics=True),
    ]


PLATFORM_BODY = ('VStack { Button("Save").buttonStyle(.bordered); Toggle("Wi-Fi", isOn: true)\n'
                 '  Picker("Size", selection: "M") { Text("S"); Text("M") }.pickerStyle(.menu) }')


def option_cases() -> list[Case]:
    body = 'VStack(spacing: 8) { Text("Inbox").id("title"); Button("Compose").id("compose").ref("R-MAIL-001") }'
    return [
        Case("option-title", "title option: frame title and caption", body, {"device": "fit", "title": "Inbox"}),
        Case("option-id", "id option: caption shows the id", body, {"device": "fit", "id": "SCR-1"}),
        Case("option-id-title", "caption is 'id · title'", body, {"device": "fit", "id": "SCR-1", "title": "Inbox"}),
        Case("option-caption-off", "caption false hides the caption", body,
             {"device": "fit", "id": "SCR-1", "title": "Inbox", "caption": False}),
        Case("option-screen-meta", "title and id from @Screen", '@Screen(title: "Mail", id: "SCR-2")\n' + body,
             {"device": "fit"}),
        Case("option-elements", "elements true appends the Elements table", body,
             {"device": "fit", "elements": True}),
        Case("option-source", "source true appends the block source", body, {"device": "fit", "source": True}),
        Case("option-pack-overrides-import", "the pack option overrides `import <Module>`",
             "import SwiftUI\n" + body, {"device": "fit", "pack": "mui"}),
        Case("option-platform-fit", "platform at fit: the macOS forms without the frame, its size or its chrome",
             PLATFORM_BODY, {"pack": "swiftui", "platform": "macos", "device": "fit"}),
        Case("option-platform-fit-watch", "platform at fit takes the form's variants (a menu picker is a wheel)",
             PLATFORM_BODY, {"pack": "swiftui", "platform": "watchos", "device": "fit"}),
        Case("option-platform-device", "platform alone names its default device", PLATFORM_BODY,
             {"pack": "swiftui", "platform": "tvos", "default_device": "fit"}),
        Case("option-platform-other-device", "a device beside the platform keeps its own form", PLATFORM_BODY,
             {"pack": "swiftui", "platform": "macos", "device": "phone"}),
        Case("option-platform-unknown", "a platform the pack does not name warns and is ignored", body,
             {"pack": "swiftui", "platform": "beos", "device": "fit"}, diagnostics=True),
        Case("option-platform-none", "a pack without platforms: the same", body,
             {"pack": "fluent", "platform": "macos", "device": "fit"}, diagnostics=True),
        Case("option-default-pack", "default_pack applies when nothing names a pack", body,
             {"device": "fit", "default_pack": "bootstrap"}),
    ]
