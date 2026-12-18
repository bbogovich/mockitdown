"""The retro pack winxp, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


def _stylesheet():
    """The pack's stylesheet with the partial it shares with vista (R-PACK-018.C9)."""
    return "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                     for path in ("winxp/pack.css", "_partials/win-button.css"))


class WinXPPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C34, C35) and TC-3 (C11) for Windows XP, which has no requirement of its own: the Luna
    Blue visual style on the 800 x 600 screen of toastytech's Windows XP screenshots in 32-bit colour (SRC-18#refs)."""

    PACK = "winxp"
    SAMPLED = ("WindowsLogo", "Throbber", "CascadeMenu", "GroupHeader", "FolderBar", "PaneHeader", "PreviewPane",
               "MediaPlayer", "PlayerTaskList", "PlayerTask", "NowPlaying", "Playlist", "PlaylistItem", "PlayerStatus",
               "TransportBar", "TransportButton", "PaintToolBox", "PaintTool", "ColorBox", "Workspace")
    EXAMPLE_NEEDLES = ("Desktop {", 'DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                       'Window("My Computer", systemImage: "my.computer")', 'MenuBarItem("Favorites")', "Throbber()",
                       "BackButton()", "ForwardButton()", "UpButton()", 'ToolBarButton("Search", systemImage: "search")',
                       'ToolBarButton("Folders", systemImage: "folders")', 'AddressBar("My Computer"', "GoButton()",
                       "TaskPane {", 'TaskPaneSection("System Tasks")', 'TaskPaneSection("Other Places")',
                       'TaskPaneSection("Details")', 'GroupHeader("Files Stored on This Computer")',
                       'GroupHeader("Hard Disk Drives")', 'GroupHeader("Devices with Removable Storage")',
                       'FileIcon("Shared Documents", systemImage: "shared.documents")',
                       'FileIcon("Local Disk (C:)", systemImage: "drive")', 'FileIcon("3½ Floppy (A:)", systemImage: "floppy")',
                       'FileIcon("CD Drive (D:)", systemImage: "cdrom")', "StartMenu(", "StartMenuPrograms {",
                       'StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet")',
                       'StartMenuItem("E-mail", subtitle: "Outlook Express", systemImage: "email")',
                       'StartMenuItem("Windows Media Player", systemImage: "media.player")',
                       'StartMenuItem("Paint", systemImage: "paint")', "AllProgramsButton().selected()",
                       "StartMenuPlaces {", 'StartMenuItem("My Documents", systemImage: "my.documents")',
                       'StartMenuItem("My Recent Documents", systemImage: "recent.documents", submenu: true)',
                       'StartMenuItem("My Pictures", systemImage: "my.pictures")',
                       'StartMenuItem("My Music", systemImage: "my.music")',
                       'StartMenuItem("My Computer", systemImage: "my.computer")',
                       'StartMenuItem("Control Panel", systemImage: "control.panel")',
                       'StartMenuItem("Printers and Faxes", systemImage: "printers.faxes")',
                       'StartMenuItem("Help and Support", systemImage: "help")',
                       'StartMenuItem("Search", systemImage: "search")', 'StartMenuItem("Run...", systemImage: "run")',
                       "LogOffButton()", "TurnOffButton()", "CascadeMenu {",
                       'MenuItem("Windows Catalog", systemImage: "windows.catalog")',
                       'MenuItem("Windows Update", systemImage: "windows.update")',
                       'MenuItem("Accessories", systemImage: "programs")', 'MenuItem("Games", systemImage: "programs")',
                       'MenuItem("Internet Explorer", systemImage: "internet")',
                       'MenuItem("Outlook Express", systemImage: "outlook.express")',
                       'MenuItem("Windows Media Player", systemImage: "media.player")', "Taskbar {",
                       "StartButton().selected()", 'TaskbarButton("My Computer", systemImage: "my.computer")',
                       "NotificationArea {", 'Clock("')
    #: C35: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "textDocument"), ("folder", "folder"), ("folder.fill", "folder"),
                    ("trash", "recycleBin"), ("trash.fill", "recycleBin"), ("printer", "printer"), ("gear", "controlPanel"),
                    ("envelope", "email"), ("tray", "inbox"), ("photo", "picture"), ("questionmark.circle", "help"),
                    ("globe", "internet"), ("desktopcomputer", "computer"), ("app", "application"),
                    ("music.note", "music"), ("play", "play"), ("pause", "pause"), ("stop", "stop"),
                    ("backward", "previous"), ("forward", "next"), ("speaker", "speaker"), ("checkmark", "check"),
                    ("person", "person"), ("clock", "clock"), ("key", "logOff"), ("power", "turnOff"),
                    ("pencil", "pencil"), ("paintbrush", "brush"), ("xmark", "oeDelete"), ("shield", "security"),
                    ("number", "calculator"), ("terminal", "commandPrompt"), ("arrowshape.turn.up.left", "reply"),
                    ("square.and.pencil", "createMail"), ("arrow.left", "goBack"), ("arrow.right", "goForward"),
                    ("arrow.up", "arrowUp"), ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown"),
                    ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"))
    NOTICE = ("Microsoft, Windows, the Windows logo, Windows XP, Windows Media, Internet Explorer and Outlook are trademarks "
              "of the Microsoft group of companies.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("winxp")
        cls.css = _stylesheet()

    def test_screen_size(self):  # C34: the 800 x 600 screen of toastytech's Windows XP screenshots
        self.assertEqual(self.pack["sizes"]["desktop"], [800, 600])
        self.assertEqual(self.pack["device"], "desktop")

    def test_period(self):  # C35, R-PACK-031.C1, ADR-25: 32-bit colour
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # C5: XP's search was a companion pane, never a field with a magnifier
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_glyphs(self):  # C35, R-PACK-031.C8: the shell's, Explorer's and the applications' icons
        for name in ("windowsLogo", "computer", "myDocuments", "myPictures", "myMusic", "recentDocuments",
                     "myNetworkPlaces", "recycleBin", "internet", "email", "outlookExpress", "mediaPlayer", "paint",
                     "notepad", "calculator", "commandPrompt", "controlPanel", "printer", "help", "find", "run", "logOff",
                     "turnOff", "programs", "folder", "document", "textDocument", "picture", "music", "application",
                     "drive", "floppy", "cdrom", "systemInfo", "addRemove", "goBack", "goForward", "goUp", "folders",
                     "views", "go", "security", "speaker", "clock", "check", "person", "inbox", "outbox", "sentItems",
                     "deletedItems", "drafts", "localFolders", "createMail", "reply", "replyAll", "oeForward",
                     "oeDelete", "sendReceive", "addresses", "play", "pause", "stop", "previous", "next", "arrowUp",
                     "arrowDown", "arrowLeft", "arrowRight", "freeSelect", "select", "eraser", "fill", "pick",
                     "magnifier", "pencil", "brush", "airbrush", "text", "line", "curve", "rectangle", "polygon",
                     "ellipse", "roundRect"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("start", "windowsLogo"), ("windows.update", "windowsLogo"), ("my.computer", "computer"),
                             ("my.documents", "myDocuments"), ("my.pictures", "myPictures"), ("my.music", "myMusic"),
                             ("recent.documents", "recentDocuments"), ("network", "myNetworkPlaces"),
                             ("recycle.bin", "recycleBin"), ("internet", "internet"), ("email", "email"),
                             ("outlook.express", "outlookExpress"), ("media.player", "mediaPlayer"), ("paint", "paint"),
                             ("control.panel", "controlPanel"), ("printers.faxes", "printer"), ("help", "help"),
                             ("search", "find"), ("run", "run"), ("log.off", "logOff"), ("turn.off", "turnOff"),
                             ("back", "goBack"), ("up", "goUp"), ("inbox", "inbox"), ("outbox", "outbox"),
                             ("reply", "reply"), ("delete.item", "oeDelete"), ("volume", "speaker")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons, and draws it: no period mapping takes it over
        for alias, target in self.pack["icons"].items():
            with self.subTest(alias=alias):
                self.assertIn(target, self.pack["glyphs"])
                res = render(f'Image(systemName: "{alias}")', RenderOptions(pack="winxp", device="fit"))
                self.assertIn(f'data-icon="winxp:{target}"', res.html)
        res = render('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")', RenderOptions(pack="winxp", device="fit"))
        self.assertIn('data-icon="winxp:recycleBin"', res.html)

    def test_light_tokens(self):  # C34: the Windows flag and the Bliss-like hill and sky, read from the screenshots
        expected = {"logo-red": "#ff6e13", "logo-green": "#8fda0b", "logo-blue": "#5078ff", "logo-yellow": "#fecd0b",
                    "bliss-sky": "#2c65e8", "bliss-hill": "#7aa12e"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C35: Luna Noir defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        self.assertNotEqual(dark["bliss-sky"].lower(), light["bliss-sky"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C34, R-PACK-008.C11, ADR-16.D1: the Windows flag on Start and its menu
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        start = self.pack["elements"]["StartButton"]
        self.assertEqual(start["defaults"]["systemImage"], "start")
        for name in ("WindowsLogo", "Throbber", "BrandGlyph"):
            self.assertNotIn("neutral", self.pack["elements"][name]["doc"], name)
            res = render(f"{name}()", RenderOptions(pack="winxp", device="fit"))
            self.assertIn('data-icon="winxp:windowsLogo"', res.html, name)
        res = render("StartButton()", RenderOptions(pack="winxp", device="fit"))
        self.assertIn('data-icon="winxp:windowsLogo"', res.html)
        self.assertIn('--mkd-windows-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-windows-logo)", self.css)
        for token in ("logo-red", "logo-green", "logo-blue", "logo-yellow"):
            self.assertIn(f"var(--mkd-{token})", self.css)
        self.assertNotIn("neutral", self.css)

    def test_new_elements(self):  # C34: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("WindowsLogo", "icon"), ("Throbber", "icon"), ("CascadeMenu", "menu"),
                           ("GroupHeader", "text"), ("FolderBar", "text"), ("PaneHeader", "text"),
                           ("PreviewPane", "vstack"), ("MediaPlayer", "card"), ("PlayerTaskList", "vstack"),
                           ("PlayerTask", "button"), ("NowPlaying", "vstack"), ("Playlist", "list"),
                           ("PlaylistItem", "listitem"), ("PlayerStatus", "hstack"), ("TransportBar", "hstack"),
                           ("TransportButton", "button"), ("PaintToolBox", "grid"), ("PaintTool", "button"),
                           ("ColorBox", "swatches"), ("Workspace", "zstack")):
            self.assertEqual(elements[name]["role"], role, name)

    #: C34, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("winxp-desktop", "winxp-running", "winxp-media-player", "winxp-outlook-express", "winxp-paint")
    #: What each example must show (C34).
    NEEDLES = {
        "winxp-desktop": EXAMPLE_NEEDLES,
        "winxp-running": ('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                          'Window("My Computer", systemImage: "my.computer")', 'MediaPlayer("Windows Media Player")',
                          "NowPlaying(", 'Window("Inbox - Outlook Express", systemImage: "outlook.express")',
                          'FolderBar("Inbox")', "TreeView {", "ListView(", "PreviewPane(", "Taskbar {", "StartButton()",
                          'TaskbarButton("My Computer", systemImage: "my.computer")',
                          'TaskbarButton("Windows Media Player", systemImage: "media.player")',
                          'TaskbarButton("Inbox - Outlook Express", systemImage: "outlook.express").selected()'),
        "winxp-media-player": ('MediaPlayer("Windows Media Player")', "PlayerTaskList {", 'PlayerTask("Now Playing").selected()',
                               'PlayerTask("Media Guide")', 'PlayerTask("Copy from CD")', 'PlayerTask("Media Library")',
                               'PlayerTask("Radio Tuner")', 'PlayerTask("Copy to CD or Device")',
                               'PlayerTask("Skin Chooser")', "WindowsLogo()", "NowPlaying(", "Playlist(", "PlaylistItem(",
                               "PlayerStatus(", "TransportBar {", 'TransportButton(systemImage: "play")',
                               'TransportButton(systemImage: "stop")', 'TransportButton(systemImage: "previous")',
                               'TransportButton(systemImage: "next")', 'TransportButton(systemImage: "speaker")',
                               'TaskbarButton("Windows Media Player", systemImage: "media.player").selected()'),
        "winxp-outlook-express": ('Window("Inbox - Outlook Express", systemImage: "outlook.express")', 'MenuBarItem("File")',
                                  'MenuBarItem("Edit")', 'MenuBarItem("View")', 'MenuBarItem("Tools")',
                                  'MenuBarItem("Message")', 'MenuBarItem("Help")', "Throbber()",
                                  'ToolBarButton("Create Mail", systemImage: "create.mail")',
                                  'ToolBarButton("Reply", systemImage: "reply")',
                                  'ToolBarButton("Reply All", systemImage: "reply.all")',
                                  'ToolBarButton("Forward", systemImage: "forward.mail")',
                                  'ToolBarButton("Print", systemImage: "printer")',
                                  'ToolBarButton("Delete", systemImage: "delete.item")',
                                  'ToolBarButton("Send/Recv", systemImage: "send.receive")',
                                  'ToolBarButton("Addresses", systemImage: "addresses")',
                                  'ToolBarButton("Find", systemImage: "search")', 'FolderBar("Inbox")',
                                  'PaneHeader("Folders")', 'TreeViewItem("Local Folders", systemImage: "local.folders"',
                                  'TreeViewItem("**Inbox (2)**", systemImage: "inbox")', 'TreeViewItem("Outbox", systemImage: "outbox")',
                                  'TreeViewItem("Sent Items", systemImage: "sent.items")',
                                  'TreeViewItem("Deleted Items", systemImage: "deleted.items")',
                                  'TreeViewItem("Drafts", systemImage: "drafts")', 'PaneHeader("Contacts")', "ListView(",
                                  "PreviewPane(", "StatusBar {",
                                  'TaskbarButton("Inbox - Outlook Express", systemImage: "outlook.express").selected()'),
        "winxp-paint": ('Window("untitled - Paint", systemImage: "paint")', 'MenuBarItem("File")', 'MenuBarItem("Edit")',
                        'MenuBarItem("View")', 'MenuBarItem("Image")', 'MenuBarItem("Colors")', 'MenuBarItem("Help")',
                        "PaintToolBox {", 'PaintTool(systemImage: "freeSelect")', 'PaintTool(systemImage: "roundRect")',
                        'PaintTool(systemImage: "brush").selected()', "Workspace {", "Canvas {", "ColorBox(",
                        'StatusBarPanel("For Help, click Help Topics on the Help Menu.")',
                        'TaskbarButton("untitled - Paint", systemImage: "paint").selected()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"winxp-running": ("My Computer", "Windows Media Player", "Outlook Express"),
                    "winxp-media-player": ("Windows Media Player",), "winxp-outlook-express": ("Outlook Express",),
                    "winxp-paint": ("Paint",)}
    #: The active window of each example (none while the Start menu is open, which takes the focus).
    ACTIVE = {"winxp-desktop": [], "winxp-running": ["Inbox - Outlook Express"],
              "winxp-media-player": ["Windows Media Player"], "winxp-outlook-express": ["Inbox - Outlook Express"],
              "winxp-paint": ["untitled - Paint"]}

    def test_system_examples(self):  # C34, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "winxp" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["winxp"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows XP: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="winxp", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C34: colours come from the pack's tokens (Paint's picture excepted)
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                if pid != "winxp-paint":
                    self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background"}, tokens)

    def test_one_active_window(self):  # C34: only the front window is active, its taskbar button pressed
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                res = render(src, RenderOptions(pack="winxp", device="desktop", chrome="none"))
                tops = re.findall(r'^    (?:Window|MediaPlayer)\("([^"]+)"', src, re.M)
                inactive = len(re.findall(r"^    \.variant\(\.inactive\)", src, re.M))
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - inactive, len(self.ACTIVE[pid]))
                buttons = re.findall(r'TaskbarButton\("([^"]+)"', src)
                self.assertEqual(buttons, tops)
                pressed = re.findall(r'TaskbarButton\("([^"]+)"[^\n]*\.selected\(\)', src)
                self.assertEqual(pressed, self.ACTIVE[pid])
                self.assertEqual(res.html.count('data-el="TaskbarButton"'), len(tops))

    def test_start_menu(self):  # C34: the two-column Start menu with All Programs open, the flag in both places
        res = render((SHARED / "patterns" / "winxp-desktop.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="winxp", device="desktop", chrome="none"))
        menu = re.search(r'data-el="StartMenu".*', res.html, re.S).group(0)
        self.assertIn('data-el="StartMenuPrograms"', menu)
        self.assertIn('data-el="StartMenuPlaces"', menu)
        cascade = re.search(r'data-el="CascadeMenu".*', res.html, re.S).group(0)
        self.assertGreaterEqual(cascade.count('data-icon="winxp:windowsLogo"'), 2)
        start = re.search(r'data-el="StartButton".{0,300}', res.html, re.S).group(0)
        self.assertIn('data-icon="winxp:windowsLogo"', start)

    def test_no_shared_example_is_left_out(self):  # C35: every shared example is drawn in XP's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("winxp", entry.get("omit", []))
                    self.assertNotIn("winxp", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "winxp.md").read_text(encoding="utf-8")
        for pid in ("winxp-desktop", "winxp-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral", page)


if __name__ == "__main__":
    unittest.main()
