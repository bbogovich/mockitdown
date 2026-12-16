"""The retro pack mac-classic, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class MacClassicPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C18, C19) for the black-and-white Macintosh, System 1 to System 6, which has no
    requirement of its own."""

    PACK = "mac-classic"
    EXAMPLE_NEEDLES = ("AppleMenu(open: true)", 'MenuItem("About the Finder…")', 'MenuItem("Alarm Clock")',
                       'MenuItem("Calculator")', 'MenuItem("Control Panel")', 'MenuItem("Scrapbook")',
                       'Menu("File")', 'Menu("Edit")', 'Menu("View")', 'Menu("Special")', "Desktop",
                       'FinderWindow("Hard Disk"', "K available", 'FinderIcon("System Folder", kind: .system)',
                       'FinderIcon("MacWrite", kind: .application)', 'FinderIcon("MacPaint", kind: .application)',
                       'FinderIcon("HyperCard", kind: .application)', 'FinderIcon("Home", kind: .stack)',
                       'DesktopIcon("Hard Disk", kind: .disk).state(.open)', "kind: .floppy",
                       'DesktopIcon("Trash", kind: .trash)')
    #: C19: the 1-bit screen, black and white in both appearances (dark inverts it).
    PALETTE = {"#000000", "#ffffff"}
    NOTICE = "Apple, the Apple logo, Macintosh, Finder, MacPaint, MacWrite and HyperCard are trademarks of Apple Inc."

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("mac-classic")

    def test_screen_size(self):  # C18: the compact Macintosh's 512 x 342 screen
        self.assertEqual(self.pack["sizes"]["desktop"], [512, 342])

    def test_period(self):  # C19, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "document"), ("doc.text", "document"), ("folder", "folder"),
                          ("printer", "printer"), ("trash", "trash"), ("archivebox", "disk"),
                          ("clock", "clock"), ("number", "calculator"), ("checkmark", "check"),
                          ("apple.logo", "appleLogo")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_tokens_are_black_and_white(self):  # C19: no grey or colour the 1-bit screen could not show
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for k, v in tokens.items()
                       if not k.startswith("chart-") and isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
            # the dark screen keeps the 50 % dither desktop, never base's
            self.assertIn("repeating-conic-gradient", tokens["desktop"], mode)
        css = (SHARED / "packs" / "mac-classic" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_apple_logo_and_trademarks(self):  # C18, R-PACK-008.C11, ADR-16.D1: the Apple menu's real logo
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertIn("appleLogo", self.pack["glyphs"])
        res = render('Image(systemName: "apple.logo")', RenderOptions(pack="mac-classic", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertIn('data-icon="mac-classic:appleLogo"', res.html)
        # the Apple menu's title is the Apple logo, masked from SVG in the pack's own stylesheet
        css = (SHARED / "packs" / "mac-classic" / "pack.css").read_text(encoding="utf-8")
        self.assertRegex(css, r'\.mkd-menu\[data-el="AppleMenu"\] > \.mkd-menu__trigger \.mkd-button__label \{[^}]*'
                              r'mask: url\("data:image/svg\+xml')
        self.assertNotIn("neutral", self.pack["elements"]["AppleMenu"]["doc"])

    def test_retro_group_place(self):  # R-PACK-008.C9: after lisa, before gem
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("mac-classic") - 1], "visi-on")
        self.assertEqual(retro[retro.index("mac-classic") + 1], "gem")

    #: C18, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("mac-classic-desktop", "mac-classic-running", "mac-classic-paint", "mac-classic-hypercard")
    #: The disks and the Trash down the right of the Finder's desktop (C18).
    DESK = ('DesktopIcon("Hard Disk", kind: .disk)', 'DesktopIcon("Trash", kind: .trash)')
    #: What each example must show (C18).
    NEEDLES = {
        "mac-classic-desktop": EXAMPLE_NEEDLES,
        "mac-classic-running": DESK + ("AppleMenu()", 'Menu("File")', 'Menu("Edit")', 'Menu("Search")',
                                       'Menu("Format")', 'Menu("Font")', 'Menu("Style")',
                                       'DocumentWindow("Letter to Ana"', "Ruler()", 'NoGrowWindow("Harbour")',
                                       ".state(.inactive)", "PaintCanvas", "MultiFinderIcon"),
        "mac-classic-paint": ("AppleMenu()", 'Menu("File")', 'Menu("Edit")', 'Menu("Goodies")', 'Menu("Font")',
                              'Menu("FontSize")', 'Menu("Style")', 'NoGrowWindow("Harbour")', "ToolPalette",
                              "Tool(.select)", "Tool(.lasso)", "Tool(.hand)", "Tool(.text)", "Tool(.bucket)",
                              "Tool(.spray)", "Tool(.brush)", "Tool(.pencil).selected()", "Tool(.line)",
                              "Tool(.eraser)", "Tool(.rect)", "Tool(.oval)", "Tool(.freehand)", "Tool(.polygon)",
                              "LineWidths()", "PatternPalette(", "PaintCanvas"),
        "mac-classic-hypercard": ("AppleMenu()", 'Menu("File")', 'Menu("Edit")', 'Menu("Go")', "HyperCard",
                                  'Text("Home")', "StackIcon(", "CardArrow(.left)",
                                  "CardArrow(.right)"),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"mac-classic-running": ("MacWrite", "MacPaint"), "mac-classic-paint": ("MacPaint",),
                    "mac-classic-hypercard": ("HyperCard",)}

    def test_system_examples(self):  # C18, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "mac-classic" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["mac-classic"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Macintosh System 6: "), entry["title"])
                for name in self.MIMIC_TITLES.get(entry["id"], ()):
                    self.assertIn(name, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="mac-classic", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_black_and_white(self):  # C18, C19
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white", "primary", "background"})

    def test_apple_menu_first(self):  # C18: every Macintosh menu bar starts with the Apple menu
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertRegex(src, r"MenuBar \{\s*AppleMenu\(")

    def test_new_elements(self):  # C18: the parts the mimics need
        elements = self.pack["elements"]
        self.assertEqual(elements["Ruler"]["role"], "divider")
        self.assertEqual(elements["MultiFinderIcon"]["role"], "label")
        self.assertIn("stack", elements["DesktopIcon"]["variants"])
        self.assertEqual(elements["StackIcon"]["defaults"]["kind"], "stack")
        self.assertEqual(elements["CardArrow"]["role"], "button")
        for name in ("Ruler", "MultiFinderIcon", "StackIcon", "CardArrow"):
            self.assertIn("sample", elements[name], name)

    def test_no_shared_example_is_left_out(self):  # C19: every shared example is drawn in the Mac's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("mac-classic", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("mac-classic"), (None, f"{entry['id']}-compact.mockitdown"))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "mac-classic.md").read_text(encoding="utf-8")
        for pid in ("mac-classic-desktop", "mac-classic-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
