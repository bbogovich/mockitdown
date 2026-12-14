"""Period rules of operating-system packs (R-PACK-031 TC-1 step 1; ADR-25).

Every operating-system pack other than the modern ones declares `period` in its `pack.json` (C1); the
renderer draws core icons through `period.icons`, else as `iconFallback` (C2), and pictures as
`imagery` says (C3). Three packs written here, one per kind of rule, and `win1` (the first shipped pack
with a period) are rendered; the expected markup is written by hand. `typescript/tests/unit/period.test.ts`
asserts the same with the same values.
"""

import json
import re
import tempfile
import unittest
from pathlib import Path

from tests.helpers import ROOT, render  # noqa: F401  (puts src on sys.path)
from mockitdown import RenderOptions
from mockitdown.packs import PackRegistry

PACKS = ROOT.parent / "shared" / "packs"
#: R-PACK-008.C12: the operating-system packs; C1 exempts the modern ones (ADR-25.C2).
OS_PACKS = ("nls", "xerox-alto", "perq", "xerox-star", "lisa", "visi-on", "mac-classic", "gem", "win1", "geos", "news", "win2", "amiga", "gsos", "nextstep",
            "riscos", "win31", "irix", "win95", "beos", "macos9", "cde", "aqua", "winxp", "vista", "newton", "palm",
            "wince", "blackberry")
MODERN = ("swiftui", "android", "fluent", "gtk", "kde-plasma")
#: Packs whose period is declared by their own issue (#108-#123) or that are not shipped yet (#67-#74).
PENDING: set[str] = set()
IMAGERY = {"dither-1bit", "dither-palette", "placeholder", "photo"}
HEX = re.compile(r"^#[0-9a-f]{6}$")

#: A 4 × 3 SVG picture (the conformance corpus's), so no asset path is needed.
PICTURE = ("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0"
           "IDMiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjMiIGZpbGw9IiM4OGIiLz48L3N2Zz4=")
LENS = '<path d="M2 2h8v8h-8z"/>'
BOX = '<path d="M1 1h14v14h-14z"/>'
#: One pack per kind of rule: a mapped icon and placeholders; an own-icon fallback and a 1-bit dither; a
#: text fallback and photographs.
TEST_PACKS = {
    "period-a": {"glyphs": {"lens": LENS}, "period": {"palette": ["#000000", "#ffffff"],
                 "icons": {"magnifyingglass": "lens"}, "iconFallback": "text", "imagery": "placeholder"}},
    "period-b": {"glyphs": {"box": BOX}, "period": {"palette": ["#000000", "#55ff55", "#ffffff"], "icons": {},
                 "iconFallback": "box", "imagery": "dither-1bit"}},
    "period-c": {"period": {"palette": "truecolor", "icons": {}, "iconFallback": "text", "imagery": "photo"}},
    "period-d": {"period": {"palette": ["#000000", "#555555", "#aaaaaa", "#ffffff"], "icons": {}, "iconFallback": "text",
                            "imagery": "dither-palette"}},
}


def screen(html: str) -> str:
    return re.search(r'<div class="mkd-screen">(.*?)</div></div></div></div></div>$', html, re.S).group(1)


def check_period(pack_id: str, raw: dict) -> list[str]:
    """What is wrong with a pack's `period` (C1), as messages."""
    p = raw.get("period")
    if not isinstance(p, dict):
        return [f"{pack_id}: no period"]
    errors = []
    pal = p.get("palette")
    lists = [pal] if isinstance(pal, list) else list(pal.values()) if isinstance(pal, dict) else []
    if pal != "truecolor" and not (lists and (not isinstance(pal, dict) or set(pal) <= {"light", "dark"})):
        errors.append(f"{pack_id}: palette must be a list, {{light, dark}} or \"truecolor\"")
    for lst in lists:
        if not isinstance(lst, list) or not lst or not all(isinstance(c, str) and HEX.match(c) for c in lst):
            errors.append(f"{pack_id}: palette colours must be #rrggbb, lower case: {lst}")
    glyphs = raw.get("glyphs", {})
    icons = p.get("icons")
    if not isinstance(icons, dict):
        errors.append(f"{pack_id}: icons must be an object")
    else:
        errors += [f"{pack_id}: icon {k} → {v} is not one of the pack's icons" for k, v in icons.items()
                   if v not in glyphs]
    fallback = p.get("iconFallback")
    if fallback != "text" and fallback not in glyphs:
        errors.append(f"{pack_id}: iconFallback {fallback!r} is neither \"text\" nor one of the pack's icons")
    if p.get("imagery") not in IMAGERY:
        errors.append(f"{pack_id}: imagery {p.get('imagery')!r}")
    return errors


