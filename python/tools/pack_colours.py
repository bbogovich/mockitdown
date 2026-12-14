#!/usr/bin/env python3
"""Compute the colours of the packs whose colours are their own approximations (ADR-26.D5) and write them into the
pack's `pack.json`.

    python tools/pack_colours.py            # write the colour and shadow tokens of every pack in RECIPES
    python tools/pack_colours.py --check    # exit 1 and list the tokens that differ

A recipe names a few base hues, chosen by eye, and gives each token a hue and a step of STEPS. The rule:

- a base hue is an OKLCH hue angle (degrees) and its chroma;
- `blue-55` is that hue at an OKLCH lightness of 55 %. Its chroma is the hue's own up to 70 % lightness and falls from
  there in a straight line to none at white; a chroma sRGB cannot show at that lightness is reduced until it can;
- `white` and `black` are the pure ones; `blue-55/70` is 70 % opaque;
- the shadow of level n is `0 n 3n` over `0 0 n` (pixels), in one colour at two opacities.

Every lightness comes from the one ladder STEPS, so no token is tuned on its own. Contrast is tested, not computed
here: `contrast()` is what the tests use.
"""

from __future__ import annotations

import argparse
import json
import math
import re
import sys
from pathlib import Path

PACKS = Path(__file__).resolve().parents[2] / "shared" / "packs"

#: The lightness ladder, in percent: every shade of every pack is one of these.
STEPS = (20, 25, 30, 36, 44, 50, 55, 64, 72, 80, 88, 93, 97)

