"""The retro pack aqua, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class AquaPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C32, C33) and TC-3 (C11) for Mac OS X Aqua, which has no requirement of its own: Mac OS X
    10.2 Jaguar on the 1024 x 768 screen in millions of colours, compared with toastytech's Mac OS X 10.1 screenshots
    (SRC-18#refs)."""

    PACK = "aqua"
    SAMPLED = ("AppleMenu", "SourceList", "SourceItem", "BookmarksBar", "Bookmark")
    EXAMPLE_NEEDLES = ("Desktop {", "MenuBar {", "AppleMenu(open: true) {", 'MenuItem("About This Mac")',
                       'MenuItem("Get Mac OS X Software…")', 'MenuItem("System Preferences…")', 'MenuItem("Dock")',
                       'MenuItem("Location")', 'MenuItem("Recent Items")', 'MenuItem("Force Quit…"', 'MenuItem("Sleep")',
                       'MenuItem("Restart…")', 'MenuItem("Shut Down…")', 'MenuItem("Log Out…"', 'AppMenu("Finder")',
                       'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("View")', 'MenuTitle("Go")',
                       'MenuTitle("Window")', 'MenuTitle("Help")', 'Window("Macintosh HD", systemImage: "hardDisk")',
                       "Toolbar {", 'ToolbarButton("Back", icon: "goBack")', 'ToolbarButton("Computer", icon: "computer")',
                       'ToolbarButton("Home", icon: "home")', 'ToolbarButton("Favorites", icon: "favorites")',
                       'ToolbarButton("Applications", icon: "applications")', "InfoBar(",
                       'FolderIcon("Applications", icon: "applications")', 'FolderIcon("Documents")', 'FolderIcon("Library")',
                       'FolderIcon("System")', 'FolderIcon("Users")', 'DiskIcon("Macintosh HD")', "Dock {",
                       'DockItem("Finder", icon: "finder")', 'DockItem("Mail", icon: "mail")',
                       'DockItem("iTunes", icon: "itunes")', 'DockItem("Safari", icon: "safari")',
                       'DockItem("System Preferences", icon: "systemPreferences")', "DockSeparator()",
                       'DockItem("Trash", icon: "trash")')
    #: C33: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "document"), ("folder", "folder"), ("trash", "trash"),
                    ("archivebox", "hardDisk"), ("opticaldisc", "cdrom"), ("app", "application"), ("house", "home"),
                    ("desktopcomputer", "computer"), ("heart", "favorites"), ("globe", "network"),
                    ("gear", "systemPreferences"), ("envelope", "mail"), ("photo", "picture"), ("film", "movie"),
                    ("music.note", "music"), ("play", "play"), ("pause", "pause"), ("backward", "previous"),
                    ("forward", "next"), ("speaker", "sound"), ("clock", "clock"), ("calendar", "ical"),
                    ("number", "calculator"), ("printer", "printer"), ("checkmark", "check"),
                    ("questionmark.circle", "help"), ("apple.logo", "appleLogo"), ("lock", "lock"),
                    ("person", "person"), ("wifi", "airport"), ("arrow.clockwise", "reload"),
                    ("arrowshape.turn.up.left", "reply"), ("square.and.pencil", "compose"), ("plus", "add"),
                    ("book", "bookmarks"), ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown"),
                    ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"))
    NOTICE = ("Apple, the Apple logo, Mac OS X, Aqua, Finder, iTunes, Safari, iChat, iPhoto, iCal, QuickTime and Sherlock "
              "are trademarks of Apple Inc.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("aqua")
        cls.css = (SHARED / "packs" / "aqua" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C32: the 1024 x 768 screen of toastytech's Mac OS X screenshots
        self.assertEqual(self.pack["sizes"]["screen"], [1024, 768])
        self.assertEqual(self.pack["chrome"]["screen"], "none")
        self.assertEqual(self.pack["version"], "Mac OS X 10.2")

    def test_period(self):  # C33, R-PACK-031.C1, ADR-25: millions of colours
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # C5: Jaguar had no search field control, so the magnifier is no period icon
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_glyphs(self):  # C33, R-PACK-031.C8: the Finder's, the Dock's and the applications' icons
        for name in ("appleLogo", "finder", "hardDisk", "cdrom", "folder", "document", "application", "trash", "home",
                     "computer", "favorites", "applications", "network", "systemPreferences", "mail", "itunes",
                     "safari", "ichat", "addressBook", "ical", "iphoto", "quickTime", "textEdit", "sherlock",
                     "terminal", "clock", "calculator", "printer", "check", "help", "picture", "movie", "sound",
                     "music", "lock", "person", "airport", "battery", "play", "pause", "previous", "next", "goBack",
                     "goForward", "reload", "addBookmark", "bookmarks", "getMail", "compose", "reply", "replyAll",
                     "forwardMail", "junk", "library", "radio", "musicStore", "playlist", "smartPlaylist", "burn",
                     "shuffle", "repeat", "eject", "add", "arrowUp", "arrowDown", "arrowLeft", "arrowRight"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("Finder", "finder"), ("Home", "home"), ("Computer", "computer"),
                             ("Applications", "applications"), ("Favorites", "favorites"), ("Mail", "mail"),
                             ("Trash", "trash"), ("Safari", "safari"), ("iTunes", "itunes"),
                             ("System Preferences", "systemPreferences"), ("QuickTime", "quickTime")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons (none falls through to the shared set)
        for alias, target in self.pack["icons"].items():
            self.assertIn(target, self.pack["glyphs"], alias)
        res = render('Label("Macintosh HD", systemImage: "archivebox")', RenderOptions(pack="aqua", device="fit"))
        self.assertIn('data-icon="aqua:hardDisk"', res.html)
        res = render('DockItem("Finder", icon: "finder")', RenderOptions(pack="aqua", device="fit"))
        self.assertIn('data-icon="aqua:finder"', res.html)

    def test_light_tokens(self):  # C32: the Jaguar desktop and the blue gel Apple, read from the screenshots
        expected = {"desktop-a": "#4973ad", "desktop-b": "#2e599e", "desktop-c": "#234791",
                    "logo-top": "#9bc7f4", "logo-mid": "#357ccc", "logo-bot": "#68acf3", "logo-rim": "#173484"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C33: Graphite defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        self.assertNotEqual(dark["logo-mid"].lower(), light["logo-mid"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C32, R-PACK-008.C11, ADR-16.D1: the blue gel Apple logo on the Apple menu
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        for name in ("AppleMenu", "SystemMenu"):
            menu = self.pack["elements"][name]
            self.assertEqual(menu["defaults"]["icon"], "appleLogo", name)
            self.assertNotIn("neutral", menu["doc"])
            res = render(f"{name}()", RenderOptions(pack="aqua", device="fit"))
            self.assertIn('data-icon="aqua:appleLogo"', res.html)
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="aqua", device="fit"))
        self.assertIn('data-icon="aqua:appleLogo"', res.html)
        self.assertIn('--mkd-apple-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-apple-logo)", self.css)
        for token in ("logo-top", "logo-mid", "logo-bot"):
            self.assertIn(f"var(--mkd-{token})", self.css)
        self.assertNotIn("neutral", self.css)
        self.assertNotIn("gel orb", self.css)

    def test_new_elements(self):  # C32: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("AppleMenu", "menu"), ("SourceList", "list"), ("SourceItem", "listitem"),
                           ("BookmarksBar", "toolbar"), ("Bookmark", "button")):
            self.assertEqual(elements[name]["role"], role, name)

    #: C32, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("aqua-desktop", "aqua-running", "aqua-itunes", "aqua-safari")
    #: What each example must show (C32).
    NEEDLES = {
        "aqua-desktop": EXAMPLE_NEEDLES,
        "aqua-running": ("AppleMenu()", 'AppMenu("Mail")', 'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("View")',
                         'MenuTitle("Mailbox")', 'MenuTitle("Message")', 'MenuTitle("Format")', 'MenuTitle("Window")',
                         'MenuTitle("Help")', 'MetalWindow("iTunes")', "StatusDisplay(", 'Window("In',
                         'ToolbarButton("Get Mail", icon: "getMail")', 'ToolbarButton("Reply", icon: "reply")',
                         'Drawer("Mailboxes")', "TableView(", 'DiskIcon("Macintosh HD")', "Dock {",
                         'DockItem("Mail", icon: "mail").running()', 'DockItem("Safari", icon: "safari").running()',
                         'DockItem("iTunes", icon: "itunes").running()', 'DockItem("Trash", icon: "trash")'),
        "aqua-itunes": ("AppleMenu()", 'AppMenu("iTunes")', 'MenuTitle("File")', 'MenuTitle("Edit")',
                        'MenuTitle("Controls")', 'MenuTitle("Visualizer")', 'MenuTitle("Advanced")', 'MenuTitle("Window")',
                        'MenuTitle("Help")', 'MetalWindow("iTunes")', 'RoundButton(icon: "previous")',
                        'RoundButton(icon: "pause")', 'RoundButton(icon: "next")', "StatusDisplay(", "SourceList {",
                        'SourceItem("Library", icon: "library")', 'SourceItem("Radio", icon: "radio")',
                        'SourceItem("Music Store", icon: "musicStore")', 'icon: "smartPlaylist"', 'icon: "playlist"',
                        "TableView(", 'DiskIcon("Macintosh HD")', "Dock {", 'DockItem("iTunes", icon: "itunes").running()'),
        "aqua-safari": ("AppleMenu()", 'AppMenu("Safari")', 'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("View")',
                        'MenuTitle("History")', 'MenuTitle("Bookmarks")', 'MenuTitle("Window")', 'MenuTitle("Help")',
                        "MetalWindow(", 'icon: "goBack"', 'icon: "goForward"', 'icon: "reload"', 'icon: "addBookmark"',
                        "TextField(", "BookmarksBar {", "Bookmark(", 'Window("Untitled", systemImage: "textEdit")',
                        'DiskIcon("Macintosh HD")', "Dock {", 'DockItem("Safari", icon: "safari").running()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"aqua-running": ("Mail", "Safari", "iTunes"), "aqua-itunes": ("iTunes",), "aqua-safari": ("Safari",)}
    #: The frontmost application of each example, whose name the application menu shows in bold.
    FRONT = {"aqua-desktop": "Finder", "aqua-running": "Mail", "aqua-itunes": "iTunes", "aqua-safari": "Safari"}

    def test_system_examples(self):  # C32, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "aqua" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["aqua"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("Mac OS X: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="aqua", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C32: colours come from the pack's tokens, never from the pattern
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "secondary", "background"}, tokens)

    def test_one_active_window(self):  # C32: only the front window is active
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^  (?:Window|MetalWindow)\(", src, re.M)
                inactive = re.findall(r"^  \.inactive\(\)", src, re.M)
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - len(inactive), 1)

    def test_menu_bar(self):  # C32: the Apple menu first, the frontmost application's bold menu next
        for pid in self.EXAMPLES:
            res = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                         RenderOptions(pack="aqua", device="screen", chrome="none"))
            with self.subTest(pattern=pid):
                bar = re.search(r'data-el="MenuBar".*', res.html, re.S).group(0)
                self.assertLess(bar.index('data-el="AppleMenu"'), bar.index('data-el="AppMenu"'))
                self.assertLess(bar.index('data-el="AppMenu"'), bar.index('data-el="MenuTitle"'))
                self.assertIn(self.FRONT[pid], re.search(r'data-el="AppMenu".*', bar, re.S).group(0)[:2000])
                self.assertEqual(res.html.count('data-el="AppleMenu"'), 1)
                self.assertEqual(res.html.count('data-el="AppMenu"'), 1)
                self.assertIn('data-icon="aqua:appleLogo"', res.html)

    def test_no_shared_example_is_left_out(self):  # C33: every shared example is drawn in Aqua's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("aqua", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("aqua"), (None, f"{entry['id']}-compact.mockitdown"))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "aqua.md").read_text(encoding="utf-8")
        for pid in ("aqua-desktop", "aqua-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral", page)
        self.assertNotIn("bead", page)


if __name__ == "__main__":
    unittest.main()
