// R-PACK-031 TC-1 step 1 (C1-C3), the TypeScript half of python/tests/test_period.py with the same
// expected values, written by hand: three packs registered here (a mapped icon and placeholders; an
// own-icon fallback and a 1-bit dither; a text fallback and photographs) and win1, the first shipped
// pack with a period (EGA palette, its own icons, a palette dither).
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { filterSvg, num } from "../../dist/core/render/period.js";
import { REPO, setup } from "./helpers.js";

const core = setup();
const PICTURE = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0"
  + "IDMiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjMiIGZpbGw9IiM4OGIiLz48L3N2Zz4=";
const LENS = '<path d="M2 2h8v8h-8z"/>';
const BOX = '<path d="M1 1h14v14h-14z"/>';
const TEST_PACKS: Record<string, Record<string, unknown>> = {
  "period-a": { glyphs: { lens: LENS }, period: { palette: ["#000000", "#ffffff"], icons: { magnifyingglass: "lens" },
    iconFallback: "text", imagery: "placeholder" } },
  "period-b": { glyphs: { box: BOX }, period: { palette: ["#000000", "#55ff55", "#ffffff"], icons: {},
    iconFallback: "box", imagery: "dither-1bit" } },
  "period-c": { period: { palette: "truecolor", icons: {}, iconFallback: "text", imagery: "photo" } },
  "period-d": { period: { palette: ["#000000", "#555555", "#aaaaaa", "#ffffff"], icons: {}, iconFallback: "text",
    imagery: "dither-palette" } },
};
for (const [id, extra] of Object.entries(TEST_PACKS)) core.registerPack(JSON.stringify({ id, name: id, extends: "base", ...extra }), "");

function render(src: string, pack: string, extra: Record<string, unknown> = {}): string {
  const r = core.render(src, { pack, device: "fit", ...extra });
  assert.deepEqual(r.diagnostics.map(String), []);
  return r.html;
}
const screen = (html: string): string => /<div class="mkd-screen">([\s\S]*?)<\/div><\/div><\/div><\/div><\/div>$/.exec(html)![1]!;

test("C1: win1 declares the EGA palette, a text fallback and a palette dither", () => {
  const raw = JSON.parse(readFileSync(join(REPO, "shared", "packs", "win1", "pack.json"), "utf8"));
  assert.deepEqual(raw.period.palette, ["#000000", "#0000aa", "#00aa00", "#00aaaa", "#aa0000", "#aa00aa", "#aa5500", "#aaaaaa",
    "#555555", "#5555ff", "#55ff55", "#55ffff", "#ff5555", "#ff55ff", "#ffff55", "#ffffff"]);
  assert.equal(raw.period.iconFallback, "text");
  assert.equal(raw.period.imagery, "dither-palette");
  for (const own of Object.values(raw.period.icons as Record<string, string>)) assert.ok(own in raw.glyphs, own);
});

test("C2: a mapped icon draws the pack's own icon", () => {
  assert.equal(screen(render('Label("Find", systemImage: "magnifyingglass")', "period-a")),
    '<span class="mkd-label" data-el="Label"><span class="mkd-label__icon">'
    + '<svg class="mkd-icon" data-icon="period-a:lens" viewBox="0 0 16 16" aria-hidden="true" '
    + 'focusable="false" fill="currentColor" stroke="none" shape-rendering="crispEdges">'
    + '<path d="M2 2h8v8h-8z"/></svg></span><span class="mkd-label__title">Find</span></span>');
});

test("C2: an unmapped icon draws the fallback icon", () => {
  const out = screen(render('Label("Find", systemImage: "magnifyingglass")', "period-b"));
  assert.ok(out.includes('data-icon="period-b:box"'));
  assert.ok(!out.includes('data-icon="search"'));
});

test("C2: the text fallback shows the label and no glyph", () => {
  assert.equal(screen(render('Label("Find", systemImage: "magnifyingglass")', "period-c")),
    '<span class="mkd-label" data-el="Label"><span class="mkd-label__title">Find</span></span>');
  assert.equal(screen(render('Image(systemName: "gear")', "period-c")),
    '<span class="mkd-symbol" data-el="Image"><span class="mkd-icon mkd-icon--text" data-icon="text">Settings</span></span>');
  const out = screen(render('Button("Edit", systemImage: "pencil").labelStyle(.iconOnly)', "period-c"));
  assert.ok(out.includes('<span class="mkd-icon mkd-icon--text" data-icon="text">Edit</span>'));
  assert.ok(!out.includes("<svg"));
});

test("without a period the shared glyph is drawn", () => {
  assert.ok(screen(render('Label("Find", systemImage: "magnifyingglass")', "base")).includes('data-icon="search"'));
});

