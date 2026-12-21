"""The retro pack xerox-star, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class XeroxStarPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-008 TC-2 (C10, C14, C15) for the Xerox Star 8010 (1981), which has no requirement of its own."""

    PACK = "xerox-star"
    EXAMPLE_NEEDLES = ("MessageLine", "Desktop", 'StarWindow("Projects")', 'WindowCommand("Close")', "FolderList",
                       "FolderEntry(", "ScrollBar(", 'icon: "OutBasket"', 'icon: "InBasket"', 'icon: "Printer"',
                       'icon: "Folder"', 'icon: "Document"', ".disabled()", ".selected()")
    #: C15: the 1-bit screen, black and white in both appearances (dark inverts it).
    PALETTE = {"#000000", "#ffffff"}

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("xerox-star")

    def test_screen_size(self):  # C14: the 8010's 1024 x 808 display
        self.assertEqual(self.pack["sizes"]["desktop"], [1024, 808])

    def test_period(self):  # C15, R-PACK-031.C1, ADR-25
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        for core, own in (("doc", "document"), ("folder", "folder"), ("printer", "printer"), ("tray", "inbasket"),
                          ("tray.full", "outbasket"), ("archivebox", "filedrawer"), ("book", "directory"),
                          ("number", "calculator"), ("square.grid.3x3", "recordfile"), ("envelope", "mail"),
                          ("person", "user"), ("checkmark", "check")):
            self.assertEqual(period["icons"].get(core), own, core)
            self.assertIn(own, self.pack["glyphs"], own)

    def test_tokens_are_black_and_white(self):  # C15: no grey the 1-bit screen could not show
        # the chart series keep their greys: the stylesheet draws charts through the dither (R-PACK-031.C4)
        for mode in ("light", "dark"):
            tokens = self.pack["tokens"][mode]
            colours = {v.lower() for k, v in tokens.items()
                       if not k.startswith("chart-") and isinstance(v, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", v)}
            self.assertLessEqual(colours, self.PALETTE, mode)
        css = (SHARED / "packs" / "xerox-star" / "pack.css").read_text(encoding="utf-8")
        self.assertIn("filter: var(--mkd-imagery)", css)

    def test_no_logo_and_no_trademarks(self):  # C14, R-PACK-008.C11: the Star showed no logo on its screen
        self.assertNotIn("trademarks", self.pack)
        self.assertFalse([g for g in self.pack.get("glyphs", {}) if "logo" in g])

    def test_desktop_icons_draw_the_own_pictograms(self):  # C15, R-PACK-031.C2
        for name, glyph in (("Document", "document"), ("Folder", "folder"), ("Printer", "printer"),
                            ("InBasket", "inbasket"), ("OutBasket", "outbasket"), ("FileDrawer", "filedrawer"),
                            ("Record", "recordfile")):
            with self.subTest(icon=name):
                res = render(f'DesktopIcon("Name", icon: "{name}")', RenderOptions(pack="xerox-star", device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertIn(f'data-icon="xerox-star:{glyph}"', res.html)

    def test_pictogram_names_break_between_words(self):  # C14 (#251): "Customers", never "Custome / rs"
        css = (SHARED / "packs" / "xerox-star" / "pack.css").read_text(encoding="utf-8")
        rules = [r for r in css.splitlines() if ':folder"])) .mkd-label__title { position: absolute;' in r]
        self.assertEqual(len(rules), 1)
        self.assertIn("overflow-wrap: break-word", rules[0])
        self.assertNotIn("anywhere", rules[0])
        self.assertNotRegex(rules[0], r"word-break:\s*break-all")

    def test_retro_group_place(self):  # R-PACK-008.C9: after perq, before lisa
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("perq") + 1], "xerox-star")
        self.assertEqual(retro[retro.index("xerox-star") + 1], "lisa")

    #: C14, R-PACK-008.C10: the pack's own examples, in gallery order.
    EXAMPLES = ("xerox-star-desktop", "xerox-star-running", "xerox-star-records")
    #: What each example must show (C14).
    NEEDLES = {
        "xerox-star-desktop": EXAMPLE_NEEDLES + ('icon: "FileDrawer"', 'icon: "Record"', 'DesktopIcon("Projects", '
                                                 'icon: "Folder").disabled()'),
        "xerox-star-running": ('StarWindow("Q3 Report")', "DocumentPage", "Heading(", "Paragraph(", 'Frame("',
                               "BarChart(", 'PropertySheet("Paragraph Properties")', "ChoiceButtons(", "FieldBox(",
                               'StarWindow("Customers")', "Table(", 'WindowCommand("Show Properties")',
                               'DesktopIcon("Q3 Report", icon: "Document").disabled()',
                               'DesktopIcon("Customers", icon: "Record").disabled()'),
        "xerox-star-records": ('StarWindow("Customers")', "Table(", 'OptionSheet("', "OnOffBox(", "ChoiceButtons(",
                               "FieldBox(", 'DesktopIcon("Customers", icon: "Record").disabled()'),
    }
    #: The application each mimic imitates, named in its title.
    MIMIC_TITLES = {"xerox-star-running": "document editor", "xerox-star-records": "records processing"}

    def test_system_examples(self):  # C14, R-PACK-008.C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entries = [p for p in index if "xerox-star" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["xerox-star"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual((entry.get("device"), entry.get("chrome")), ("desktop", "none"))
                self.assertTrue(entry["title"].startswith("Xerox Star: "), entry["title"])
                if entry["id"] in self.MIMIC_TITLES:
                    self.assertIn(self.MIMIC_TITLES[entry["id"]], entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="xerox-star", device="desktop", chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_examples_name_only_black_and_white(self):  # C14, C15
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            with self.subTest(pattern=pid):
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,6}\b", src), [])
                named = set(re.findall(r"\.(?:fill|stroke|foregroundColor|foregroundStyle|background|border)\(\.([A-Za-z]+)",
                                       src))
                self.assertLessEqual(named, {"black", "white"})

    def test_no_waste_basket(self):  # C14: the original Star desktop had none
        for pid in self.EXAMPLES:
            src = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
            code = "\n".join(line for line in src.lower().splitlines() if not line.lstrip().startswith("//"))
            self.assertNotIn("trash", code, pid)
            self.assertNotIn("waste", code, pid)

    def test_no_shared_example_is_left_out(self):  # C15: every shared example is drawn in the Star's own forms
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("xerox-star", entry.get("omit", []))
                    self.assertNotIn("xerox-star", entry.get("variants", {}))

    def test_example_site_page_shows_both_desktops(self):  # R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "xerox-star.md").read_text(encoding="utf-8")
        for pid in ("xerox-star-desktop", "xerox-star-running"):
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)


if __name__ == "__main__":
    unittest.main()