RECIPES = {
    "slds": {
        "hues": {  # OKLCH hue angle, chroma
            "neutral": (264, 0.008), "navy": (258, 0.09), "blue": (259, 0.23), "sky": (234, 0.14), "teal": (184, 0.12),
            "green": (152, 0.16), "amber": (78, 0.18), "orange": (48, 0.19), "red": (26, 0.22), "rose": (12, 0.19),
            "violet": (320, 0.22), "purple": (300, 0.21), "indigo": (277, 0.19),
        },
        "colours": {  # token: light, dark
            "bg": ("white", "neutral-25"), "surface": ("white", "neutral-25"),
            "surface-2": ("neutral-97", "neutral-20"), "surface-3": ("neutral-93", "neutral-30"),
            "page-bg": ("neutral-97", "neutral-20"),
            "fg": ("neutral-30", "neutral-93"), "fg-2": ("neutral-44", "neutral-80"), "fg-3": ("neutral-50", "neutral-72"),
            "heading": ("navy-25", "blue-93"),
            "border": ("neutral-80", "neutral-36"), "divider": ("neutral-88", "neutral-36"),
            "border-strong": ("neutral-50", "neutral-64"),
            "accent": ("blue-55", "blue-55"), "on-accent": ("white", "white"), "accent-soft": ("blue-93", "blue-25"),
            "link": ("blue-50", "blue-72"), "btn-fg": ("blue-50", "blue-72"), "nav-active": ("blue-44", "blue-80"),
            "link-active": ("blue-50", "blue-72"),
            "danger": ("rose-50", "rose-72"), "danger-bg": ("rose-93", "rose-30"), "danger-fg": ("rose-44", "rose-93"),
            "danger-fill": ("rose-55", "rose-55"),
            "warning": ("amber-50", "amber-80"), "warning-bg": ("amber-93", "amber-30"), "warning-fg": ("amber-44", "amber-93"),
            "success": ("teal-50", "teal-72"), "success-bg": ("teal-88", "teal-36"), "success-fg": ("teal-44", "teal-88"),
            "success-fill": ("teal-50", "teal-50"),
            "info": ("blue-44", "blue-72"), "info-bg": ("blue-93", "blue-36"), "info-fg": ("blue-44", "blue-93"),
            "inverse-bg": ("navy-30", "blue-80"), "inverse-fg": ("white", "neutral-20"),
            "neutral-fill": ("neutral-55", "neutral-64"),
            "disabled-bg": ("neutral-88", "neutral-36"), "disabled-fg": ("neutral-55", "neutral-64"),
            "field-bg": ("white", "neutral-25"), "field-border": ("neutral-50", "neutral-64"),
            "notify": ("red-55", "red-55"), "grid-line": ("neutral-88", "neutral-36"), "marquee": ("blue-55", "blue-55"),
            "code-bg": ("neutral-97", "neutral-20"), "code-fg": ("neutral-30", "neutral-93"),
            "color-red": ("red-55", "red-55"), "color-orange": ("orange-72", "orange-44"),
            "color-yellow": ("amber-80", "amber-44"), "color-green": ("green-64", "green-44"),
            "color-mint": ("teal-72", "teal-36"), "color-teal": ("teal-50", "teal-50"), "color-cyan": ("sky-64", "sky-44"),
            "color-blue": ("blue-55", "blue-55"), "color-indigo": ("indigo-55", "indigo-55"),
            "color-purple": ("purple-55", "purple-55"), "color-pink": ("rose-64", "rose-44"),
            "color-brown": ("orange-44", "orange-64"), "color-gray": ("neutral-64", "neutral-44"),
            "chart-1": ("blue-55", "blue-64"), "chart-2": ("teal-55", "teal-72"), "chart-3": ("violet-55", "violet-64"),
            "chart-4": ("orange-55", "orange-64"), "chart-5": ("indigo-44", "indigo-72"), "chart-6": ("rose-55", "rose-64"),
            "code-kw": ("purple-50", "purple-72"), "code-str": ("teal-44", "teal-72"), "code-num": ("sky-50", "sky-72"),
            "code-comment": ("neutral-50", "neutral-64"), "code-fn": ("blue-50", "blue-72"),
            "code-type": ("orange-44", "orange-72"),
            "tile-fg": ("white", "black"),
            "tile-indigo": ("indigo-55", "indigo-64"), "tile-plum": ("violet-50", "violet-55"),
            "tile-orange": ("orange-64", "orange-64"), "tile-blue": ("blue-64", "blue-64"),
            "tile-pink": ("rose-64", "rose-64"), "tile-green": ("green-64", "green-64"),
            "tile-violet": ("violet-64", "violet-64"), "tile-steel": ("sky-50", "sky-55"),
            "tile-gray": ("neutral-64", "neutral-64"), "tile-teal": ("teal-64", "teal-64"),
            "tile-navy": ("indigo-36", "indigo-55"), "tile-purple": ("purple-55", "purple-55"),
            "tile-forest": ("green-44", "green-55"), "tile-wine": ("rose-44", "rose-55"),
            "tile-ocean": ("sky-36", "sky-50"), "tile-grape": ("purple-36", "purple-50"),
            "ink-red": ("red-50", "red-72"), "ink-pink": ("rose-50", "rose-72"), "ink-orange": ("orange-50", "orange-72"),
            "ink-yellow": ("amber-50", "amber-80"), "ink-green": ("green-50", "green-72"), "ink-mint": ("teal-50", "teal-72"),
            "ink-teal": ("teal-44", "teal-72"), "ink-cyan": ("sky-50", "sky-72"), "ink-blue": ("blue-50", "blue-72"),
            "ink-star": ("amber-64", "amber-80"),
            "cell-fg": ("black", "white"), "scrim": ("navy-20/70", "black/70"),
            "chrome-bg": ("neutral-93", "neutral-30"), "chrome-fg": ("neutral-30", "neutral-93"),
            "callout": ("orange-55", "orange-64"), "on-callout": ("white", "black"), "note": ("amber-93", "amber-36"),
            "term-bg": ("neutral-20", "neutral-20"), "term-fg": ("neutral-97", "neutral-93"),
            "term-prompt": ("teal-72", "teal-72"),
            "map-land": ("neutral-97", "neutral-30"), "map-water": ("sky-88", "sky-36"), "map-park": ("green-88", "green-36"),
            "map-road": ("white", "neutral-50"),
        },
        "shadows": {"light": ("navy-20", 16, 12), "dark": ("black", 44, 28)},  # colour, opacity of each layer in percent
    },
    "atlassian": {
        "hues": {  # OKLCH hue angle, chroma
            "neutral": (270, 0.006), "blue": (258, 0.18), "navy": (258, 0.07), "teal": (218, 0.12), "green": (158, 0.14),
            "lime": (126, 0.19), "yellow": (88, 0.25), "orange": (56, 0.18), "red": (29, 0.19), "magenta": (348, 0.18),
            "purple": (310, 0.18), "wine": (25, 0.08), "plum": (310, 0.08),
        },
        "colours": {  # token: light, dark
            "bg": ("white", "neutral-25"), "surface": ("white", "neutral-25"),
            "surface-2": ("neutral-97", "neutral-20"), "surface-3": ("neutral-93", "neutral-36"),
            "raised": ("white", "neutral-30"), "overlay": ("white", "neutral-30"),
            "fg": ("neutral-30", "neutral-88"), "fg-2": ("neutral-44", "neutral-80"), "fg-3": ("neutral-50", "neutral-72"),
            "fg-disabled": ("neutral-20/35", "neutral-97/30"),
            "border": ("neutral-20/15", "neutral-97/15"), "divider": ("neutral-20/15", "neutral-97/15"),
            "border-strong": ("neutral-55", "neutral-64"),
            "accent": ("blue-55", "blue-72"), "on-accent": ("white", "neutral-20"), "accent-soft": ("blue-93", "navy-30"),
            "selected-fg": ("blue-50", "blue-72"), "selected-line": ("blue-50", "blue-72"),
            "link": ("blue-50", "blue-72"), "focus": ("blue-64", "blue-80"),
            "neutral": ("neutral-20/5", "neutral-97/8"), "neutral-hover": ("neutral-20/12", "neutral-97/15"),
            "neutral-bold": ("neutral-30", "neutral-88"), "disabled-bg": ("neutral-20/5", "neutral-97/8"),
            "field-bg": ("white", "neutral-25"), "field-border": ("neutral-64", "neutral-64"),
            "danger": ("red-50", "red-72"), "danger-bg": ("red-93", "wine-30"), "danger-soft": ("red-88", "wine-36"),
            "danger-fill": ("red-55", "red-72"), "danger-line": ("red-72", "red-50"), "danger-strong": ("red-36", "red-88"),
            "danger-icon": ("red-55", "red-64"),
            "warning": ("orange-50", "yellow-80"), "warning-bg": ("yellow-97", "orange-30"),
            "warning-soft": ("yellow-88", "orange-36"), "warning-fill": ("yellow-80", "yellow-80"),
            "warning-line": ("yellow-80", "orange-50"), "warning-strong": ("orange-36", "yellow-88"),
            "warning-icon": ("orange-64", "yellow-80"), "on-warning": ("neutral-25", "neutral-20"),
            "success": ("lime-44", "lime-80"), "success-bg": ("lime-93", "lime-30"), "success-soft": ("lime-88", "lime-36"),
            "success-fill": ("lime-55", "lime-72"), "success-line": ("lime-72", "lime-50"),
            "success-strong": ("lime-36", "lime-88"), "success-icon": ("lime-55", "lime-72"),
            "discovery": ("purple-50", "purple-80"), "discovery-bg": ("purple-93", "plum-30"),
            "discovery-soft": ("purple-88", "plum-36"), "discovery-fill": ("purple-55", "purple-72"),
            "discovery-line": ("purple-72", "purple-50"), "discovery-strong": ("purple-36", "purple-88"),
            "discovery-icon": ("purple-55", "purple-64"),
            "info": ("blue-50", "blue-80"), "info-bg": ("blue-93", "navy-30"), "info-soft": ("blue-88", "navy-36"),
            "info-fill": ("blue-55", "blue-72"), "info-line": ("blue-72", "blue-50"), "info-strong": ("blue-36", "blue-88"),
            "info-icon": ("blue-55", "blue-64"),
            "gray-line": ("neutral-80", "neutral-50"), "gray-strong": ("neutral-25", "neutral-93"),
            "scrim": ("neutral-20/50", "black/60"),
            "chrome-bg": ("neutral-93", "neutral-30"), "chrome-fg": ("neutral-30", "neutral-88"),
            "grid-line": ("neutral-20/15", "neutral-97/15"), "marquee": ("blue-64", "blue-80"),
            "color-red": ("red-55", "red-64"), "color-orange": ("orange-64", "orange-72"),
            "color-yellow": ("yellow-72", "yellow-80"), "color-green": ("green-64", "green-72"),
            "color-mint": ("lime-64", "lime-72"), "color-teal": ("teal-64", "teal-72"), "color-cyan": ("teal-72", "teal-80"),
            "color-blue": ("blue-64", "blue-64"), "color-indigo": ("blue-50", "blue-72"),
            "color-purple": ("purple-64", "purple-64"), "color-pink": ("magenta-64", "magenta-64"),
            "color-brown": ("orange-50", "orange-64"), "color-gray": ("neutral-64", "neutral-64"),
            "ink-red": ("red-50", "red-72"), "ink-orange": ("orange-50", "orange-72"), "ink-yellow": ("yellow-50", "yellow-80"),
            "ink-green": ("green-50", "green-72"), "ink-mint": ("lime-44", "lime-72"), "ink-teal": ("teal-44", "teal-80"),
            "ink-cyan": ("teal-50", "teal-72"), "ink-blue": ("blue-50", "blue-72"), "ink-indigo": ("blue-44", "blue-80"),
            "ink-purple": ("purple-50", "purple-72"), "ink-pink": ("magenta-50", "magenta-72"),
            "ink-brown": ("orange-44", "orange-80"), "ink-gray": ("neutral-44", "neutral-80"),
            "ink-star": ("yellow-64", "yellow-80"),
            "bold-blue": ("blue-55", "blue-72"), "bold-green": ("green-50", "green-72"),
            "bold-orange": ("orange-55", "orange-72"), "bold-purple": ("purple-55", "purple-72"),
            "bold-red": ("red-55", "red-72"), "bold-teal": ("teal-50", "teal-72"),
            "bold-magenta": ("magenta-55", "magenta-72"), "bold-gray": ("neutral-55", "neutral-72"),
            "tile-fg": ("white", "neutral-20"),
            "tile-blue": ("blue-64", "blue-64"), "tile-green": ("green-64", "green-64"), "tile-orange": ("orange-64", "orange-64"),
            "tile-purple": ("purple-64", "purple-64"), "tile-teal": ("teal-64", "teal-64"), "tile-red": ("red-64", "red-64"),
            "chart-1": ("blue-55", "blue-64"), "chart-2": ("lime-55", "lime-72"), "chart-3": ("purple-55", "purple-72"),
            "chart-4": ("orange-55", "orange-72"), "chart-5": ("blue-36", "blue-80"), "chart-6": ("purple-36", "purple-64"),
            "code-bg": ("neutral-97", "neutral-20"), "code-fg": ("neutral-30", "neutral-88"),
            "code-kw": ("red-50", "red-72"), "code-str": ("lime-44", "lime-80"), "code-num": ("yellow-44", "yellow-80"),
            "code-comment": ("neutral-50", "neutral-72"), "code-fn": ("green-44", "green-80"), "code-type": ("blue-50", "blue-80"),
            "callout": ("magenta-55", "magenta-72"), "on-callout": ("white", "neutral-20"), "note": ("yellow-88", "yellow-36"),
            "term-bg": ("neutral-25", "neutral-20"), "term-fg": ("neutral-88", "neutral-88"), "term-prompt": ("lime-80", "lime-80"),
            "map-land": ("neutral-93", "neutral-30"), "map-water": ("teal-88", "teal-36"), "map-park": ("lime-88", "lime-36"),
            "map-road": ("white", "neutral-50"),
        },
        "shadows": {"light": ("neutral-20", 18, 24), "dark": ("black", 45, 55)},
    },
}


