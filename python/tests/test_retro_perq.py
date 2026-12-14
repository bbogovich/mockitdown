"""The retro pack perq, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest
from html import unescape as html_unescape

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class PerqPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-037 TC-1 steps 1 and 4, TC-2 step 1: the PERQ (1980) under POS F.1, its command screen and its programs."""

    PACK = "perq"
    #: C7: the elements the pack must define; each shows its job only through a declared sample.
    ELEMENTS = ("PerqScreen", "TitleLine", "ShellLog", "ShellLine", "PopUpMenu", "MenuItem", "PosWindow", "OptionBox",
                "ConfirmBox", "PerqWindow", "ButtonLegend", "StatusLine", "DrawingPackage", "CircuitChip", "PinRow",
                "Wire", "SignalName", "LogicGate", "CircuitSymbol",
                "Pepper", "PepperStatus", "PepperField", "PepperFile", "PepperLine",
                "FontEditor", "FontGrid", "FontPixels", "FontTable", "FontChar",
                "FontWidthLine", "FontLabels", "ArrowPad")
    #: Those whose sample is a call with arguments; the others are written with a brace alone.
    SAMPLED = ("TitleLine", "ShellLine", "MenuItem", "PosWindow", "OptionBox", "PerqWindow", "StatusLine", "CircuitChip",
               "PinRow", "Pepper", "PepperField", "PepperFile", "PepperLine", "FontPixels", "FontChar", "Wire", "SignalName", "LogicGate", "CircuitSymbol",
               "FontWidthLine", "ArrowPad")
    #: C8: the commands of the shell's menu, in the order POS F.1 lists them.
    COMMANDS = ["?", "COMPILE", "FORTRAN", "COPY", "DELETE", "DETAILS", "DIRECTORY", "HELP", "DISMOUNT", "EDIT",
                "FLOPPY", "LINK", "LOGIN", "MOUNT", "PATH"]
    EXAMPLE_NEEDLES = ("import PERQ", "PerqScreen", 'TitleLine("sys:User>Guest>"', "POS F.1", "a-boot", "Mounting disk #",
                       "Device name: sys", "Please enter your name:", "Initializing for user: Guest",
                       'ShellLine("DIRECTORY", variant: .command)', "files found.", "ShellLine(variant: .prompt)",
                       'PopUpMenu("Pick a command:", scrollCursor: true)')
    PALETTE = {"#000000", "#ffffff"}  # C3, C10: one bit deep
    NOTICE = "PERQ was a trademark of Three Rivers Computer Corporation, later PERQ Systems Corporation."  # C11

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("perq")

    def test_identity(self):  # C1
        self.assertEqual(self.pack["id"], "perq")
        for words in ("Three Rivers", "ICL", "PERQ", "1980"):
            self.assertIn(words, self.pack["framework"])
        self.assertEqual(self.pack["version"], "POS F.1")
        self.assertEqual(self.pack["modules"], ["PERQ", "POS"])
        # imports ignore case, so Perq needs no entry of its own
        self.assertIn("perq", render('import Perq\n\nText("x")').packs)

    def test_screen(self):  # C2: the 768 x 1024 portrait display, no window frame
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [768, 1024], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [768, 512])
        self.assertEqual(self.pack["chrome"]["window"], "none")
        self.assertIn("--mkd-w:768;--mkd-h:1024", render('Text("x")', RenderOptions(pack="perq")).html)

    def test_tokens_are_black_and_white(self):  # C3
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual(dark, light)  # POS had no dark appearance
        for name, value in (("desktop", "#ffffff"), ("bg", "#ffffff"), ("fg", "#000000"), ("frame", "#000000"),
                            ("title-bg", "#000000"), ("title-fg", "#ffffff"), ("menu-bg", "#ffffff"),
                            ("menu-fg", "#000000"), ("hilite-bg", "#000000"), ("hilite-fg", "#ffffff"),
                            ("field-bg", "#ffffff"), ("field-border", "#000000"), ("button-bg", "#ffffff"),
                            ("button-fg", "#000000"), ("cursor", "#000000")):
            self.assertEqual(light[name], value, name)
        hexes = {v.lower() for v in light.values() for v in re.findall(r"#[0-9a-fA-F]{3,8}\b", str(v))}
        self.assertEqual(hexes, self.PALETTE)
        for name, value in light.items():
            self.assertNotRegex(str(value), r"rgba?\(|hsl|color-mix", name)
        base = _pack_json("base")["tokens"]["light"]
        colours = {k for k, v in base.items() if re.match(r"#|rgb|linear-gradient", str(v))}
        self.assertEqual(sorted(colours - set(light)), [])
        for key in ("font", "font-mono"):
            self.assertRegex(light[key], r'^"Fix13",.*, monospace$')

    def test_elements_and_modifiers(self):  # C7
        for name in self.ELEMENTS:
            self.assertRegex(self.pack["elements"][name]["sample"], rf"^{name}[ (]", name)
        for call, attr in (('MenuItem("COPY").highlighted()', 'data-state="hover"'),
                           ('MenuItem("TOGGLE").selected()', 'data-selected="true"'),
                           ('PepperLine("begin").selected()', 'data-selected="true"')):
            res = render(call, RenderOptions(pack="perq", device="fit"))
            self.assertEqual([str(d) for d in res.diagnostics], [], call)
            self.assertIn(attr, res.html)

    def test_defaults(self):  # C4, C5, C6
        for call, text in (("TitleLine()", "sys:User&gt;Guest&gt;"), ("PopUpMenu()", "Pick a command:"),
                           ("ConfirmBox()", "CONFIRM")):
            self.assertIn(text, render(call, RenderOptions(pack="perq", device="fit")).html)

    def test_period(self):  # C10, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-1bit")
        self.assertEqual(set(self.pack["glyphs"]), {"pointer", "scrollCursor", "arrowRight", "arrowLeft", "arrowUp",
                                                    "arrowDown"})
        for core, own in (("arrow.right", "arrowRight"), ("arrow.left", "arrowLeft"), ("arrow.up", "arrowUp"),
                          ("arrow.down", "arrowDown"), ("cursorarrow", "pointer")):
            self.assertEqual(period["icons"].get(core), own, core)
        self.assertLessEqual(set(period["icons"].values()), set(self.pack["glyphs"]))
        # an icon POS drew no counterpart for is its word
        res = render('Image(systemName: "gear")', RenderOptions(pack="perq", device="fit"))
        self.assertIn('data-icon="text">Settings<', res.html)
        res = render('Image(systemName: "arrow.right")', RenderOptions(pack="perq", device="fit"))
        self.assertIn('data-icon="perq:arrowRight"', res.html)

    def test_glyphs_are_pixels(self):  # C10: 16 x 16, whole pixels, no colour of their own
        for name, svg in self.pack["glyphs"].items():
            with self.subTest(glyph=name):
                self.assertRegex(svg, r'^<path d="(M\d+ \d+h\d+v\d+h-\d+z)+"/>$')
                for x, y, w, h in re.findall(r"M(\d+) (\d+)h(\d+)v(\d+)", svg):
                    self.assertLessEqual(int(x) + int(w), 16)
                    self.assertLessEqual(int(y) + int(h), 16)

    def test_notice_and_no_logo(self):  # C11, ADR-16
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        css = (SHARED / "packs" / "perq" / "pack.css").read_text(encoding="utf-8")
        self.assertNotRegex(css, r"(?i)logo")
        self.assertNotRegex(" ".join(self.pack["glyphs"]), r"(?i)logo")

    def test_partial(self):  # C12
        css = (SHARED / "packs" / "perq" / "pack.css").read_text(encoding="utf-8")
        self.assertIn('@import "../_partials/one-bit.css";', css)

    def test_retro_group_place(self):  # C1, R-PACK-008.C9: directly after xerox-alto
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        self.assertEqual(retro[retro.index("xerox-alto"):][:3], ["xerox-alto", "perq", "xerox-star"])

    def test_desktop_example(self):  # C8
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entry = next(p for p in index if p.get("packs") == ["perq"])
        self.assertEqual(entry["id"], "perq-desktop")
        self.assertEqual((entry["device"], entry["chrome"]), ("desktop", "none"))
        self.assertTrue(entry["title"].startswith("PERQ POS: "), entry["title"])
        src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
        self.assertEqual(re.findall(r'MenuItem\("([^"]+)"\)', src), self.COMMANDS)
        self.assertNotIn(".highlighted()", src)  # the cursor is on the scroll bar, so no command is inverted
        self.assertIn("variant: .listing", src)
        # no line runs over the screen's 84 columns, and the count is the number of files listed
        lines = re.findall(r'ShellLine\("([^"]*)"', src)
        self.assertLessEqual(max(len(line) for line in lines), 84)
        files = [f for line in re.findall(r'ShellLine\("([^"]*)", variant: \.listing\)', src) for f in line.split("\\t")]
        self.assertIn(f"{len(files)} files found.", lines)
        self.assertNotIn('import "', src)
        # no colour written in the pattern
        self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,8}\b", src), [])
        self.assertNotRegex(src, r"\.(fill|stroke|foregroundColor|foregroundStyle|background|border|tint)\(")

    #: C9: the examples in index order, the program each title names and the parts each holds.
    EXAMPLES = (
        ("perq-desktop", "the command screen", ("PerqScreen",)),
        ("perq-running", "DP, the Drawing Package", (
            "DrawingPackage", "PerqWindow(", "variant: .magnified", "CircuitChip(", "PinRow(", "Wire()", "SignalName(",
            "LogicGate(", "ButtonLegend", 'StatusLine("c: COPY")', 'StatusLine("input DP file: ')),
        ("perq-pepper", "Pepper", (
            "Pepper(time:", "PepperStatus", 'PepperField("Search", "', 'PepperField("Replace"', 'PepperField("Kill"',
            'PepperField("Select", "', "PepperFile(", "program ", ".selected()", "caret: true")),
        ("perq-font-editor", "the Font Editor", (
            "FontEditor {", "FontEditor - V3.4", "FontGrid", "FontPixels()", "FontWidthLine()", 'OptionBox("COMMAND")',
            'OptionBox("MODE")', 'OptionBox("FIXED WIDTH")', "ConfirmBox", 'OptionBox("FONT HT")', "ArrowPad()",
            'PosWindow("FONT FILE NAME")', 'PosWindow("COMMENT"', 'OptionBox("CHAR")', "FontLabels", "FontTable")),
    )
    #: C9: the Font Editor's commands, in the order its panel lists them.
    FONT_COMMANDS = ["ALL BLACK", "ALL WHITE", "ALL INVERT", "BOX", "CHAR READ", "GET FONT FILE", "INIT", "JOIN", "LINE",
                     "PUT FONT FILE", "CIRCLE", "CHAR WRITE", "QUIT"]

    @staticmethod
    def _pattern(pid: str) -> str:
        return (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")

    def test_examples(self):  # C8, C9
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        own = [p for p in index if "perq" in p.get("packs", [])]
        self.assertEqual([p["id"] for p in own], [e[0] for e in self.EXAMPLES])
        for entry, (pid, program, needles) in zip(own, self.EXAMPLES):
            with self.subTest(pattern=pid):
                self.assertEqual((entry["packs"], entry["device"], entry["chrome"]), (["perq"], "desktop", "none"))
                self.assertTrue(entry["title"].startswith("PERQ POS: "), entry["title"])
                self.assertIn(program, entry["title"])
                src = self._pattern(pid)
                for needle in needles:
                    self.assertIn(needle, src)
                # no colour written in the pattern
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{6}\b", src), [])
                self.assertNotRegex(src, r"\.(fill|stroke|foregroundColor|foregroundStyle|background|border|tint)\(")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="perq", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_dp_shows_one_drawing_twice(self):  # C9: the window behind enlarged, the one in front not
        src = self._pattern("perq-running")
        screen = src[src.index("DrawingPackage"):]
        back, front = screen.split("PerqWindow(")[1:]
        self.assertIn("variant: .magnified", back)
        self.assertNotIn("variant:", front.split("{")[0])
        name = re.match(r'"([^"]+)\.dp"', back).group(1)
        self.assertTrue(front.startswith(f'"{name}.dp"'))
        self.assertIn(f'StatusLine("input DP file: {name}")', src)

    def test_pepper_holds_a_pascal_program(self):  # C9
        src = self._pattern("perq-pepper")
        lines = re.findall(r'PepperLine\("((?:[^"\\]|\\.)*)"', src)
        self.assertTrue(lines[0].startswith("program "))
        self.assertTrue(lines[-1].startswith("end."))
        self.assertLessEqual(max(map(len, lines)), 81)  # the text's width, in columns
        self.assertLessEqual(len(lines), 70)  # its height, in lines
        # the selection is whole lines, and Pepper's Select holds it
        chosen = re.findall(r'PepperLine\("([^"]*)"\)\.selected\(\)', src)
        self.assertEqual(len(chosen), 1)
        self.assertEqual(re.search(r'PepperField\("Select", "([^"]*)"\)', src).group(1), chosen[0].strip())
        self.assertTrue(any(re.search(r'PepperField\("Search", "([^"]*)"\)', src).group(1) in line for line in lines))

    def test_font_editor_panels_agree(self):  # C9: the panels tell the letter that is enlarged and inverted in the font
        src = self._pattern("perq-font-editor")
        panel = re.search(r'OptionBox\("COMMAND"\) \{(.*?)\}', src, re.S).group(1)
        self.assertEqual(re.findall(r'MenuItem\("([^"]+)"\)', panel), self.FONT_COMMANDS)
        value = lambda box: re.search(rf'OptionBox\("{box}"\) \{{ Text\("\s*(\S+)\s*"\)', src).group(1)
        letter = value("ASC")
        self.assertEqual(value("ORD"), f"#{ord(letter):o}")
        confirm = re.search(r"ConfirmBox \{(.*?)\}", src).group(1)
        self.assertEqual(re.findall(r'"([^"]+)"', confirm), ["YES", "NO"])
        html = render(src, RenderOptions(pack="perq", device="desktop", chrome="none")).html
        cells = re.findall(r'<span class="mkd-text" data-el="FontChar"([^>]*)>([^<]*)<', html)
        chosen = [i for i, (attrs, _) in enumerate(cells) if 'data-selected="true"' in attrs]
        # a font starts at the code 0, so a character's place in the table is its code
        self.assertEqual(chosen, [ord(letter)])
        self.assertEqual(cells[ord(letter)][1], letter)
        for i, (_, char) in enumerate(cells):
            shown = html_unescape(char).strip()
            self.assertIn(shown, ("", chr(i)))
            self.assertEqual(bool(shown), i > 32)

    def test_site_page(self):  # C9, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "perq.md").read_text(encoding="utf-8")
        for pid in ("perq-desktop", "perq-running"):
            self.assertIn(self._pattern(pid).strip(), page, pid)

    def test_no_shared_example_is_left_out(self):  # C10, R-PACK-031.C6
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("perq", entry.get("omit", []))
                    self.assertNotIn("perq", entry.get("variants", {}))


if __name__ == "__main__":
    unittest.main()
