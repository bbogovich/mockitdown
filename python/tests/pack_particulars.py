"""Shared by the test files of the web and themed packs without a requirement of their own (R-PACK-008.C4):
test_web_<pack>.py and test_themed_<pack>.py. Each file names what is particular to its pack (its imports, its
theme's tokens, the elements under its framework's own names, its font, attribute and modifier aliases) and this
mixin checks them. Expected values are written by hand in each file from the framework's documentation. The name
keeps test discovery from collecting it.
"""

import json
import re

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, _pack_json
from mockitdown import RenderOptions, render, stylesheet


def _reference(pid: str) -> dict:
    return json.loads((SHARED / "reference" / f"{pid}.json").read_text(encoding="utf-8"))


def _body(html: str) -> str:
    """The rendered screen without the figure around it (whose label and attributes differ by source)."""
    return re.sub(r"^.*?<div class=\"mkd-screen\">", "", html, flags=re.S)


class PackParticularChecks:
    """A test class mixes it in with ``unittest.TestCase`` and sets the attributes below."""

    PACK = ""
    #: (name, version) as the pack declares them.
    IDENTITY: tuple[str, str] = ("", "")
    #: Its import names, in order: `import <module>` selects the pack.
    MODULES: tuple[str, ...] = ()
    DEVICE = "desktop"
    HIDDEN = False
    #: token: (light value, dark value), the theme's documented values.
    TOKENS: dict[str, tuple[str, str]] = {}
    #: Elements under the framework's own names: name to the role it stands on.
    ELEMENTS: dict[str, str] = {}
    #: The framework's type scale: alias to the shared text style it draws as.
    FONTS: dict[str, str] = {}
    #: (source with the framework's spelling, source with the shared one): both render the same.
    SAME: tuple[tuple[str, str], ...] = ()
    #: (source, text the rendering contains): a modifier of the framework's and the attribute it sets.
    MODIFIERS: tuple[tuple[str, str], ...] = ()

    @classmethod
    def setUpClass(cls):
        cls.pack = _pack_json(cls.PACK)
        cls.ref = {e["name"]: e for e in _reference(cls.PACK)["elements"]}

    def _render(self, src, **options):
        res = render(src, RenderOptions(pack=self.PACK, **{"device": "fit", **options}))
        self.assertEqual([str(d) for d in res.diagnostics], [], src)
        return res

    def test_identity(self):
        p = self.pack
        self.assertEqual((p["name"], p["version"]), self.IDENTITY)
        self.assertEqual(p["device"], self.DEVICE)
        self.assertEqual(bool(p.get("hidden")), self.HIDDEN)

    def test_imports_select_the_pack(self):
        self.assertEqual(tuple(self.pack["modules"]), self.MODULES)
        for module in self.MODULES:
            with self.subTest(module=module):
                res = render(f'import {module}\nText("Hi")', RenderOptions(device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertEqual(res.screen.pack.id, self.PACK)

    def test_modules_are_its_own(self):  # no other pack answers to these imports
        for path in sorted((SHARED / "packs").glob("*/pack.json")):
            other = json.loads(path.read_text(encoding="utf-8"))
            if other["id"] != self.PACK:
                self.assertFalse(set(other.get("modules", [])) & set(self.MODULES), other["id"])

    def test_tokens(self):
        light = self.pack["tokens"]["light"]
        dark = {**light, **self.pack["tokens"]["dark"]}
        css = stylesheet(["base", self.PACK])
        dark_rule = re.search(r'\.mkd-pack-%s \.mkd-frame\[data-appearance="dark"\]\{([^}]*)\}' % re.escape(self.PACK),
                              css)
        self.assertIsNotNone(dark_rule)
        for token, (lv, dv) in self.TOKENS.items():
            with self.subTest(token=token):
                self.assertEqual((light[token], dark[token]), (lv, dv))
                if token in self.pack["tokens"]["dark"]:  # the stylesheet drops the space after a comma
                    self.assertIn(f"--mkd-{token}:{dv.replace(', ', ',')};", dark_rule.group(1))

    def test_elements(self):
        for name, role in self.ELEMENTS.items():
            with self.subTest(element=name):
                self.assertEqual(self.pack["elements"][name]["role"], role)
                self.assertTrue(self.pack["elements"][name].get("doc", "").strip(), "doc line")  # C4
                html = self._render(self.ref[name]["sample"]).html
                self.assertIn(f'data-el="{name}"', html)

    def test_fonts(self):
        self.assertEqual({k: v for k, v in self.pack.get("fonts", {}).items() if k in self.FONTS}, self.FONTS)
        for alias, style in self.FONTS.items():
            with self.subTest(font=alias):
                # Tailwind's 2xl and Prime's text-xl are no names, so they are written as a string
                font = f".{alias}" if alias.isidentifier() else f'"{alias}"'
                html = self._render(f'Text("Aa").font({font})').html
                self.assertIn(f'data-font="{style}"', html)

    def test_same(self):
        for theirs, ours in self.SAME:
            with self.subTest(source=theirs):
                self.assertEqual(_body(self._render(theirs).html), _body(self._render(ours).html))

    def test_modifiers(self):
        for src, needle in self.MODIFIERS:
            with self.subTest(source=src):
                self.assertIn(needle, self._render(src).html)
