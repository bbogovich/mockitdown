"""Shared by the web-style packs' test files (chakra, mantine, fluent-web, ionic): the checks of the copied icon files
and of a pack's place, partial and conformance case. A test class mixes them in with ``unittest.TestCase`` and sets
the class attributes named in each. The name keeps test discovery from collecting it.
"""

import hashlib
import importlib.util
import json
import re
from urllib.parse import unquote_to_bytes

from tests.helpers import ROOT  # noqa: F401  (puts src on sys.path)
from tests.retro_helpers import SHARED, _pack_json
from mockitdown import RenderOptions, render, stylesheet


def _load_tool(name: str):
    spec = importlib.util.spec_from_file_location(name, ROOT / "tools" / f"{name}.py")
    tool = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(tool)
    return tool


class IconPackChecks:
    """The icon class's checks: the files are the originals, hold shapes only, carry their licence, are the bytes of
    the stylesheet, cover the core vocabulary, resolve by name and fetch nothing. The class sets the attributes and
    ``check_file``; a pack whose names resolve differently overrides ``test_names_resolve``."""

    PACK = ""
    #: The package, licence and registry address its SOURCES.json records.
    SOURCE_PACKAGE = ""
    SOURCE_LICENCE = ""
    SOURCE_URL = ""
    #: The generator in python/tools/ that writes the stylesheet's partial.
    TOOL = ""
    #: Needles of the licence file and of the rendered stylesheet.
    LICENCE_NEEDLES: tuple[str, ...] = ()
    STYLESHEET_NEEDLES: tuple[str, ...] = ()
    #: The core icons the pack does not draw.
    CORE_MISSING: frozenset[str] = frozenset()
    #: Icon name to the file it reaches, for ``test_names_resolve``.
    NAMES: dict[str, str] = {}
    #: A file that opens with a licence comment is read without it for the shapes-only check.
    STRIP_LEADING_COMMENT = False

    @classmethod
    def setUpClass(cls):
        cls.icons = SHARED / "packs" / cls.PACK / "icons"
        cls.own_prefix = cls.PACK + ":"
        cls.sources = json.loads((cls.icons / "SOURCES.json").read_text(encoding="utf-8"))
        cls.pack = _pack_json(cls.PACK)

    def check_file(self, name, entry, data):
        """What is true of one file in SOURCES.json besides its hash: where it came from and how it is named."""

    def test_every_file_is_the_original(self):
        files = {p.name for p in self.icons.iterdir() if p.is_file()}
        self.assertEqual(files - {"LICENSE.md", "SOURCES.json"}, set(self.sources["files"]))
        for name, entry in self.sources["files"].items():
            with self.subTest(icon=name):
                data = (self.icons / name).read_bytes()
                self.assertEqual(hashlib.sha256(data).hexdigest(), entry["sha256"])
                self.check_file(name, entry, data)
        self.assertEqual((self.sources["package"], self.sources["licence"]), (self.SOURCE_PACKAGE, self.SOURCE_LICENCE))
        self.assertTrue(self.sources["url"].startswith(self.SOURCE_URL))

    def test_files_hold_shapes_only(self):  # nothing that runs or fetches
        for name in self.sources["files"]:
            text = (self.icons / name).read_text(encoding="utf-8")
            if self.STRIP_LEADING_COMMENT:
                text = re.sub(r"^<!--[^>]*-->", "", text)
            self.assertNotRegex(text, r"(?i)<(script|style|image|use|foreignObject|a)\b|\bon\w+\s*=|href|url\(|<!", name)

    def test_licence_beside_them(self):
        text = " ".join((self.icons / "LICENSE.md").read_text(encoding="utf-8").split())
        for needle in self.LICENCE_NEEDLES:
            self.assertIn(needle, text)
        css = stylesheet([self.PACK])  # the rendered page carries the attribution too
        for needle in self.STYLESHEET_NEEDLES:
            self.assertIn(needle, css)

    def test_stylesheet_holds_the_same_bytes(self):
        tool = _load_tool(self.TOOL)
        self.assertEqual(tool.PARTIAL.read_text(encoding="utf-8"), tool.partial())
        uris = re.findall(r'url\("data:image/svg\+xml,([^"]*)"\)', tool.partial())
        files = {(self.icons / n).read_bytes() for n in self.sources["files"]}
        self.assertEqual({unquote_to_bytes(u) for u in uris}, files)

    def test_core_vocabulary(self):
        core = set(json.loads((SHARED / "icons" / "icons.json").read_text(encoding="utf-8"))["glyphs"])
        drawn = {icon for entry in self.sources["files"].values() for icon in entry["draws"]}
        self.assertEqual(core - drawn, set(self.CORE_MISSING))
        own = {d[len(self.own_prefix):] for d in drawn if d.startswith(self.own_prefix)}
        self.assertEqual(own, set(self.pack["glyphs"]))

    def test_names_resolve(self):
        drawn = {icon: name for name, entry in self.sources["files"].items() for icon in entry["draws"]}
        for icon, file in self.NAMES.items():
            with self.subTest(icon=icon):
                res = render(f'Icon("{icon}")', RenderOptions(pack=self.PACK, device="fit"))
                self.assertEqual([str(d) for d in res.diagnostics], [])
                self.assertEqual(drawn.get(re.search(r'data-icon="([^"]*)"', res.html)[1]), file)

    def test_nothing_fetched(self):  # ADR-16.D4: every drawing is inline
        self.assertEqual(re.findall(r'url\((?!"data:)', stylesheet([self.PACK])), [])


class WebPackChecks:
    """The pack class's checks of a web pack's place: listed in the web group, where its name puts it, the partial
    its icons come from and its conformance case. The class sets ``PACK``, ``PARTIAL`` and ``CASE``."""

    PACK = ""
    #: The icon partial its stylesheet imports (a name without ``.css``).
    PARTIAL = ""
    #: The conformance case, which is also the name of its gallery example.
    CASE = ""

    def test_listed_in_the_web_group(self):  # C1, R-PACK-008.TC-1; by name, R-PACK-012.C9
        groups = _load_tool("pack_groups")
        self.assertEqual(list(groups.WEB).count(self.PACK), 1)
        index = json.loads((SHARED / "reference" / "index.json").read_text(encoding="utf-8"))
        web = next(g["packs"] for g in index["groups"] if g["title"] == "Web")
        self.assertIn(self.PACK, web)
        names = [json.loads((SHARED / "reference" / f"{i}.json").read_text(encoding="utf-8"))["name"] for i in web]
        self.assertEqual(names, sorted(names, key=groups.label_key))

    def test_partials(self):  # C8
        self.assertIn(f'@import "../_partials/{self.PARTIAL}.css";', self.css)

    def test_conformance_case(self):  # C9
        index = json.loads((SHARED / "conformance" / "index.json").read_text(encoding="utf-8"))
        self.assertTrue(any(c["name"] == self.CASE for c in index["cases"]))
        options = json.loads((SHARED / "conformance" / f"{self.CASE}.json").read_text(encoding="utf-8"))
        self.assertEqual(options, {"pack": self.PACK, "device": "desktop", "chrome": "browser"})
        body = (SHARED / "patterns" / f"{self.CASE}.mockitdown").read_text(encoding="utf-8").strip()
        self.assertIn(body, (SHARED / "conformance" / f"{self.CASE}.mockitdown").read_text(encoding="utf-8"))
