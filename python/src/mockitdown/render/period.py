"""Period rules of an operating-system pack (R-PACK-031, ADR-25): its own icons, the text an icon falls
back to, and how pictures are shown.

A pack's ``period`` (``pack.json``) names the colours its system could show (``palette``), a core icon →
own icon map (``icons``) with a fallback (``iconFallback``: one of the pack's own icons, or ``"text"``),
and how images and avatar pictures are drawn (``imagery``). The renderer applies them to every mockup
in the pack, so shared patterns stay pack-neutral. ``typescript/src/core/render/period.ts`` is the port;
both produce the same markup (the conformance corpus holds cases of every rule).

Pictures: ``dither-1bit`` and ``dither-palette`` keep the ``<img>`` and filter it through an SVG filter the
figure carries (an ordered 4 × 4 Bayer dither, then each channel reduced to the palette's levels: the
darkest and lightest palette colours for 1-bit, the palette's distinct channel values otherwise; a 1-bit
dither, or a palette of greys only, dithers the picture's grey). Each channel is dithered by the step between
its own levels, as if they were evenly spaced, so a channel with few levels gets a stronger pattern (#156);
``placeholder`` replaces the picture by an outlined frame holding its label; ``photo`` changes nothing.
"""

from __future__ import annotations

import re
from decimal import ROUND_HALF_UP, Decimal

from .. import icons
from ._util import esc

IMAGERY = ("dither-1bit", "dither-palette", "placeholder", "photo")

#: The 4 × 4 Bayer matrix as a tile of grey levels (level (v + 0.5) / 16), the dither's threshold map.
BAYER = (0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5)


def _bayer_uri() -> str:
    rects = "".join(
        f"%3Crect x='{i % 4}' y='{i // 4}' width='1' height='1' fill='%23{_grey(v)}'/%3E" for i, v in enumerate(BAYER))
    return ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E"
            + rects + "%3C/svg%3E")


def _grey(v: int) -> str:
    level = int((v + 0.5) * 16)  # (v + 0.5) / 16 of 256, as a byte
    return f"{level:02x}" * 3


BAYER_URI = _bayer_uri()


def num(x: float) -> str:
    """A number for the filter's attributes: at most four decimals, half away from zero as JavaScript's
    ``toFixed`` rounds, no trailing zeros."""
    text = str(Decimal(x).quantize(Decimal("0.0001"), ROUND_HALF_UP)).rstrip("0").rstrip(".")
    return "0" if text in ("", "-0") else text


def palette_for(period: dict | None, mode: str) -> list[str] | None:
    """The period palette of appearance ``mode`` as lower-case ``#rrggbb``, or None (truecolor, none)."""
    if not period:
        return None
    pal = period.get("palette")
    if isinstance(pal, dict):
        pal = pal.get(mode) or pal.get("light")
    if not isinstance(pal, list):
        return None
    return [c.lower() for c in pal if isinstance(c, str) and re.fullmatch(r"#[0-9a-fA-F]{6}", c)]


def imagery(period: dict | None) -> str:
    """The pack's imagery: one of IMAGERY; ``photo`` without a period. A dither needs a palette list."""
    if not period:
        return "photo"
    kind = period.get("imagery")
    if kind not in IMAGERY:
        return "photo"
    if kind == "dither-palette" and palette_for(period, "light") is None:
        return "photo"  # "truecolor": nothing to reduce to
    return kind


def _channels(colour: str) -> tuple[int, int, int]:
    return int(colour[1:3], 16), int(colour[3:5], 16), int(colour[5:7], 16)


def _levels(palette: list[str], kind: str) -> list[list[float]]:
    """Per channel (R, G, B), the output levels of the discrete transfer, as fractions of 255."""
    rgb = [_channels(c) for c in palette] or [(0, 0, 0), (255, 255, 255)]
    if kind == "dither-1bit":
        lum = sorted(rgb, key=lambda c: (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2], c))
        dark, light = lum[0], lum[-1]
        return [[dark[i] / 255, light[i] / 255] for i in range(3)]
    return [[v / 255 for v in sorted({c[i] for c in rgb})] for i in range(3)]


