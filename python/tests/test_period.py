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
from pack_groups import MODERN, PERIOD

PACKS = ROOT.parent / "shared" / "packs"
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
        due = [pid for pid in PERIOD if pid not in PENDING]
        self.assertEqual([pid for pid in due if pid not in shipped], [])
        errors = []
        for pid in due:
            errors += check_period(pid, json.loads((PACKS / pid / "pack.json").read_text(encoding="utf-8")))
        self.assertEqual(errors, [])

    def test_every_declared_period_is_well_formed(self):
        errors, declared = [], set()
        for d in sorted(PACKS.iterdir()):
            if (d / "pack.json").is_file():
                raw = json.loads((d / "pack.json").read_text(encoding="utf-8"))
                if "period" in raw:
                    declared.add(d.name)
                    errors += check_period(d.name, raw)
        self.assertEqual(errors, [])
        self.assertLessEqual(declared, set(PERIOD), "listed in pack_groups.py as no period system")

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
        for ch in "RGB":
            self.assertIn(f'<feFunc{ch} type="table" tableValues="0 0.502"/>', html)
            self.assertIn(f'<feFunc{ch} type="discrete" tableValues="0 1"/>', html)
        self.assertIn('<img class="mkd-image" data-el="Image"', screen(html))

    def test_dither_palette_imagery_win1(self):  # C3
        html = self.render(f'Image("{PICTURE}", alt: "Harbour")', "win1", appearance="both")
        self.assertIn('data-imagery="dither-palette">', html)
        self.assertIn('<filter id="mkd-imagery-win1-light"', html)
        self.assertIn('<filter id="mkd-imagery-win1-dark"', html)
        self.assertIn('<feFuncG type="table" tableValues="0 0.753"/>', html)
        self.assertIn('<feFuncG type="discrete" tableValues="0 0.334 0.667 1"/>', html)
        self.assertNotIn("feColorMatrix", html)

    def test_grey_palette_dithers_the_grey_picture(self):  # C3, C10: a palette of greys only shows no colour
        html = self.render(f'Image("{PICTURE}", alt: "Harbour")', "period-d")
        self.assertIn('data-imagery="dither-palette">', html)
        self.assertIn('<feTile in="bayer" result="tile"/><feColorMatrix in="SourceGraphic" type="matrix" values="0.299 '
                      '0.587 0.114 0 0 0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>'
                      '<feComponentTransfer in="src" result="spread">', html)
        for ch in "RGB":
            self.assertIn(f'<feFunc{ch} type="discrete" tableValues="0 0.334 0.667 1"/>', html)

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