class PeriodDeclarationTests(unittest.TestCase):
    """C1: the shipped operating-system packs declare a well-formed period; the modern ones need none."""

    def test_os_packs_declare_a_well_formed_period(self):
        shipped = set(PackRegistry().ids())
        errors = []
        for pid in OS_PACKS:
            if pid not in shipped or pid in PENDING:
                continue
            errors += check_period(pid, json.loads((PACKS / pid / "pack.json").read_text(encoding="utf-8")))
        self.assertEqual(errors, [])
        self.assertIn("win1", shipped - PENDING)
        self.assertIn("gem", shipped - PENDING)
        self.assertIn("geos", shipped - PENDING)
        self.assertIn("riscos", shipped - PENDING)
        self.assertIn("beos", shipped - PENDING)
        self.assertIn("newton", shipped - PENDING)
        self.assertIn("palm", shipped - PENDING)
        self.assertIn("wince", shipped - PENDING)
        self.assertIn("blackberry", shipped - PENDING)
        self.assertIn("xerox-alto", shipped - PENDING)
        self.assertIn("perq", shipped - PENDING)
        self.assertIn("xerox-star", shipped - PENDING)
        self.assertIn("lisa", shipped - PENDING)
        self.assertIn("visi-on", shipped - PENDING)
        self.assertIn("mac-classic", shipped - PENDING)
        self.assertIn("news", shipped - PENDING)
        self.assertIn("win2", shipped - PENDING)
        self.assertIn("amiga", shipped - PENDING)
        self.assertIn("nextstep", shipped - PENDING)
        self.assertIn("win31", shipped - PENDING)
        self.assertIn("irix", shipped - PENDING)
        self.assertIn("win95", shipped - PENDING)
        self.assertIn("macos9", shipped - PENDING)
        self.assertIn("cde", shipped - PENDING)
        self.assertIn("aqua", shipped - PENDING)
        self.assertIn("winxp", shipped - PENDING)
        self.assertIn("vista", shipped - PENDING)

    def test_every_declared_period_is_well_formed(self):
        errors = []
        for d in sorted(PACKS.iterdir()):
            if (d / "pack.json").is_file():
                raw = json.loads((d / "pack.json").read_text(encoding="utf-8"))
                if "period" in raw:
                    errors += check_period(d.name, raw)
        self.assertEqual(errors, [])

    def test_modern_packs_have_no_period(self):  # ADR-25.C2
        for pid in MODERN:
            self.assertNotIn("period", json.loads((PACKS / pid / "pack.json").read_text(encoding="utf-8")), pid)

    def test_win1_period(self):
        raw = json.loads((PACKS / "win1" / "pack.json").read_text(encoding="utf-8"))
        self.assertEqual(raw["period"]["palette"], [
            "#000000", "#0000aa", "#00aa00", "#00aaaa", "#aa0000", "#aa00aa", "#aa5500", "#aaaaaa",
            "#555555", "#5555ff", "#55ff55", "#55ffff", "#ff5555", "#ff55ff", "#ffff55", "#ffffff"])
        self.assertEqual(raw["period"]["iconFallback"], "text")
        self.assertEqual(raw["period"]["imagery"], "dither-palette")
        self.assertEqual(check_period("win1", raw), [])

    def test_check_period_reports_faults(self):
        raw = {"glyphs": {"a": LENS}, "period": {"palette": ["#FFF"], "icons": {"gear": "b"}, "iconFallback": "c",
                                                 "imagery": "sepia"}}
        self.assertEqual(len(check_period("x", raw)), 4)