def _linear(lightness: float, chroma: float, hue: float) -> tuple[float, float, float]:
    """OKLCH (lightness 0 to 1) to linear sRGB, unclipped."""
    a, b = chroma * math.cos(math.radians(hue)), chroma * math.sin(math.radians(hue))
    l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (lightness - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
            -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)


def shade(hue: float, chroma: float, step: int) -> tuple[int, int, int]:
    """The rule: the base hue at a step of the ladder, as 8-bit sRGB."""
    if step not in STEPS:
        raise ValueError(f"{step} is not a step of the ladder {STEPS}")
    lightness = step / 100
    chroma *= min(1.0, (1 - lightness) / 0.3)
    while chroma > 0 and not all(-1e-6 <= v <= 1 + 1e-6 for v in _linear(lightness, chroma, hue)):
        chroma -= 0.001
    return tuple(round(255 * (12.92 * v if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055))
                 for v in (min(1.0, max(0.0, v)) for v in _linear(lightness, max(chroma, 0.0), hue)))


def colour(recipe: dict, name: str) -> str:
    """`white`, `black` or `<hue>-<step>`, with `/<opacity in percent>` when not opaque, as CSS."""
    base, _, opacity = name.partition("/")
    if base in ("white", "black"):
        rgb = (255,) * 3 if base == "white" else (0,) * 3
    else:
        hue, step = base.rsplit("-", 1)
        rgb = shade(*recipe["hues"][hue], int(step))
    if opacity:
        return f"rgba({rgb[0]}, {rgb[1]}, {rgb[2]}, {int(opacity) / 100:g})"
    return "#%02x%02x%02x" % rgb