test("a pack's own glyph of a core icon is drawn under every name of that icon (R-PACK-035 C7)", () => {
  core.registerPack(JSON.stringify({ id: "own-glyphs", name: "own-glyphs", extends: "base", glyphs: { search: LENS } }), "");
  for (const name of ["search", "magnifyingglass"]) {
    assert.ok(screen(render(`Icon("${name}")`, "own-glyphs")).includes('data-icon="own-glyphs:search"'), name);
  }
  assert.ok(screen(render('Icon("pencil")', "own-glyphs")).includes('data-icon="pencil"'));
});

test("C3: placeholder imagery", () => {
  const html = render(`VStack { Image("${PICTURE}", alt: "Harbour"); Avatar("Ana Lima", image: "${PICTURE}") }`, "period-a");
  assert.ok(html.includes(' data-period="true" data-imagery="placeholder">'));
  const out = screen(html);
  assert.ok(!out.includes("<img"));
  assert.ok(out.includes('<span class="mkd-image mkd-picture" data-el="Image" data-imagery="placeholder">'
    + '<span class="mkd-picture__label">Harbour</span></span>'));
  assert.ok(out.includes('data-hue="4">AL</span>'));
});

test("C3: 1-bit dither imagery", () => {
  const html = render(`Image("${PICTURE}", alt: "Harbour")`, "period-b");
  assert.ok(html.includes(' data-period="true" data-imagery="dither-1bit"><svg class="mkd-imagery" aria-hidden="true" '
    + 'focusable="false" width="0" height="0"><filter id="mkd-imagery-period-b-light"'));
  assert.ok(html.includes('<feColorMatrix in="SourceGraphic" type="matrix"'));
  assert.ok(html.includes('k3="1" k4="-0.5"'));
  for (const ch of "RGB") assert.ok(html.includes(`<feFunc${ch} type="discrete" tableValues="0 1"/>`), ch);
  assert.ok(screen(html).includes('<img class="mkd-image" data-el="Image"'));
});

test("C3: palette dither imagery in win1", () => {
  const html = render(`Image("${PICTURE}", alt: "Harbour")`, "win1", { appearance: "both" });
  assert.ok(html.includes('data-imagery="dither-palette">'));
  assert.ok(html.includes('<filter id="mkd-imagery-win1-light"'));
  assert.ok(html.includes('<filter id="mkd-imagery-win1-dark"'));
  assert.ok(html.includes('k3="0.3333" k4="-0.1667"'));
  assert.ok(html.includes('<feFuncG type="discrete" tableValues="0 0.3333 0.6667 1"/>'));
  assert.ok(!html.includes("feColorMatrix"));
});

test("C3, C10: a palette of greys only dithers the grey picture", () => {
  const html = render(`Image("${PICTURE}", alt: "Harbour")`, "period-d");
  assert.ok(html.includes('data-imagery="dither-palette">'));
  assert.ok(html.includes('<feTile in="bayer" result="tile"/><feColorMatrix in="SourceGraphic" type="matrix" values="0.299 '
    + '0.587 0.114 0 0 0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>'
    + '<feComposite in="src" in2="tile" operator="arithmetic" k1="0" k2="1" k3="0.3333" k4="-0.1667"'));
  for (const ch of "RGB") assert.ok(html.includes(`<feFunc${ch} type="discrete" tableValues="0 0.3333 0.6667 1"/>`), ch);
});

test("C3: photo imagery", () => {
  const html = render(`Image("${PICTURE}", alt: "Harbour")`, "period-c");
  assert.ok(html.includes(' data-period="true" data-imagery="photo">'));
  assert.ok(!html.includes("mkd-imagery"));
  assert.ok(screen(html).includes("<img"));
});

test("C2: win1 icons", () => {
  const out = screen(render('VStack { Image(systemName: "calendar"); Image(systemName: "gear"); DialogIcon("exclamation") }', "win1"));
  assert.ok(out.includes('data-icon="win1:calendar"'));
  assert.ok(out.includes('<span class="mkd-icon mkd-icon--text" data-icon="text">Settings</span>'));
  assert.ok(out.includes('data-icon="win1:exclamation"'));
});

test("the pack's stylesheet names the picture filter of each appearance", () => {
  const css = core.tokenCss(core.registry.get("win1"));
  assert.ok(css.includes("--mkd-imagery:url(#mkd-imagery-win1-light);"));
  assert.ok(css.includes("--mkd-imagery:url(#mkd-imagery-win1-dark);"));
  assert.ok(!core.tokenCss(core.registry.get("base")).includes("--mkd-imagery"));
});