class PeriodRenderingTests(unittest.TestCase):
    """C2, C3: icons through the period map or its fallback; pictures as imagery says."""

    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        for pid, extra in TEST_PACKS.items():
            d = Path(cls.tmp.name) / pid
            d.mkdir()
            (d / "pack.json").write_text(json.dumps({"id": pid, "name": pid, "extends": "base", **extra}),
                                         encoding="utf-8")
            (d / "pack.css").write_text("", encoding="utf-8")

    @classmethod
    def tearDownClass(cls):
        cls.tmp.cleanup()

    def render(self, src: str, pack: str, **kw) -> str:
        r = render(src, RenderOptions(pack=pack, device="fit", pack_paths=(Path(self.tmp.name),), **kw))
        self.assertEqual([str(d) for d in r.diagnostics], [])
        return r.html

    def test_mapped_icon_draws_the_packs_own_icon(self):  # C2
        out = screen(self.render('Label("Find", systemImage: "magnifyingglass")', "period-a"))
        self.assertEqual(out, '<span class="mkd-label" data-el="Label"><span class="mkd-label__icon">'
                              '<svg class="mkd-icon" data-icon="period-a:lens" viewBox="0 0 16 16" aria-hidden="true" '
                              'focusable="false" fill="currentColor" stroke="none" shape-rendering="crispEdges">'
                              '<path d="M2 2h8v8h-8z"/></svg></span><span class="mkd-label__title">Find</span></span>')

    def test_unmapped_icon_draws_the_fallback_icon(self):  # C2
        out = screen(self.render('Label("Find", systemImage: "magnifyingglass")', "period-b"))
        self.assertIn('data-icon="period-b:box"', out)
        self.assertNotIn('data-icon="search"', out)

    def test_text_fallback_shows_the_label_and_no_glyph(self):  # C2
        out = screen(self.render('Label("Find", systemImage: "magnifyingglass")', "period-c"))
        self.assertEqual(out, '<span class="mkd-label" data-el="Label"><span class="mkd-label__title">Find</span></span>')
        out = screen(self.render('Image(systemName: "gear")', "period-c"))
        self.assertEqual(out, '<span class="mkd-symbol" data-el="Image"><span class="mkd-icon mkd-icon--text" '
                              'data-icon="text">Settings</span></span>')
        out = screen(self.render('Button("Edit", systemImage: "pencil").labelStyle(.iconOnly)', "period-c"))
        self.assertIn('<span class="mkd-icon mkd-icon--text" data-icon="text">Edit</span>', out)
        self.assertNotIn("<svg", out)

    def test_without_period_the_shared_glyph_is_drawn(self):
        out = screen(self.render('Label("Find", systemImage: "magnifyingglass")', "base"))
        self.assertIn('data-icon="search"', out)

    def test_placeholder_imagery(self):  # C3
        html = self.render(f'VStack {{ Image("{PICTURE}", alt: "Harbour"); Avatar("Ana Lima", image: "{PICTURE}") }}',
                           "period-a")
        self.assertIn(' data-period="true" data-imagery="placeholder">', html)
        out = screen(html)
        self.assertNotIn("<img", out)
        self.assertIn('<span class="mkd-image mkd-picture" data-el="Image" data-imagery="placeholder">'
                      '<span class="mkd-picture__label">Harbour</span></span>', out)
        self.assertIn('data-hue="4">AL</span>', out)

    def test_dither_1bit_imagery(self):  # C3
        html = self.render(f'Image("{PICTURE}", alt: "Harbour")', "period-b")
        self.assertIn(' data-period="true" data-imagery="dither-1bit"><svg class="mkd-imagery" aria-hidden="true" '
                      'focusable="false" width="0" height="0"><filter id="mkd-imagery-period-b-light"', html)
        self.assertIn('<feColorMatrix in="SourceGraphic" type="matrix"', html)
        self.assertIn('k3="1" k4="-0.5"', html)
        for ch in "RGB":
            self.assertIn(f'<feFunc{ch} type="discrete" tableValues="0 1"/>', html)
        self.assertIn('<img class="mkd-image" data-el="Image"', screen(html))

    def test_dither_palette_imagery_win1(self):  # C3
        html = self.render(f'Image("{PICTURE}", alt: "Harbour")', "win1", appearance="both")
        self.assertIn('data-imagery="dither-palette">', html)
        self.assertIn('<filter id="mkd-imagery-win1-light"', html)
        self.assertIn('<filter id="mkd-imagery-win1-dark"', html)
        self.assertIn('k3="0.3333" k4="-0.1667"', html)
        self.assertIn('<feFuncG type="discrete" tableValues="0 0.3333 0.6667 1"/>', html)
        self.assertNotIn("feColorMatrix", html)

    def test_grey_palette_dithers_the_grey_picture(self):  # C3, C10: a palette of greys only shows no colour
        html = self.render(f'Image("{PICTURE}", alt: "Harbour")', "period-d")
        self.assertIn('data-imagery="dither-palette">', html)
        self.assertIn('<feTile in="bayer" result="tile"/><feColorMatrix in="SourceGraphic" type="matrix" values="0.299 '
                      '0.587 0.114 0 0 0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>'
                      '<feComposite in="src" in2="tile" operator="arithmetic" k1="0" k2="1" k3="0.3333" k4="-0.1667"',
                      html)
        for ch in "RGB":
            self.assertIn(f'<feFunc{ch} type="discrete" tableValues="0 0.3333 0.6667 1"/>', html)

    def test_photo_imagery(self):  # C3
        html = self.render(f'Image("{PICTURE}", alt: "Harbour")', "period-c")
        self.assertIn(' data-period="true" data-imagery="photo">', html)
        self.assertNotIn("mkd-imagery", html)
        self.assertIn("<img", screen(html))

    def test_win1_icons(self):  # C2
        out = screen(self.render('VStack { Image(systemName: "calendar"); Image(systemName: "gear"); '
                                 'DialogIcon("exclamation") }', "win1"))
        self.assertIn('data-icon="win1:calendar"', out)
        self.assertIn('<span class="mkd-icon mkd-icon--text" data-icon="text">Settings</span>', out)
        self.assertIn('data-icon="win1:exclamation"', out)

    def test_imagery_token(self):  # the pack's stylesheet names the filter of each appearance
        from mockitdown.packs import registry
        from mockitdown.styles import token_css
        css = token_css(registry().get("win1"))
        self.assertIn("--mkd-imagery:url(#mkd-imagery-win1-light);", css)
        self.assertIn("--mkd-imagery:url(#mkd-imagery-win1-dark);", css)
        self.assertNotIn("--mkd-imagery", token_css(registry().get("base")))