def tokens(recipe: dict, appearance: str) -> dict[str, str]:
    """Every token the recipe computes, for `light` or `dark`."""
    out = {token: colour(recipe, pair[appearance == "dark"]) for token, pair in recipe["colours"].items()}
    base, low, ring = recipe["shadows"][appearance]
    for n in range(1, 5):
        out[f"shadow-{n}"] = (f"0 {n}px {3 * n}px {colour(recipe, f'{base}/{low}')}, "
                              f"0 0 {n}px {colour(recipe, f'{base}/{ring}')}")
    return out


def rgb(value: str) -> tuple[int, int, int]:
    """An opaque `#rrggbb`, or the colour of an `rgb()`/`rgba()` without its opacity."""
    if re.fullmatch(r"#[0-9a-fA-F]{6}", value):
        return tuple(int(value[i:i + 2], 16) for i in (1, 3, 5))
    return tuple(int(v) for v in re.match(r"rgba?\((\d+), (\d+), (\d+)", value).groups())


def contrast(one: str, other: str) -> float:
    """The contrast ratio of two opaque colours, as WCAG 2.2 defines it."""
    def luminance(value: str) -> float:
        r, g, b = (v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in (c / 255 for c in rgb(value)))
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
    high, low = sorted((luminance(one), luminance(other)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def updated(text: str, recipe: dict) -> str:
    """`pack.json`'s text with the computed values in place and everything else as it was; a token the file does not
    have yet goes after the last one computed before it."""
    for appearance in ("light", "dark"):
        start = re.search(rf'\n    "{appearance}": \{{\n', text).end()
        end = text.index("\n    }", start)
        lines = text[start:end].split("\n")
        place = -1
        for token, value in tokens(recipe, appearance).items():
            at = next((i for i, line in enumerate(lines) if line.startswith(f'      "{token}": ')), None)
            if at is None:
                at = place + 1
                lines.insert(at, "")
            place = at
            lines[at] = f'      "{token}": {json.dumps(value)},'
        lines[-1] = lines[-1].rstrip(",")
        text = text[:start] + "\n".join(lines) + text[end:]
    return text


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("--check", action="store_true", help="write nothing; exit 1 when a pack's colours differ")
    args = ap.parse_args(argv)
    stale = 0
    for pack, recipe in RECIPES.items():
        path = PACKS / pack / "pack.json"
        have = json.loads(path.read_text(encoding="utf-8"))["tokens"]
        for appearance in ("light", "dark"):
            for token, value in tokens(recipe, appearance).items():
                if have[appearance].get(token) != value:
                    stale += 1
                    if args.check:
                        print(f"{pack} {appearance} {token}: {have[appearance].get(token)}, the rule gives {value}")
        if not args.check:
            path.write_text(updated(path.read_text(encoding="utf-8"), recipe), encoding="utf-8")
    return 1 if args.check and stale else 0


if __name__ == "__main__":
    sys.exit(main())
