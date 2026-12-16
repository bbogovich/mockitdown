"""Clauses the specification audit (#199) found no test for, checked here (issue #210).

The conformance cases added for the same issue (shared/conformance/) hold the exact HTML both renderers
must give; the first class below states the clause each one is about, so a failure names it. The other
classes check what a case cannot: the asset resolver, the stylesheet assembler, the import cache, the
libraries and the pack stylesheets and CI workflow files.
"""

import re
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from tests.helpers import ROOT, html
from mockitdown import RenderOptions, render
from mockitdown import component_loader
from mockitdown.assets import AssetResolver
from mockitdown.diagnostics import Diagnostics
from mockitdown.packs import registry
from mockitdown.styles import scale_px, stylesheet

REPO = ROOT.parent
CONFORMANCE = REPO / "shared" / "conformance"
PACKS = REPO / "shared" / "packs"


def case(name: str) -> str:
    return (CONFORMANCE / f"{name}.html").read_text(encoding="utf-8")


class ConformanceClauseTests(unittest.TestCase):
    """The new conformance cases, clause by clause (R-ANN-001 TC-3, R-ANN-003 TC-3, R-ASSET-005 TC-2,
    R-EVAL-009 TC-3, R-REND-004 TC-3, R-REND-005 TC-3, R-REND-012 TC-5)."""

    def test_a_callout_on_a_component_of_two_views_is_drawn_once(self):  # R-ANN-001.C4, R-ANN-003.C1, C2
        out = case("annotate-component-views")
        self.assertEqual(out.count('class="mkd-callout__badge"'), 2)  # once in the layer, once in the anchored copy
        self.assertEqual(out.count("data-deco"), 1)  # on the first view's own element only
        first, second = re.findall(r'<span class="mkd-text"[^>]*>', out)
        self.assertIn("anchor-name:", first)
        self.assertIn('data-deco="true"', first)
        self.assertNotIn("anchor-name", second)
        self.assertNotIn("data-deco", second)

    def test_an_icon_name_of_a_pack_has_aliases(self):  # R-ASSET-005.C7
        out = case("image-pack-glyph-alias")
        self.assertEqual(out.count('data-icon="atlassian:calendar"'), 3)  # calendar, event and calendar.today

    def test_behaviour_only_modifiers_are_ignored_silently(self):  # R-EVAL-009.C5
        r = render('Text("Plain").accessibilityHint("x").animation(.easeIn).allowsTightening(true).onTapGesture { }',
                   RenderOptions(device="fit"))
        self.assertEqual([str(d) for d in r.diagnostics], [])
        self.assertIn('<span class="mkd-text" data-el="Text">Plain</span>', r.html)

    def test_a_colour_that_is_not_accepted_emits_no_style(self):  # R-REND-004.C7
        out = case("lang-colour-not-accepted")
        self.assertIn('<span class="mkd-text" data-el="Text">a</span>', out)
        self.assertIn('<span class="mkd-text" data-el="Text">b</span>', out)
        self.assertIn('style="color:#336699;--mkd-current:#336699"', out)
        self.assertNotIn("url(x)", out)
        self.assertNotIn("zzz", out)

    def test_background_content_stands_under_the_base(self):  # R-REND-004.C9
        out = case("overlay-background-content")
        self.assertIn("mkd-overlay-host__under", out)
        self.assertLess(out.index("mkd-overlay-host__under"), out.index("mkd-overlay-host__base"))

    def test_a_line_feed_in_text_is_a_br(self):  # R-REND-005.C3
        self.assertIn("first<br>second", case("lang-text-linefeed"))

    def test_series_colours_cycle_through_six_and_a_tint_sets_the_first(self):  # R-REND-012.C4
        out = case("chart-series-colours")
        for n in range(1, 7):
            self.assertIn(f"--mkd-series:var(--mkd-chart-{n})", out)
        self.assertNotIn("--mkd-chart-7", out)
        self.assertIn("--mkd-chart-1:", out)  # .tint() on the line chart


