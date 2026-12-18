"""The retro pack vista, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


def _stylesheet():
    """The pack's stylesheet with the partial it shares with winxp (R-PACK-018.C9)."""
    return "\n".join((SHARED / "packs" / path).read_text(encoding="utf-8")
                     for path in ("vista/pack.css", "_partials/win-button.css"))


class VistaPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C36, C37) and TC-3 (C11) for Windows Vista, which has no requirement of its own: Aero
    on the 1024 x 768 screen of toastytech's Windows Vista screenshots in 32-bit colour (SRC-18#refs)."""

    PACK = "vista"
    SAMPLED = ("WindowsLogo", "GroupHeader", "DriveTile", "Thumbnail", "SlideShowGadget", "FeedGadget", "RefreshButton",
               "MediaPlayer", "PlayerTabs", "PlayerTab", "TransportBar", "TransportButton", "SeekBar", "Playlist",
               "PlaylistItem", "ToolBar", "ToolBarButton", "PreviewPane")
    EXAMPLE_NEEDLES = ("Desktop {", 'DesktopIcon("Recycle Bin", systemImage: "recycle.bin")',
                       'Window("Computer", systemImage: "computer")', "NavigationBar {", "BackButton()",
                       "ForwardButton()", 'BreadcrumbBar(["Computer"])', "RefreshButton()", "SearchBox()",
                       "CommandBar {", 'CommandButton("Organize", systemImage: "organize", dropdown: true)',
                       'CommandButton("Views", systemImage: "views", dropdown: true)',
                       'CommandButton("System properties", systemImage: "system.properties")',
                       'NavigationPane("Favorite Links")', 'FavoriteLink("Documents", systemImage: "documents")',
                       'FavoriteLink("Pictures", systemImage: "pictures")', 'FavoriteLink("Music", systemImage: "music")',
                       'GroupHeader("Hard Disk Drives (1)")', 'GroupHeader("Devices with Removable Storage (1)")',
                       'DriveTile("Local Disk (C:)", subtitle: "', 'DriveTile("DVD Drive (D:)"', "DetailsPane(",
                       "GadgetSidebar {", "ClockGadget(", "SlideShowGadget {", 'FeedGadget("View headlines")',
                       "StartMenu(", "StartMenuPrograms {",
                       'StartMenuItem("Internet", subtitle: "Internet Explorer", systemImage: "internet")',
                       'StartMenuItem("E-mail", subtitle: "Windows Mail", systemImage: "email")',
                       'StartMenuItem("Welcome Center", systemImage: "welcome.center")',
                       'StartMenuItem("Windows Media Player", systemImage: "media.player")',
                       'StartMenuItem("Windows Photo Gallery", systemImage: "photo.gallery")',
                       'StartMenuItem("Paint", systemImage: "paint")', "AllProgramsButton()", "StartSearch()",
                       "StartMenuPlaces {", 'StartMenuItem("Documents")', 'StartMenuItem("Pictures")',
                       'StartMenuItem("Music")', 'StartMenuItem("Games")', 'StartMenuItem("Search")',
                       'StartMenuItem("Recent Items", submenu: true)', 'StartMenuItem("Computer")',
                       'StartMenuItem("Network")', 'StartMenuItem("Connect To")', 'StartMenuItem("Control Panel")',
                       'StartMenuItem("Default Programs")', 'StartMenuItem("Help and Support")', "PowerButton()",
                       "LockButton()", "PowerMenuButton()", "Taskbar {", "StartOrb().selected()", "QuickLaunch {",
                       'TaskbarButton("Computer", systemImage: "computer")', "NotificationArea {", 'Clock("')
    #: C37: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "textDocument"), ("folder", "folder"), ("folder.fill", "folder"),
                    ("trash", "recycleBin"), ("trash.fill", "recycleBin"), ("printer", "printer"), ("gear", "controlPanel"),
                    ("envelope", "email"), ("tray", "inbox"), ("photo", "picture"), ("questionmark.circle", "help"),
                    ("globe", "internet"), ("desktopcomputer", "computer"), ("app", "application"),
                    ("music.note", "musicFile"), ("film", "video"), ("play", "play"), ("pause", "pause"),
                    ("stop", "stop"), ("backward", "previous"), ("forward", "next"), ("shuffle", "shuffle"),
                    ("repeat", "repeat"), ("speaker", "speaker"), ("checkmark", "check"), ("person", "person"),
                    ("person.2", "contacts"), ("clock", "clock"), ("calendar", "windowsCalendar"), ("lock", "padlock"),
                    ("power", "powerOff"), ("star", "star"), ("star.fill", "star"), ("shield", "security"),
                    ("number", "calculator"), ("terminal", "commandPrompt"), ("pencil", "pencil"),
                    ("arrowshape.turn.up.left", "reply"), ("square.and.pencil", "createMail"),
                    ("arrow.clockwise", "refresh"), ("arrow.left", "goBack"), ("arrow.right", "goForward"),
                    ("arrow.up", "arrowUp"), ("arrow.down", "arrowDown"), ("chevron.up", "arrowUp"),
                    ("chevron.down", "arrowDown"), ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"),
                    ("xmark", "wmDelete"), ("wifi", "networkTray"))
    NOTICE = ("Microsoft, Windows, the Windows logo, Windows Vista, Aero, Windows Media, Internet Explorer and Windows "
              "Mail are trademarks of the Microsoft group of companies.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("vista")
        cls.css = _stylesheet()

    def test_screen_size(self):  # C36: the 1024 x 768 screen of toastytech's Windows Vista screenshots
        self.assertEqual(self.pack["sizes"]["desktop"], [1024, 768])
        self.assertEqual(self.pack["device"], "desktop")

    def test_period(self):  # C37, R-PACK-031.C1, ADR-25: 32-bit colour
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # R-PACK-031.C5: a shared search field is a plain edit control; Vista's own search boxes draw the magnifier
        self.assertNotIn("magnifyingglass", period["icons"])
        self.assertIn('[data-el="SearchBox"]', self.css)

    def test_glyphs(self):  # C37, R-PACK-031.C8: the shell's, Explorer's and the applications' icons
        for name in ("windowsLogo", "computer", "documents", "pictures", "music", "games", "network", "recycleBin",
                     "controlPanel", "defaultPrograms", "help", "internet", "email", "windowsMail", "mediaPlayer",
                     "galleryApp", "welcomeCenter", "mediaCenter", "paint", "calculator", "notepad", "commandPrompt",
                     "userPicture", "folder", "document", "textDocument", "picture", "musicFile", "video",
                     "application", "drive", "dvdDrive", "organize", "views", "systemProperties", "mapDrive",
                     "refresh", "goBack", "goForward", "powerOff", "padlock", "feed", "clock", "speaker", "security",
                     "networkTray", "check", "person", "contacts", "star", "pencil", "inbox", "outbox", "sentItems",
                     "deletedItems", "drafts", "junkMail", "localFolders", "communities", "createMail", "reply",
                     "replyAll", "wmForward", "sendReceive", "windowsCalendar", "wmDelete", "play", "pause", "stop",
                     "previous", "next", "shuffle", "repeat", "mute", "playlist", "library", "rip", "burn", "sync",
                     "fix", "info", "printer", "makeMovie", "open", "slideShow", "zoomGlass", "actualSize",
                     "rotateLeft", "rotateRight", "tag", "dateTaken", "rating", "showDesktop", "switchWindows",
                     "arrowUp", "arrowDown", "arrowLeft", "arrowRight"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("start", "windowsLogo"), ("computer", "computer"), ("documents", "documents"),
                             ("pictures", "pictures"), ("music", "music"), ("recycle.bin", "recycleBin"),
                             ("internet", "internet"), ("email", "email"), ("windows.mail", "windowsMail"),
                             ("media.player", "mediaPlayer"), ("photo.gallery", "galleryApp"),
                             ("welcome.center", "welcomeCenter"), ("paint", "paint"), ("user.picture", "userPicture"),
                             ("drive", "drive"), ("dvd.drive", "dvdDrive"), ("organize", "organize"), ("views", "views"),
                             ("system.properties", "systemProperties"), ("back", "goBack"), ("refresh", "refresh"),
                             ("feed", "feed"), ("volume", "speaker"), ("security", "security"),
                             ("local.folders", "localFolders"), ("junk.mail", "junkMail"), ("reply.all", "replyAll"),
                             ("forward.mail", "wmForward"), ("send.receive", "sendReceive"), ("delete.item", "wmDelete"),
                             ("slide.show", "slideShow"), ("rotate.left", "rotateLeft"), ("library", "library")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons, and draws it: no period mapping takes it over
        for alias, target in self.pack["icons"].items():
            with self.subTest(alias=alias):
                self.assertIn(target, self.pack["glyphs"])
                res = render(f'Image(systemName: "{alias}")', RenderOptions(pack="vista", device="fit"))
                self.assertIn(f'data-icon="vista:{target}"', res.html)
        res = render('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")', RenderOptions(pack="vista", device="fit"))
        self.assertIn('data-icon="vista:recycleBin"', res.html)

    def test_light_tokens(self):  # C36: the Windows flag on the orb and the aurora, the flag read from the screenshots
        expected = {"logo-red": "#cd471e", "logo-green": "#80ae3b", "logo-blue": "#4aa3d5", "logo-yellow": "#fbc82b",
                    "aurora-base": "#0b3d4f", "aurora-glow": "#8ed34a"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C37: the graphite appearance defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        self.assertNotEqual(dark["aurora-base"].lower(), light["aurora-base"].lower())
        self.assertNotEqual(dark["aurora-glow"].lower(), light["aurora-glow"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C36, R-PACK-008.C11, ADR-16.D1: the Windows flag on the Start orb
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        for name in ("StartOrb", "StartButton"):
            self.assertEqual(self.pack["elements"][name]["defaults"]["systemImage"], "start", name)
            res = render(f"{name}()", RenderOptions(pack="vista", device="fit"))
            self.assertIn('data-icon="vista:windowsLogo"', res.html, name)
        for name in ("WindowsLogo", "BrandGlyph"):
            self.assertNotIn("neutral", self.pack["elements"][name]["doc"], name)
            res = render(f"{name}()", RenderOptions(pack="vista", device="fit"))
            self.assertIn('data-icon="vista:windowsLogo"', res.html, name)
        self.assertIn('--mkd-windows-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-windows-logo)", self.css)
        for token in ("logo-red", "logo-green", "logo-blue", "logo-yellow"):
            self.assertIn(f"var(--mkd-{token})", self.css)
        self.assertNotIn("neutral", self.css)

    def test_new_elements(self):  # C36: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("WindowsLogo", "icon"), ("GroupHeader", "text"), ("DriveTile", "listitem"),
                           ("Thumbnail", "label"), ("SlideShowGadget", "vstack"), ("FeedGadget", "text"),
                           ("RefreshButton", "button"), ("MediaPlayer", "card"), ("PlayerTabs", "hstack"),
                           ("PlayerTab", "button"), ("TransportBar", "hstack"), ("TransportButton", "button"),
                           ("SeekBar", "slider"), ("Playlist", "list"), ("PlaylistItem", "listitem"),
                           ("ToolBar", "toolbar"), ("ToolBarButton", "button"), ("PreviewPane", "vstack")):
            self.assertEqual(elements[name]["role"], role, name)
        self.assertEqual(elements["Thumbnail"]["variants"], ["sea", "hills", "autumn", "flower", "desert", "winter"])

    #: C36, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("vista-desktop", "vista-running", "vista-media-player", "vista-photo-gallery", "vista-mail")
    #: What each example must show (C36).
    NEEDLES = {
        "vista-desktop": EXAMPLE_NEEDLES,
        "vista-running": ('DesktopIcon("Recycle Bin", systemImage: "recycle.bin")', "GadgetSidebar {",
                          'Window("Pictures", systemImage: "pictures")', 'BreadcrumbBar(["Nathan", "Pictures"])',
                          "Thumbnail(", 'MediaPlayer("Windows Media Player")', "PlayerTabs {", "TransportBar {",
                          'Window("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery")',
                          "Taskbar {", "StartOrb()", 'TaskbarButton("Pictures", systemImage: "pictures")',
                          'TaskbarButton("Windows Media Player", systemImage: "media.player")',
                          'TaskbarButton("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery")'
                          ".selected()"),
        "vista-media-player": ('MediaPlayer("Windows Media Player")', "PlayerTabs {", 'PlayerTab("Now Playing")',
                               'PlayerTab("Library").selected()', 'PlayerTab("Rip")', 'PlayerTab("Burn")',
                               'PlayerTab("Sync")', 'PlayerTab("Media Guide")',
                               'BreadcrumbBar(["Music", "Library", "Songs"])', "SearchBox(",
                               'TreeViewItem("Playlists", systemImage: "playlist"',
                               'TreeViewItem("Library", systemImage: "library"', 'TreeViewItem("Recently Added"',
                               'TreeViewItem("Artist"', 'TreeViewItem("Album"', 'TreeViewItem("Songs"',
                               'TreeViewItem("Genre"', "Thumbnail(", "ListView(", 'Playlist("Unsaved List")',
                               "PlaylistItem(", "TransportBar {", "SeekBar(", 'TransportButton(systemImage: "shuffle")',
                               'TransportButton(systemImage: "repeat")', 'TransportButton(systemImage: "stop")',
                               'TransportButton(systemImage: "previous")',
                               'TransportButton(systemImage: "pause").variant(.large)',
                               'TransportButton(systemImage: "next")', 'TransportButton(systemImage: "mute")',
                               'TaskbarButton("Windows Media Player", systemImage: "media.player").selected()'),
        "vista-photo-gallery": ('Window("All Pictures and Videos - Windows Photo Gallery", systemImage: "photo.gallery")',
                                "NavigationBar {", "SearchBox(", "CommandBar {", 'CommandButton("File", dropdown: true)',
                                'CommandButton("Fix", systemImage: "fix")', 'CommandButton("Info", systemImage: "info")',
                                'CommandButton("Print", systemImage: "printer", dropdown: true)',
                                'CommandButton("E-mail", systemImage: "email")',
                                'CommandButton("Burn", systemImage: "burn", dropdown: true)',
                                'CommandButton("Make a Movie", systemImage: "make.movie")',
                                'CommandButton("Open", systemImage: "open", dropdown: true)', "TreeView {",
                                'TreeViewItem("All Pictures and Videos", systemImage: "photo.gallery"',
                                'TreeViewItem("Recently Imported"', 'TreeViewItem("Tags", systemImage: "tag"',
                                'TreeViewItem("Date Taken", systemImage: "date.taken"',
                                'TreeViewItem("Ratings", systemImage: "rating"', 'TreeViewItem("Folders", systemImage: "folder"',
                                "GroupHeader(", "IconView {", "Thumbnail(", "TransportBar {",
                                'TransportButton(systemImage: "zoom")', 'TransportButton(systemImage: "actual.size")',
                                'TransportButton(systemImage: "previous")',
                                'TransportButton(systemImage: "slide.show").variant(.large)',
                                'TransportButton(systemImage: "next")', 'TransportButton(systemImage: "rotate.left")',
                                'TransportButton(systemImage: "rotate.right")', 'TransportButton(systemImage: "delete.item")',
                                'TaskbarButton("All Pictures and Videos - Windows Photo Gallery", systemImage: '
                                '"photo.gallery").selected()'),
        "vista-mail": ('Window("Inbox - Windows Mail", systemImage: "windows.mail")', 'MenuBarItem("File")',
                       'MenuBarItem("Edit")', 'MenuBarItem("View")', 'MenuBarItem("Tools")', 'MenuBarItem("Message")',
                       'MenuBarItem("Help")', "ToolBar {",
                       'ToolBarButton("Create Mail", systemImage: "create.mail", dropdown: true)',
                       'ToolBarButton("Reply", systemImage: "reply")', 'ToolBarButton("Reply All", systemImage: "reply.all")',
                       'ToolBarButton("Forward", systemImage: "forward.mail")',
                       'ToolBarButton("Send/Receive", systemImage: "send.receive", dropdown: true)',
                       'ToolBarButton("Contacts", systemImage: "contacts")',
                       'ToolBarButton("Windows Calendar", systemImage: "calendar")', "SearchBox(",
                       'TreeViewItem("Local Folders", systemImage: "local.folders"',
                       'TreeViewItem("**Inbox (2)**", systemImage: "inbox")', 'TreeViewItem("Outbox", systemImage: "outbox")',
                       'TreeViewItem("Sent Items", systemImage: "sent.items")',
                       'TreeViewItem("Deleted Items", systemImage: "deleted.items")',
                       'TreeViewItem("Drafts", systemImage: "drafts")', 'TreeViewItem("Junk E-mail", systemImage: "junk.mail")',
                       'TreeViewItem("Microsoft Communities", systemImage: "communities")', "ListView(", "PreviewPane(",
                       "StatusBar {", 'TaskbarButton("Inbox - Windows Mail", systemImage: "windows.mail").selected()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"vista-running": ("Windows Explorer", "Windows Media Player", "Windows Photo Gallery"),
                    "vista-media-player": ("Windows Media Player 11",), "vista-photo-gallery": ("Windows Photo Gallery",),
                    "vista-mail": ("Windows Mail",)}
    #: The active window of each example (none while the Start menu is open, which takes the focus).
    ACTIVE = {"vista-desktop": [], "vista-running": ["All Pictures and Videos - Windows Photo Gallery"],
              "vista-media-player": ["Windows Media Player"],
              "vista-photo-gallery": ["All Pictures and Videos - Windows Photo Gallery"],
              "vista-mail": ["Inbox - Windows Mail"]}

    def test_system_examples(self):  # C36, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "vista" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["vista"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Windows Vista: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="vista", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C36: colours come from the pack's tokens
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background"}, tokens)

    def test_one_active_window(self):  # C36: only the front window is active, its taskbar button pressed
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                res = render(src, RenderOptions(pack="vista", device="desktop", chrome="none"))
                tops = re.findall(r'^    (?:Window|MediaPlayer)\("([^"]+)"', src, re.M)
                inactive = len(re.findall(r"^    \.variant\(\.inactive\)", src, re.M))
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - inactive, len(self.ACTIVE[pid]))
                buttons = re.findall(r'TaskbarButton\("([^"]+)"', src)
                self.assertEqual(buttons, tops)
                pressed = re.findall(r'TaskbarButton\("([^"]+)"[^\n]*\.selected\(\)', src)
                self.assertEqual(pressed, self.ACTIVE[pid])
                self.assertEqual(res.html.count('data-el="TaskbarButton"'), len(tops))

    def test_start_menu(self):  # C36: the two-pane Start menu, the places without icons, the flag on the orb
        res = render((SHARED / "patterns" / "vista-desktop.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="vista", device="desktop", chrome="none"))
        menu = re.search(r'data-el="StartMenu".*', res.html, re.S).group(0)
        self.assertIn('data-el="StartMenuPrograms"', menu)
        self.assertIn('data-el="StartMenuPlaces"', menu)
        self.assertIn('data-icon="vista:userPicture"', menu)
        orb = re.search(r'data-el="StartOrb".{0,300}', res.html, re.S).group(0)
        self.assertIn('data-icon="vista:windowsLogo"', orb)

    def test_no_shared_example_is_left_out(self):  # C37: every shared example is drawn in Vista's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("vista", entry.get("omit", []))
                    self.assertNotIn("vista", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "vista.md").read_text(encoding="utf-8")
        for pid in ("vista-desktop", "vista-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral", page)


if __name__ == "__main__":
    unittest.main()
