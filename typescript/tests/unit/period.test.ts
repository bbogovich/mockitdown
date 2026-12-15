// R-PACK-031 TC-1 step 1 (C1-C3), the TypeScript half of python/tests/test_period.py with the same
// expected values, written by hand: three packs registered here (a mapped icon and placeholders; an
// own-icon fallback and a 1-bit dither; a text fallback and photographs) and win1, the first shipped
// pack with a period (EGA palette, its own icons, a palette dither).
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { filterSvg, milli } from "../../dist/core/render/period.js";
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
  for (const ch of "RGB") {
    assert.ok(html.includes(`<feFunc${ch} type="table" tableValues="0 0.502"/>`), ch);
    assert.ok(html.includes(`<feFunc${ch} type="discrete" tableValues="0 1"/>`), ch);
  }
  assert.ok(screen(html).includes('<img class="mkd-image" data-el="Image"'));
});

test("C3: palette dither imagery in win1", () => {
  const html = render(`Image("${PICTURE}", alt: "Harbour")`, "win1", { appearance: "both" });
  assert.ok(html.includes('data-imagery="dither-palette">'));
  assert.ok(html.includes('<filter id="mkd-imagery-win1-light"'));
  assert.ok(html.includes('<filter id="mkd-imagery-win1-dark"'));
  assert.ok(html.includes('<feFuncG type="table" tableValues="0 0.753"/>'));
  assert.ok(html.includes('<feFuncG type="discrete" tableValues="0 0.334 0.667 1"/>'));
  assert.ok(!html.includes("feColorMatrix"));
});

test("C3, C10: a palette of greys only dithers the grey picture", () => {
  const html = render(`Image("${PICTURE}", alt: "Harbour")`, "period-d");
  assert.ok(html.includes('data-imagery="dither-palette">'));
  assert.ok(html.includes('<feTile in="bayer" result="tile"/><feColorMatrix in="SourceGraphic" type="matrix" values="0.299 '
    + '0.587 0.114 0 0 0.299 0.587 0.114 0 0 0.299 0.587 0.114 0 0 0 0 0 1 0" result="src"/>'
    + '<feComponentTransfer in="src" result="spread">'));
  for (const ch of "RGB") assert.ok(html.includes(`<feFunc${ch} type="discrete" tableValues="0 0.334 0.667 1"/>`), ch);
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

// The dither keeps the picture's tone, its levels evenly spaced or not (C10, C12, #156, #162): DitherToneTests of
// test_period.py. The markup is read back as Chromium draws it: the spread table linear between its entries and
// truncated to a byte, the tile's thresholds added, the discrete part floor(byte × n / 255) and its level truncated.
type Channel = [number[], (i: number) => number[]];
function draw(svg: string): Channel[] {
  const list = (re: RegExp): number[][] => [...svg.matchAll(re)].map((m) => m[1]!.split(" ").map(Number));
  const tables = list(/type="table" tableValues="([^"]+)"/g);
  const levels = list(/type="discrete" tableValues="([^"]+)"/g);
  const fills = [...svg.matchAll(/fill='%23([0-9a-f]{6})'/g)].map((m) => m[1]!);
  assert.equal(tables.length, 3);
  assert.equal(fills.length, 16);
  return [0, 1, 2].map((ch) => {
    const table = tables[ch]!;
    const lv = levels[ch]!;
    const tile = fills.map((f) => parseInt(f.slice(2 * ch, 2 * ch + 2), 16));
    const spread = (i: number): number => {
      const m = table.length;
      const c = i / 255;
      const k = Math.min(Math.trunc(c * (m - 1)), m - 1);
      const v1 = table[k]!;
      const v2 = table[Math.min(k + 1, m - 1)]!;
      return Math.max(0, Math.min(255, Math.trunc(255 * (v1 + (c * (m - 1) - k) * (v2 - v1)))));
    };
    return [lv.map((v) => Math.trunc(255 * v)), (i: number) => tile.map((t) =>
      Math.trunc(255 * lv[Math.min(Math.floor((Math.min(255, spread(i) + t) * lv.length) / 255), lv.length - 1)]!))];
  });
}

/** Every level drawn unmixed; every tone's mean within gap / part + slack of the tone. */
function assertToneKept(svg: string, slack: number, part: number, oneBit = false, label = ""): void {
  draw(svg).forEach(([lv, values], ch) => {
    for (let i = 0; i < 256; i++) {
      const v = values(i);
      assert.ok(v.every((x) => lv.includes(x)), `${label} ${"RGB"[ch]} ${i}: only levels`);
      const mean = v.reduce((a, b) => a + b, 0) / 16;
      let lo: number, hi: number, tone: number;
      if (oneBit) {
        [lo, hi] = [lv[0]!, lv[lv.length - 1]!];
        tone = lo + (i / 255) * (hi - lo);
      } else {
        tone = Math.min(Math.max(i, lv[0]!), lv[lv.length - 1]!);
        lo = Math.max(...lv.filter((x) => x <= tone));
        hi = Math.min(...lv.filter((x) => x >= tone));
        if (lv.includes(i)) assert.deepEqual(new Set(v), new Set([i]), `${label} ${"RGB"[ch]} level ${i} unmixed`);
      }
      assert.ok(Math.abs(mean - tone) <= (hi - lo) / part + slack, `${label} ${"RGB"[ch]} tone ${i}: ${mean}`);
    }
  });
}