def _steps(levels: list[list[float]]) -> tuple[str, float]:
    """The primitive scaling the Bayer tile per channel ("" where all channels share a step), and the largest step.

    The sum adds one amplitude to all channels, so it adds the largest step, and the tile's channels with more
    levels are first drawn in towards the middle grey, which the sum leaves alone: ``r × tile + (1 - r) / 2``
    stays within 0 to 1, and the opaque tile has no premultiplied alpha to mind. A channel with one level shows
    that level whatever is added, so it takes the largest step as it is.
    """
    counts = [len(lv) for lv in levels]
    fewest = min((n for n in counts if n > 1), default=2)
    if all(n in (1, fewest) for n in counts):
        return "", 1 / (fewest - 1)
    rows = []
    for i, n in enumerate(counts):
        scale = (fewest - 1) / (n - 1) if n > 1 else 1
        rows.append([num(scale) if j == i else "0" for j in range(4)] + [num((1 - scale) / 2)])
    values = " ".join(" ".join(row) for row in [*rows, ["0", "0", "0", "1", "0"]])
    return f'<feColorMatrix in="tile" type="matrix" values="{values}" result="steps"/>', 1 / (fewest - 1)


def filter_svg(fid: str, palette: list[str] | None, kind: str) -> str:
    """The ``<filter>`` drawing a picture as ``kind`` says with the colours of ``palette``."""
    levels = _levels(palette or [], kind)
    steps, step = _steps(levels)
    greys_only = bool(palette) and all(len(set(_channels(c))) == 1 for c in palette)
    grey = ('<feColorMatrix in="SourceGraphic" type="matrix" values="0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 '
            '0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>') if kind == "dither-1bit" or greys_only else ""
    src, tile = "src" if grey else "SourceGraphic", "steps" if steps else "tile"
    funcs = "".join(f'<feFunc{ch} type="discrete" tableValues="{" ".join(num(x) for x in lv)}"/>'
                    for ch, lv in zip("RGB", levels))
    return (f'<filter id="{esc(fid)}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">'
            f'<feImage href="{BAYER_URI}" x="0" y="0" width="4" height="4" result="bayer"/>'
            f'<feTile in="bayer" result="tile"/>{steps}{grey}'
            f'<feComposite in="{src}" in2="{tile}" operator="arithmetic" k1="0" k2="1" k3="{num(step)}" '
            f'k4="{num(-step / 2)}" result="sum"/>'
            f'<feComponentTransfer in="sum" result="reduced">{funcs}</feComponentTransfer>'
            f'<feComposite in="reduced" in2="SourceGraphic" operator="in"/></filter>')


def figure_parts(pack_id: str, period: dict | None, modes: list[str]) -> tuple[str, str]:
    """The figure's period attributes and the hidden SVG holding its picture filters (or "", "").

    ``data-period`` marks a pack with period rules and ``data-imagery`` names its imagery. A dither adds the
    filter ``mkd-imagery-<pack>-<appearance>`` of each appearance ``modes`` render (``auto`` needs both); the
    pack's token ``--mkd-imagery`` names the one of the frame's appearance (:func:`imagery_tokens`).
    """
    if not period:
        return "", ""
    kind = imagery(period)
    attrs = f' data-period="true" data-imagery="{esc(kind)}"'
    if not kind.startswith("dither"):
        return attrs, ""
    filters = "".join(filter_svg(f"mkd-imagery-{pack_id}-{mode}", palette_for(period, mode), kind)
                      for mode in ("light", "dark") if mode in modes or "auto" in modes)
    return attrs, f'<svg class="mkd-imagery" aria-hidden="true" focusable="false" width="0" height="0">{filters}</svg>'


def imagery_tokens(pack_id: str, period: dict | None, mode: str) -> dict[str, str]:
    """The ``imagery`` token of appearance ``mode``: the picture filter of a dithering pack, else none."""
    if not period or not imagery(period).startswith("dither"):
        return {}
    return {"imagery": f"url(#mkd-imagery-{pack_id}-{mode})"}


def glyph_svg(pack_id: str, name: str, body: str, cls: str) -> str:
    """One of a pack's own icons: filled with the current colour in a 16 × 16 box."""
    return (f'<svg class="{cls}" data-icon="{esc(pack_id)}:{esc(name)}" viewBox="0 0 16 16" aria-hidden="true" '
            f'focusable="false" fill="currentColor" stroke="none" shape-rendering="crispEdges">{body}</svg>')


def icon_text(glyph: str | None, name: str) -> str:
    """The text standing for an icon (``iconFallback: "text"``): the shared table's, else its name in words."""
    if glyph and glyph in icons.TEXT:
        return icons.TEXT[glyph]
    words = [w for w in (glyph or icons.normalize(name) or name).split(".") if w not in ("fill", "")]
    text = " ".join(words)
    return text[:1].upper() + text[1:]
