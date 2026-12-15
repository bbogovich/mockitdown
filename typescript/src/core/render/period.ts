/**
 * Period rules of an operating-system pack (port of `mockitdown.render.period`; R-PACK-031, ADR-25): its
 * own icons, the text an icon falls back to, and how pictures are shown.
 *
 * A pack's `period` (`pack.json`) names the colours its system could show (`palette`), a core icon → own
 * icon map (`icons`) with a fallback (`iconFallback`: one of the pack's own icons, or `"text"`), and how
 * images and avatar pictures are drawn (`imagery`). Both variants produce the same markup.
 *
 * Pictures: `dither-1bit` and `dither-palette` keep the `<img>` and filter it through an SVG filter the
 * figure carries (an ordered 4 × 4 Bayer dither, then each channel reduced to the palette's levels: the
 * darkest and lightest palette colours for 1-bit, the palette's distinct channel values otherwise; a 1-bit
 * dither, or a palette of greys only, dithers the picture's grey). Each channel's tone is first spread so that
 * its levels lie at the starts of equal parts of the byte range, and the dither mixes the two levels around a
 * tone in the proportion that keeps the tone, evenly spaced or not; a tone that is a level is drawn unmixed
 * (#156, #162); `placeholder` replaces the picture by an outlined frame holding its label; `photo` changes nothing.
 */

import { iconText, normalize } from "../icons.js";
import { PyDict, pyStr } from "../values.js";
import { esc } from "./util.js";

export const IMAGERY = ["dither-1bit", "dither-palette", "placeholder", "photo"] as const;

/** The 4 × 4 Bayer matrix: the threshold of each pixel of the dither's tile, in sixteenths. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** The spacings, in bytes, of the spread's table (#162), coarsest first: the divisors of 255. */
const GRIDS = [255, 85, 51, 17, 15, 5, 3, 1];

/**
 * The dither's 4 × 4 tile: per channel, the threshold of each pixel as a part of that channel's `width` (its
 * levels' share of the byte range), `floor(width × (v + ½) / 16)`, so it never reaches the next level.
 */
export function tileUri(widths: number[]): string {
  const colour = (v: number): string => widths.map((w) => Math.floor((w * (2 * v + 1)) / 32).toString(16).padStart(2, "0")).join("");
  return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E"
    + BAYER.map((v, i) => `%3Crect x='${i % 4}' y='${Math.trunc(i / 4)}' width='1' height='1' fill='%23${colour(v)}'/%3E`).join("")
    + "%3C/svg%3E";
}

/**
 * The byte value `num / den` as thousandths of the full range, just above it, so that a browser's byte table,
 * which truncates (Chromium) or rounds, gives back that byte: 0 and 255 exactly, else `floor(1000 × x / 255) + 1`.
 */
export function milli(num: number, den = 1): number {
  if (num <= 0) return 0;
  if (num >= 255 * den) return 1000;
  return Math.floor((1000 * num) / (255 * den)) + 1;
}

/** Thousandths as the filter writes them: `0`, `1`, else `0.` and up to three digits. */
function fraction(m: number): string {
  return m >= 1000 ? "1" : m <= 0 ? "0" : `0.${String(m).padStart(3, "0")}`.replace(/0+$/, "");
}