class AssetResolverTests(unittest.TestCase):
    """R-ASSET-003 TC-3."""

    def setUp(self):
        self._tmp = tempfile.TemporaryDirectory()
        self.dir = Path(self._tmp.name).resolve()
        self.addCleanup(self._tmp.cleanup)

    def test_with_embedding_off_a_local_reference_is_returned_as_written(self):  # C4
        diags = Diagnostics()
        resolver = AssetResolver([self.dir], None, diags, embed=False)
        self.assertEqual(resolver.resolve("img/missing.png"), "img/missing.png")
        self.assertEqual(len(diags), 0)
        r = render('Image("img/missing.png")', RenderOptions(device="fit", embed_assets=False))
        self.assertIn('src="img/missing.png"', r.html)
        self.assertEqual([str(d) for d in r.diagnostics], [])
        on = render('Image("img/missing.png")', RenderOptions(device="fit", asset_paths=[str(self.dir)]))
        self.assertTrue(any(d.code == "asset" for d in on.diagnostics))  # embedding on does check

    def test_each_file_is_read_once_per_rendering(self):  # C5
        (self.dir / "a.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"/>', encoding="utf-8")
        reads = []
        real = Path.read_bytes

        def counting(path):
            if path.name == "a.svg":
                reads.append(path)
            return real(path)

        with mock.patch.object(Path, "read_bytes", counting):
            r = render('VStack {\n  Image("a.svg")\n  Image("a.svg")\n  Image("./a.svg")\n}',
                       RenderOptions(device="fit", asset_paths=[str(self.dir)]))
        self.assertEqual(r.html.count("data:image/svg+xml;base64,"), 3)
        self.assertEqual(len(reads), 1)


class StylesheetTests(unittest.TestCase):
    """R-DEV-004 TC-2."""

    def test_a_number_in_an_identifier_a_colour_or_another_unit_is_left_alone(self):  # C3
        for css in (".w16px{}", "--gap-16px:1", "color:#16px", "a:16rem", "a:10vh", "a:16pxx", "a:16.5em", "x16px:1"):
            self.assertEqual(scale_px(css), css, css)
        self.assertEqual(scale_px("a:16px"), "a:calc(16 * var(--u))")
        self.assertEqual(scale_px("a:1px;b:-0.5px;c:-2px"), "a:1px;b:-0.5px;c:calc(-2 * var(--u))")

    def test_the_page_stylesheet_is_not_rewritten(self):  # C4
        page = (REPO / "shared" / "css" / "page.css").read_text(encoding="utf-8")
        self.assertRegex(page, r"\b(?:12|24)px\b")
        css = stylesheet(["base"], registry(), minify=False)
        self.assertTrue(css.startswith(page))


class ImportCacheTests(unittest.TestCase):
    """R-IMP-005 TC-3."""

    def test_a_changed_file_is_parsed_again_and_an_unchanged_one_is_not(self):  # C3
        with tempfile.TemporaryDirectory() as tmp:
            d = Path(tmp).resolve()
            lib = d / "cards.mockitdown"
            lib.write_text('struct Card: View {\n  var body: some View { Text("one") }\n}\n', encoding="utf-8")
            page = d / "page.mockitdown"
            src = 'import "cards"\nCard()'
            parses = []
            real = component_loader.parse

            def counting(text, **kw):
                parses.append(kw.get("source"))
                return real(text, **kw)

            def go():
                return render(src, RenderOptions(device="fit", source_path=page, imports={"": str(d)})).html

            with mock.patch.object(component_loader, "parse", counting):
                self.assertIn(">one<", go())
                self.assertIn(">one<", go())
                self.assertEqual(len(parses), 1)  # the second rendering came from the cache
                lib.write_text('struct Card: View {\n  var body: some View { Text("two") }\n}\n', encoding="utf-8")
                stat = lib.stat()
                import os
                os.utime(lib, (stat.st_atime, stat.st_mtime + 5))
                self.assertIn(">two<", go())
                self.assertEqual(len(parses), 2)


class LibraryJoinTests(unittest.TestCase):
    """R-IMP-007 TC-2."""

    def test_a_file_imported_again_under_another_name_joins_that_library_without_loading_again(self):  # C9
        with tempfile.TemporaryDirectory() as tmp:
            d = Path(tmp).resolve()
            (d / "acme").mkdir()
            (d / "acme" / "cards.mockitdown").write_text(
                'struct Card: View {\n  var body: some View { Text("card") }\n}\n', encoding="utf-8")
            loads = []
            real = component_loader.IMPORT_CACHE.load

            def counting(path):
                loads.append(path)
                return real(path)

            src = 'import "acme/cards"\nimport "acme/cards" as Co\nVStack {\n  acme.Card()\n  Co.Card()\n}'
            with mock.patch.object(component_loader.IMPORT_CACHE, "load", counting):
                r = render(src, RenderOptions(device="fit", source_path=d / "page.mockitdown", imports={"": str(d)}))
            self.assertEqual([str(x) for x in r.diagnostics], [])
            self.assertEqual(r.html.count(">card<"), 2)
            self.assertEqual(len(loads), 1)


class PackAndWorkflowFileTests(unittest.TestCase):
    """R-PACK-007 TC-3, R-WEB-005 TC-4."""

    def pack_css(self):
        for f in sorted(PACKS.glob("*/pack.css")):
            yield f.parent.name, re.sub(r"/\*.*?\*/", "", f.read_text(encoding="utf-8"), flags=re.S)

    def test_pack_css_writes_lengths_in_px(self):  # R-PACK-007.C4
        bad = []
        for pack, css in self.pack_css():
            css = re.sub(r"url\([^)]*\)|\"[^\"]*\"|'[^']*'", "", css)
            for m in re.finditer(r"(?<![\w.#-])-?\d*\.?\d+(rem|em|vw|vh|vmin|vmax|cm|mm|in|pt|pc)\b", css):
                bad.append((pack, m.group(0)))
        # `em` (relative to the font, for letter-spacing and the like) and `pt` are not frame lengths; the rest must not appear
        bad = [b for b in bad if not b[1].endswith(("em", "pt"))]
        self.assertEqual(bad, [])

    def test_pack_css_imports_nothing_from_the_network_and_needs_no_script(self):  # R-PACK-007.C5
        for pack, css in self.pack_css():
            self.assertNotRegex(css, r"@import\s+(url\(|[\"']?(https?:)?//)", pack)  # a local partial is not a network import
            self.assertNotRegex(css, r"https?://(?!www\.w3\.org/)", pack)
            self.assertNotRegex(css, r"(?i)javascript:|<script|expression\(", pack)

    def test_the_ci_workflow_runs_node_22_with_chromium_and_python_with_zensical(self):  # R-WEB-005.C5
        ci = (REPO / ".github" / "workflows" / "ci.yml").read_text(encoding="utf-8")
        ts = ci[ci.index("typescript:"):]
        self.assertRegex(ts, r'node-version:\s*"22"')
        self.assertIn("playwright install --with-deps chromium", ts)
        self.assertRegex(ts, r"npm test")
        py = ci[ci.index("python:"):ci.index("typescript:")]
        self.assertIn("python/examples/site/requirements.txt", py)
        self.assertRegex(py, r'ZENSICAL="\$\(command -v zensical\)"')
        self.assertTrue(re.search(r"\bzensical\b", (ROOT / "examples" / "site" / "requirements.txt").read_text(encoding="utf-8")))


if __name__ == "__main__":
    unittest.main()
