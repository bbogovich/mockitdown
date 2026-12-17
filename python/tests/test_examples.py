"""The example site is the end-to-end fixture: every page must convert with no mockitdown error,
render one figure per fence, and (when Zensical is installed) build as a site."""

import logging
import os
import re
import shutil
import subprocess
import unittest
from pathlib import Path

from tests.helpers import ROOT
from tests.test_swiftui_guide import MOVED, PAGE, STAY

SITE = ROOT / "examples" / "site"
DOCS = SITE / "docs"
FENCE = re.compile(r"^[ \t]*```mockitdown", re.M)
#: A library block (R-IMP-008.C2) renders no figure.
LIBRARY_FENCE = re.compile(r"^[ \t]*```mockitdown[^\n]*\blibrary=", re.M)
#: A listing of four or more backticks (````markdown) shows fences as text: they render nothing.
OUTER_LISTING = re.compile(r"^(`{4,})[^\n]*\n.*?^\1[ \t]*$", re.M | re.S)

try:
    import markdown
    from pymdownx import superfences

    from mockitdown import fence
except ImportError:  # pragma: no cover
    markdown = None


def convert(path):
    md = markdown.Markdown(extensions=[
        "admonition", "attr_list", "md_in_html", "tables", "footnotes", "pymdownx.details",
        "pymdownx.tabbed",
        "mockitdown",
        "pymdownx.superfences",
    ], extension_configs={
        "mockitdown": {"default_pack": "base", "default_appearance": "auto",
                       "imports": {"": str(DOCS / "mockups")}, "asset_paths": [str(DOCS)], "strict": False},
        "pymdownx.tabbed": {"alternate_style": True},
        "pymdownx.superfences": {"custom_fences": [
            {"name": "mockitdown", "class": "mockitdown", "format": fence.format, "validator": fence.validate}]},
    })
    return md.convert(path.read_text(encoding="utf-8"))


class _Capture(logging.Handler):
    def __init__(self):
        super().__init__(logging.WARNING)
        self.records = []

    def emit(self, record):
        self.records.append(record)


@unittest.skipIf(markdown is None, "Markdown / pymdown-extensions not installed")
class ExampleSiteTests(unittest.TestCase):
    def test_every_page_renders_without_errors(self):
        pages = sorted(DOCS.rglob("*.md"))
        self.assertTrue(pages)
        log = logging.getLogger("mkdocs.extensions.mockitdown")
        for page in pages:
            with self.subTest(page=str(page.relative_to(DOCS))):
                cap = _Capture()
                log.addHandler(cap)
                try:
                    out = convert(page)
                finally:
                    log.removeHandler(cap)
                errors = [r.getMessage() for r in cap.records if r.levelno >= logging.ERROR]
                self.assertEqual(errors, [])
                warnings = [r.getMessage() for r in cap.records if r.levelno == logging.WARNING]
                self.assertEqual(warnings, [], "warnings are not allowed in the examples")
                text = OUTER_LISTING.sub("", page.read_text(encoding="utf-8"))
                fences = len(FENCE.findall(text)) - len(LIBRARY_FENCE.findall(text))
                self.assertEqual(out.count('class="mkd-figure '), fences)
                if fences:
                    self.assertIn("<style data-mockitdown=", out)


@unittest.skipIf(markdown is None, "Markdown / pymdown-extensions not installed")
class CssInjectionTests(unittest.TestCase):
    def _md(self):
        return markdown.Markdown(extensions=["mockitdown", "pymdownx.superfences"], extension_configs={
            "pymdownx.superfences": {"custom_fences": [
                {"name": "mockitdown", "class": "mockitdown", "format": fence.format, "validator": fence.validate}]}})

    def test_style_once_even_with_extra_converts_without_reset(self):
        md = self._md()
        page = '# T\n\n```mockitdown\nText("a")\n```\n\n```mockitdown\nText("b")\n```\n'
        out = md.convert(page)
        self.assertEqual(out.count("<style data-mockitdown"), 1)
        self.assertNotIn("<style", md.convert("## heading only"))  # e.g. a host's nested heading convert

    def test_nested_convert_does_not_steal_the_stylesheet(self):
        md = self._md()
        session = md.mockitdown
        session.used = ["base"]  # fences already ran for the page …
        self.assertNotIn("<style", md.convert("heading"))  # … a nested convert without figures
        self.assertEqual(session.used, ["base"])