test("C12: every shipped dither keeps the picture's tone", () => {
  const packs = join(REPO, "shared", "packs");
  const seen = new Set<string>();
  for (const id of readdirSync(packs).sort()) {
    const file = join(packs, id, "pack.json");
    if (!existsSync(file)) continue;
    const { period } = JSON.parse(readFileSync(file, "utf8"));
    if (!period || !period.imagery.startsWith("dither")) continue;
    seen.add(id);
    for (const mode of ["light", "dark"]) {
      const palette = Array.isArray(period.palette) ? period.palette : period.palette[mode];
      const svg = filterSvg("f", palette.map((c: string) => c.toLowerCase()), period.imagery);
      assertToneKept(svg, 2, ["win1", "win95", "news"].includes(id) ? 16 : 8, period.imagery === "dither-1bit", `${id} ${mode}`);
    }
  }
  for (const id of ["win1", "win95", "news", "cde", "amiga", "mac-classic", "nextstep"]) assert.ok(seen.has(id), id);
});

test("C12: uneven levels mix the two around a tone", () => {
  const svg = filterSvg("f", ["#000000", "#800000", "#a00000", "#a60000", "#c00000", "#ff0000"], "dither-palette");
  assertToneKept(svg, 1, 16);
  const [lv, values] = draw(svg)[0]!;
  assert.deepEqual(lv, [0, 128, 160, 166, 192, 255]);
  const sorted = (i: number): number[] => values(i).sort((a, b) => a - b);
  assert.deepEqual(sorted(144), [...Array(8).fill(128), ...Array(8).fill(160)]);
  assert.deepEqual(sorted(163), [...Array(8).fill(160), ...Array(8).fill(166)]);
  assert.deepEqual(sorted(64), [...Array(8).fill(0), ...Array(8).fill(128)]);
});

test("C12: even levels spread in one straight line", () => {
  const svg = filterSvg("f", ["#000000", "#555555", "#aaaaaa", "#ffffff", "#550000"], "dither-palette");
  for (const ch of "RGB") {
    assert.ok(svg.includes(`<feFunc${ch} type="table" tableValues="0 0.753"/>`), ch);
    assert.ok(svg.includes(`<feFunc${ch} type="discrete" tableValues="0 0.334 0.667 1"/>`), ch);
  }
  assert.ok(svg.includes('<feComponentTransfer in="SourceGraphic" result="spread">'));
  assert.ok(svg.includes('<feComposite in="spread" in2="tile" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="sum"/>'));
  assertToneKept(svg, 1, 16);
});

test("C12: a 1-bit dither, and a channel of one level", () => {
  let svg = filterSvg("f", ["#000000", "#ff5580", "#ffaaff", "#ffffff"], "dither-1bit");
  for (const ch of "RGB") {
    assert.ok(svg.includes(`<feFunc${ch} type="table" tableValues="0 0.502"/>`), ch);
    assert.ok(svg.includes(`<feFunc${ch} type="discrete" tableValues="0 1"/>`), ch);
  }
  assertToneKept(svg, 2, 16, true);
  svg = filterSvg("f", ["#400000", "#4080ff", "#40ff80"], "dither-palette");
  assert.ok(svg.includes('<feFuncR type="discrete" tableValues="0.251"/>'));
  const [, values] = draw(svg)[0]!;
  assert.deepEqual(new Set(Array.from({ length: 256 }, (_v, i) => values(i)).flat()), new Set([64]));
});

test("C12: the spread's table is as coarse as it can be", () => {
  const sizes = (palette: string[]): number[] =>
    [...filterSvg("f", palette, "dither-palette").matchAll(/type="table" tableValues="([^"]+)"/g)].map((m) => m[1]!.split(" ").length);
  assert.deepEqual(sizes(["#000000", "#555555", "#aaaaaa", "#ffffff"]), [2, 2, 2]);
  assert.deepEqual(sizes(["#000000", "#118855", "#22ffaa", "#33ffff"]), [6, 16, 2]);
  assert.deepEqual(sizes(["#000000", "#80a0a6", "#c0c0c0", "#ffffff"]), [52, 256, 256]);
});

test("C12: levels are written to read back exactly, truncated or rounded", () => {
  for (let v = 0; v < 256; v++) {
    const x = Number(filterSvg("f", [`#${v.toString(16).padStart(2, "0")}0000`], "dither-palette")
      .match(/<feFuncR type="discrete" tableValues="([^"]+)"/)![1]);
    assert.deepEqual([Math.trunc(255 * x), Math.round(255 * x)], [v, v]);
  }
  assert.deepEqual([0, 1, 85, 128, 192, 255].map((v) => milli(v)), [0, 4, 334, 502, 753, 1000]);
});
