"""The retro pack visi-on, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class VisiOnPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-038 TC-1 steps 1 and 4, TC-2 step 1: VisiCorp Visi On 1.0 (1983), its Applications Manager and its applications."""

    PACK = "visi-on"
    #: C7: the elements the pack must define; each shows its job only through a declared sample.
    ELEMENTS = ("VisiOnScreen", "GlobalCommands", "Command", "VisiOnWindow", "ClosedWindow", "ServicesWindow",
                "ServiceItem", "Archives", "ArchiveItem", "HelpTopic", "WordWindow", "WordStatus", "Ruler", "WordText",
                "WordParagraph", "CalcWindow", "CalcSheet", "GraphWindow", "VisiLogo", "Pointer")
    #: Those whose sample is a call with arguments; the others are written with a brace alone.
    SAMPLED = ("GlobalCommands", "Command", "VisiOnWindow", "ClosedWindow", "ServiceItem", "ArchiveItem", "Ruler",
               "WordParagraph", "CalcSheet", "VisiLogo", "Pointer")
    #: C4: the words of the global command line, in Visi On's order.
    GLOBAL = ["HELP", "CLOSE", "OPEN", "FULL", "FRAME", "OPTIONS", "TRANSFER", "STOP"]
    EXAMPLE_NEEDLES = ("import VisiOn", "VisiOnScreen", "ServicesWindow", 'ServiceItem("Tutorial")',
                       'ServiceItem("Word")', 'ServiceItem("Graph")', 'ServiceItem("Convert to Graph")',
                       'ServiceItem("Calc")', 'ServiceItem("Convert to Calc")',
                       'ServiceItem("Archives", variant: .system)', ".inactive()", 'ArchiveItem("[ NEW ]")',
                       'ArchiveItem("wastebasket", kind: "Folder"', 'kind: "Document"', "GlobalCommands")
    PALETTE = {"#000000", "#ffffff"}  # C3, C11: one bit deep
    NOTICE = ("Visi On, VisiCorp and the VisiCorp V logo were trademarks of VisiCorp, which merged with Paladin "
              "Software in 1985; who holds them today is unconfirmed.")  # C10

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("visi-on")
        cls.css = (SHARED / "packs" / "visi-on" / "pack.css").read_text(encoding="utf-8")

    def _html(self, src: str) -> str:
        res = render(src, RenderOptions(pack="visi-on", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity(self):  # C1
        self.assertEqual(self.pack["id"], "visi-on")
        for words in ("VisiCorp Visi On", "1983", "Applications Manager"):
            self.assertIn(words, self.pack["framework"])
        self.assertEqual(self.pack["version"], "Visi On 1.0")
        self.assertEqual(self.pack["modules"], ["VisiOn", "VisiCorp", "ApplicationsManager"])

    def test_screen(self):  # C2: the CGA's 640 x 200 pixels, two points tall, no window frame
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone", "window"):
            self.assertEqual(self.pack["sizes"][form], [640, 400], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertIn("--mkd-w:640;--mkd-h:400", render('Text("x")', RenderOptions(pack="visi-on")).html)

    def test_tokens_are_black_and_white(self):  # C3
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual(dark, light)  # Visi On had no dark appearance
        black, white = "#000000", "#ffffff"
        for name, value in (("bg", black), ("fg", white), ("frame", black), ("title-bg", white), ("title-fg", black),
                            ("menu-bg", white), ("menu-fg", black), ("hilite-bg", black), ("hilite-fg", white),
                            ("field-bg", white), ("field-border", white), ("cursor", white)):
            self.assertEqual(light[name], value, name)
        self.assertRegex(light["desktop"], r"^repeating-linear-gradient\(90deg, .* 0 1px, .* 1px 2px\)$")
        hexes = {v.lower() for v in light.values() for v in re.findall(r"#[0-9a-fA-F]{3,8}\b", str(v))}
        self.assertEqual(hexes, self.PALETTE)
        for name, value in light.items():
            self.assertNotRegex(str(value), r"rgba?\(|hsl|color-mix", name)
        base = _pack_json("base")["tokens"]["light"]
        colours = {k for k, v in base.items() if re.match(r"#|rgb|linear-gradient", str(v))}
        self.assertEqual(sorted(colours - set(light)), [])
        for key in ("font", "font-mono"):
            self.assertRegex(light[key], r'^"Menlo",.*, monospace$')

    def test_elements_and_modifiers(self):  # C7
        for name in self.ELEMENTS:
            self.assertRegex(self.pack["elements"][name]["sample"], rf"\b{name}[ (]", name)
        for call, attr in (('Command("create").highlighted()', 'data-state="hover"'),
                           ('ArchiveItem("Letter").selected()', 'data-selected="true"'),
                           ('VisiOnWindow("Word") { Text("x") }.inactive()', 'data-state="inactive"')):
            self.assertIn(attr, self._html(call))

    def test_defaults(self):  # C4, C6: what a window says when it is told nothing
        for call, texts in (("ServicesWindow { ServiceItem(\"Word\") }", ("Services",)),
                            ("Archives { ArchiveItem(\"[ NEW ]\") }", ("Archives", "[ARCHIVES]/")),
                            ("WordWindow { Ruler() }", ("Word", "L...+T...1T...+T...2T")),
                            ("CalcWindow { CalcSheet([[1]]) }", ("Calc",)),
                            ("GraphWindow { Text(\"x\") }", ("Graph",))):
            html = self._html(call)
            for text in texts:
                self.assertIn(text, html, call)
        css = self.css.replace("\\a0 ", " ").replace("\\a0", " ")
        self.assertIn('"HELP    CLOSE    OPEN    FULL    FRAME    OPTIONS    TRANSFER    STOP"', css)
        self.assertIn('"start  install  remove  Printing  Drives  messages  exit"', css)
        self.assertIn('"new-folder  copy  move  rename  split  discard  External  quit."', css)
        self.assertIn('"delete  Cut&Paste  locate  enhance  style  file  Print  Analyze  quit."', css)

    def test_period(self):  # C11, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        self.assertEqual(set(self.pack["glyphs"]), {"visiLogo", "pointer", "triangle", "arrowRight", "arrowLeft",
                                                    "arrowUp", "arrowDown"})
        for core, own in (("arrow.right", "arrowRight"), ("arrow.left", "arrowLeft"), ("arrow.up", "arrowUp"),
                          ("arrow.down", "arrowDown"), ("cursorarrow", "pointer"), ("play", "triangle")):
            self.assertEqual(period["icons"].get(core), own, core)
        self.assertLessEqual(set(period["icons"].values()), set(self.pack["glyphs"]))
        # an icon Visi On drew no counterpart for is its word
        self.assertIn('data-icon="text">Settings<', self._html('Image(systemName: "gear")'))
        self.assertIn('data-icon="visi-on:arrowRight"', self._html('Image(systemName: "arrow.right")'))

    def test_the_v(self):  # C10, ADR-16.D3, D4: one SVG path in the pack's own files, never fetched
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        self.assertEqual(len(re.findall(r"--mkd-visi-logo: url\(\"data:image/svg\+xml,", self.css)), 1)
        self.assertNotRegex(self.css, r"url\((?!\"data:image/svg\+xml,)")
        self.assertNotIn("<image", self.css)
        d = re.search(r'<path d="([^"]+)"', self.pack["glyphs"]["visiLogo"]).group(1)
        self.assertIn(f"d='{d}'", self.css)  # the glyph and the mask are the same drawing
        self.assertIn('data-icon="visi-on:visiLogo"', self._html('Image(systemName: "visiLogo")'))

    def test_partial(self):  # C12
        self.assertIn('@import "../_partials/one-bit.css";', self.css)

    def test_retro_group_place(self):  # C1, R-PACK-008.C9: directly after lisa
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("lisa"):][:3], ["lisa", "visi-on", "mac-classic"])

    def test_desktop_example(self):  # C8
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entry = next(p for p in index if p.get("packs") == ["visi-on"])
        self.assertEqual(entry["id"], "visi-on-desktop")
        self.assertEqual((entry["device"], entry["chrome"]), ("desktop", "none"))
        self.assertTrue(entry["title"].startswith("Visi On: "), entry["title"])
        src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
        self.assertEqual(re.findall(r'Command\("([^"]+)"\)', src), self.GLOBAL)
        self.assertEqual(src.count(".selected()"), 1)
        self.assertEqual(src.count(".inactive()"), 1)  # two windows, the later one active
        for name in re.findall(r'ArchiveItem\("([^"]+)"', src):
            self.assertLessEqual(len(name), 13)  # the column of names
        # the width and place of the GUI Gallery's picture: every command of Archives can be read
        self.assertRegex(src, r"\.frame\(width: 592, height: 234\)\s+\.offset\(x: 40, y: 53\)")
        self.assertNotIn('import "', src)
        # no colour written in the pattern
        self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,8}\b", src), [])
        self.assertNotRegex(src, r"\.(fill|stroke|foregroundColor|foregroundStyle|background|border|tint)\(")

    #: C8, C9: the examples in index order, what each title names and the parts each holds.
    EXAMPLES = (
        ("visi-on-desktop", "Archives", ("ServicesWindow", "Archives {")),
        ("visi-on-running", "Word and Graph", (
            "WordWindow {", "WordStatus", "Ruler()", "WordParagraph(", "GraphWindow(", "LineChart(series: [",
            "seriesNames: [", 'ClosedWindow("Calc")', "ServicesWindow {", 'ServiceItem("Archives", variant: .system)',
            "Pointer()", "GlobalCommands()")),
        ("visi-on-word", "Visi On Word", (
            "WordWindow(variant: .full)", "WordStatus", 'Text("Document: ', "Ruler()", "caret: true", ".underline()",
            "**", "GlobalCommands()")),
        ("visi-on-calc", "Visi On Calc", (
            "CalcWindow(", "CalcSheet([", "cell: ", "entry: ", 'Command("value")', 'Command("goto")', "GlobalCommands()")),
    )

    @staticmethod
    def _pattern(pid: str) -> str:
        return (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")

    def test_examples(self):  # C8, C9
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        own = [p for p in index if "visi-on" in p.get("packs", [])]
        self.assertEqual([p["id"] for p in own], [e[0] for e in self.EXAMPLES])
        for entry, (pid, named, needles) in zip(own, self.EXAMPLES):
            with self.subTest(pattern=pid):
                self.assertEqual((entry["packs"], entry["device"], entry["chrome"]), (["visi-on"], "desktop", "none"))
                self.assertTrue(entry["title"].startswith("Visi On: "), entry["title"])
                self.assertIn(named, entry["title"])
                src = self._pattern(pid)
                for needle in needles:
                    self.assertIn(needle, src)
                # every window but the last is inactive: one is active and drawn last
                body = re.sub(r"//.*", "", src)
                windows = re.findall(r"^  (?:ServicesWindow|Archives|WordWindow|CalcWindow|GraphWindow|VisiOnWindow)\b", body, re.M)
                self.assertEqual(body.count(".inactive()"), len(windows) - 1)
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{6}\b", src), [])  # no colour written in the pattern
                self.assertNotRegex(src, r"\.(fill|stroke|foregroundColor|foregroundStyle|background|border|tint)\(")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="visi-on", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_graph_has_three_series(self):  # C9
        src = self._pattern("visi-on-running")
        series = json.loads(re.search(r"series: (\[\[.*?\]\])", src, re.S).group(1))
        names = json.loads(re.search(r"seriesNames: (\[.*?\])", src).group(1))
        labels = json.loads(re.search(r"labels: (\[.*?\])", src).group(1))
        self.assertEqual((len(series), len(names)), (3, 3))
        self.assertEqual({len(s) for s in series}, {len(labels)})

    def test_the_budget_adds_up(self):  # C9: the formula on the entry line gives the selected cell, and the sums are right
        src = self._pattern("visi-on-calc")
        rows = json.loads(re.search(r"CalcSheet\((\[.*?\n\s*\])", src, re.S).group(1))
        cell = lambda ref: rows[int(ref[1:]) - 1]["ABCDEFG".index(ref[0])]
        ref, entry = re.search(r'cell: "([A-G]\d+)", entry: "([^"]+)"', src).groups()
        formula = re.fullmatch(r"Value:   ([A-G]\d+(?:[+-][A-G]\d+)+)", entry).group(1)
        self.assertEqual(sum((-1 if sign == "-" else 1) * cell(r) for sign, r in re.findall(r"([+-]?)([A-G]\d+)", formula)),
                         cell(ref))
        for col in "CDEFG":
            self.assertEqual(cell(f"{col}6"), sum(cell(f"{col}{r}") for r in (3, 4, 5)), col)
            self.assertEqual(cell(f"{col}12"), cell(f"{col}6") - sum(cell(f"{col}{r}") for r in (8, 9, 10, 11)), col)
        for r in (3, 4, 5, 6, 8, 9, 10, 11, 12):
            self.assertEqual(cell(f"G{r}"), sum(cell(f"{col}{r}") for col in "CDEF"), r)

    def test_site_page(self):  # C9, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "visi-on.md").read_text(encoding="utf-8")
        for pid in ("visi-on-desktop", "visi-on-running"):
            self.assertIn(self._pattern(pid).strip(), page, pid)

    def test_no_shared_example_is_left_out(self):  # C11, R-PACK-031.C6
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("visi-on", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("visi-on"), (None, f"{entry['id']}-compact.mockitdown"))


if __name__ == "__main__":
    unittest.main()
