"""The modern operating-system packs' system examples (R-PACK-008 TC-2, TC-3): a full desktop, the desktop with
applications running and the application mimics, drawn with the system's real logo and icons (ADR-16.D1).

A modern pack has no period (ADR-25.C2): its period is the present, so nothing is degraded. Expected values are
written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.own_colours import pack_colours
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class FluentSystemTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 step 18 (C10, C38) and TC-3 (C11, C13) for Windows 11, which the fluent pack imitates: the
    Windows 11 desktop on the pack's 1280 x 800 desktop, compared with the Windows 11 desktop screenshot of
    Wikipedia's Windows 11 article."""

    PACK = "fluent"
    SAMPLED = ("WindowsLogo", "Window", "DesktopIcon", "StartButton", "TaskbarButton", "TaskbarPin", "TaskbarSearch",
               "WidgetsButton", "Clock", "PinnedApp", "RecommendedItem", "AppCategory", "WindowTabs", "WindowTab",
               "AddressBar", "FolderTile", "AppRail", "AppRailItem")
    EXAMPLE_NEEDLES = ("Desktop {", 'DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                       'DesktopIcon("Microsoft Edge", systemImage: "edge")',
                       'Window("Home - File Explorer", systemImage: "file.explorer")', "WindowTabs {",
                       'WindowTab("Home", systemImage: "explorer.home").selected()', "NewTabButton()",
                       "AddressBar {", 'BreadcrumbBar(["Home"])', 'AutoSuggestBox("Search Home")', "CommandBar {",
                       'TreeViewItem("Home", icon: "explorer.home")', 'TreeViewItem("Gallery", icon: "explorer.gallery")',
                       'TreeViewItem("This PC", icon: "this.pc"', 'GroupHeader("Quick access")',
                       'FolderTile("Desktop", subtitle: "Stored locally", systemImage: "user.desktop")',
                       'FolderTile("Downloads", subtitle: "Stored locally", systemImage: "user.downloads")',
                       'FolderTile("Documents", subtitle: "Stored locally", systemImage: "user.documents")',
                       'FolderTile("Pictures", subtitle: "Stored locally", systemImage: "user.pictures")',
                       'GroupHeader("Recent")', "StartMenu {", "StartSearch()", 'StartSection("Pinned")',
                       'PinnedApp("Edge", systemImage: "edge")', 'PinnedApp("Word", systemImage: "word")',
                       'PinnedApp("Excel", systemImage: "excel")', 'PinnedApp("PowerPoint", systemImage: "powerpoint")',
                       'PinnedApp("Outlook", systemImage: "outlook")', 'PinnedApp("Microsoft Store", systemImage: "store")',
                       'PinnedApp("File Explorer", systemImage: "file.explorer")',
                       'PinnedApp("Settings", systemImage: "windows.settings")', 'PinnedApp("Photos", systemImage: "photos")',
                       'PinnedApp("Notepad", systemImage: "windows.notepad")', 'StartSection("Recommended")',
                       'RecommendedItem("Get Started", subtitle: "Welcome to Windows", systemImage: "get.started")',
                       'StartSection("All")', 'AppCategory("Productivity")', "StartMenuFooter {", 'UserButton("Nathan Lee", systemImage: "user.picture")', "PowerButton()",
                       "Taskbar {", 'WidgetsButton("72°F", subtitle: "Sunny", systemImage: "weather")', "TaskbarApps {",
                       "StartButton().selected()", "TaskbarSearch()", 'TaskbarPin("Task View", systemImage: "taskview")',
                       'TaskbarButton("Home - File Explorer", systemImage: "file.explorer")',
                       'TaskbarPin("Microsoft Edge", systemImage: "edge")', "NotificationArea {", 'Clock("')
    NOTICE = ("Microsoft, Windows, the Windows logo, Windows 11, File Explorer, Microsoft Edge, Outlook, Word, Excel, "
              "PowerPoint, OneNote, OneDrive and Microsoft Store are trademarks of the Microsoft group of companies.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("fluent")
        cls.css = (SHARED / "packs" / "fluent" / "pack.css").read_text(encoding="utf-8")

    def test_no_period(self):  # C38, ADR-25.C2: the present needs no degrading
        self.assertNotIn("period", self.pack)
        self.assertEqual(self.pack["device"], "desktop")
        self.assertNotIn("sizes", self.pack)  # the shared 1280 x 800 desktop

    def test_glyphs(self):  # C38: Windows 11's own colour icons
        for name in ("windowsLogo", "recycleBin", "fileExplorer", "edgeBrowser", "outlookApp", "storeApp", "wordApp",
                     "excelApp", "powerPointApp", "oneNoteApp", "settingsApp", "photosApp", "calculatorApp",
                     "clockApp", "paintApp", "notepadApp", "terminalApp", "snippingTool", "getStarted", "userPicture",
                     "weatherSunny", "taskView", "explorerHome", "galleryFolder", "oneDriveCloud", "thisPC",
                     "networkPlace", "desktopFolder", "documentsFolder", "downloadsFolder", "musicFolder",
                     "picturesFolder", "videosFolder", "fileFolder", "localDisk", "wordFile", "excelFile",
                     "powerPointFile", "pdfFile", "textFile", "imageFile", "mailApp", "calendarApp", "peopleApp",
                     "toDoApp"):
            self.assertIn(name, self.pack["glyphs"], name)
        aliases = {"start": "windowsLogo", "recycle.bin": "recycleBin", "file.explorer": "fileExplorer",
                   "edge": "edgeBrowser", "outlook": "outlookApp", "store": "storeApp", "word": "wordApp",
                   "excel": "excelApp", "powerpoint": "powerPointApp", "onenote": "oneNoteApp",
                   "windows.settings": "settingsApp", "photos": "photosApp", "windows.calculator": "calculatorApp",
                   "windows.clock": "clockApp", "windows.paint": "paintApp", "windows.notepad": "notepadApp",
                   "windows.terminal": "terminalApp", "snipping.tool": "snippingTool", "get.started": "getStarted",
                   "user.picture": "userPicture", "weather": "weatherSunny", "taskview": "taskView",
                   "explorer.home": "explorerHome", "explorer.gallery": "galleryFolder", "onedrive": "oneDriveCloud",
                   "this.pc": "thisPC", "windows.network": "networkPlace", "user.desktop": "desktopFolder",
                   "user.documents": "documentsFolder", "user.downloads": "downloadsFolder",
                   "user.music": "musicFolder", "user.pictures": "picturesFolder", "user.videos": "videosFolder",
                   "file.folder": "fileFolder", "local.disk": "localDisk", "word.file": "wordFile",
                   "excel.file": "excelFile", "powerpoint.file": "powerPointFile", "pdf.file": "pdfFile",
                   "text.file": "textFile", "jpeg.file": "imageFile", "outlook.mail": "mailApp",
                   "outlook.calendar": "calendarApp", "outlook.people": "peopleApp", "outlook.todo": "toDoApp"}
        for alias, glyph in aliases.items():
            with self.subTest(alias=alias):
                self.assertEqual(self.pack["icons"][alias], glyph)
                res = render(f'Image(systemName: "{alias}")', RenderOptions(pack="fluent", device="fit"))
                self.assertIn(f'data-icon="fluent:{glyph}"', res.html)
        res = render('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")', RenderOptions(pack="fluent", device="fit"))
        self.assertIn('data-icon="fluent:recycleBin"', res.html)

    def test_shared_icons_unchanged(self):  # C38: web mockups in fluent keep the shared line icons
        icons = json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))
        core = set(icons["glyphs"]) | set(icons["aliases"])
        for name in self.pack.get("glyphs", {}):
            self.assertNotIn(name, core, name)
        for name in ("folder", "gear", "house", "envelope", "trash", "photo", "magnifyingglass", "Home", "Mail",
                     "Settings", "Folder", "Search"):
            with self.subTest(icon=name):
                res = render(f'Image(systemName: "{name}")', RenderOptions(pack="fluent", device="fit"))
                self.assertNotIn('data-icon="fluent:', res.html)

    def test_light_tokens(self):  # C38: the logo read from the screenshot, the Bloom wallpaper's blues
        expected = {"logo-light": "#2cc3fb", "logo-deep": "#0078d4", "bloom-bg": "#9cbcd5", "bloom-deep": "#033399",
                    "bloom-light": "#55c5f4"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C38: the dark Bloom defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        for key in ("bloom-bg", "bloom-deep", "bloom-light", "taskbar-bg", "startmenu-bg"):
            self.assertIn(key, dark, key)
        self.assertNotEqual(dark["bloom-bg"].lower(), light["bloom-bg"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C38, R-PACK-008.C11, ADR-16.D1: the Windows 11 logo on Start
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertEqual(self.pack["elements"]["StartButton"]["defaults"]["systemImage"], "start")
        for src in ("StartButton()", "WindowsLogo()"):
            res = render(src, RenderOptions(pack="fluent", device="fit"))
            self.assertIn('data-icon="fluent:windowsLogo"', res.html, src)
        self.assertIn('--mkd-windows-logo: url("data:image/svg+xml', self.css)
        self.assertRegex(self.css, r"mask: var\(--mkd-windows-logo\)")
        for token in ("logo-light", "logo-deep"):
            self.assertIn(f"var(--mkd-{token})", self.css)

    def test_new_elements(self):  # C38: the shell's parts and the mimics' own
        elements = self.pack["elements"]
        for name, role in (("Desktop", "canvas"), ("DesktopIcon", "label"), ("Window", "card"), ("Taskbar", "hstack"),
                           ("TaskbarApps", "hstack"), ("StartButton", "button"), ("TaskbarSearch", "textfield"),
                           ("TaskbarPin", "button"), ("TaskbarButton", "button"), ("WidgetsButton", "listitem"),
                           ("NotificationArea", "hstack"), ("TrayIcon", "icon"), ("Clock", "listitem"),
                           ("StartMenu", "card"), ("StartSearch", "textfield"), ("StartSection", "card"),
                           ("PinnedApp", "label"), ("RecommendedItem", "listitem"), ("AppCategory", "card"),
                           ("StartMenuFooter", "hstack"), ("UserButton", "button"), ("PowerButton", "button"),
                           ("WindowsLogo", "icon"), ("WindowTabs", "hstack"), ("WindowTab", "button"),
                           ("NewTabButton", "button"), ("AddressBar", "hstack"), ("GroupHeader", "text"),
                           ("FolderTile", "listitem"), ("StatusBar", "hstack"), ("AppRail", "vstack"),
                           ("AppRailItem", "button")):
            self.assertEqual(elements[name]["role"], role, name)
        self.assertEqual(elements["Window"]["variants"], ["active", "inactive"])

    #: C38, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("fluent-desktop", "fluent-running", "fluent-file-explorer", "fluent-edge", "fluent-outlook")
    NEEDLES = {
        "fluent-desktop": EXAMPLE_NEEDLES,
        "fluent-running": ('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                           'Window("Contoso Outdoor - Microsoft Edge", systemImage: "edge")',
                           'Window("Projects - File Explorer", systemImage: "file.explorer")',
                           'Window("Inbox - Nathan Lee - Outlook", systemImage: "outlook")', "AppRail {",
                           'TaskbarButton("Projects - File Explorer", systemImage: "file.explorer")',
                           'TaskbarButton("Contoso Outdoor - Microsoft Edge", systemImage: "edge").selected()',
                           'TaskbarButton("Inbox - Nathan Lee - Outlook", systemImage: "outlook")', "StartButton()"),
        "fluent-file-explorer": ('Window("This PC - File Explorer", systemImage: "file.explorer")', "WindowTabs {",
                                 'WindowTab("This PC", systemImage: "this.pc").selected()',
                                 'BreadcrumbBar(["This PC"])', 'AutoSuggestBox("Search This PC")',
                                 'AppBarButton("New", icon: "Add")', 'AppBarButton("Sort", icon: "Sort")',
                                 'AppBarButton("View", icon: "View")', 'TreeViewItem("Home", icon: "explorer.home")',
                                 'TreeViewItem("OneDrive - Personal", icon: "onedrive")',
                                 'TreeViewItem("This PC", icon: "this.pc"', 'TreeViewItem("Network", icon: "windows.network")',
                                 'GroupHeader("Devices and drives")',
                                 'FolderTile("Local Disk (C:)", subtitle: "', "ProgressBar(", "StatusBar {",
                                 'TaskbarButton("This PC - File Explorer", systemImage: "file.explorer").selected()'),
        "fluent-edge": ('Window("Contoso Outdoor - Microsoft Edge", systemImage: "edge")', "WindowTabs {",
                        'WindowTab("Contoso Outdoor"', "NewTabButton()", "AddressBar {", '"https://www.contoso.com/outdoor"',
                        'TaskbarButton("Contoso Outdoor - Microsoft Edge", systemImage: "edge").selected()'),
        "fluent-outlook": ('Window("Inbox - Nathan Lee - Outlook", systemImage: "outlook")', "AppRail {",
                           'AppRailItem("Mail", systemImage: "outlook.mail").selected()',
                           'AppRailItem("Calendar", systemImage: "outlook.calendar")',
                           'AppRailItem("People", systemImage: "outlook.people")',
                           'AppRailItem("To Do", systemImage: "outlook.todo")', 'SelectorBarItem("Home")',
                           'SelectorBarItem("View")', 'SelectorBarItem("Help")', 'Button("New mail"',
                           'TreeViewItem("Inbox"', 'TreeViewItem("Sent Items"', 'TreeViewItem("Drafts"',
                           'SelectorBarItem("Focused")', 'SelectorBarItem("Other")', "ListViewItem(",
                           'TaskbarButton("Inbox - Nathan Lee - Outlook", systemImage: "outlook").selected()'),
    }
    MIMIC_TITLES = {"fluent-desktop": ("File Explorer",), "fluent-running": ("Microsoft Edge", "File Explorer", "Outlook"),
                    "fluent-file-explorer": ("File Explorer",), "fluent-edge": ("Microsoft Edge",),
                    "fluent-outlook": ("Outlook",)}
    ACTIVE = {"fluent-desktop": [], "fluent-running": ["Contoso Outdoor - Microsoft Edge"],
              "fluent-file-explorer": ["This PC - File Explorer"], "fluent-edge": ["Contoso Outdoor - Microsoft Edge"],
              "fluent-outlook": ["Inbox - Nathan Lee - Outlook"]}

    def test_system_examples(self):  # C38, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "fluent" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["fluent"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows 11: "), entry["title"])
                for name in self.MIMIC_TITLES[entry["id"]]:
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="fluent", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C38: colours come from the pack's tokens
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background", "separator"},
                                     tokens)

    def test_one_active_window(self):  # C38: only the front window is active, its taskbar button pressed
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                res = render(src, RenderOptions(pack="fluent", device="desktop", chrome="none"))
                tops = re.findall(r'^    Window\("([^"]+)"', src, re.M)
                inactive = len(re.findall(r"^    \.variant\(\.inactive\)", src, re.M))
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - inactive, len(self.ACTIVE[pid]))
                buttons = re.findall(r'TaskbarButton\("([^"]+)"', src)
                self.assertEqual(buttons, tops)
                pressed = re.findall(r'TaskbarButton\("([^"]+)"[^\n]*\.selected\(\)', src)
                self.assertEqual(pressed, self.ACTIVE[pid])
                self.assertEqual(res.html.count('data-el="TaskbarButton"'), len(tops))

    def test_start_menu(self):  # C38: the Start menu with search, the pinned apps, recommended and the account
        res = render((SHARED / "patterns" / "fluent-desktop.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="fluent", device="desktop", chrome="none"))
        menu = re.search(r'data-el="StartMenu".*', res.html, re.S).group(0)
        for part in ("StartSearch", "StartSection", "PinnedApp", "RecommendedItem", "StartMenuFooter", "UserButton",
                     "PowerButton"):
            self.assertIn(f'data-el="{part}"', menu, part)
        self.assertGreaterEqual(menu.count('data-el="PinnedApp"'), 12)
        self.assertIn('data-icon="fluent:userPicture"', menu)
        start = re.search(r'data-el="StartButton".{0,400}', res.html, re.S).group(0)
        self.assertIn('data-icon="fluent:windowsLogo"', start)

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "fluent.md").read_text(encoding="utf-8")
        for pid in ("fluent-desktop", "fluent-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


class SwiftUISystemTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 step 19 (C10, C39) and TC-3 (C11, C13) for Apple's systems, which the swiftui pack imitates: the
    macOS 26 desktop and the iOS 26 and iPadOS 26 home screens, compared with the screenshots of Wikipedia's articles."""

    PACK = "swiftui"
    SAMPLED = ("AppleMenu", "AppleLogo", "DesktopIcon", "DockItem", "Window", "AddressField", "FileIcon", "HomeWidget",
               "AppIcon", "HomeSearch")
    NOTICE = ("Apple, the Apple logo, App Store, Apple Music, Apple TV, FaceTime, Finder, iMessage, iPad, iPadOS, iPhone, "
              "Keynote, Mac, macOS, Numbers, Pages, Photos, Safari, Siri and SwiftUI are trademarks of Apple Inc.; IOS is a "
              "trademark of Cisco, used by Apple under license.")
    #: The Dock of the macOS 26 screenshot, in order.
    DOCK = ("Finder", "Apps", "Safari", "Messages", "Mail", "Maps", "Photos", "FaceTime", "Phone", "Calendar", "Contacts",
            "Reminders", "Notes", "TV", "Music", "Keynote", "Numbers", "Pages", "Games", "App Store", "iPhone Mirroring",
            "System Settings", "Downloads", "Trash")
    #: The four examples that were there before the systems' own (C39).
    APPS = ("swiftui-iphone-list", "swiftui-iphone-detail", "swiftui-ipad", "swiftui-mac")
    #: The systems' own examples in gallery order: device, chrome, the title's start and the apps it names.
    EXAMPLES = {
        "swiftui-mac-desktop": ("desktop", "none", "macOS: ", ("Finder",)),
        "swiftui-mac-running": ("desktop", "none", "macOS: ", ("Safari", "Mail", "Finder")),
        "swiftui-mac-mail": ("desktop", "none", "macOS: ", ("Mail",)),
        # A settings window and a document app (R-PACK-048.C6).
        "swiftui-mac-settings": ("desktop", "none", "macOS: ", ("Mail", "settings window")),
        "swiftui-mac-documents": ("desktop", "none", "macOS: ", ("document app", "table")),
        "swiftui-iphone-desktop": ("phone", None, "iOS: ", ("iPhone Home Screen",)),
        "swiftui-iphone-running": ("phone", None, "iOS: ", ("Messages",)),
        "swiftui-iphone-safari": ("phone", None, "iOS: ", ("Safari",)),
        "swiftui-ipad-desktop": ("tablet", None, "iPadOS: ", ("iPad Home Screen",)),
        # The watch form's (R-DEV-011.C10), after the present ones.
        "swiftui-watch-face": ("watch", None, "watchOS: ", ("Apple Watch face",)),
        "swiftui-watch-workout": ("watch", None, "watchOS: ", ("workout",)),
        "swiftui-watch-list": ("watch", None, "watchOS: ", ("list app",)),
        "swiftui-watch-notification": ("watch", None, "watchOS: ", ("notification", "Dismiss")),
        "swiftui-watch-now-playing": ("watch", None, "watchOS: ", ("Now Playing",)),
        # The vision form's (R-DEV-011.C10).
        "swiftui-vision-browser": ("vision", None, "visionOS: ", ("photo library", "ornament")),
        "swiftui-vision-home": ("vision", None, "visionOS: ", ("Home View",)),
        # The tv form's (R-DEV-011.C10).
        "swiftui-tv-home": ("tv", None, "tvOS: ", ("Apple TV Home Screen", "Top Shelf")),
        "swiftui-tv-player-library": ("tv", None, "tvOS: ", ("film library", "poster")),
    }
    #: The windows of the Mac examples from back to front, and the running apps the Dock marks.
    WINDOWS = {"swiftui-mac-desktop": (["Documents"], ["Finder"]),
               "swiftui-mac-running": (["Downloads", "Inbox", "Harbor Coffee Roasters"], ["Finder", "Safari", "Mail"]),
               "swiftui-mac-mail": (["Inbox"], ["Finder", "Mail"])}
    FRONT = {"swiftui-mac-desktop": "Finder", "swiftui-mac-running": "Safari", "swiftui-mac-mail": "Mail"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("swiftui")
        cls.css = (SHARED / "packs" / "_partials" / "apple-system.css").read_text(encoding="utf-8")

    def _source(self, pid):
        return (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")

    def _render(self, pid, appearance="light"):
        device, chrome, _, _ = self.EXAMPLES[pid]
        options = {"pack": "swiftui", "device": device, "appearance": appearance}
        return render(self._source(pid), RenderOptions(**options, **({"chrome": chrome} if chrome else {})))

    def test_no_period(self):  # C39, ADR-25.C2
        self.assertNotIn("period", self.pack)
        self.assertEqual(self.pack["device"], "phone")

    def test_gallery_example(self):  # C39, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "swiftui" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.APPS + tuple(self.EXAMPLES))
        for entry in entries[len(self.APPS):]:
            device, chrome, start, names = self.EXAMPLES[entry["id"]]
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["swiftui"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry["device"], entry.get("chrome")), (device, chrome))
                self.assertTrue(entry["title"].startswith(start), entry["title"])
                for name in names:
                    self.assertIn(name, entry["title"])
                self.assertNotIn('import "', self._source(entry["id"]))
                for appearance in ("light", "dark"):
                    self.assertEqual([str(d) for d in self._render(entry["id"], appearance).diagnostics], [], appearance)

    def test_conformance_case(self):  # C39: the desktop and the iPhone home screen are rendered alike by both variants
        for name, pid, options in (
                ("swiftui-screen", "swiftui-mac-desktop", {"pack": "swiftui", "device": "desktop", "chrome": "none"}),
                ("swiftui-home-screen", "swiftui-iphone-desktop", {"pack": "swiftui", "device": "phone"})):
            with self.subTest(case=name):
                folder = SHARED / "conformance"
                self.assertEqual(json.loads((folder / f"{name}.json").read_text(encoding="utf-8")), options)
                self.assertIn(self._source(pid).strip(), (folder / f"{name}.mockitdown").read_text(encoding="utf-8"))

    def test_apple_logo_and_trademarks(self):  # C39, C11, ADR-16.D1: the Apple logo, no longer the generic app
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        for src in ('Image(systemName: "apple.logo")', 'Image(systemName: "applelogo")', "AppleLogo()", "AppleMenu()"):
            with self.subTest(source=src):
                res = render(src, RenderOptions(pack="swiftui", device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertIn('data-icon="swiftui:appleLogo"', res.html)

    def test_icons_have_names_of_their_own(self):  # C39: app mockups keep the line icons they had
        icons = json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))
        core = set(icons["glyphs"]) | set(icons["aliases"])
        own = {a: g for a, g in self.pack["icons"].items() if g in self.pack["glyphs"]}
        symbols = {"drop", "drop.fill"}  # SF Symbols no shared glyph resembles (#213), reached by their own name
        self.assertEqual(set(own.values()), set(self.pack["glyphs"]) - symbols)
        for alias in own:
            if alias not in ("apple.logo", "applelogo"):
                self.assertTrue(alias.startswith("apple."), alias)
                self.assertNotIn(alias, core)
        for glyph in self.pack["glyphs"]:
            self.assertNotIn(glyph, core)
        for name in ("folder", "gear", "envelope", "trash", "photo", "phone", "message", "calendar", "magnifyingglass"):
            res = render(f'Image(systemName: "{name}")', RenderOptions(pack="swiftui", device="fit"))
            self.assertNotIn('data-icon="swiftui:', res.html, name)

    def test_nothing_is_fetched(self):  # ADR-16.D4: wallpapers and icons are drawn in the pack's files
        for name in ("mac", "phone", "pad"):
            self.assertIn(f'--mkd-{name}-wallpaper: url("data:image/svg+xml,%3Csvg', self.css)
        self.assertEqual(set(re.findall(r'url\("([a-z]+:[a-z/+]+)', self.css)), {"data:image/svg+xml"})
        self.assertNotIn("image", "".join(self.pack["glyphs"].values()))

    def test_dark_defines_the_shell(self):  # C39: the dark appearance dims the wallpaper and greys the glass
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key in ("wallpaper-shade", "dock-bg", "dock-edge", "dock-dot", "sidebar-glass", "light-off", "widget-plain",
                    "widget-sky"):
            self.assertIn(key, dark, key)
            self.assertNotEqual(light[key], dark[key], key)

    def test_mac_windows_menu_bar_and_dock(self):  # C39: the front window alone is active, the Dock as macOS 26 has it
        for pid, (windows, running) in self.WINDOWS.items():
            with self.subTest(pattern=pid):
                src, html = self._source(pid), self._render(pid).html
                self.assertEqual(re.findall(r'^  Window\("([^"]+)"', src, re.M), windows)
                self.assertEqual(len(re.findall(r"^  \.variant\(\.inactive\)", src, re.M)), len(windows) - 1)
                self.assertNotIn("inactive", src[src.rindex("  Window("):])
                items = re.findall(r'DockItem\("([^"]+)", systemImage: "apple\.[a-z.]+"\)(\.running\(\))?', src)
                self.assertEqual(tuple(n for n, _ in items), self.DOCK)
                self.assertEqual([n for n, on in items if on], running)
                bar = re.search(r'data-el="MenuBar".*?data-el="MenuBarClock"', html, re.S).group(0)
                self.assertLess(bar.index("swiftui:appleLogo"), bar.index('data-el="AppMenu"'))
                self.assertIn(f'AppMenu("{self.FRONT[pid]}")', src)
                self.assertIn('DesktopIcon("Field Drive", systemImage: "apple.external.disk")', src)

    def test_home_screens(self):  # C39: the widgets, the apps and the Dock of the iPhone and the iPad
        for pid, widgets, dock in (("swiftui-iphone-desktop", ["Weather", "Calendar"], ["Phone", "Safari", "Messages", "Music"]),
                                   ("swiftui-ipad-desktop", ["Batteries", "Reminders", "Calendar", "Weather"],
                                    ["Phone", "Messages", "Safari", "Music", "Mail", "Calendar", "Notes", "Photos"])):
            with self.subTest(pattern=pid):
                src = self._source(pid)
                self.assertEqual(re.findall(r'HomeWidget\("([^"]+)"', src), widgets)
                self.assertEqual(re.findall(r'AppIcon\("([^"]+)"', src[src.index("HomeDock {"):]), dock)
                self.assertGreaterEqual(len(re.findall("AppIcon\\(", src[:src.index("HomeDock {")])), 12)
        self.assertIn("HomeSearch()", self._source("swiftui-iphone-desktop"))

    def test_running_apps_stand_under_the_status_bar(self):  # C39, C10: the iPhone's own status area
        for pid in ("swiftui-iphone-running", "swiftui-iphone-safari"):
            self.assertIn('class="mkd-chrome mkd-chrome--status" data-chrome="ios"', self._render(pid).html)

    def test_example_site_page_shows_the_systems(self):  # R-PACK-008.C10
        pages = ROOT / "examples" / "site" / "docs" / "packs"
        for page, pid in (("swiftui-macos", "swiftui-mac-desktop"), ("swiftui-macos", "swiftui-mac-running"),
                          ("swiftui", "swiftui-iphone-desktop"), ("swiftui", "swiftui-iphone-running"),
                          ("swiftui", "swiftui-ipad-desktop")):
            with self.subTest(pattern=pid):
                self.assertIn(self._source(pid).strip(), (pages / f"{page}.md").read_text(encoding="utf-8"))


class AndroidSystemTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 step 20 (C10, C40) and TC-3 (C11, C13) for Android 16, which the android pack imitates: the home
    screen and the Recents overview, compared with the screenshots of Wikimedia Commons, and Gmail, Google Maps and
    Messages, compared with the screenshots of Wikipedia's articles."""

    PACK = "android"
    SAMPLED = ("AndroidLogo", "AppIcon", "AtAGlance", "SearchWidget", "RecentsCard", "OverviewAction", "MapPlace",
               "StreetName")
    EXAMPLE_NEEDLES = ("HomeScreen {", 'AtAGlance("Mon, Nov 23")', "AppGrid {", "Hotseat {", "SearchWidget {",
                       'Icon("android.google")', 'Icon("android.voice")', 'Icon("android.lens")')
    NOTICE = ("Google, the Google logo, Android, the Android robot, Chrome, Gmail, Google Calendar, Google Maps, "
              "Google Meet, Google Messages, Google Photos, Google Play and YouTube are trademarks of Google LLC.")
    #: The row above the search box, as in the Android 15 and 16 screenshots, in the colours of the former.
    HOTSEAT = ("Phone", "Messages", "Play Store", "Chrome", "Camera")
    #: The pack's own examples in gallery order and the app each names.
    EXAMPLES = {"android-desktop": "home screen", "android-running": "Chrome", "android-gmail": "Gmail",
                "android-maps": "Google Maps", "android-messages": "Messages"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("android")
        cls.css = (SHARED / "packs" / "_partials" / "android-system.css").read_text(encoding="utf-8")

    def _source(self, pid):
        return (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")

    def _render(self, pid, appearance="light"):
        return render(self._source(pid), RenderOptions(pack="android", device="phone", appearance=appearance))

    def test_no_period(self):  # C40, ADR-25.C2
        self.assertNotIn("period", self.pack)
        self.assertEqual(self.pack["device"], "phone")

    def test_readable_text_colours(self):  # C44: the third text colour and green at AA on every Material ground
        light = self.pack["tokens"]["light"]
        grounds = ["bg"] + [k for k in light if k == "surface-variant" or k.startswith("surface-container")]
        self.assertGreaterEqual(len(grounds), 6)
        for ground in grounds:
            with self.subTest(token="color-green", ground=ground):
                self.assertGreaterEqual(pack_colours.contrast(light["color-green"], light[ground]), 4.5)
        # #217: the third text colour (.tertiary) on every ground and container, the dimmest and the brightest too,
        # light and dark, in android and in flutter, which takes android's tokens and overrides some
        inherited = _pack_json("flutter")["tokens"]
        for appearance in ("light", "dark"):
            own = {**light, **self.pack["tokens"][appearance]}
            heir = {**light, **inherited["light"], **self.pack["tokens"][appearance], **inherited[appearance]}
            for pack, tokens in (("android", own), ("flutter", heir)):
                grounds = [k for k in tokens if k == "bg" or re.fullmatch(r"surface(-\d|-dim|-bright|-variant|-container.*)?", k)]
                self.assertGreaterEqual(len(grounds), 11)
                for ground in grounds:
                    with self.subTest(pack=pack, appearance=appearance, ground=ground):
                        self.assertGreaterEqual(pack_colours.contrast(tokens["fg-3"], tokens[ground]), 4.5)

    def test_readable_inks(self):  # C44: named colours as text, names in a chart's areas and a callout's text
        hues = [k.removeprefix("color-") for k in self.pack["tokens"]["light"] if k.startswith("color-")]
        self.assertEqual(len(hues), 13)
        inherited = _pack_json("flutter")["tokens"]
        for appearance in ("light", "dark"):
            own = {**self.pack["tokens"]["light"], **self.pack["tokens"][appearance]}
            heir = {**self.pack["tokens"]["light"], **inherited["light"], **self.pack["tokens"][appearance], **inherited[appearance]}
            for pack, tokens in (("android", own), ("flutter", heir)):
                grounds = [k for k in tokens if k == "bg" or k.startswith(("surface-container", "surface-dim", "surface-variant"))]
                pairs = [(f"ink-{hue}", ground) for hue in hues for ground in grounds]
                pairs += [(f"on-chart-{n}", f"chart-{n}") for n in range(1, 7)]
                pairs += [(f"place-{p}", g) for p in ("food", "shop", "park", "museum") for g in ("surface", "map-land", "map-park")]
                for ink, ground in pairs:
                    with self.subTest(pack=pack, appearance=appearance, ink=ink, ground=ground):
                        self.assertGreaterEqual(pack_colours.contrast(tokens[ink], tokens[ground]), 4.5)
                base = _pack_json("base")["tokens"]["light"]["callout"]  # the fill stays the core's
                self.assertNotIn("callout", tokens)
                self.assertGreaterEqual(pack_colours.contrast(tokens["on-callout"], base), 4.5)

    def test_gallery_entries(self):  # C40, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "android" in p.get("packs", [])]
        self.assertEqual([p["id"] for p in entries], list(self.EXAMPLES))
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual((entry["packs"], entry["file"]), (["android"], entry["id"] + ".mockitdown"))
                self.assertEqual((entry["device"], entry.get("chrome")), ("phone", None))
                self.assertTrue(entry["title"].startswith("Android: "), entry["title"])
                self.assertIn(self.EXAMPLES[entry["id"]], entry["title"])
                self.assertNotIn('import "', self._source(entry["id"]))
                for appearance in ("light", "dark"):
                    res = self._render(entry["id"], appearance)
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)
                    self.assertIn('class="mkd-chrome mkd-chrome--status" data-chrome="android"', res.html)

    def test_android_robot_and_trademarks(self):  # C40, C11, ADR-16.D1: the robot, no longer the generic app
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        for src in ('Icon("android")', 'Icon("android.logo")', "AndroidLogo()"):
            with self.subTest(source=src):
                res = render(src, RenderOptions(pack="android", device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertIn('data-icon="android:androidRobot"', res.html)
        self.assertIn("#3ddc84", self.pack["glyphs"]["androidRobot"])

    def test_icons_have_names_of_their_own(self):  # C40, ADR-16.D5: app mockups keep the line icons they had
        icons = json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))
        core = set(icons["glyphs"]) | set(icons["aliases"])
        own = {a: g for a, g in self.pack["icons"].items() if g in self.pack["glyphs"]}
        self.assertEqual(set(own.values()), set(self.pack["glyphs"]))
        for alias in own:
            if alias != "android":
                self.assertTrue(alias.startswith("android."), alias)
                self.assertNotIn(alias, core)
        for glyph in self.pack["glyphs"]:
            self.assertNotIn(glyph, core)
        for name in ("mail", "phone", "message", "chat", "photo_camera", "settings", "search", "mic", "map", "place",
                     "restaurant", "folder"):
            res = render(f'Icon("{name}")', RenderOptions(pack="android", device="fit"))
            self.assertNotIn('data-icon="android:', res.html, name)

    def test_nothing_is_fetched(self):  # ADR-16.D4: the wallpaper, the map and the icons are drawn in the pack's files
        for name in ("home-wallpaper", "street-map"):
            self.assertIn(f'--mkd-{name}: url("data:image/svg+xml,%3Csvg', self.css)
        self.assertEqual(set(re.findall(r'url\("([a-z]+:[a-z/+]+)', self.css)), {"data:image/svg+xml"})
        self.assertNotIn("image", "".join(self.pack["glyphs"].values()))

    def test_only_new_elements_are_styled(self):  # C40: every rule of the partial names one of the shell's own parts
        body = re.sub(r"/\*.*?\*/", "", self.css, flags=re.S)
        shell = {n for n, e in self.pack["elements"].items() if f'data-el="{n}"' in body}
        shell.remove("Surface")  # only the panel that follows a StreetMap
        self.assertEqual(shell, {"HomeScreen", "AtAGlance", "AppGrid", "AppIcon", "Hotseat", "SearchWidget", "Overview",
                                 "RecentsRow", "RecentsCard", "OverviewActions", "OverviewAction", "GoogleApp",
                                 "StreetMap", "MapPlace", "StreetName", "AndroidLogo"})
        for rule in re.findall(r"([^{}]+)\{", body):
            for selector in re.split(r",\s*(?=\.mkd-scope)", rule.strip()):
                if selector != ".mkd-scope":
                    self.assertRegex(selector, r'\[data-el="(%s)"\]|svg\[data-icon\^="android:"\]' % "|".join(shell))

    def test_dark_defines_the_shell(self):  # C40: dark dims the wallpaper and darkens the search box and the overview
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key in ("wallpaper-shade", "widget-bg", "widget-fg", "overview-bg", "overview-fg", "map-filter", "g-primary",
                    "g-surface", "g-surface-container", "g-secondary-container", "g-on-surface"):
            self.assertIn(key, dark, key)
            self.assertNotEqual(light[key], dark[key], key)

    def test_home_screen(self):  # C40: the apps over the hotseat of five and the search box
        src = self._source("android-desktop")
        grid, hotseat = src.split("Hotseat {")
        apps = re.findall(r'AppIcon\("([^"]+)", icon: "android\.[a-z.]+"\)', grid)
        self.assertEqual(apps, ["Gmail", "Maps", "Photos", "YouTube", "Calendar"])
        self.assertEqual(tuple(re.findall(r'AppIcon\("([^"]+)"', hotseat)), self.HOTSEAT)
        self.assertLess(src.index("Hotseat {"), src.index("SearchWidget {"))

    def test_recents_overview(self):  # C40: the last app in the middle, the one before at its left, the actions below
        src = self._source("android-running")
        self.assertEqual(re.findall(r'RecentsCard\("([^"]+)", icon: "(android\.[a-z]+)"\)', src),
                         [("Maps", "android.maps"), ("Chrome", "android.chrome")])
        self.assertEqual(re.findall(r'OverviewAction\("([^"]+)"', src), ["Screenshot", "Select"])

    def test_the_apps(self):  # C40, C10: the parts of the reference screenshots
        for pid, needles in {
                "android-gmail": ('Text("Search in mail")', 'Text("Primary")', 'ExtendedFloatingActionButton("Compose"',
                                  'NavigationBarItem("Mail"', 'NavigationBarItem("Meet"'),
                "android-maps": ('Icon("android.maps.pin")', 'Text("Search here")', 'AssistChip("Restaurants"',
                                 'StreetMap {', 'Text("Google Maps")', 'NavigationBarItem("Explore"',
                                 'NavigationBarItem("You"', 'NavigationBarItem("Contribute"'),
                "android-messages": ('Icon("android.google")', 'Text("Messages")',
                                     'ExtendedFloatingActionButton("Start chat"')}.items():
            with self.subTest(pattern=pid):
                src = self._source(pid)
                self.assertIn("GoogleApp {", src)
                for needle in needles:
                    self.assertIn(needle, src)

    def test_example_site_page_shows_the_system(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "android.md").read_text(encoding="utf-8")
        for pid in ("android-desktop", "android-running"):
            with self.subTest(pattern=pid):
                self.assertIn(self._source(pid).strip(), page)


class GnomeSystemTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 step 21 (C10, C41) and TC-3 (C11, C13) for GNOME, which the gtk pack imitates: the Activities
    overview and the desktop of GNOME 48 and 49 with Files, Text Editor and Calendar, compared with the screenshots of
    Wikimedia Commons."""

    PACK = "gtk"
    SAMPLED = ("GnomeLogo", "TopBar", "ActivitiesButton", "TopBarClock", "SystemStatus", "OverviewSearch", "PreviewIcon",
               "Dash", "DashItem", "ShowAppsButton", "LocationBar", "FolderIcon", "EditorText", "MiniCalendar", "MonthDay",
               "MonthEvent")
    EXAMPLE_NEEDLES = ("Shell {", "TopBar {", "ActivitiesButton().selected()", 'TopBarClock("Nov 23", "5:30 PM")',
                       "SystemStatus {", "Overview {", "OverviewSearch()", "Workspaces {", "ShellWindow {",
                       'PreviewIcon("gnome.files")', "Dash {", 'DashItem("Files", icon: "gnome.files").variant(.running)',
                       "ShowAppsButton()")
    NOTICE = "GNOME and the GNOME logo are trademarks of the GNOME Foundation."
    #: The pack's own examples in gallery order and what each names.
    EXAMPLES = {"gtk-desktop": "Activities overview", "gtk-running": "Text Editor", "gtk-calendar": "Calendar",
                "gtk-text-editor": "Text Editor"}
    #: The dash as in the GNOME 48 screenshot.
    DASH = ("Web", "Calendar", "Files", "Software", "Text Editor", "Calculator")
    SHELL = {"GnomeLogo", "Shell", "TopBar", "ActivitiesButton", "TopBarClock", "SystemStatus", "Overview", "OverviewSearch",
             "Workspaces", "Workspace", "ShellWindow", "PreviewIcon", "Dash", "DashItem", "ShowAppsButton", "LocationBar",
             "FolderGrid", "FolderIcon", "EditorText", "MiniCalendar", "MonthTitle", "MonthWeekdays", "MonthView", "MonthDay",
             "MonthEvent"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("gtk")
        cls.css = (SHARED / "packs" / "_partials" / "gnome-system.css").read_text(encoding="utf-8")

    def _source(self, pid):
        return (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")

    def _fit(self, src):
        res = render(src, RenderOptions(pack="gtk", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_no_period(self):  # C41, ADR-25.C2
        self.assertNotIn("period", self.pack)
        self.assertEqual((self.pack["device"], self.pack["chrome"]["desktop"]), ("desktop", "gnome"))

    def test_gallery_entries(self):  # C41, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "gtk" in p.get("packs", [])]
        self.assertEqual([p["id"] for p in entries], list(self.EXAMPLES))
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual((entry["packs"], entry["file"]), (["gtk"], entry["id"] + ".mockitdown"))
                self.assertEqual((entry["device"], entry["chrome"]), ("wide", "none"))
                self.assertTrue(entry["title"].startswith("GNOME: "), entry["title"])
                self.assertIn(self.EXAMPLES[entry["id"]], entry["title"])
                src = self._source(entry["id"])
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="gtk", device="wide", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_gnome_logo_and_trademarks(self):  # C41, C11, ADR-16.D1
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        for src in ('Image(systemName: "gnome")', 'Image(systemName: "gnome.logo")', "GnomeLogo()"):
            self.assertIn('data-icon="gtk:gnomeFoot"', self._fit(src), src)
        self.assertEqual(self.pack["glyphs"]["gnomeFoot"].count("M"), 5)  # the sole and four toes
        self.assertIn('fill="currentColor"', self.pack["glyphs"]["gnomeFoot"])

    def test_the_shell_shows_no_foot(self):  # C41: today's GNOME Shell shows it on neither the desktop nor the overview
        for pid in self.EXAMPLES:
            src = self._source(pid)
            self.assertNotIn("GnomeLogo", src)
            self.assertNotRegex(src, r'"gnome(\.logo)?"')

    def test_icons_have_names_of_their_own(self):  # C41, ADR-16.D5: app mockups keep the line icons they had
        icons = json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))
        core = set(icons["glyphs"]) | set(icons["aliases"])
        own = {a: g for a, g in self.pack["icons"].items() if g in self.pack["glyphs"]}
        self.assertEqual(set(own.values()), set(self.pack["glyphs"]))
        for alias in own:
            self.assertRegex(alias, r"^gnome(\.|$)")
            self.assertNotIn(alias, core)
        for glyph in self.pack["glyphs"]:
            self.assertNotIn(glyph, core)
        for name in ("folder", "folder-symbolic", "user-home-symbolic", "user-trash", "x-office-calendar", "open-menu-symbolic",
                     "accessories-text-editor", "system-shutdown-symbolic", "calendar", "doc", "search"):
            self.assertNotIn('data-icon="gtk:', self._fit(f'Image(systemName: "{name}")'), name)

    def test_nothing_is_fetched(self):  # ADR-16.D4: the wallpaper and the icons are drawn in the pack's files
        self.assertIn('--mkd-gnome-wallpaper: url("data:image/svg+xml,%3Csvg', self.css)
        self.assertEqual(set(re.findall(r'url\("([a-z]+:[a-z/+]+)', self.css)), {"data:image/svg+xml"})
        self.assertNotIn("<image", "".join(self.pack["glyphs"].values()))

    def test_only_new_elements_are_styled(self):  # C41: every selector names one of the shell's own parts
        self.assertLessEqual(self.SHELL, set(self.pack["elements"]))
        body = re.sub(r"/\*.*?\*/", "", self.css, flags=re.S)
        for rule in re.findall(r"([^{}]+)\{", body):
            for selector in re.split(r",\s*(?=\.mkd-scope)", rule.strip()):
                if selector != ".mkd-scope":
                    self.assertRegex(selector, r'\[data-el="(%s)"\]|svg\[data-icon\^="gtk:"\]' % "|".join(self.SHELL))

    def test_dark_defines_the_windows(self):  # C41: the shell is dark in both appearances; the windows and wallpaper turn
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key in ("wallpaper-shade", "location-bg", "backdrop-sidebar", "month-line", "month-weekend", "event-blue",
                    "event-green", "event-orange", "event-purple"):
            self.assertNotEqual(light[key], dark[key], key)
        self.assertEqual((light["shell-bg"], light["shell-dash"], light["shell-entry"], light["shell-pill"]),
                         ("#222226", "#38383b", "#404045", "#5e5e61"))  # read from the screenshots
        for key in ("shell-bg", "shell-dash", "shell-entry", "shell-pill"):
            self.assertEqual(dark.get(key, light[key]), light[key], key)

    def test_overview(self):  # C41: Files on the first workspace, the dash in the screenshot's order
        src = self._source("gtk-desktop")
        self.assertEqual(tuple(re.findall(r'DashItem\("([^"]+)"', src)), self.DASH)
        self.assertEqual(re.findall(r"Workspace( \{|\(\))", src), [" {", "()"])
        self.assertEqual(re.findall(r'FolderIcon\("([^"]+)"', src),
                         ["Desktop", "Documents", "Downloads", "Music", "Pictures", "Public", "Templates", "Videos"])
        self.assertEqual(re.findall(r'SidebarItem\("([^"]+)"', src),
                         ["Home", "Recent", "Starred", "Network", "Trash", "Documents", "Music", "Pictures", "Videos", "Downloads"])
        self.assertLess(src.index("OverviewSearch()"), src.index("Workspaces {"))
        self.assertLess(src.index("Workspaces {"), src.index("Dash {"))

    def test_running_applications(self):  # C41: Calendar and Files behind the active Text Editor, no dash
        src = self._source("gtk-running")
        self.assertEqual(src.count("ShellWindow {"), 3)
        self.assertEqual(src.count(".variant(.backdrop)"), 2)
        self.assertLess(src.rindex(".variant(.backdrop)"), src.index("EditorText("))
        self.assertLess(src.index("MonthView {"), src.index("FolderGrid("))
        self.assertNotIn("Dash {", src)
        self.assertNotIn("Overview", src)

    def test_the_apps(self):  # C41, C10: the parts of the reference screenshots
        for pid, needles in {
                "gtk-calendar": ('Label("Today"', 'ViewSwitcherItem("Week"', 'ViewSwitcherItem("Month"', "MiniCalendar(",
                                 'MonthTitle("November", "2026")', "MonthWeekdays {", 'MenuButton("Calendars"'),
                "gtk-text-editor": ('MenuButton("Open"', 'Button(icon: "gnome.symbol.new.tab")', "WindowTitle(",
                                    "EditorText(")}.items():
            with self.subTest(pattern=pid):
                src = self._source(pid)
                self.assertEqual(src.count("ShellWindow {"), 1)
                for needle in needles:
                    self.assertIn(needle, src)
        self.assertEqual(self._source("gtk-calendar").count("MonthDay("), 42)

    def test_example_site_page_shows_the_system(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "packs" / "gtk.md").read_text(encoding="utf-8")
        for pid in ("gtk-desktop", "gtk-running"):
            with self.subTest(pattern=pid):
                self.assertIn(self._source(pid).strip(), page)


if __name__ == "__main__":
    unittest.main()