class ReferencePagesTests(unittest.TestCase):
    """The Reference section is generated from the packs and must be committed up to date (R-PACK-012)."""

    def test_reference_pages_are_current(self):
        import sys
        res = subprocess.run([sys.executable, str(ROOT / "tools" / "gen_reference.py"), "--check"],
                             capture_output=True, text=True)
        self.assertEqual(res.returncode, 0,
                         res.stdout + res.stderr + "\nrun: python tools/gen_reference.py")

    def test_a_pack_page_ends_with_its_trademark_notice(self):  # R-PACK-008 TC-3 step 3 (C11)
        mac = (SITE / "docs" / "reference" / "mac-classic.md").read_text(encoding="utf-8")
        self.assertTrue(mac.endswith("\n## Trademarks\n\n"
                                     "Apple, the Apple logo, Macintosh, Finder, MacPaint, MacWrite and HyperCard are trademarks of Apple Inc.\n"), mac[-300:])
        xp = (SITE / "docs" / "reference" / "winxp.md").read_text(encoding="utf-8")
        self.assertTrue(xp.endswith("\n## Trademarks\n\nMicrosoft, Windows, the Windows logo, Windows XP, Windows Media,"
                                    " Internet Explorer and Outlook are trademarks of the Microsoft group of companies.\n"),
                        xp[-300:])
        for pid in ("base", "mui", "nls"):
            with self.subTest(pack=pid):
                self.assertNotIn("## Trademarks", (SITE / "docs" / "reference" / f"{pid}.md").read_text(encoding="utf-8"))

    def test_hidden_packs_have_egg_pages_only(self):  # R-PACK-010 TC-1 step 3 (C2, C3)
        mkdocs = (SITE / "mkdocs.yml").read_text(encoding="utf-8")
        nav = mkdocs[mkdocs.index("\nnav:"):]
        for pid in ("hologram", "lcars", "phosphor"):
            with self.subTest(pack=pid):
                self.assertFalse((SITE / "docs" / "reference" / f"{pid}.md").exists())
                self.assertTrue((SITE / "docs" / "eggs" / f"{pid}.md").is_file())
                self.assertNotIn(f"reference/{pid}.md", nav)
                self.assertNotIn(f"eggs/{pid}.md", nav)


INSTALL = DOCS / "installation.md"
COMPONENTS = DOCS / "components.md"
#: R-MDX-002.C1, by hand: the extension's options (import_paths, removed, is listed as such, C6).
EXTENSION_OPTIONS = ["default_pack", "default_appearance", "default_device", "imports", "import_paths", "asset_paths",
                     "pack_paths", "embed_assets", "max_embed_bytes", "css", "strict", "caption", "elements",
                     "show_warnings", "callout_refs"]
#: R-MDX-003.C1, by hand: the fence attributes.
FENCE_ATTRIBUTES = ["pack", "device", "platform", "appearance", "chrome", "title", "id", "url", "library", "window",
                    "menubar", "app", "width", "height", "caption", "elements", "source", "windowed"]
#: The one import map the Installation page writes for every integration (R-PACK-030.C5).
EXAMPLE_MAP_TARGET = "vendor/acme/"


def blocks(text, info):
    """The bodies of the fenced blocks whose info string starts with `info`, outer listings and blocks
    indented in a list included (dedented)."""
    import textwrap
    found = re.finditer(r"^([ \t]*)(`{3,})" + re.escape(info) + r"[^\n]*\n(.*?)^\1\2[ \t]*$", text, re.M | re.S)
    return [textwrap.dedent(m.group(3)) for m in found]


def first_column(text, header):
    """The first-column cells (backticks stripped) of the Markdown table whose first header cell is `header`."""
    lines = text.split("\n")
    for i, line in enumerate(lines):
        if re.match(r"^\|\s*" + re.escape(header) + r"\s*\|", line):
            cells = []
            for row in lines[i + 2:]:
                if not row.startswith("|"):
                    break
                cells.append(row.split("|")[1].strip().strip("`"))
            return cells
    return []


def first_nav_section(mkdocs):
    """(title, [(entry, value), …]) of the first `nav:` section of mkdocs.yml text."""
    nav = mkdocs.split("\nnav:\n", 1)[1].split("\n")
    title = re.match(r"^  - ([^:]+):\s*$", nav[0]).group(1)
    entries = []
    for line in nav[1:]:
        if line.startswith("  - "):
            break
        m = re.match(r"^    - ([^:]+):\s*(.*)$", line)
        if m:
            entries.append((m.group(1), m.group(2)))
    return title, entries


