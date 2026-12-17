"""The retro pack news, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import itertools
import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class NewsPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-039 TC-1 steps 1 and 4, TC-2 step 1: Sun's NeWS 1.1 (1988) with the Lite toolkit and its root menu."""

    PACK = "news"
    #: C8: the elements the pack must define; each shows its job only through a declared sample.
    ELEMENTS = ("NewsDesktop", "LiteWindow", "ScrollWindow", "LiteIcon", "LiteMenu", "MenuItem", "RootMenu", "Terminal",
                "Console", "RoundClock", "LoadAverage", "LiteButton", "Backgammon", "BackgammonPanel",
                "BackgammonBoard", "BackgammonPoint", "ColorCube", "ItemPanel", "CycleItem", "ArrayItem", "SliderItem",
                "TextItem", "MessageItem")
    SAMPLED = ELEMENTS
    EXAMPLE_NEEDLES = ("import NeWS", "NewsDesktop", "Console", "LoadAverage(", "RoundClock(", "LiteIcon(", "RootMenu",
                       'LiteMenu("Applications", open: true)', 'LiteMenu("Clocks", open: true)',
                       'MenuItem("Plain (seconds)")', 'MenuItem("Fancy").highlighted()')
    #: C11: five levels of red and blue, nine of green.
    RED_BLUE = ("00", "3f", "7f", "bf", "ff")
    GREEN = ("00", "1f", "3f", "5f", "7f", "9f", "bf", "df", "ff")
    PALETTE = {f"#{r}{g}{b}" for r, g, b in itertools.product(RED_BLUE, GREEN, RED_BLUE)}
    NOTICE = ("Sun, NeWS and SunView were trademarks of Sun Microsystems, Inc., since 2010 part of Oracle; Sun is a "
              "trademark of Oracle and/or its affiliates.")  # C13
    ROOT = ("Applications", "Demos", "All Windows", "SunView1", "User Interface", "Repair", "Exit NeWS")  # C7

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("news")
        cls.css = (SHARED / "packs" / "news" / "pack.css").read_text(encoding="utf-8")

    def _html(self, src: str) -> str:
        res = render(src, RenderOptions(pack="news", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res.html

    def test_identity(self):  # C1
        self.assertEqual(self.pack["id"], "news")
        for words in ("Sun", "NeWS 1.1", "1988", "Lite toolkit"):
            self.assertIn(words, self.pack["framework"])
        self.assertEqual(self.pack["version"], "NeWS 1.1")
        self.assertEqual(self.pack["modules"], ["NeWS", "SunNeWS", "LiteToolkit"])

    def test_screen(self):  # C2
        self.assertEqual(self.pack["device"], "desktop")
        for form in ("desktop", "wide", "tablet", "phone"):
            self.assertEqual(self.pack["sizes"][form], [1152, 900], form)
            self.assertEqual(self.pack["chrome"][form], "none", form)
        self.assertEqual(self.pack["sizes"]["window"], [640, 480])
        self.assertEqual(self.pack["chrome"]["window"], "window")
        self.assertIn("--mkd-w:1152;--mkd-h:900", render('Text("x")', RenderOptions(pack="news")).html)

    def test_tokens(self):  # C3
        light, dark = self.pack["tokens"]["light"], self.pack["tokens"]["dark"]
        self.assertEqual(dark, light)  # NeWS had no dark appearance
        for name, value in {"desktop": "#3f9fbf", "bg": "#ffffff", "fg": "#000000", "frame": "#000000",
                            "menu-bg": "#ffffff", "menu-fg": "#000000", "menu-shadow": "#7f7f7f",
                            "hilite-bg": "#000000", "hilite-fg": "#ffffff", "trough": "#bfbfbf",
                            "clock-rim": "#bfbfbf", "clock-hand": "#7f9fff", "clock-mark": "#ffff00",
                            "board": "#bf9f7f", "board-point": "#7f3f00", "piece-light": "#bf7f00",
                            "piece-dark": "#3f1f00"}.items():
            self.assertEqual(light[name], value, name)
        base = _pack_json("base")["tokens"]["light"]
        colours = {k for k, v in base.items() if re.match(r"#|rgb|linear-gradient", str(v))}
        self.assertEqual(sorted(colours - set(light)), [])
        hexes = {v.lower() for v in light.values() for v in re.findall(r"#[0-9a-fA-F]{3,8}\b", str(v))}
        self.assertEqual(sorted(hexes - self.PALETTE), [])
        for name, value in light.items():
            self.assertNotRegex(str(value), r"rgba?\(|hsl|color-mix", name)
        self.assertRegex(light["font"], r"^Times, .*, serif$")
        self.assertRegex(light["font-mono"], r"^Courier, .*, monospace$")

    def test_elements_and_modifiers(self):  # C8
        for name in self.ELEMENTS:
            self.assertIn(name, self.pack["elements"])
        for call, attr in (('MenuItem("Move").highlighted()', 'data-state="hover"'),
                           ('MenuItem("Clocks").submenu()', 'data-kind="submenu"'),
                           ('LiteWindow("Go") { Text("x") }.closed()', 'data-state="closed"')):
            self.assertIn(attr, self._html(call))

    def test_defaults(self):  # C7, C8: what a part says when it is told nothing
        for call, text in (("Console()", "Console"), ('Terminal("$ ls")', "sun terminal emulator"),
                           ("ColorCube()", "32 Hues &amp; 10 Saturations at Intensity= 1"),
                           ("Backgammon()", "Backgammon"), ('LoadAverage()', "load average")):
            self.assertIn(text, self._html(call), call)
        words = re.search(r'content: "(Applications[^"]+)"', self.css).group(1)
        self.assertEqual([w.strip() for w in words.split("\\a ")], [f"{w} =>" for w in self.ROOT])

    def test_the_lite_glyphs_are_one_drawing(self):  # the window control and the glyph of the same name
        for glyph in ("closeControl", "stretchControl"):
            d = re.search(r' d="([^"]+)"', self.pack["glyphs"][glyph])
            self.assertIsNotNone(d, glyph)

    def test_period(self):  # C11, R-PACK-031.C1
        period = self.pack["period"]
        self.assertEqual(len(period["palette"]), 225)
        self.assertEqual(set(period["palette"]), self.PALETTE)
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "dither-palette")
        for name in ("closeControl", "stretchControl", "workstation", "pointer", "arrowUp", "arrowDown", "arrowLeft",
                     "arrowRight"):
            self.assertIn(name, self.pack["glyphs"])
        for core, own in (("arrow.right", "arrowRight"), ("arrow.left", "arrowLeft"), ("arrow.up", "arrowUp"),
                          ("arrow.down", "arrowDown"), ("cursorarrow", "pointer"), ("desktopcomputer", "workstation"),
                          ("terminal", "workstation"), ("arrow.clockwise", "closeControl")):
            self.assertEqual(period["icons"].get(core), own, core)
        self.assertLessEqual(set(period["icons"].values()), set(self.pack["glyphs"]))
        # an icon NeWS drew no counterpart for is its word
        self.assertIn('data-icon="text">Settings<', self._html('Image(systemName: "gear")'))
        self.assertIn('data-icon="news:arrowRight"', self._html('Image(systemName: "arrow.right")'))

    def test_pictures_are_reduced_to_the_palette(self):  # C11, R-PACK-031.C10: the levels of each channel
        html = self._html('Image("data:image/gif;base64,R0lGODlhAQABAAAAACw=", alt: "Harbour")')
        self.assertIn('data-imagery="dither-palette">', html)
        five = " ".join(("0", "0.248", "0.499", "0.75", "1"))
        nine = " ".join(("0", "0.122", "0.248", "0.373", "0.499", "0.624", "0.75", "0.875", "1"))
        for channel, levels in (("R", five), ("G", nine), ("B", five)):
            self.assertIn(f'<feFunc{channel} type="discrete" tableValues="{levels}"/>', html)

    def test_no_sun_logo(self):  # C13: the reference shows none
        self.assertEqual(self.pack["trademarks"], self.NOTICE)
        for name in (*self.pack["glyphs"], *self.pack["elements"]):
            self.assertNotRegex(name, r"(?i)logo|^sun")
        self.assertNotRegex(self.css, r"(?i)logo")
        self.assertNotRegex(self.css, r"url\((?!\"data:image/svg\+xml,)")
        self.assertNotIn("<image", self.css)

    def test_retro_group_place(self):  # C1, R-PACK-008.C9: directly after geos
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        retro = next(g["packs"] for g in index["groups"] if g["title"] == "Retro")
        # apple2-desktop (1986, R-PACK-052.C1) stands between news and win2
        self.assertEqual(retro[retro.index("geos"):][:4], ["geos", "news", "apple2-desktop", "win2"])

    def test_desktop_example(self):  # C9
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        entry = next(p for p in index if p.get("packs") == ["news"])
        self.assertEqual(entry["id"], "news-desktop")
        self.assertEqual((entry["device"], entry["chrome"]), ("desktop", "none"))
        self.assertTrue(entry["title"].startswith("NeWS: "), entry["title"])
        src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
        # the manual's words: the root menu, Applications and Clocks (news_server(1))
        self.assertEqual(re.findall(r'(?:MenuItem|LiteMenu)\("([^"]+)"', src),
                         ["Applications", "Terminals", "Clocks", "Plain", "Plain (seconds)", "Fancy", "Fancy (seconds)",
                          "Load Average", "Calculator", "Journal", *self.ROOT[1:]])
        self.assertEqual(src.count(".highlighted()"), 1)
        self.assertNotIn('import "', src)
        # no colour written in the pattern
        self.assertEqual(re.findall(r"#[0-9a-fA-F]{3,8}\b", src), [])
        self.assertNotRegex(src, r"\.(fill|stroke|foregroundColor|foregroundStyle|background|border|tint)\(")

    #: C9, C10: the examples in index order, what each title names and the parts each holds.
    BUTTONS = ("Double", "Accept Double", "Refuse Double", "Show Last Move", "Redo Move", "Redo Entire Move", "Forfeit",
               "Quit", "New Game")
    EXAMPLES = (
        ("news-desktop", "the root menu", ("RootMenu {", "Console {", "LoadAverage(", "RoundClock(", "LiteIcon(")),
        ("news-running", "Backgammon", ("LiteIcon(", "LoadAverage(", "RoundClock(", "ColorCube()", "Console {",
                                        "Backgammon {", "BackgammonPanel {", "BackgammonBoard(", "Terminal(")),
        ("news-backgammon", "Backgammon", ("LiteIcon(", "RoundClock(", "Backgammon {", "BackgammonPanel {", "Divider()",
                                           'Text("Color: Gold")', "BackgammonBoard(")),
        ("news-terminal", "psh", ("LiteWindow(\"Rosette\")", "Circle()", "Terminal(", "executive",
                                  "Welcome to NeWS Version 1.1")),
    )

    @staticmethod
    def _pattern(pid: str) -> str:
        return (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")

    def test_examples(self):  # C9, C10
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        own = [p for p in index if "news" in p.get("packs", [])]
        self.assertEqual([p["id"] for p in own], [e[0] for e in self.EXAMPLES])
        for entry, (pid, named, needles) in zip(own, self.EXAMPLES):
            with self.subTest(pattern=pid):
                self.assertEqual((entry["packs"], entry["device"], entry["chrome"]), (["news"], "desktop", "none"))
                self.assertTrue(entry["title"].startswith("NeWS: "), entry["title"])
                self.assertIn(named, entry["title"])
                src = self._pattern(pid)
                for needle in needles:
                    self.assertIn(needle, src)
                self.assertEqual(re.findall(r"#[0-9a-fA-F]{6}\b", src), [])  # no colour written in the pattern
                # the one stroke is in the text's colour, as 0 setgray is
                self.assertNotRegex(src, r"\.(fill|foregroundColor|foregroundStyle|background|border|tint)\(|\.stroke\((?!\.primary\))")
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="news", device="desktop", chrome="none", appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    #: Two games, move by move: whose pieces, the dice, then (from, to) as that player counts the points, 24 down to 1.
    OPENING = (("gold", (3, 1), ((8, 5), (6, 5))), ("brown", (4, 2), ((8, 4), (6, 4))))
    GAME = OPENING + (
        ("gold", (6, 1), ((13, 7), (8, 7))), ("brown", (5, 3), ((13, 8), (13, 10))),
        ("gold", (4, 2), ((8, 4), (6, 4))), ("brown", (6, 4), ((10, 4), (8, 4))),
        ("gold", (5, 3), ((13, 8), (8, 5))), ("brown", (5, 2), ((13, 8), (8, 6))),
    )

    def _play(self, plies) -> list[tuple[int, str]]:
        """The board after the plies, as its 24 points, the upper row from the left, then the lower."""
        start = {24: 2, 13: 5, 8: 3, 6: 5}
        sides = {"gold": dict(start), "brown": dict(start)}
        for who, dice, moves in plies:
            own, other = sides[who], sides["brown" if who == "gold" else "gold"]
            self.assertEqual(sorted(a - b for a, b in moves), sorted(dice))
            for a, b in moves:
                self.assertGreater(own.get(a, 0), 0, (who, dice, a))
                self.assertEqual(other.get(25 - b, 0), 0, (who, dice, b))  # neither blocked nor a hit: the bar stays empty
                own[a] -= 1
                own[b] = own.get(b, 0) + 1
        # Gold runs from the top right to the bottom right (gammontool(6)), Brown the other way
        board = []
        for gold in (*range(13, 25), *range(12, 0, -1)):
            g, b = sides["gold"].get(gold, 0), sides["brown"].get(25 - gold, 0)
            board.append((g, "gold") if g else (b, "brown") if b else (0, ""))
        return board

    def test_the_backgammon_games_are_legal(self):  # C10
        for pid, plies in (("news-running", self.OPENING), ("news-backgammon", self.GAME)):
            with self.subTest(pattern=pid):
                src = self._pattern(pid)
                points = re.findall(r"BackgammonPoint\((?:(\d), \.(gold|brown))?\)", src)
                board = [(int(n or 0), side) for n, side in points]
                self.assertEqual(board, self._play(plies))
                for side in ("gold", "brown"):
                    self.assertEqual(sum(n for n, s in board if s == side), 15)
                self.assertLessEqual(max(n for n, _ in board), 5)  # what a point of the board shows
                self.assertEqual(tuple(re.findall(r'LiteButton\("([^"]+)"\)', src)), self.BUTTONS)

    def test_the_psh_session(self):  # C10: the window is the one the program makes, and it shows what the program draws
        src = self._pattern("news-terminal")
        session = re.search(r'Terminal\("""\n(.*?)\n\s*"""', src, re.S).group(1)
        lines = [line.strip() for line in session.split("\n")]
        at = lines.index("heron% psh")
        self.assertEqual(lines[at:at + 3], ["heron% psh", "executive", "Welcome to NeWS Version 1.1"])
        for a, b in ("{}", "()"):
            self.assertEqual(session.count(a), session.count(b))
        self.assertEqual(session.count("gsave"), session.count("grestore"))
        for op in ("framebuffer /new DefaultWindow send def", "/PaintClient {", "1 fillcanvas 0 setgray",
                   "clippath pathbbox", "} win send", "/map win send"):
            self.assertIn(op, session)
        # the name and the sum the session prints
        self.assertEqual(lines[lines.index("win /FrameLabel get =") + 1], re.search(r"/FrameLabel \((\w+)\) def", session).group(1))
        petals = int(re.search(r"/petals (\d+) def", session).group(1))
        self.assertEqual(lines[lines.index("360 petals div =") + 1], str(360 // petals))
        # x y width height /reshape counts from the lower left corner of the 900-point screen
        x, y, w, h = map(int, re.search(r"(\d+) (\d+) (\d+) (\d+) /reshape win send", session).groups())
        self.assertRegex(src, rf"\.frame\(width: {w}, height: {h}\)\s+\.offset\(x: {x}, y: {900 - y - h}\)")
        # a petal: the arc's centre and radius, turned by the same step
        cx, cy, r = map(int, re.search(r"(\d+) (\d+) (\d+) 0 360 arc stroke", session).groups())
        self.assertEqual(cy, 0)
        self.assertIn(f"ForEach(0..<{petals})", src)
        self.assertIn(f"Circle().stroke(.primary).frame(width: {2 * r}, height: {2 * r}).offset(x: {cx})"
                      f".rotationEffect(.degrees({360 // petals} * i))", src)

    def test_the_file_systems_add_up(self):  # C10: a tenth is kept back, as 4.2BSD's df counts
        rows = re.findall(r"^\s*\S+\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)%", self._pattern("news-running"), re.M)
        self.assertEqual(len(rows), 3)
        for total, used, avail, percent in (tuple(map(int, r)) for r in rows):
            self.assertEqual(avail, total * 9 // 10 - used)
            self.assertEqual(percent, round(100 * used / (total * 9 // 10)))

    def test_the_numbers_on_the_board_are_the_score(self):  # gammontool(6); the capture has a 1 with all pieces on the board
        doc = self.pack["elements"]["BackgammonBoard"]["doc"]
        self.assertIn("score", doc)
        self.assertNotIn("borne", doc)

    def test_site_page(self):  # C10, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "news.md").read_text(encoding="utf-8")
        for pid in ("news-desktop", "news-running"):
            self.assertIn(self._pattern(pid).strip(), page, pid)

    def test_no_shared_example_is_left_out(self):  # C12, R-PACK-031.C6
        index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]
        for entry in index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertNotIn("news", entry.get("omit", []))
                    self.assertNotIn("news", entry.get("variants", {}))


if __name__ == "__main__":
    unittest.main()
