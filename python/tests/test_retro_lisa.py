"""The retro pack lisa, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class LisaPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C16, C17) for the Apple Lisa and its Office System 1.0 (1983), which has no
    requirement of its own."""

    PACK = "lisa"
    EXAMPLE_NEEDLES = ('Menu("File/Print")', 'Menu("Edit")', 'Menu("View", open: true)',
                       'MenuItem("Pictorial", checked: true)', 'Menu("Disk")', "Desktop", 'FolderWindow("Profile"',
                       "blocks free", 'DesktopIcon("Profile", kind: .profile).state(.open)',
                       'DesktopIcon("Wastebasket", kind: .trash)', 'DesktopIcon("Clipboard", kind: .clipboard)',
                       'DesktopIcon("Preferences", kind: .preferences)', "kind: .floppy",
                       'DesktopIcon("Clock", kind: .clock)', 'DesktopIcon("Calculator", kind: .calculator)',
                       'StationeryPad("LisaWrite Paper")', 'StationeryPad("LisaCalc Paper")',
                       'StationeryPad("LisaDraw Paper")')
    #: C17: the 1-bit screen, black and white in both appearances (dark inverts it).
    PALETTE = {"#000000", "#ffffff"}
    NOTICE = ("Apple, the Apple logo, Lisa, LisaWrite, LisaCalc, LisaDraw, LisaGraph, LisaList, LisaProject and "
              "ProFile are trademarks of Apple Inc.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("lisa")

    def test_screen_size(self):  # C16: the Lisa's 720 x 364 screen
        self.assertEqual(self.pack["sizes"]["desktop"], [720, 364])

    def test_period(self):  # C17, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "document"), ("doc.text", "document"), ("folder", "folder"),
                          ("printer", "printer"), ("trash", "wastebasket"), ("doc.on.doc", "clipboard"),
                          ("clock", "clock"), ("gear", "preferences"), ("number", "calculator"),
                          ("checkmark", "check"), ("apple.logo", "appleLogo")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_tokens_are_black_and_white(self):  # C17: no grey the 1-bit screen could not show
        # the chart series keep their greys: the stylesheet draws charts through the dither (R-PACK-031.C4)
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for k, v in tokens.items()
                       if not k.startswith("chart-") and isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
        css = (SHARED / "packs" / "lisa" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_apple_logo_and_trademarks(self):  # C16, R-PACK-008.C11, ADR-16.D1: the Apple key the Lisa drew
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("appleLogo", self.pack["glyphs"])
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="lisa", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="lisa:appleLogo"', res.html)
        # a menu command's shortcut is drawn after the Apple key, from SVG in the pack's own stylesheet
        css = (SHARED / "packs" / "lisa" / "pack.css").read_text(encoding="utf-8")
        self.assertRegex(css, r"\.mkd-menuitem__shortcut::before \{[^}]*mask: url\(\"data:image/svg\+xml")
        self.assertIn('MenuItem("Duplicate", shortcut: "D")', self.pack["elements"]["MenuItem"]["sample"])

    def test_clock_icon_kind(self):  # C16: the Clock stands in the Profile's window
        self.assertIn("clock", self.pack["elements"]["DesktopIcon"]["variants"])

    def test_retro_group_place(self):  # R-PACK-008.C9: after xerox-star, before visi-on
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("lisa") - 1], "xerox-star")
        self.assertEqual(retro[retro.index("lisa") + 1], "visi-on")

    #: C16, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("lisa-desktop", "lisa-running", "lisa-draw")
    #: The icons along the bottom of every example's desktop (C16).
    DESK = ('DesktopIcon("Wastebasket", kind: .trash)', 'DesktopIcon("Preferences", kind: .preferences)',
            'DesktopIcon("Clipboard", kind: .clipboard)', 'DesktopIcon("Profile", kind: .profile)', "kind: .floppy")
    #: What each example must show (C16).
    NEEDLES = {
        "lisa-desktop": EXAMPLE_NEEDLES,
        "lisa-running": DESK + ('Menu("File/Print")', 'Menu("Edit")', 'Menu("Search")', 'Menu("Type Style")',
                                'Menu("Format")', 'Menu("Page Layout")', 'DocumentWindow("Sales Memo")',
                                'DocumentWindow("Sales Forecast")', ".state(.inactive)", "Worksheet(",
                                'Image(systemName: "apple.logo")', 'Text("G Cells:', 'Text("M Formula:',
                                'DesktopIcon("Sales Memo", kind: .document).state(.open)',
                                'DesktopIcon("Sales Forecast", kind: .document).state(.open)'),
        "lisa-draw": DESK + ('Menu("Arrangement")', 'Menu("Lines")', 'Menu("Shades")', 'Menu("Edit", open: true)',
                             'MenuItem("Duplicate", shortcut: "D")', 'DocumentWindow("Office Plan")', "DrawPalette",
                             "Tool(.select).selected()", "Tool(.text)", "Tool(.line)", "Tool(.rect)",
                             "Tool(.roundRect)", "Tool(.oval)", "Tool(.arc)", "Tool(.freehand)", "Tool(.polygon)",
                             "DrawCanvas(grid: .dots)", 'DesktopIcon("Office Plan", kind: .document).state(.open)'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"lisa-running": ("LisaWrite", "LisaCalc"), "lisa-draw": ("LisaDraw",)}

    def test_system_examples(self):  # C16, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "lisa" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["lisa"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Lisa Office System: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="lisa", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_black_and_white(self):  # C16, C17
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "primary", "background"})

    def test_no_apple_menu(self):  # C16: the Lisa's menu bar had no Apple menu, unlike the Macintosh's
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            self.assertNotIn("AppleMenu", src, pid)

    def test_apple_logo_in_lisacalc(self):  # C16: LisaCalc's status panel shows the Apple key before G and M
        res = render((SHARED / "patterns" / "lisa-running.mockitdown").read_text(encoding="utf-8"),
                     RenderOptions(pack="lisa", device="desktop", chrome="none"))
        self.assertEqual(res.html.count('data-icon="lisa:appleLogo"'), 2)

    def test_no_shared_example_is_left_out(self):  # C17: every shared example is drawn in the Lisa's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("lisa", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("lisa"), (None, f"{entry['id']}-compact.mockitdown"))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "lisa.md").read_text(encoding="utf-8")
        for pid in ("lisa-desktop", "lisa-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
