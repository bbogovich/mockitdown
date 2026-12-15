"""Shape framing (R-REND-014 TC-1) and charts drawn from values (R-REND-012 TC-3), in the Python variant.

The geometry itself (a 96 × 96 circle centred in a 160 × 96 frame, the ellipse's 50% radii) is measured in a
browser in every shipped pack (`typescript/tests/browser/gallery-render.spec.mjs`); here the markup and the base
stylesheet rules those measurements rely on.
"""

import re
import unittest

from tests.helpers import ROOT, render  # noqa: F401  (puts src on sys.path)
from mockitdown import RenderOptions

BASE_CSS = ROOT.parent / "shared" / "packs" / "base" / "pack.css"
#: Every kind of R-REND-012.C1, by its base element.
KINDS = {
    "BarChart": "bar", "Histogram": "histogram", "LineChart": "line", "AreaChart": "area", "ComboChart": "combo",
    "Sparkline": "sparkline", "PieChart": "pie", "DonutChart": "donut", "ScatterChart": "scatter",
    "BubbleChart": "bubble", "RadarChart": "radar", "Heatmap": "heatmap", "FunnelChart": "funnel",
    "Treemap": "treemap", "GaugeChart": "gauge", "CandlestickChart": "candlestick",
}
#: A mark: a drawn element that is not a grid line, an axis or a gauge track.
MARK = re.compile(r'<(circle|rect|path|polygon|polyline)\b(?![^>]*class="mkd-chart__(?:grid|axis|track)")[^>]*>')


def _svg(html: str) -> str:
    m = re.search(r"<svg class=\"mkd-chart__svg\".*?</svg>", html)
    return m.group(0) if m else ""


class SharedExampleMarkupTests(unittest.TestCase):  # R-PACK-008 TC-2
    def test_a_plot_names_its_height(self):  # C45
        html = render("LineChart(values: [1, 2, 3], height: 200)\nSparkline(values: [1, 2])", RenderOptions(device="fit")).html
        plots = re.findall(r'class="mkd-chart__svg" style="--mkd-plot-h:(\d+)" viewBox="0 0 \d+ (\d+)"', html)
        self.assertEqual(len(plots), 2, html)
        for named, drawn in plots:
            self.assertEqual(named, drawn)

    def test_an_event_under_an_hour_is_marked_short(self):  # C45
        for end in (18, 20):  # over ten hours, and over twelve, where a whole hour's share rounds below itself
            html = render(f'Schedule(days: ["Mon"], startHour: 8, endHour: {end}, '
                          'events: [("Standup", "Mon", 9, 9.5), ("Review", "Mon", 11, 12)])', RenderOptions(device="fit")).html
            events = re.findall(r'class="mkd-schedule__event"([^>]*)><span class="mkd-schedule__event-title">([^<]*)<', html)
            self.assertEqual([("data-short" in attrs, title) for attrs, title in events], [(True, "Standup"), (False, "Review")], html)