class DitherToneTests(unittest.TestCase):
    """C10, C12: the dither keeps the picture's tone, its levels evenly spaced or not (#156, #162).

    The filter's markup is read back as Chromium draws it: the spread table linear between its entries and
    truncated to a byte, the tile's thresholds added, the discrete transfer's part ``floor(byte × n / 255)`` and
    its level truncated to a byte. A flat tone is the mean of the 16 pixels of the tile.
    """

    @staticmethod
    def filter(palette, kind="dither-palette"):
        from mockitdown.render.period import filter_svg
        return filter_svg("f", palette, kind)

    @staticmethod
    def draw(svg: str) -> list:
        """Per channel: the levels, and a function from a tone (0-255) to the 16 values the tile draws for it."""
        tables = [[float(x) for x in t.split()] for t in re.findall(r'type="table" tableValues="([^"]+)"', svg)]
        levels = [[float(x) for x in t.split()] for t in re.findall(r'type="discrete" tableValues="([^"]+)"', svg)]
        tile = [[int(c[2 * i:2 * i + 2], 16) for c in re.findall(r"fill='%23([0-9a-f]{6})'", svg)] for i in range(3)]
        assert len(tables) == len(levels) == 3 and all(len(t) == 16 for t in tile)

        def channel(table, lv, thresholds):
            def spread(i: int) -> int:
                m, c = len(table), i / 255
                k = min(int(c * (m - 1)), m - 1)
                v1, v2 = table[k], table[min(k + 1, m - 1)]
                return max(0, min(255, int(255 * (v1 + (c * (m - 1) - k) * (v2 - v1)))))
            return [int(255 * v) for v in lv], lambda i: [
                int(255 * lv[min(min(255, spread(i) + t) * len(lv) // 255, len(lv) - 1)]) for t in thresholds]
        return [channel(*parts) for parts in zip(tables, levels, tile, strict=True)]

    def assert_tone_kept(self, svg: str, slack: float, part: int, one_bit: bool = False) -> None:
        """Every level drawn unmixed; every tone's mean within ``gap / part + slack`` of the tone, ``gap`` the
        distance between the two levels around it (a 1-bit dither spreads 0-255 over its two levels)."""
        for ch, (lv, draw) in enumerate(self.draw(svg)):
            for i in range(256):
                values = draw(i)
                self.assertLessEqual(set(values), set(lv))
                mean = sum(values) / 16
                if one_bit:
                    lo, hi = lv[0], lv[-1]
                    tone = lo + i / 255 * (hi - lo)
                else:
                    tone = min(max(i, lv[0]), lv[-1])
                    lo, hi = max(v for v in lv if v <= tone), min(v for v in lv if v >= tone)
                    if i in lv:
                        self.assertEqual(set(values), {i}, f"{'RGB'[ch]} level {i} drawn unmixed")
                self.assertLessEqual(abs(mean - tone), (hi - lo) / part + slack, f"{'RGB'[ch]} tone {i}")

    def test_every_shipped_dither_keeps_the_tone(self):
        from mockitdown.render.period import filter_svg, imagery, palette_for
        packs = set()
        for f in sorted(PACKS.glob("*/pack.json")):
            period = json.loads(f.read_text(encoding="utf-8")).get("period")
            kind = imagery(period)
            if not kind.startswith("dither"):
                continue
            packs.add(f.parent.name)
            close = f.parent.name in ("win1", "win95", "news")
            for mode in ("light", "dark"):
                with self.subTest(pack=f.parent.name, mode=mode):
                    svg = filter_svg("f", palette_for(period, mode), kind)
                    # the issue's three within a sixteenth of the gap; all, cde's narrow parts too, within an eighth
                    self.assert_tone_kept(svg, 2, 16 if close else 8, kind == "dither-1bit")
        self.assertLessEqual({"win1", "win95", "news", "cde", "amiga", "mac-classic", "nextstep"}, packs)

    def test_uneven_levels(self):  # win95's reds: 0, 128, 160, 166, 192, 255; a tone between two is a mix of both
        red = ["#000000", "#800000", "#a00000", "#a60000", "#c00000", "#ff0000"]
        svg = self.filter(red)
        self.assert_tone_kept(svg, 1, 16)
        (lv, draw), *_ = self.draw(svg)
        self.assertEqual(lv, [0, 128, 160, 166, 192, 255])
        self.assertEqual(sorted(draw(144)), [128] * 8 + [160] * 8)
        self.assertEqual(sorted(draw(163)), [160] * 8 + [166] * 8)
        self.assertEqual(sorted(draw(64)), [0] * 8 + [128] * 8)

    def test_even_levels(self):  # win1's 0, 85, 170, 255: the spread is one straight line, two entries
        svg = self.filter(["#000000", "#555555", "#aaaaaa", "#ffffff", "#550000"])
        for ch in "RGB":
            self.assertIn(f'<feFunc{ch} type="table" tableValues="0 0.753"/>', svg)
            self.assertIn(f'<feFunc{ch} type="discrete" tableValues="0 0.334 0.667 1"/>', svg)
        self.assertIn('<feComponentTransfer in="SourceGraphic" result="spread">', svg)
        self.assertIn('<feComposite in="spread" in2="tile" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" '
                      'result="sum"/>', svg)
        self.assert_tone_kept(svg, 1, 16)

    def test_one_bit_and_one_level(self):
        svg = self.filter(["#000000", "#ff5580", "#ffaaff", "#ffffff"], "dither-1bit")
        for ch in "RGB":
            self.assertIn(f'<feFunc{ch} type="table" tableValues="0 0.502"/>', svg)
            self.assertIn(f'<feFunc{ch} type="discrete" tableValues="0 1"/>', svg)
        self.assert_tone_kept(svg, 2, 16, one_bit=True)
        svg = self.filter(["#400000", "#4080ff", "#40ff80"])  # one red level: it is drawn whatever the tone
        self.assertIn('<feFuncR type="discrete" tableValues="0.251"/>', svg)
        (lv, draw), *_ = self.draw(svg)
        self.assertEqual({v for i in range(256) for v in draw(i)}, {64})

    def test_the_table_is_as_coarse_as_it_can_be(self):  # a level off the grid between unequal gaps needs every byte
        def sizes(palette):
            return [len(t.split()) for t in re.findall(r'type="table" tableValues="([^"]+)"', self.filter(palette))]
        self.assertEqual(sizes(["#000000", "#555555", "#aaaaaa", "#ffffff"]), [2, 2, 2])
        self.assertEqual(sizes(["#000000", "#118855", "#22ffaa", "#33ffff"]), [6, 16, 2])
        # win31's reds (0, 128, 192, 255), then levels a few bytes apart (160, 166; 160, 166, 192)
        self.assertEqual(sizes(["#000000", "#80a0a6", "#c0c0c0", "#ffffff"]), [52, 256, 256])

    def test_levels_are_written_to_read_back_exactly(self):  # a byte table truncates (Chromium) or rounds
        from mockitdown.render.period import _fraction, milli
        for v in range(256):
            x = float(_fraction(milli(v)))
            self.assertEqual((int(255 * x), round(255 * x)), (v, v))
        self.assertEqual([_fraction(milli(v)) for v in (0, 1, 85, 128, 192, 255)],
                         ["0", "0.004", "0.334", "0.502", "0.753", "1"])


if __name__ == "__main__":
    unittest.main()
