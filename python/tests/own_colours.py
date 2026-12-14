"""The checks shared by the packs whose colours are their own approximations of a design system's (ADR-26.D5): the
values come from the pack's recipe in `tools/pack_colours.py`, they keep WCAG 2.2 AA's contrast, and no file names a
token of the original. The name keeps test discovery from collecting it.
"""

import importlib.util
import re

from tests.helpers import ROOT
from tests.retro_helpers import SHARED, _pack_json

_spec = importlib.util.spec_from_file_location("pack_colours", ROOT / "tools" / "pack_colours.py")
pack_colours = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(pack_colours)

COLOUR = re.compile(r"#[0-9a-fA-F]{3,8}\b|\b(?:rgb|hsl|oklch)a?\([^)]*\)")


class OwnColourChecks:
    """A test class mixes it in with ``unittest.TestCase`` and sets the class attributes below."""

    PACK = ""
    #: Token pairs as the stylesheet puts them together, (ink, ground): text, 4.5:1.
    TEXT_PAIRS: tuple[tuple[str, str], ...] = ()
    #: The same for a control's outline or shape and for symbols, 3:1.
    SHAPE_PAIRS: tuple[tuple[str, str], ...] = ()
    #: Texts no file of the pack may hold: how the original names its tokens. Write each in two parts, or the test
    #: file itself would hold it.
    FORBIDDEN_NAMES: tuple[str, ...] = ()
    #: Custom properties of `pack.css` that hold a drawing with the mark's own colours.
    MARKS: tuple[str, ...] = ()

    def test_colours_are_the_rules(self):
        have = _pack_json(self.PACK)["tokens"]
        recipe = pack_colours.RECIPES[self.PACK]
        for appearance in ("light", "dark"):
            want = pack_colours.tokens(recipe, appearance)
            for token, value in want.items():
                self.assertEqual(have[appearance].get(token), value, f"{appearance} {token}")
            # and every token that holds a colour is one of them
            self.assertEqual({t for t, v in have[appearance].items() if COLOUR.search(v)} - set(want), set(), appearance)

    def test_stylesheet_holds_no_colour_of_its_own(self):  # only tokens, pure white and black, and the mark
        css = re.sub(r"/\*.*?\*/", "", (SHARED / "packs" / self.PACK / "pack.css").read_text(encoding="utf-8"), flags=re.S)
        for mark in self.MARKS:
            css, found = re.subn(rf'{mark}: url\("[^"]*"\);', "", css)
            self.assertGreater(found, 0, mark)
        self.assertLessEqual(set(COLOUR.findall(css)), {"#fff", "#000"})

    def test_glyphs_hold_no_colour_of_their_own(self):  # a glyph's colours are the text's, a token's or white
        for name, body in _pack_json(self.PACK).get("glyphs", {}).items():
            self.assertLessEqual(set(COLOUR.findall(body)), {"#ffffff"}, name)

    def test_contrast(self):
        for appearance, tokens in _pack_json(self.PACK)["tokens"].items():
            tokens = {**tokens, "white": "#ffffff", "black": "#000000"}
            for pairs, least in ((self.TEXT_PAIRS, 4.5), (self.SHAPE_PAIRS, 3.0)):
                self.assertTrue(pairs)
                for ink, ground in pairs:
                    with self.subTest(appearance=appearance, ink=ink, ground=ground):
                        self.assertGreaterEqual(pack_colours.contrast(tokens[ink], tokens[ground]), least)

    def test_names_nothing_of_the_original(self):
        pack = self.PACK
        site = ROOT / "examples" / "site" / "docs"
        files = [p for p in (SHARED / "packs" / pack).rglob("*") if p.is_file()]
        files += [*(SHARED / "packs" / "_partials").glob(f"{pack}*"), *(SHARED / "patterns").glob(f"{pack}*"),
                  *(SHARED / "conformance").glob(f"*{pack}*"), SHARED / "patterns" / "index.json",
                  SHARED / "reference" / f"{pack}.json", site / "packs" / f"{pack}.md", site / "reference" / f"{pack}.md",
                  *(ROOT / "tools").rglob("*.py"), *(ROOT / "tests").glob("*.py"),
                  *(ROOT.parent / "typescript" / "tests").rglob("*.mjs"), *(ROOT.parent / "typescript" / "tests").rglob("*.ts"),
                  ROOT / "README.md", ROOT.parent / "README.md", ROOT.parent / "typescript" / "README.md"]
        self.assertGreater(len(files), 20)
        self.assertTrue(self.FORBIDDEN_NAMES)
        for file in files:
            text = file.read_text(encoding="utf-8")
            for name in self.FORBIDDEN_NAMES:
                self.assertNotIn(name, text, file.relative_to(ROOT.parent))