class ShapeFramingTests(unittest.TestCase):  # R-REND-014 TC-1
    def _shape(self, src: str) -> str:
        r = render(src, RenderOptions(device="fit"))
        self.assertEqual([str(d) for d in r.diagnostics], [])
        m = re.search(r'<div class="mkd-shape"[^>]*>', r.html)
        self.assertIsNotNone(m, r.html)
        return m.group(0)

    def test_circle_keeps_its_frame_for_layout(self):  # C1
        tag = self._shape("Circle().frame(width: 160, height: 96)")
        self.assertIn('data-shape="circle"', tag)
        self.assertIn("width:calc(160 * var(--u))", tag)
        self.assertIn("height:calc(96 * var(--u))", tag)

    def test_circle_stroke_is_drawn_on_the_circle(self):  # C1, C4: the stroke follows the circle, not the frame
        tag = self._shape("Circle().stroke(Color.red, lineWidth: 2).frame(width: 160, height: 96)")
        self.assertIn("--mkd-shape-stroke:calc(2 * var(--u)) solid var(--mkd-color-red)", tag)
        self.assertNotIn(";border:", tag)

    def test_circle_shadow_follows_the_circle(self):  # C4
        tag = self._shape("Circle().shadow(radius: 4).frame(width: 160, height: 96)")
        self.assertIn("filter:drop-shadow(", tag)
        self.assertNotIn("box-shadow", tag)

    def test_base_stylesheet_draws_a_centred_circle_and_a_true_ellipse(self):  # C1–C3
        css = BASE_CSS.read_text(encoding="utf-8")
        rule = lambda sel: " ".join(re.findall(re.escape(sel) + r"\s*\{([^}]*)\}", css))  # noqa: E731
        circle = rule('.mkd-frame .mkd-shape:where([data-shape="circle"])::before')
        self.assertIn("width: min(100cqw, 100cqh)", circle)
        self.assertIn("border-radius: 50%", circle)
        self.assertIn("border-radius: 50%", rule('.mkd-frame .mkd-shape:where([data-shape="ellipse"])'))
        self.assertIn("border-radius: 9999px", rule('.mkd-frame .mkd-shape:where([data-shape="capsule"])'))
        self.assertNotIn('[data-shape="ellipse"], [data-shape="capsule"]) { border-radius: 9999px', css)

    def test_a_shape_framed_on_one_axis_leaves_the_other_to_the_stylesheet(self):  # C8 (TC-2)
        for frame, has, lacks in ((".frame(width: 40)", "width:calc(40 * var(--u))", ";height:"),
                                  (".frame(height: 40)", "height:calc(40 * var(--u))", ";width:"),
                                  (".frame(maxWidth: .infinity, height: 4)", "height:calc(4 * var(--u))", ";width:")):
            with self.subTest(frame=frame):
                tag = self._shape(f"VStack {{ Rectangle(){frame} }}")
                self.assertIn(has, tag)
                self.assertNotIn(lacks, tag)
                self.assertNotIn("flex", tag)
        # both axes, and any other view, keep the flex of the frame
        self.assertIn("flex:0 0 auto", self._shape("Rectangle().frame(width: 40).frame(height: 40)"))
        html = render('Text("A").frame(width: 40)', RenderOptions(device="fit")).html
        self.assertIn("width:calc(40 * var(--u));flex:0 0 auto", html)

    def test_a_length_the_frame_gives_is_drawn_below_the_minimum(self):  # C9 (TC-2)
        for frame, length in ((".frame(height: 1)", "height:calc(1 * var(--u))"), (".frame(height: 4)", "height:calc(4 * var(--u))"),
                              (".frame(width: 1)", "width:calc(1 * var(--u))"), (".frame(width: 4, height: 1)", "width:calc(4 * var(--u))")):
            with self.subTest(frame=frame):
                self.assertIn(length, self._shape(f"VStack {{ Rectangle(){frame} }}"))
        css = BASE_CSS.read_text(encoding="utf-8")
        self.assertIn("min-width: 8px; min-height: 8px", css)  # an axis without a length keeps the minimum
        for axis in ("width", "height"):
            with self.subTest(axis=axis):
                m = re.search(r'\.mkd-frame \.mkd-shape\.mkd-shape\.mkd-shape:where\(\[style\^="%s:"\], \[style\*=";%s:"\]\) \{ min-%s: 0; \}'
                              % (axis, axis, axis), css)
                self.assertIsNotNone(m, f"no rule lifts the minimum {axis} of a shape with a {axis} of its frame")

    def test_a_group_lays_out_nothing_of_its_own(self):  # C10 (TC-3)
        html = render('ZStack { Group { Rectangle().frame(width: 40, height: 30); Group { Circle() } } }',
                      RenderOptions(device="fit")).html
        self.assertRegex(html, r'<div class="mkd-zstack"[^>]*><div class="mkd-group"[^>]*><div class="mkd-shape"[^>]*>'
                               r'</div><div class="mkd-group"[^>]*><div class="mkd-shape"')
        css = BASE_CSS.read_text(encoding="utf-8")
        self.assertIn(".mkd-frame .mkd-group, .mkd-frame .mkd-gridrow { display: contents; }", css)
        # the stack's rules for its children reach them through a Group and a Group in a Group
        for stack in ("hstack", "vstack", "zstack"):
            with self.subTest(stack=stack):
                self.assertIn(f".mkd-group:where(.mkd-{stack} > *, .mkd-{stack} > .mkd-group > *)", css)
        self.assertIn(":is(.mkd-zstack, .mkd-group:where(.mkd-zstack > *, .mkd-zstack > .mkd-group > *)) > * "
                      "{ grid-area: 1 / 1;", css)

    def test_ellipse_in_clip_and_background_shapes_is_a_true_ellipse(self):  # C2
        html = render('Text("A").background(Color.blue, in: Ellipse())', RenderOptions(device="fit")).html
        self.assertIn("border-radius:50%", html)
        html = render('Text("A").background(Color.blue, in: Capsule())', RenderOptions(device="fit")).html
        self.assertIn("border-radius:9999px", html)

    def test_rounded_rectangle_uses_its_corner_radius(self):  # C2
        self.assertIn("border-radius:calc(12 * var(--u))", self._shape("RoundedRectangle(cornerRadius: 12)"))


