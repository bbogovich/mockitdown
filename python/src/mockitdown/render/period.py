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
dither, or a palette of greys only, dithers the picture's grey). Each channel's tone is first spread so that
its levels lie at the starts of equal parts of the byte range, and the dither mixes the two levels around a tone
in the proportion that keeps the tone, evenly spaced or not; a tone that is a level is drawn unmixed (#156,
#162); ``placeholder`` replaces the picture by an outlined frame holding its label; ``photo`` changes nothing.
"""

from __future__ import annotations

import re

from .. import icons
from ._util import esc

IMAGERY = ("dither-1bit", "dither-palette", "placeholder", "photo")

#: The 4 × 4 Bayer matrix: the threshold of each pixel of the dither's tile, in sixteenths.
BAYER = (0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5)

#: The spacings, in bytes, of the spread's table (#162), coarsest first: the divisors of 255.
GRIDS = (255, 85, 51, 17, 15, 5, 3, 1)


def tile_uri(widths: list[int]) -> str:
    """The dither's 4 × 4 tile: per channel, the threshold of each pixel as a part of that channel's ``width``
    (its levels' share of the byte range), ``floor(width × (v + ½) / 16)``, so it never reaches the next level."""
    def colour(v: int) -> str:
        return "".join(f"{w * (2 * v + 1) // 32:02x}" for w in widths)
    rects = "".join(
        f"%3Crect x='{i % 4}' y='{i // 4}' width='1' height='1' fill='%23{colour(v)}'/%3E" for i, v in enumerate(BAYER))
    return ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E"
            + rects + "%3C/svg%3E")


def milli(num: int, den: int = 1) -> int:
    """The byte value ``num / den`` as thousandths of the full range, just above it, so that a browser's byte
    table, which truncates (Chromium) or rounds, gives back that byte: 0 and 255 exactly, else
    ``floor(1000 × x / 255) + 1``."""
    if num <= 0:
        return 0
    if num >= 255 * den:
        return 1000
    return 1000 * num // (255 * den) + 1


def _fraction(m: int) -> str:
    """Thousandths as the filter writes them: ``0``, ``1``, else ``0.`` and up to three digits."""
    return "1" if m >= 1000 else "0" if m <= 0 else f"0.{m:03d}".rstrip("0")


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


def _levels(palette: list[str], kind: str) -> list[list[int]]:
    """Per channel (R, G, B), the levels the picture is reduced to, as bytes."""
    rgb = [_channels(c) for c in palette] or [(0, 0, 0), (255, 255, 255)]
    if kind == "dither-1bit":
        lum = sorted(rgb, key=lambda c: (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2], c))
        dark, light = lum[0], lum[-1]
        return [[dark[i], light[i]] for i in range(3)]
    return [sorted({c[i] for c in rgb}) for i in range(3)]


def _spread(points: list[int]) -> list[int]:
    """The spread of one channel (#162): the byte positions of its levels in the picture's tone, ``points``, placed
    at the starts of the discrete transfer's equal parts, ``starts`` (part ``k`` of ``n`` starts at byte
    ``ceil(255 k / n)``), and the table drawing the tone between them in a straight line, so that the dither,
    one part wide, mixes the two levels around a tone in the proportion that keeps the tone, and a tone that is
    a level lies at the start of its part and is drawn unmixed.

    The table is the coarsest of ``GRIDS`` that a browser's byte table (linear between its entries, then
    truncated) reads back at every byte to within 1 of the exact spread, and to the byte at the levels; a level
    off the grid between two unequal gaps usually needs every byte. Returns the starts and the entries.
    """
    n = len(points)
    starts = [(255 * k + n - 1) // n for k in range(n)]

    def exact(x: int) -> tuple[int, int]:  # the spread at byte x, as a fraction
        if n == 1 or x <= points[0]:
            return starts[0], 1
        if x >= points[-1]:
            return starts[-1], 1
        k = max(j for j in range(n - 1) if points[j] <= x)
        gap = points[k + 1] - points[k]
        return starts[k] * gap + (x - points[k]) * (starts[k + 1] - starts[k]), gap

    for g in GRIDS:
        entries = [milli(*exact(j * g)) for j in range(255 // g + 1)]
        if all(_fits(_read(entries, g, i), *exact(i), i in points) for i in range(256)):
            return entries
    raise AssertionError("a table of every byte is exact")  # pragma: no cover


def _read(entries: list[int], g: int, i: int) -> int:
    """What a browser's byte table makes of byte ``i``: linear between the entries ``g`` bytes apart, truncated."""
    j, r = divmod(i, g)
    if j == len(entries) - 1:
        return 255 * entries[j] // 1000
    return 255 * (g * entries[j] + r * (entries[j + 1] - entries[j])) // (1000 * g)


def _fits(read: int, num: int, den: int, level: bool) -> bool:
    return read * den == num if level else abs(read * den - num) <= den


def filter_svg(fid: str, palette: list[str] | None, kind: str) -> str:
    """The ``<filter>`` drawing a picture as ``kind`` says with the colours of ``palette`` (C10, C12).

    Per channel of ``n`` levels: the picture's tone is spread over the byte range (:func:`_spread`), the tile
    adds a threshold below one part's width, ``floor(255 / n)``, and the discrete transfer draws the level of
    the part the sum falls in. A 1-bit dither spreads the picture's grey from black to white over its two
    levels; a palette of greys only, the grey over its greys.
    """
    levels = _levels(palette or [], kind)
    greys_only = bool(palette) and all(len(set(_channels(c))) == 1 for c in palette)
    grey = ('<feColorMatrix in="SourceGraphic" type="matrix" values="0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 '
            '0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>') if kind == "dither-1bit" or greys_only else ""
    src = "src" if grey else "SourceGraphic"
    tables, funcs = "", ""
    for ch, lv in zip("RGB", levels):
        entries = _spread([0, 255] if kind == "dither-1bit" else lv)
        tables += f'<feFunc{ch} type="table" tableValues="{" ".join(_fraction(m) for m in entries)}"/>'
        funcs += f'<feFunc{ch} type="discrete" tableValues="{" ".join(_fraction(milli(v)) for v in lv)}"/>'
    widths = [255 // len(lv) for lv in levels]
    return (f'<filter id="{esc(fid)}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">'
            f'<feImage href="{tile_uri(widths)}" x="0" y="0" width="4" height="4" result="bayer"/>'
            f'<feTile in="bayer" result="tile"/>{grey}'
            f'<feComponentTransfer in="{src}" result="spread">{tables}</feComponentTransfer>'
            '<feComposite in="spread" in2="tile" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="sum"/>'
            f'<feComponentTransfer in="sum" result="reduced">{funcs}</feComponentTransfer>'
            '<feComposite in="reduced" in2="SourceGraphic" operator="in"/></filter>')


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