class UserGuideTests(unittest.TestCase):
    """R-PACK-030 TC-1: the User guide's structure, the Installation tables and the Custom components page."""

    def setUp(self):
        self.mkdocs = (SITE / "mkdocs.yml").read_text(encoding="utf-8")
        self.install = INSTALL.read_text(encoding="utf-8")
        self.components = COMPONENTS.read_text(encoding="utf-8")

    def test_first_section_is_the_user_guide(self):  # C1
        title, entries = first_nav_section(self.mkdocs)
        self.assertEqual(title, "User guide")
        self.assertEqual(entries[:4], [("Home", "index.md"), ("Installation", "installation.md"),
                                       ("Language tour", "tour.md"), ("Custom components", "components.md")])
        self.assertIn(("Annotations and overlays", "annotations.md"), entries)  # the pages it listed before

    def test_option_table_lists_every_extension_option(self):  # C4
        from mockitdown.extension import MockitdownExtension
        cells = first_column(self.install, "Option")
        self.assertEqual(sorted(MockitdownExtension().config), sorted(EXTENSION_OPTIONS))
        for name in EXTENSION_OPTIONS:
            with self.subTest(option=name):
                self.assertIn(name, cells)

    def test_attribute_table_lists_every_fence_attribute(self):  # C4
        from mockitdown.options import FENCE_OPTIONS
        cells = first_column(self.install, "Attribute")
        self.assertEqual(sorted([*FENCE_OPTIONS, "library"]), sorted(FENCE_ATTRIBUTES))
        for name in FENCE_ATTRIBUTES:
            with self.subTest(attribute=name):
                self.assertIn(name, cells)

    def test_installation_says_where_the_import_map_is_defined(self):  # C5
        yaml = [b for b in blocks(self.install, "yaml") if "imports:" in b and EXAMPLE_MAP_TARGET in b]
        cli = [b for b in blocks(self.install, "bash") if " -I " in b and EXAMPLE_MAP_TARGET in b]
        api = [b for b in blocks(self.install, "python") if "imports=" in b and EXAMPLE_MAP_TARGET in b]
        html = [b for b in blocks(self.install, "html") if '<script type="mockitdown-imports">' in b and EXAMPLE_MAP_TARGET in b]
        for name, found in (("extension imports", yaml), ("-I", cli), ("render option imports", api), ("mockitdown-imports", html)):
            with self.subTest(integration=name):
                self.assertTrue(found, f"no {name} example with the map to {EXAMPLE_MAP_TARGET}")

    def test_components_page_shows_maps_library_blocks_qualified_names_and_templates(self):  # C6
        page = self.components
        self.assertTrue([b for b in blocks(page, "yaml") if "imports:" in b], "the site's import map configuration")
        lib = re.search(r'^```mockitdown[^\n]*\blibrary="(\w+)"', page, re.M)
        self.assertIsNotNone(lib, "a library block")
        self.assertIn(f'import "#{lib.group(1)}"', page[lib.end():], "a later block importing it")
        rendered = "\n".join(blocks(page, "mockitdown"))
        self.assertRegex(rendered, r'\bimport "[\w/-]+" as \w+')
        self.assertRegex(rendered, r"\b(?!tags\b)[a-z]\w*\.[A-Z]\w*\(")  # a call qualified by a file library
        self.assertRegex(rendered, r"@ViewBuilder var content: some View\n")
        self.assertRegex(rendered, r"@ViewBuilder var \w+: some View = ")
        self.assertRegex(rendered, r"@ViewBuilder var \w+: \(some View\)\?")

    def test_site_configuration_uses_imports(self):  # C8
        self.assertIn("      imports: ", self.mkdocs)
        self.assertNotIn("import_paths", self.mkdocs)

    def test_first_site_configuration_is_a_subset_of_this_site(self):  # C8
        config = first_site_config(self.install)
        site = {ln.strip() for ln in self.mkdocs.split("\n")}
        for line in config.split("\n"):
            if line.strip() and not line.startswith("site_name:"):
                with self.subTest(line=line):
                    self.assertIn(line.strip(), site)


def first_site_config(install):
    """The Installation page's mkdocs.yml for a first site: its first yaml block with markdown_extensions."""
    return next(b for b in blocks(install, "yaml") if "markdown_extensions:" in b)