class ChartFromValuesTests(unittest.TestCase):  # R-REND-012 TC-3
    def test_every_kind_draws_marks_from_values(self):  # C6
        missing = []
        for element, kind in KINDS.items():
            r = render(f"{element}(values: [3, 5, 2, 6, 4])", RenderOptions(device="fit"))
            self.assertIn(f'data-kind="{kind}"', r.html, element)
            if not MARK.search(_svg(r.html)):
                missing.append(element)
            self.assertEqual([d for d in r.diagnostics if d.code == "chart"], [], element)
        self.assertEqual(missing, [])

    def test_scatter_plots_index_and_value(self):  # C6
        svg = _svg(render("ScatterChart(values: [3, 5, 2, 6, 4])", RenderOptions(device="fit")).html)
        self.assertEqual(len(re.findall(r'class="mkd-chart__dot"', svg)), 5)

    def test_bubble_areas_are_proportional_to_the_values(self):  # C6
        svg = _svg(render("BubbleChart(values: [1, 4])", RenderOptions(device="fit")).html)
        radii = [float(r) for r in re.findall(r'class="mkd-chart__dot"[^>]* r="([\d.]+)"', svg)]
        self.assertEqual(len(radii), 2)
        self.assertAlmostEqual(radii[1] / radii[0], 2.0, delta=0.05)

    def test_heatmap_draws_one_row_of_cells(self):  # C6
        svg = _svg(render("Heatmap(values: [3, 5, 2, 6, 4])", RenderOptions(device="fit")).html)
        cells = re.findall(r'<rect x="[\d.]+" y="([\d.]+)"', svg)
        self.assertEqual(len(cells), 5)
        self.assertEqual(len(set(cells)), 1)

    def test_candlestick_draws_one_candle_per_value_after_the_first(self):  # C6
        svg = _svg(render("CandlestickChart(values: [3, 5, 2, 6, 4])", RenderOptions(device="fit")).html)
        self.assertEqual(len(re.findall(r'class="mkd-chart__candle"', svg)), 4)
        self.assertEqual(len(re.findall(r"var\(--mkd-success\)", svg)), 4)  # 3→5 and 2→6 rise: wick and body each
        self.assertEqual(len(re.findall(r"var\(--mkd-danger\)", svg)), 4)

    def test_a_chart_without_data_warns_and_draws_its_frame(self):  # C7
        for element in KINDS:
            if element == "GaugeChart":
                continue  # a gauge always has a value (its minimum by default)
            r = render(f"{element}()", RenderOptions(device="fit"))
            codes = [(d.code, d.message) for d in r.diagnostics]
            self.assertIn(("chart", f"{element} has no data"), codes, element)
            svg = _svg(r.html)
            self.assertRegex(svg, r'class="mkd-chart__(axis|grid)"', element)

    def test_a_gauge_without_a_value_does_not_warn(self):  # C7: the gauge draws its minimum
        r = render("GaugeChart()", RenderOptions(device="fit"))
        self.assertEqual([d for d in r.diagnostics if d.code == "chart"], [])


if __name__ == "__main__":
    unittest.main()
