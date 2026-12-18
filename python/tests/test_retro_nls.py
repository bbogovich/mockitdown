"""The retro pack nls, as its requirement's test cases name it; the shared checks are in retro_helpers.py.

Expected values are written by hand from the requirement's clauses, never read back from the pack.
"""

import json
import re
import unittest

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, RetroPackChecks, _pack_json
from mockitdown import RenderOptions, render


class NlsPackTests(RetroPackChecks, unittest.TestCase):
    """R-PACK-032 TC-1 step 1: the 1968 oN-Line System, and only what its display could show."""

    PACK = "nls"
    #: Every own element declares a sample in the pack's terms, so the gallery shows no modern stand-in.
    SAMPLED = ("Display", "Screen", "DisplayArea", "Window", "SplitScreen", "FeedbackLine", "CommandFeedback",
               "Echo", "CommandWord", "ViewSpec", "Register", "SystemMessage", "StatementFile", "Outline",
               "Statement", "StatementLink", "FileLink", "Marker", "Bug", "PartnerBug", "CommandButton", "Chord",
               "Drawing", "Stroke", "Node", "RouteMap", "VideoInset", "Heading", "Caption", "Rule")
    EXAMPLE_NEEDLES = ("Display(", "FeedbackLine(", "StatementFile", "Statement(", "Register(")  # C5
    #: C2: the field, the character colour and its intensified level, per appearance.
    PALETTE = {"light": ["#1d201e", "#d3d7cf", "#eef1ea"], "dark": ["#060706", "#f1f4ee", "#ffffff"]}
    #: C4 and C5, in gallery order: the bare display and the session first, then the demonstration's screens.
    EXAMPLES = ("nls-desktop", "nls-running", "nls-shopping-list", "nls-three-views", "nls-jump-link",
                "nls-mid-command", "nls-shared-screen", "nls-route-map", "nls-structure-diagram", "nls-video-session")
    #: What each example must show (C4, C5).
    NEEDLES = {
        "nls-desktop": ("Display(", "FeedbackLine(", 'Register("ARC 940")'),
        "nls-running": ("SplitScreen", "DisplayArea(", "Bug()", "PartnerBug()", "VideoInset("),
        "nls-shopping-list": ("StatementFile", "Bug()", "StatementLink("),
        "nls-three-views": ("SplitScreen", "levels: 1", "lines: 1", "numbers: false"),
        "nls-jump-link": ("SplitScreen(orientation: .vertical)", "FileLink(", 'FeedbackLine("JUMP LINK")'),
        "nls-mid-command": ('FeedbackLine("DELETE WORD")', "Chord(", "Bug()"),
        "nls-shared-screen": ("Bug()", "PartnerBug()", "SplitScreen"),
        "nls-route-map": ("RouteMap(", "route: true"),
        "nls-structure-diagram": ("Drawing", "Node(", "Stroke("),
        "nls-video-session": ('VideoInset(', ".variant(.overlay)"),
    }

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json("nls")
        cls.index = json.loads((SHARED / "patterns" / "index.json").read_text(encoding="utf-8"))["patterns"]

    def _levels(self, appearance):
        """The colours of C1: the palette, transparent, and any palette colour or black at a lower alpha."""
        palette = self.PALETTE[appearance]
        rgb = {tuple(int(c[i:i + 2], 16) for i in (1, 3, 5)) for c in palette} | {(0, 0, 0)}
        def ok(value):
            v = value.strip().lower()
            if v in palette or v in ("transparent", "none", "currentcolor"):
                return True
            m = re.fullmatch(r"rgb\((\d+) (\d+) (\d+) / (0?\.\d+)\)", v)
            return bool(m) and tuple(int(x) for x in m.groups()[:3]) in rgb
        return ok

    def test_period(self):  # C2
        period = self.pack["period"]
        self.assertEqual(period["palette"], self.PALETTE)
        self.assertEqual(period["icons"], {})
        self.assertEqual(period["iconFallback"], "text")
        self.assertEqual(period["imagery"], "placeholder")
        self.assertNotIn("glyphs", self.pack)

    def test_tokens_are_one_colour_at_its_levels(self):  # C1
        base = json.loads((SHARED / "packs" / "base" / "pack.json").read_text(encoding="utf-8"))["tokens"]["light"]
        for appearance in ("light", "dark"):
            ok = self._levels(appearance)
            tokens = {**self.pack["tokens"]["light"], **self.pack["tokens"].get(appearance, {})}
            for key in base:  # every colour token of the core vocabulary is set by the pack
                if isinstance(base[key], str) and re.match(r"#|rgb", base[key]):
                    self.assertIn(key, tokens, key)
            for key, value in tokens.items():
                if isinstance(value, str) and re.match(r"#|rgb", value.strip()):
                    with self.subTest(appearance=appearance, token=key):
                        self.assertTrue(ok(value), value)

    def test_icons_are_bracketed_words(self):  # C1, C2
        res = render('HStack { Image(systemName: "gear"); Button(action: {}) { Image(systemName: "trash") } }',
                     RenderOptions(pack="nls", device="fit"))
        self.assertEqual([str(d) for d in res.diagnostics], [])
        self.assertNotIn("<svg", res.html.split('class="mkd-screen"', 1)[1])
        self.assertIn('<span class="mkd-icon mkd-icon--text"', res.html)
        css = (SHARED / "packs" / "nls" / "pack.css").read_text(encoding="utf-8")
        self.assertIn('.mkd-icon--text::before { content: "["', css)

    def test_shared_patterns_omit_nls(self):  # C3
        for entry in self.index:
            if "packs" not in entry:
                with self.subTest(pattern=entry["id"]):
                    self.assertIn("nls", entry.get("omit", []))

    def test_examples(self):  # C4, C5
        entries = [p for p in self.index if "nls" in p.get("packs", [])]
        self.assertEqual(tuple(p["id"] for p in entries), self.EXAMPLES)
        for entry in entries:
            with self.subTest(pattern=entry["id"]):
                self.assertEqual(entry["packs"], ["nls"])
                self.assertEqual(entry["file"], entry["id"] + ".mockitdown")
                self.assertEqual(entry.get("chrome"), "none")
                src = (SHARED / "patterns" / entry["file"]).read_text(encoding="utf-8")
                for needle in self.NEEDLES[entry["id"]]:
                    self.assertIn(needle, src)
                self.assertNotIn('import "', src)
                for appearance in ("light", "dark"):
                    res = render(src, RenderOptions(pack="nls", device=entry.get("device"), chrome="none",
                                                    appearance=appearance))
                    self.assertEqual([str(d) for d in res.diagnostics], [], appearance)

    def test_samples_show_no_picture_swatch_or_gradient(self):  # C1
        reference = json.loads((SHARED / "reference" / "nls.json").read_text(encoding="utf-8"))
        tokens = {a: {**self.pack["tokens"]["light"], **self.pack["tokens"].get(a, {})} for a in ("light", "dark")}
        for el in reference["elements"]:
            for key in ("sample", "variants_sample"):
                if not el.get(key):
                    continue
                with self.subTest(element=el["name"], sample=key):
                    html = render(el[key], RenderOptions(pack="nls", device="fit")).html
                    self.assertNotIn("<img", html)
                    self.assertNotIn("gradient(", html)
                    for style in re.findall(r'style="([^"]*)"', html):
                        self.assertNotRegex(style, r"#[0-9a-fA-F]{3,8}\b|rgb\(")
                        for name in re.findall(r"var\(--mkd-([a-z0-9-]+)\)", style):
                            for appearance in ("light", "dark"):
                                value = tokens[appearance].get(name)
                                if value is not None and re.match(r"#|rgb", value):
                                    self.assertTrue(self._levels(appearance)(value), f"{name}: {value}")

    def test_swatches_are_line_drawings(self):  # C1: a colour is drawn as an outlined box, never filled
        css = (SHARED / "packs" / "nls" / "pack.css").read_text(encoding="utf-8")
        for needle in (".mkd-color", ".mkd-swatches", ".mkd-picture", ".mkd-chart__bar", ".mkd-toggle", ".mkd-slider",
                       ".mkd-progress"):
            self.assertIn(needle, css)

    def test_example_site_page_shows_every_example(self):  # C6, R-PACK-008.C10
        page = (ROOT / "examples" / "site" / "docs" / "retro" / "nls.md").read_text(encoding="utf-8")
        for pid in self.EXAMPLES:
            with self.subTest(pattern=pid):
                body = (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8").strip()
                self.assertIn(body, page)
        self.assertNotIn('import "nls/console"', page)

    @staticmethod
    def _outline(source):
        """The statements of a source's first StatementFile, by their NLS numbers (1, 1a, 1b, 2, ...)."""
        start = source.index("StatementFile(")
        numbers, path, depth, open_at = {}, [], 0, []
        for line in source[start:].splitlines()[1:]:
            match = re.match(r"\s*Statement\(\"([^\"]*)\"\)", line)
            if match:
                level = len(open_at)
                path = path[:level] + [path[level] + 1 if len(path) > level else 1]
                parts = [str(n) if i % 2 == 0 else chr(ord("a") + n - 1) for i, n in enumerate(path)]
                numbers["".join(parts)] = match.group(1)
            if line.rstrip().endswith("{") and match:
                open_at.append(depth)
            depth += line.count("{") - line.count("}")
            while open_at and depth <= open_at[-1]:
                open_at.pop()
            if depth < 0:
                break
        return numbers

    def test_second_view_names_the_statement_it_shows(self):  # C4, #235
        """A second area viewing "<ARC>PLAN, <n>" shows statement n's own branch, and a link at a statement's end
        names another statement of the file: the History's copy (#224) and the pack's examples agree."""
        sources = {pid: (SHARED / "patterns" / f"{pid}.mockitdown").read_text(encoding="utf-8")
                   for pid in ("nls-running", "nls-shared-screen")}
        history = (ROOT / "examples" / "site" / "docs" / "history" / "research.md").read_text(encoding="utf-8")
        sources["history/research.md"] = history[history.index('```mockitdown pack="nls"'):]
        for name, source in sources.items():
            with self.subTest(source=name):
                plan = self._outline(source)
                self.assertEqual(plan["1"], "Saturday: fair for the school")
                for view in re.finditer(r'DisplayArea\("<ARC>PLAN, (\d[a-z0-9]*)"', source):
                    shown = self._outline(source[view.start():])
                    first_word = re.split(r"\W", shown["1"])[0]
                    self.assertIn(first_word, plan.get(view.group(1), ""), f"PLAN, {view.group(1)} shows {shown['1']!r}")
                for number, text in plan.items():
                    link = re.search(r"\((\d[a-z0-9]*)\)$", text)
                    if link:
                        self.assertIn(link.group(1), plan)
                        self.assertNotEqual(link.group(1), number)


if __name__ == "__main__":
    unittest.main()