// Each channel is dithered by the step between its own levels (C10, #156): DitherAmplitudeTests of test_period.py.
const steps = (svg: string): string | null => /<feColorMatrix in="tile" type="matrix" values="([^"]+)" result="steps"\/>/.exec(svg)?.[1] ?? null;
const sum = (svg: string): string => /<feComposite (in="\S+" in2="\S+") operator="arithmetic" k1="0" k2="1" (k3="\S+" k4="\S+")/.exec(svg)!.slice(1).join(" ");

test("C10: a palette with uneven numbers of levels scales the tile per channel", () => {
  const svg = filterSvg("f", ["#000000", "#ff5580", "#ffaaff", "#00ff80"], "dither-palette"); // 2, 4 and 3 levels
  assert.equal(steps(svg), "1 0 0 0 0 0 0.3333 0 0 0.3333 0 0 0.5 0 0.25 0 0 0 1 0");
  assert.equal(sum(svg), 'in="SourceGraphic" in2="steps" k3="1" k4="-0.5"');
  assert.equal(svg.split("feColorMatrix").length, 2);
});

test("C10: every shipped dither adds each channel's own step, centred on the picture's value", () => {
  const packs = join(REPO, "shared", "packs");
  const uneven = new Set<string>();
  for (const id of readdirSync(packs).sort()) {
    const file = join(packs, id, "pack.json");
    if (!existsSync(file)) continue;
    const { period } = JSON.parse(readFileSync(file, "utf8"));
    if (!period || !period.imagery.startsWith("dither")) continue;
    for (const mode of ["light", "dark"]) {
      const palette = Array.isArray(period.palette) ? period.palette : period.palette[mode];
      const svg = filterSvg("f", palette.map((c: string) => c.toLowerCase()), period.imagery);
      const counts = [...svg.matchAll(/tableValues="([^"]+)"/g)].map((m) => m[1]!.split(" ").length);
      const m = steps(svg);
      const v = m ? m.split(" ").map(Number) : [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
      const [k3, k4] = /k3="(\S+)" k4="(\S+)"/.exec(svg)!.slice(1).map(Number) as [number, number];
      counts.forEach((n, i) => {
        const r = v[6 * i]!;
        assert.ok(Math.abs(k3 * r - 1 / (n - 1)) < 2e-4, `${id} ${mode} ${"RGB"[i]} amplitude`);
        assert.ok(Math.abs(k3 * (r / 2 + v[5 * i + 4]!) + k4) < 2e-4, `${id} ${mode} ${"RGB"[i]} middle`);
      });
      assert.equal(m !== null, new Set(counts).size > 1, `${id} ${mode}`);
      if (m) uneven.add(id);
    }
  }
  assert.deepEqual([...uneven], ["amiga", "cde", "gsos", "news", "riscos", "win95"]);
});

test("C10: the same number of levels in every channel, greys and 1-bit keep one amplitude", () => {
  for (const [palette, kind, expected] of [
    [["#000000", "#808080", "#ffff00", "#0000ff"], "dither-palette", 'in="SourceGraphic" in2="tile" k3="0.5" k4="-0.25"'],
    [["#000000", "#555555", "#aaaaaa", "#ffffff"], "dither-palette", 'in="src" in2="tile" k3="0.3333" k4="-0.1667"'],
    [["#000000", "#ff5580", "#ffaaff", "#ffffff"], "dither-1bit", 'in="src" in2="tile" k3="1" k4="-0.5"'],
  ] as [string[], string, string][]) {
    const svg = filterSvg("f", palette, kind);
    assert.equal(steps(svg), null);
    assert.equal(sum(svg), expected);
  }
});

test("C10: a channel with one level shows it whatever is added", () => {
  const svg = filterSvg("f", ["#400000", "#4080ff", "#40ff80"], "dither-palette");
  assert.equal(steps(svg), null);
  assert.equal(sum(svg), 'in="SourceGraphic" in2="tile" k3="0.5" k4="-0.25"');
  assert.ok(svg.includes('<feFuncR type="discrete" tableValues="0.251"/>'));
  assert.equal(sum(filterSvg("f", ["#336699"], "dither-palette")), 'in="SourceGraphic" in2="tile" k3="1" k4="-0.5"');
  assert.equal(steps(filterSvg("f", ["#400000", "#4080ff", "#40ffff"], "dither-palette")),
    "1 0 0 0 0 0 0.5 0 0 0.25 0 0 1 0 0 0 0 0 1 0");
});

test("the filter's numbers round half away from zero", () => {
  assert.deepEqual([0.03125, -0.03125, 0.09375, 1 / 3, 0.5, -0.00001, 1].map(num),
    ["0.0313", "-0.0313", "0.0938", "0.3333", "0.5", "0", "1"]);
});