/** The period palette of appearance `mode` as lower-case `#rrggbb`, or null (truecolor, none). */
export function paletteFor(period: PyDict<unknown> | null, mode: string): string[] | null {
  if (!period) return null;
  let pal = period.get("palette");
  if (pal instanceof PyDict) pal = pal.get(mode) || pal.get("light");
  if (!Array.isArray(pal)) return null;
  return pal.filter((c): c is string => typeof c === "string" && /^#[0-9a-fA-F]{6}$/.test(c)).map((c) => c.toLowerCase());
}

/** The pack's imagery: one of IMAGERY; `photo` without a period. A palette dither needs a palette list. */
export function imagery(period: PyDict<unknown> | null): string {
  if (!period) return "photo";
  const kind = period.get("imagery");
  if (typeof kind !== "string" || !(IMAGERY as readonly string[]).includes(kind)) return "photo";
  if (kind === "dither-palette" && paletteFor(period, "light") === null) return "photo";
  return kind;
}

function channels(colour: string): [number, number, number] {
  return [parseInt(colour.slice(1, 3), 16), parseInt(colour.slice(3, 5), 16), parseInt(colour.slice(5, 7), 16)];
}

/** Per channel (R, G, B), the levels the picture is reduced to, as bytes. */
function levels(palette: string[], kind: string): number[][] {
  const rgb = palette.length ? palette.map(channels) : [[0, 0, 0], [255, 255, 255]] as [number, number, number][];
  if (kind === "dither-1bit") {
    const lum = (c: number[]): number => 0.299 * c[0]! + 0.587 * c[1]! + 0.114 * c[2]!;
    const sorted = [...rgb].sort((a, b) => lum(a) - lum(b) || a[0]! - b[0]! || a[1]! - b[1]! || a[2]! - b[2]!);
    const dark = sorted[0]!;
    const light = sorted[sorted.length - 1]!;
    return [0, 1, 2].map((i) => [dark[i]!, light[i]!]);
  }
  return [0, 1, 2].map((i) => [...new Set(rgb.map((c) => c[i]!))].sort((a, b) => a - b));
}

/**
 * The spread of one channel (#162): the byte positions of its levels in the picture's tone, `points`, placed at
 * the starts of the discrete transfer's equal parts (part `k` of `n` starts at byte `ceil(255 k / n)`), and the
 * table drawing the tone between them in a straight line, so that the dither, one part wide, mixes the two
 * levels around a tone in the proportion that keeps the tone, and a tone that is a level lies at the start of
 * its part and is drawn unmixed.
 *
 * The table is the coarsest of `GRIDS` that a browser's byte table (linear between its entries, then truncated)
 * reads back at every byte to within 1 of the exact spread, and to the byte at the levels; a level off the grid
 * between two unequal gaps usually needs every byte. Returns the table's entries, in thousandths.
 */
function spread(points: number[]): number[] {
  const n = points.length;
  const starts = points.map((_p, k) => Math.floor((255 * k + n - 1) / n));
  const exact = (x: number): [number, number] => { // the spread at byte x, as a fraction
    if (n === 1 || x <= points[0]!) return [starts[0]!, 1];
    if (x >= points[n - 1]!) return [starts[n - 1]!, 1];
    let k = 0;
    while (k < n - 2 && points[k + 1]! <= x) k++;
    const gap = points[k + 1]! - points[k]!;
    return [starts[k]! * gap + (x - points[k]!) * (starts[k + 1]! - starts[k]!), gap];
  };
  for (const g of GRIDS) {
    const entries = Array.from({ length: 255 / g + 1 }, (_v, j) => milli(...exact(j * g)));
    let fits = true;
    for (let i = 0; i < 256 && fits; i++) {
      const [num, den] = exact(i);
      const got = readTable(entries, g, i);
      fits = points.includes(i) ? got * den === num : Math.abs(got * den - num) <= den;
    }
    if (fits) return entries;
  }
  throw new Error("a table of every byte is exact");
}

/** What a browser's byte table makes of byte `i`: linear between the entries `g` bytes apart, truncated. */
function readTable(entries: number[], g: number, i: number): number {
  const j = Math.floor(i / g);
  const r = i % g;
  if (j === entries.length - 1) return Math.floor((255 * entries[j]!) / 1000);
  return Math.floor((255 * (g * entries[j]! + r * (entries[j + 1]! - entries[j]!))) / (1000 * g));
}

/**
 * The `<filter>` drawing a picture as `kind` says with the colours of `palette` (C10, C12).
 *
 * Per channel of `n` levels: the picture's tone is spread over the byte range (`spread`), the tile adds a
 * threshold below one part's width, `floor(255 / n)`, and the discrete transfer draws the level of the part the
 * sum falls in. A 1-bit dither spreads the picture's grey from black to white over its two levels; a palette of
 * greys only, the grey over its greys.
 */
export function filterSvg(fid: string, palette: string[] | null, kind: string): string {
  const lv = levels(palette ?? [], kind);
  const greysOnly = !!palette?.length && palette.every((c) => new Set(channels(c)).size === 1);
  const greyM = kind === "dither-1bit" || greysOnly
    ? '<feColorMatrix in="SourceGraphic" type="matrix" values="0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 '
      + '0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>'
    : "";
  const src = greyM ? "src" : "SourceGraphic";
  const tables = ["R", "G", "B"].map((ch, i) => {
    const entries = spread(kind === "dither-1bit" ? [0, 255] : lv[i]!);
    return `<feFunc${ch} type="table" tableValues="${entries.map(fraction).join(" ")}"/>`;
  }).join("");
  const funcs = ["R", "G", "B"].map((ch, i) => `<feFunc${ch} type="discrete" tableValues="${lv[i]!.map((v) => fraction(milli(v))).join(" ")}"/>`).join("");
  return `<filter id="${esc(fid)}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">`
    + `<feImage href="${tileUri(lv.map((l) => Math.floor(255 / l.length)))}" x="0" y="0" width="4" height="4" result="bayer"/>`
    + `<feTile in="bayer" result="tile"/>${greyM}`
    + `<feComponentTransfer in="${src}" result="spread">${tables}</feComponentTransfer>`
    + '<feComposite in="spread" in2="tile" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="sum"/>'
    + `<feComponentTransfer in="sum" result="reduced">${funcs}</feComponentTransfer>`
    + '<feComposite in="reduced" in2="SourceGraphic" operator="in"/></filter>';
}

/**
 * The figure's period attributes and the hidden SVG holding its picture filters (or "", ""): `data-period`
 * and `data-imagery`; a dither adds the filter `mkd-imagery-<pack>-<appearance>` of each appearance `modes`
 * render (`auto` needs both); the pack's token `--mkd-imagery` names the one of the frame's appearance.
 */
export function figureParts(packId: string, period: PyDict<unknown> | null, modes: string[]): [string, string] {
  if (!period) return ["", ""];
  const kind = imagery(period);
  const attrs = ` data-period="true" data-imagery="${esc(kind)}"`;
  if (!kind.startsWith("dither")) return [attrs, ""];
  const filters = ["light", "dark"].filter((m) => modes.includes(m) || modes.includes("auto"))
    .map((m) => filterSvg(`mkd-imagery-${packId}-${m}`, paletteFor(period, m), kind)).join("");
  return [attrs, `<svg class="mkd-imagery" aria-hidden="true" focusable="false" width="0" height="0">${filters}</svg>`];
}

/** The `imagery` token of appearance `mode`: the picture filter of a dithering pack, else none. */
export function imageryTokens(packId: string, period: PyDict<unknown> | null, mode: string): [string, string][] {
  if (!period || !imagery(period).startsWith("dither")) return [];
  return [["imagery", `url(#mkd-imagery-${packId}-${mode})`]];
}

/** One of a pack's own icons: filled with the current colour in a 16 × 16 box. */
export function glyphSvg(packId: string, nameText: string, body: unknown, cls: string): string {
  return `<svg class="${cls}" data-icon="${esc(packId)}:${esc(nameText)}" viewBox="0 0 16 16" aria-hidden="true" `
    + `focusable="false" fill="currentColor" stroke="none" shape-rendering="crispEdges">${pyStr(body)}</svg>`;
}

/** The text standing for an icon (`iconFallback: "text"`): the shared table's, else its name in words. */
export function iconTextFor(glyph: string | null, nameText: string): string {
  if (glyph) {
    const t = iconText(glyph);
    if (t !== undefined) return t;
  }
  const words = (glyph || normalize(nameText) || nameText).split(".").filter((w) => w !== "fill" && w !== "");
  const text = words.join(" ");
  return text.slice(0, 1).toUpperCase() + text.slice(1);
}
