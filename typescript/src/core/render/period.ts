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
 * dither, or a palette of greys only, dithers the picture's grey). Each channel is dithered by the step between
 * its own levels, as if they were evenly spaced, so a channel with few levels gets a stronger pattern (#156);
 * `placeholder` replaces the picture by an outlined frame holding its label; `photo` changes nothing.
 */

import { iconText, normalize } from "../icons.js";
import { PyDict, pyStr } from "../values.js";
import { esc } from "./util.js";

export const IMAGERY = ["dither-1bit", "dither-palette", "placeholder", "photo"] as const;

/** The 4 × 4 Bayer matrix as a tile of grey levels (level (v + 0.5) / 16), the dither's threshold map. */
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function grey(v: number): string {
  return Math.trunc((v + 0.5) * 16).toString(16).padStart(2, "0").repeat(3);
}

export const BAYER_URI = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='4' height='4'%3E"
  + BAYER.map((v, i) => `%3Crect x='${i % 4}' y='${Math.trunc(i / 4)}' width='1' height='1' fill='%23${grey(v)}'/%3E`).join("")
  + "%3C/svg%3E";

/** A number for the filter's attributes: at most four decimals, no trailing zeros. */
export function num(x: number): string {
  const text = x.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
  return text === "" || text === "-0" ? "0" : text;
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

/** Per channel (R, G, B), the output levels of the discrete transfer, as fractions of 255. */
function levels(palette: string[], kind: string): number[][] {
  const rgb = palette.length ? palette.map(channels) : [[0, 0, 0], [255, 255, 255]] as [number, number, number][];
  if (kind === "dither-1bit") {
    const lum = (c: number[]): number => 0.299 * c[0]! + 0.587 * c[1]! + 0.114 * c[2]!;
    const sorted = [...rgb].sort((a, b) => lum(a) - lum(b) || a[0]! - b[0]! || a[1]! - b[1]! || a[2]! - b[2]!);
    const dark = sorted[0]!;
    const light = sorted[sorted.length - 1]!;
    return [0, 1, 2].map((i) => [dark[i]! / 255, light[i]! / 255]);
  }
  return [0, 1, 2].map((i) => [...new Set(rgb.map((c) => c[i]!))].sort((a, b) => a - b).map((v) => v / 255));
}

/**
 * The primitive scaling the Bayer tile per channel ("" where all channels share a step), and the largest step.
 *
 * The sum adds one amplitude to all channels, so it adds the largest step, and the tile's channels with more
 * levels are first drawn in towards the middle grey, which the sum leaves alone: `r × tile + (1 - r) / 2`
 * stays within 0 to 1, and the opaque tile has no premultiplied alpha to mind. A channel with one level shows
 * that level whatever is added, so it takes the largest step as it is.
 */
function stepsOf(lv: number[][]): [string, number] {
  const counts = lv.map((l) => l.length);
  const several = counts.filter((n) => n > 1);
  const fewest = several.length ? Math.min(...several) : 2;
  const step = 1 / (fewest - 1);
  if (counts.every((n) => n === 1 || n === fewest)) return ["", step];
  const rows = counts.map((n, i) => {
    const scale = n > 1 ? (fewest - 1) / (n - 1) : 1;
    return [...[0, 1, 2, 3].map((j) => (j === i ? num(scale) : "0")), num((1 - scale) / 2)].join(" ");
  });
  return [`<feColorMatrix in="tile" type="matrix" values="${[...rows, "0 0 0 1 0"].join(" ")}" result="steps"/>`, step];
}

/** The `<filter>` drawing a picture as `kind` says with the colours of `palette`. */
export function filterSvg(fid: string, palette: string[] | null, kind: string): string {
  const lv = levels(palette ?? [], kind);
  const [steps, step] = stepsOf(lv);
  const greysOnly = !!palette?.length && palette.every((c) => new Set(channels(c)).size === 1);
  const greyM = kind === "dither-1bit" || greysOnly
    ? '<feColorMatrix in="SourceGraphic" type="matrix" values="0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 '
      + '0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>'
    : "";
  const src = greyM ? "src" : "SourceGraphic";
  const funcs = ["R", "G", "B"].map((ch, i) => `<feFunc${ch} type="discrete" tableValues="${lv[i]!.map(num).join(" ")}"/>`).join("");
  return `<filter id="${esc(fid)}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">`
    + `<feImage href="${BAYER_URI}" x="0" y="0" width="4" height="4" result="bayer"/>`
    + `<feTile in="bayer" result="tile"/>${steps}${greyM}`
    + `<feComposite in="${src}" in2="${steps ? "steps" : "tile"}" operator="arithmetic" k1="0" k2="1" k3="${num(step)}" `
    + `k4="${num(-step / 2)}" result="sum"/>`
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
