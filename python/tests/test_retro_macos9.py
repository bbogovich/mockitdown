"""The retro pack macos9, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class MacOS9PackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C28, C29) and TC-3 (C11) for Mac OS 9, which has no requirement of its own: Mac OS 9.2
    with the Platinum appearance on the 800 x 600 screen in millions of colours, compared with toastytech's Mac OS 9.2.2
    screenshots (SRC-18#refs)."""

    PACK = "macos9"
    SAMPLED = ("Ruler", "MetalWindow", "RoundButton", "TimeBar", "TimeSlider", "AppleMenu", "ApplicationMenu")
    EXAMPLE_NEEDLES = ("Desktop {", "MenuBar {", "AppleMenu(open: true) {", 'MenuItem("About This Computer")',
                       'MenuItem("Apple System Profiler", systemImage: "systemProfiler")',
                       'MenuItem("Calculator", systemImage: "calculator")', 'MenuItem("Chooser", systemImage: "chooser")',
                       'MenuItem("Control Panels", systemImage: "controlPanels")',
                       'MenuItem("Key Caps", systemImage: "keyCaps")',
                       'MenuItem("Network Browser", systemImage: "networkBrowser")',
                       'MenuItem("Sherlock 2", systemImage: "sherlock")', 'MenuItem("Stickies", systemImage: "stickies")',
                       'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("View")', 'MenuTitle("Window")',
                       'MenuTitle("Special")', 'MenuTitle("Help")', 'ApplicationMenu("Finder")',
                       'Finder("Macintosh HD", systemImage: "hardDisk")', "InfoBar(", 'Folder("System Folder")',
                       'Folder("Applications (Mac OS 9)")', 'Disk("Macintosh HD")', "TrashIcon()", "ControlStrip {",
                       "ControlStripModule(")
    #: C29: the core icons drawn as the pack's own, by hand.
    PERIOD_ICONS = (("doc", "document"), ("doc.text", "document"), ("folder", "folder"), ("trash", "trash"),
                    ("archivebox", "hardDisk"), ("app", "application"), ("printer", "printer"), ("checkmark", "check"),
                    ("gear", "controlPanels"), ("globe", "internet"), ("envelope", "mail"), ("photo", "picture"),
                    ("play", "qtPlay"), ("pause", "qtPause"), ("speaker", "sound"), ("clock", "clock"),
                    ("number", "calculator"), ("questionmark.circle", "help"), ("apple.logo", "appleLogo"),
                    ("doc.on.doc", "copy"), ("chevron.up", "arrowUp"), ("chevron.down", "arrowDown"),
                    ("chevron.left", "arrowLeft"), ("chevron.right", "arrowRight"))
    NOTICE = ("Apple, the Apple logo, Macintosh, Mac OS, Finder, AppleWorks, SimpleText, QuickTime and Sherlock are "
              "trademarks of Apple Inc.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("macos9")
        cls.css = (SHARED / "packs" / "macos9" / "pack.css").read_text(encoding="utf-8")

    def test_screen_size(self):  # C28: the 800 x 600 screen of toastytech's Mac OS 9.2.2 screenshots
        self.assertEqual(self.pack["sizes"]["screen"], [800, 600])
        self.assertEqual(self.pack["chrome"]["screen"], "none")

    def test_period(self):  # C29, R-PACK-031.C1, ADR-25: millions of colours
        period = self.pack["period"]
        self.assertEqual(period["palette"], "truecolor")
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "photo")
        for core, own in self.PERIOD_ICONS:
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)
        # C5: the search field keeps no magnifier, so the magnifier is no period icon
        self.assertNotIn("magnifyingglass", period["icons"])

    def test_glyphs(self):  # C29, R-PACK-031.C8: the Finder's, the applications' and the Control Strip's icons
        for name in ("appleLogo", "finder", "hardDisk", "cdrom", "folder", "document", "application", "trash",
                     "simpleText", "appleWorks", "quickTime", "sherlock", "calculator", "chooser", "controlPanels",
                     "favorites", "keyCaps", "networkBrowser", "recent", "remoteAccess", "scrapbook", "speakable",
                     "stickies", "systemProfiler", "printer", "check", "help", "clock", "mail", "picture", "movie",
                     "sound", "monitor", "appleTalk", "fileSharing", "internet", "save", "cut", "copy", "paste",
                     "qtPlay", "qtPause", "qtRewind", "qtForward", "qtStepBack", "qtStepForward",
                     "arrowUp", "arrowDown", "arrowLeft", "arrowRight"):
            self.assertIn(name, self.pack["glyphs"], name)
        for alias, glyph in (("Finder", "finder"), ("SimpleText", "simpleText"), ("AppleWorks", "appleWorks"),
                             ("QuickTime Player", "quickTime"), ("Sherlock", "sherlock"), ("Trash", "trash"),
                             ("Control Panels", "controlPanels"), ("Sound", "sound"), ("Monitor", "monitor")):
            self.assertEqual(self.pack["icons"][alias], glyph, alias)
        # every alias names one of the pack's own icons (none falls through to the shared set)
        for alias, target in self.pack["icons"].items():
            self.assertIn(target, self.pack["glyphs"], alias)
        res = render('Label("Macintosh HD", systemImage: "archivebox")', RenderOptions(pack="macos9", device="fit"))
        self.assertIn('data-icon="macos9:hardDisk"', res.html)
        res = render('ApplicationMenu("Finder")', RenderOptions(pack="macos9", device="fit"))
        self.assertIn('data-icon="macos9:finder"', res.html)

    def test_light_tokens(self):  # C28: the Mac OS 9.2 desktop and Platinum greys, read from the screenshots
        expected = {"desktop": "#31427b", "plat": "#dddddd", "plat-hi": "#ffffff", "plat-lo": "#999999",
                    "outline": "#000000", "logo-1": "#61bb46", "logo-2": "#fdb827", "logo-3": "#f5821f",
                    "logo-4": "#e03a3e", "logo-5": "#963d97", "logo-6": "#009ddc"}
        got = {k: self.pack["tokens"]["light"].get(k, "").lower() for k in expected}
        self.assertEqual(got, expected)

    def test_dark_defines_every_colour(self):  # C29: the dark platinum scheme defines its own colours
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        for key, value in light.items():
            if isinstance(value, str) and value.startswith("#"):
                self.assertIn(key, dark, key)
        self.assertNotEqual(dark["desktop"].lower(), light["desktop"].lower())
        self.assertNotIn("data-appearance", self.css)

    def test_logo_and_trademarks(self):  # C28, R-PACK-008.C11, ADR-16.D1: the six-colour Apple logo on the Apple menu
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        apple = self.pack["elements"]["AppleMenu"]
        self.assertEqual(apple["defaults"]["icon"], "appleLogo")
        self.assertNotIn("neutral", apple["doc"])
        res = render("AppleMenu()", RenderOptions(pack="macos9", device="fit"))
        self.assertIn('data-icon="macos9:appleLogo"', res.html)
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="macos9", device="fit"))
        self.assertIn('data-icon="macos9:appleLogo"', res.html)
        self.assertIn('--mkd-apple-logo: url("data:image/svg+xml', self.css)
        self.assertIn("mask: var(--mkd-apple-logo)", self.css)
        for n in range(1, 7):
            self.assertIn(f"var(--mkd-logo-{n})", self.css)
        self.assertNotIn("neutral", self.css)

    def test_new_elements(self):  # C28: the parts the mimics need
        elements = self.pack["elements"]
        for name, role in (("Ruler", "divider"), ("MetalWindow", "card"), ("RoundButton", "button"),
                           ("TimeBar", "hstack"), ("TimeSlider", "slider")):
            self.assertEqual(elements[name]["role"], role, name)
        self.assertEqual(elements["MetalWindow"]["defaults"]["variant"], "metal")
        self.assertEqual(elements["ApplicationMenu"]["defaults"]["icon"], "finder")

    #: C28, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("macos9-desktop", "macos9-running", "macos9-quicktime")
    #: What each example must show (C28).
    NEEDLES = {
        "macos9-desktop": EXAMPLE_NEEDLES,
        "macos9-running": ("AppleMenu()", 'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("Format")',
                           'MenuTitle("Font")', 'MenuTitle("Size")', 'MenuTitle("Style")', 'MenuTitle("Outline")',
                           'MenuTitle("Window")', 'ApplicationMenu("AppleWorks", icon: "appleWorks")',
                           'Window("Read Me", systemImage: "simpleText")', 'Window("Letter (WP)", systemImage: "appleWorks")',
                           "Toolbar {", "Ruler()", 'Disk("Macintosh HD")', "TrashIcon()", "ControlStrip {"),
        "macos9-quicktime": ("AppleMenu()", 'MenuTitle("File")', 'MenuTitle("Edit")', 'MenuTitle("Movie")',
                             'MenuTitle("Favorites")', 'MenuTitle("Window")', 'MenuTitle("Help")',
                             'ApplicationMenu("QuickTime Player", icon: "quickTime")', 'MetalWindow("Harbour.mov")',
                             "Canvas {", "TimeBar {", "TimeSlider(", 'RoundButton(icon: "qtPause")',
                             'RoundButton(icon: "qtRewind")', 'RoundButton(icon: "qtForward")',
                             'Finder("Movies", systemImage: "folder")', 'Disk("Macintosh HD")', "TrashIcon()",
                             "ControlStrip {"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"macos9-running": ("AppleWorks", "SimpleText"), "macos9-quicktime": ("QuickTime Player",)}
    #: The frontmost application of each example, whose name the Application menu shows.
    FRONT = {"macos9-desktop": "Finder", "macos9-running": "AppleWorks", "macos9-quicktime": "QuickTime Player"}

    def test_system_examples(self):  # C28, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "macos9" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["macos9"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("screen", "none"))
                self.assertTrue(entry["title"].startswith("Mac OS 9: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="macos9", device="screen", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_write_no_colour(self):  # C28: colours come from the pack's tokens, never from the pattern
        tokens = set(self.pack["tokens"]["light"])
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                kebab = {re.sub(r"(?<=[a-z0-9])([A-Z])", r"-\1", n).lower() for n in named}
                self.assertLessEqual(kebab - {"black", "white", "primary", "background"}, tokens)

    def test_one_active_window(self):  # C28: only the front window is active, its title bar striped
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                tops = re.findall(r"^  (?:Window|Finder|MetalWindow)\(", src, re.M)
                inactive = re.findall(r"^  \.inactive\(\)", src, re.M)
                self.assertGreaterEqual(len(tops), 1)
                self.assertEqual(len(tops) - len(inactive), 1)

    def test_menu_bar(self):  # C28: the Apple menu first, the frontmost application's menu last
        for pid in self.EXAMPLES:
            res = render((SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8"),
                         RenderOptions(pack="macos9", device="screen", chrome="none"))
            with self.subTest(pattern=pid):
                bar = re.search(r'data-el="MenuBar".*', res.html, re.S).group(0)
                self.assertLess(bar.index('data-el="AppleMenu"'), bar.index('data-el="MenuTitle"'))
                self.assertIn(self.FRONT[pid], re.search(r'data-el="ApplicationMenu".*', bar, re.S).group(0)[:2000])
                self.assertEqual(res.html.count('data-el="AppleMenu"'), 1)
                self.assertEqual(res.html.count('data-el="ApplicationMenu"'), 1)
                self.assertIn('data-icon="macos9:appleLogo"', res.html)

    def test_no_shared_example_is_left_out(self):  # C29: every shared example is drawn in Mac OS 9's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("macos9", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("macos9"), (None, f"{entry['id']}-compact.mockitdown"))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "macos9.md").read_text(encoding="utf-8")
        for pid in ("macos9-desktop", "macos9-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn("neutral", page)


if __name__ == "__main__":
    unittest.main()
