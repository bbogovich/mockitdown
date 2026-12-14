"""The modern operating-system packs' system examples (R-PACK-008 TC-2, TC-3): a full desktop, the desktop with
applications running and the application mimics, drawn with the system's real logo and icons (ADR-16.D1).

A modern pack has no period (ADR-25.C2): its period is the present, so nothing is degraded. Expected values are
written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.test_retro_packs import SHARED, RetroPackChecks, _pack_json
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


if __name__ == "__main__":
    unittest.main()