def first_page(install):
    """The Installation page's first page, docs/index.md: its first ````markdown listing."""
    return next(b for b in blocks(install, "markdown") if "```mockitdown" in b)


@unittest.skipUnless(shutil.which("zensical") or os.environ.get("ZENSICAL"), "zensical not installed")
class InstallationBuildTests(unittest.TestCase):
    """R-PACK-030 TC-2 (C2): the Installation page's configuration and first page build a page with a mockup."""

    def test_installation_snippets_build_a_page_with_a_mockup(self):
        import tempfile
        exe = os.environ.get("ZENSICAL") or shutil.which("zensical")
        install = INSTALL.read_text(encoding="utf-8")
        with tempfile.TemporaryDirectory() as tmp:
            from pathlib import Path
            root = Path(tmp)
            (root / "docs").mkdir()
            (root / "mkdocs.yml").write_text(first_site_config(install), encoding="utf-8")
            (root / "docs" / "index.md").write_text(first_page(install), encoding="utf-8")
            proc = subprocess.run([exe, "build"], cwd=root, capture_output=True, text=True, timeout=300)
            self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
            out = (root / "site" / "index.html").read_text(encoding="utf-8")
            self.assertEqual(out.count('class="mkd-figure '), 1)
            self.assertNotIn('class="mkd-error', out)
            self.assertIn("<style data-mockitdown=", out)


@unittest.skipUnless(shutil.which("zensical") or os.environ.get("ZENSICAL"), "zensical not installed")
class ZensicalBuildTests(unittest.TestCase):
    def test_site_builds(self):
        exe = os.environ.get("ZENSICAL") or shutil.which("zensical")
        shutil.rmtree(SITE / ".cache", ignore_errors=True)
        proc = subprocess.run([exe, "build", "--clean"], cwd=SITE, capture_output=True, text=True, timeout=600)
        self.assertEqual(proc.returncode, 0, proc.stdout + proc.stderr)
        tour = (SITE / "site" / "tour" / "index.html").read_text(encoding="utf-8")
        self.assertIn("<title>Language tour", tour)  # no CSS leaked into titles / heading ids
        self.assertEqual(tour.count("<style data-mockitdown"), 1)
        self.assertIn("calc(16 * var(--u))", tour)
        # R-PACK-008 TC-3 step 3 (C11): the built pack page ends with its notice
        mac = (SITE / "site" / "reference" / "mac-classic" / "index.html").read_text(encoding="utf-8")
        body = mac[mac.index('id="trademarks"'):]
        self.assertIn("Apple, the Apple logo, Macintosh, Finder, MacPaint, MacWrite and HyperCard are trademarks of Apple Inc.", body)
        self.assertNotIn('class="mkd-', body)                         # after every element
        # R-PACK-048 TC-2: the SwiftUI page keeps the anchors of the sections that moved, each a link to a built section
        built = {d.name: (d / "index.html").read_text(encoding="utf-8") for d in (SITE / "site" / "packs").glob("swiftui*")}
        self.assertEqual(set(built), {Path(page).stem for page in PAGE.values()})
        for anchor in (*STAY, *MOVED):
            self.assertEqual(built["swiftui"].count(f' id="{anchor}"'), 1, anchor)
        for anchor, platform in MOVED.items():
            link = next(a for a in re.findall(r"<a [^>]*>", built["swiftui"]) if f' id="{anchor}"' in a)
            page, _, section = re.search(r'href="([^"]+)"', link)[1].partition("#")
            self.assertEqual(page, f"../swiftui-{platform}/")
            if section:
                self.assertIn(f' id="{section}"', built[f"swiftui-{platform}"])
        self.assertNotIn('id="trademarks"', (SITE / "site" / "reference" / "base" / "index.html").read_text(encoding="utf-8"))
        # R-PACK-049 TC-2 step 1 (C5): each built History page lists its footnotes under its closing Sources heading
        from history_pages import existing_pages
        for name in existing_pages():
            built = SITE / "site" / "history" / ("" if name == "index.md" else name[:-3]) / "index.html"
            html = built.read_text(encoding="utf-8")
            with self.subTest(history=name):
                article = html[html.index('id="sources"'):]
                article = article[:article.index("</article>")]
                self.assertNotIn("<h2", article)
                self.assertEqual(html.count('class="footnote"'), 1)
                self.assertIn('class="footnote"', article)
                self.assertNotIn('class="mkd-error', html)


if __name__ == "__main__":
    unittest.main()