class DitherAmplitudeTests(unittest.TestCase):
    """C10: each channel is dithered by the step between its own levels (#156)."""

    GREY = ('<feColorMatrix in="SourceGraphic" type="matrix" values="0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 '
            '0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>')

    @staticmethod
    def filter(palette, kind="dither-palette"):
        from mockitdown.render.period import filter_svg
        return filter_svg("f", palette, kind)

    @staticmethod
    def one_step(src: str, k3: str, k4: str, levels: str, grey: str = "") -> str:
        """The filter adding one amplitude to all channels, every channel with the same levels."""
        from mockitdown.render.period import BAYER_URI
        funcs = "".join(f'<feFunc{ch} type="discrete" tableValues="{levels}"/>' for ch in "RGB")
        return ('<filter id="f" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">'
                f'<feImage href="{BAYER_URI}" x="0" y="0" width="4" height="4" result="bayer"/>'
                f'<feTile in="bayer" result="tile"/>{grey}'
                f'<feComposite in="{src}" in2="tile" operator="arithmetic" k1="0" k2="1" k3="{k3}" k4="{k4}" '
                f'result="sum"/><feComponentTransfer in="sum" result="reduced">{funcs}</feComponentTransfer>'
                '<feComposite in="reduced" in2="SourceGraphic" operator="in"/></filter>')

    @staticmethod
    def added(svg: str) -> list[tuple[float, float]]:
        """Per channel, what the filter adds to the picture: the amplitude, and the sum at the tile's middle."""
        k3, k4 = (float(x) for x in re.search(r'k3="([^"]+)" k4="([^"]+)"', svg).groups())
        m = re.search(r'<feColorMatrix in="tile" type="matrix" values="([^"]+)"', svg)
        v = [float(x) for x in m.group(1).split()] if m else [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0]
        return [(k3 * v[6 * i], k3 * (v[6 * i] / 2 + v[5 * i + 4]) + k4) for i in range(3)]

    def test_uneven_palette(self):
        red2_green4_blue3 = ["#000000", "#ff5580", "#ffaaff", "#00ff80"]
        svg = self.filter(red2_green4_blue3)
        self.assertIn('<feTile in="bayer" result="tile"/><feColorMatrix in="tile" type="matrix" '
                      'values="1 0 0 0 0 0 0.3333 0 0 0.3333 0 0 0.5 0 0.25 0 0 0 1 0" result="steps"/>'
                      '<feComposite in="SourceGraphic" in2="steps" operator="arithmetic" k1="0" k2="1" k3="1" k4="-0.5"',
                      svg)
        self.assertEqual(svg.count("feColorMatrix"), 1)

    def test_every_shipped_dither(self):
        from mockitdown.render.period import filter_svg, imagery, palette_for
        uneven = set()
        for f in sorted(PACKS.glob("*/pack.json")):
            period = json.loads(f.read_text(encoding="utf-8")).get("period")
            kind = imagery(period)
            if not kind.startswith("dither"):
                continue
            for mode in ("light", "dark"):
                with self.subTest(pack=f.parent.name, mode=mode):
                    svg = filter_svg("f", palette_for(period, mode), kind)
                    counts = [len(t.split()) for t in re.findall(r'tableValues="([^"]+)"', svg)]
                    for n, (amplitude, middle) in zip(counts, self.added(svg), strict=True):
                        self.assertAlmostEqual(amplitude, 1 / (n - 1), delta=2e-4)
                        self.assertAlmostEqual(middle, 0, delta=2e-4)
                    self.assertEqual(len(set(counts)) > 1, 'result="steps"' in svg)
                    if len(set(counts)) > 1:
                        uneven.add(f.parent.name)
        self.assertEqual(uneven, {"amiga", "cde", "gsos", "news", "riscos", "win95"})

    def test_even_palettes_keep_one_amplitude(self):
        self.assertEqual(self.filter(["#000000", "#808080", "#ffff00", "#0000ff"]),
                         self.one_step("SourceGraphic", "0.5", "-0.25", "0 0.502 1"))
        self.assertEqual(self.filter(["#000000", "#555555", "#aaaaaa", "#ffffff"]),
                         self.one_step("src", "0.3333", "-0.1667", "0 0.3333 0.6667 1", self.GREY))
        # a 1-bit dither has two levels per channel, however many the palette has
        self.assertEqual(self.filter(["#000000", "#ff5580", "#ffaaff", "#ffffff"], "dither-1bit"),
                         self.one_step("src", "1", "-0.5", "0 1", self.GREY))

    def test_one_level_in_a_channel(self):  # it shows that level whatever is added to it
        svg = self.filter(["#400000", "#4080ff", "#40ff80"])
        self.assertNotIn("feColorMatrix", svg)
        self.assertIn('k3="0.5" k4="-0.25"', svg)
        self.assertIn('<feFuncR type="discrete" tableValues="0.251"/>', svg)
        self.assertIn('k3="1" k4="-0.5"', self.filter(["#336699"]))
        mixed = self.filter(["#400000", "#4080ff", "#40ffff"])  # 1, 3 and 2 levels
        self.assertIn('values="1 0 0 0 0 0 0.5 0 0 0.25 0 0 1 0 0 0 0 0 1 0"', mixed)

    def test_numbers_round_as_in_typescript(self):  # half away from zero, as Number.prototype.toFixed
        from mockitdown.render.period import num
        self.assertEqual([num(x) for x in (0.03125, -0.03125, 0.09375, 1 / 3, 0.5, -0.00001, 1)],
                         ["0.0313", "-0.0313", "0.0938", "0.3333", "0.5", "0", "1"])


if __name__ == "__main__":
    unittest.main()
