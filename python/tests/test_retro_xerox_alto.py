"""The retro pack xerox-alto, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class XeroxAltoPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-036 TC-1 steps 1 and 4, TC-2 step 1: the Xerox Alto (1973), Neptune, Bravo, the Executive and Smalltalk-76."""

    PACK = "xerox-alto"
    #: C8: the elements the pack must define; each shows its job only through a declared sample.
    ELEMENTS = ("AltoScreen", "Executive", "ExecutiveLine", "Neptune", "NeptuneButton", "NeptunePanel", "FileList",
                "FileEntry", "Bravo", "BravoWindow", "SmalltalkScreen", "SmalltalkWindow", "SmalltalkBrowser",
                "PopUpMenu", "MenuItem")
    #: Those whose sample is a call with arguments; the others are written with a brace alone.
    SAMPLED = ("Executive", "ExecutiveLine", "NeptuneButton", "NeptunePanel", "FileEntry", "Bravo", "BravoWindow",
               "SmalltalkWindow", "MenuItem")
    #: C9: Neptune, its buttons, message box and two panels, the files of the left one, two of them selected.
    EXAMPLE_NEEDLES = ("import XeroxAlto", "Neptune", 'NeptuneButton("Start")', 'NeptuneButton("Quit")',
                       'NeptuneButton("Clear")', 'NeptuneButton("Type")', "Ready:", "Red-Copy", "Yel-Copy/Rename",
                       "Blue-Delete", "NeptunePanel(", "Pages", "Files listed", "Files selected", "Delete", "Copy",
                       "DP0:", 'NeptuneButton("Log")', "Bravo.run", "Neptune.run",
                       "Executive.run", "Laurel.run", ".selected()", "scrollCursor: true")
    PALETTE = {"#000000", "#ffffff"}  # C3, C11: one bit deep
    #: C12 as built (#258): Xerox's own pages name XRX Brandco LLC as the owner of Xerox; its list has no Alto.
    NOTICE = ("Xerox is a trademark of XRX Brandco LLC. The Alto was a computer of Xerox Corporation; Xerox's current "
              "trademark list does not include Alto.")

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("xerox-alto")

    def test_identity(self):  # C1
        self.assertEqual(self.pack["id"], "xerox-alto")
        self.assertIn("Xerox Alto", self.pack["framework"])
        self.assertIn("1973", self.pack["framework"])
        self.assertEqual(self.pack["version"], "Alto, Executive/11")
        self.assertEqual(self.pack["modules"], ["XeroxAlto", "Alto", "Bravo", "Neptune"])

    def test_screen(self):  # C2: the 606 x 808 portrait display, no window frame
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [606, 808], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [606, 404])
        self.assertEqual(self.pack["chrome"]["window"], "none")
        html = render('Text("x")', RenderOptions(pack="xerox-alto")).html
        self.assertIn("--mkd-w:606;--mkd-h:808", html)

    def test_tokens_are_black_and_white(self):  # C3
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual(dark, light)  # the Alto had no dark appearance
        for name, value in (("bg", "#ffffff"), ("fg", "#000000"), ("frame", "#000000"), ("title-bg", "#000000"),
                            ("title-fg", "#ffffff"), ("menu-bg", "#ffffff"), ("menu-fg", "#000000"),
                            ("hilite-bg", "#000000"), ("hilite-fg", "#ffffff"), ("field-bg", "#ffffff"),
                            ("field-border", "#000000"), ("button-bg", "#ffffff"), ("button-fg", "#000000"),
                            ("cursor", "#000000")):
            self.assertEqual(light[name], value, name)
        self.assertIn("desktop", light)
        hexes = {v.lower() for v in light.values() for v in re.findall(r"#[0-9a-fA-F]{3,8}\b", str(v))}
        self.assertEqual(hexes, self.PALETTE)
        for name, value in light.items():
            self.assertNotRegex(str(value), r"rgba?\(|hsl|color-mix", name)
        base = _pack_json("base")["tokens"]["light"]
        colours = {k for k, v in base.items() if re.match(r"#|rgb|linear-gradient", str(v))}
        self.assertEqual(sorted(colours - set(light)), [])

    def test_fonts(self):  # C3
        light = self.pack["tokens"]["light"]
        self.assertRegex(light["font"], r'^"?TimesRoman"?,.*\bserif$')
        self.assertNotIn("sans-serif", light["font"])
        self.assertRegex(light["font-mono"], r'^"?Gacha"?,.*\bmonospace$')
        self.assertLessEqual({"timesroman", "helvetica", "gacha"}, set(self.pack["fonts"]))

    def test_elements_and_modifiers(self):  # C8
        for name in self.ELEMENTS:
            self.assertRegex(self.pack["elements"][name]["sample"], rf"^{name}[ (]", name)
        for call in ('FileEntry("Bravo.run").selected()', 'MenuItem("copy").highlighted()'):
            res = render(call, RenderOptions(pack="xerox-alto", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], call)

    def test_period(self):  # C11, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        self.assertEqual(set(self.pack["glyphs"]), {"pointer", "scrollCursor", "arrowRight", "arrowLeft", "arrowUp",
                                                    "arrowDown", "caret"})
        for core, own in (("arrow.right", "arrowRight"), ("arrow.left", "arrowLeft"), ("arrow.up", "arrowUp"),
                          ("arrow.down", "arrowDown")):
            self.assertEqual(period["icons"].get(core), own, core)
        self.assertLessEqual(set(period["icons"].values()), set(self.pack["glyphs"]))
        # an icon the Alto drew no counterpart for is its word
        res = render('Image(systemName: "gear")', RenderOptions(pack="xerox-alto", device="fit"))
        self.assertIn('data-icon="text">Settings<', res.html)
        res = render('Image(systemName: "arrow.right")', RenderOptions(pack="xerox-alto", device="fit"))
        self.assertIn('data-icon="xerox-alto:arrowRight"', res.html)

    def test_glyphs_are_pixels(self):  # C11: 16 x 16, whole pixels, no colour of their own
        for name, svg in self.pack["glyphs"].items():
            with self.subTest(glyph=name):
                self.assertRegex(svg, r'^<path d="(M\d+ \d+h\d+v\d+h-\d+z)+"/>$')
                for x, y, w, h in re.findall(r"M(\d+) (\d+)h(\d+)v(\d+)", svg):
                    self.assertLessEqual(int(x) + int(w), 16)
                    self.assertLessEqual(int(y) + int(h), 16)

    def test_notice_and_no_logo(self):  # C12, ADR-16
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        css = (SHARED / "packs" / "xerox-alto" / "pack.css").read_text(encoding="utf-8")
        self.assertNotRegex(css, r"(?i)logo")
        self.assertNotRegex(" ".join(self.pack["glyphs"]), r"(?i)logo")
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "xerox-alto.md").read_text(encoding="utf-8")
        self.assertIn(self.NOTICE, " ".join(page.split()))
        self.assertIn("https://www.xerox.com/en-us/about/website-terms-of-use", page)  # the owner, as Xerox names it

    def test_retro_group_place(self):  # C1, R-PACK-008.C9: directly after nls
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro.index("xerox-alto"), retro.index("nls") + 1)

    def test_desktop_example(self):  # C9
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entry = next(p for p in index if p.get("packs") == ["xerox-alto"])
        self.assertEqual(entry["id"], "xerox-alto-desktop")
        self.assertEqual((entry["device"], entry["chrome"]), ("desktop", "none"))
        self.assertTrue(entry["title"].startswith("Xerox Alto: "), entry["title"])
        self.assertIn("Neptune", entry["title"])
        src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
        self.assertEqual(src.count("NeptunePanel("), 2)
        left = src[src.index("NeptunePanel("):src.rindex("NeptunePanel(")]
        self.assertEqual(len(re.findall(r"FileEntry\([^\n]*\)\.selected\(\)", left)), 2)
        self.assertNotIn('import "', src)
        # no colour written in the pattern
        self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,8}\b", src), [])
        self.assertNotRegex(src, r"\.(fill|stroke|foregroundColor|foregroundStyle|background|border|tint)\(")

    #: C10: the examples in index order, the program each title names and the parts each holds.
    EXAMPLES = (
        ("xerox-alto-desktop", "Neptune", ("Neptune {",)),
        ("xerox-alto-running", "Bravo", ("Bravo(", "bytes read from", "BravoWindow(", "BravoHeading(", "BravoParagraph(")),
        ("xerox-alto-executive", "the Executive", ("Executive(", "*.run", "variant: .command", "variant: .listing",
                                                   "Bravo.run", "Neptune.run", "Laurel.run", "variant: .prompt")),
        ("xerox-alto-smalltalk", "Smalltalk-76", ("SmalltalkScreen", "SmalltalkWindow(", "SmalltalkBrowser", "CodePane",
                                                  "PopUpMenu", 'MenuItem("compile").highlighted()')),
    )

    def test_examples(self):  # C9, C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        own = [p for p in index if "xerox-alto" in p.get("packs", [])]
        self.assertEqual([p["id"] for p in own], [e[0] for e in self.EXAMPLES])
        for entry, (pid, program, needles) in zip(own, self.EXAMPLES):
            with self.subTest(pattern=pid):
                self.assertEqual((entry["packs"], entry["device"], entry["chrome"]), (["xerox-alto"], "desktop", "none"))
                self.assertTrue(entry["title"].startswith("Xerox Alto: "), entry["title"])
                self.assertIn(program, entry["title"])
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in needles:
                    self.assertIn(needle, src)
                # no colour written in the pattern
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,8}\b", src), [])
                self.assertNotRegex(src, r"\.(fill|stroke|foregroundColor|foregroundStyle|background|border|tint)\(")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="xerox-alto", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_bravo_edits_in_two_windows(self):  # C10
        src = (SHARED / "patterns" / "xerox-alto-running.mockitdown").read_text(encoding="utf-8")
        windows = src.split("BravoWindow(")[1:]
        self.assertEqual(len(windows), 2)
        self.assertEqual(windows[0].count("BravoHeading("), 1)
        self.assertEqual(len(re.findall(r"BravoParagraph\b", windows[0])), 3)

    def test_the_browser_has_four_panes(self):  # C7: the class categories, classes, message categories and messages
        pattern = (SHARED / "patterns" / "xerox-alto-smalltalk.mockitdown").read_text(encoding="utf-8")
        for src in (pattern, self.pack["elements"]["SmalltalkBrowser"]["sample"]):
            panes = src.split("BrowserPane {")[1:]
            self.assertEqual(len(panes), 4)
            for pane in panes:
                self.assertEqual(len(re.findall(r'BrowserItem\("[^"]*"\)\.selected\(\)', pane)), 1)
            self.assertNotRegex(src, r'BrowserItem\("(instance|class)"\)')

    def test_site_page(self):  # C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "xerox-alto.md").read_text(encoding="utf-8")
        for pid in ("xerox-alto-desktop", "xerox-alto-running"):
            body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
            self.assertIn(body, page, pid)

    def test_no_shared_example_is_left_out(self):  # C11, R-PACK-031.C6
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("xerox-alto", entry.get("omit", []))
                    # a compact form of the same example is the only variant (R-PACK-008.C47)
                    self.assertIn(entry.get("variants", {}).get("xerox-alto"), (None, f"{entry['id']}-compact.mockitdown"))


if __name__ == "__main__":
    unittest.main()
