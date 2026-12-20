// R-PACK-031 TC-1 steps 2 and 3 (C2-C5; ADR-25.D3): every pack declaring a `period` is checked in the
// gallery page, light and dark. Step 2: in each example its Examples tab shows and each element sample,
// every computed colour a visible element paints (text, background, borders, outline, box shadows,
// gradient stops, SVG fill and stroke, and those of ::before and ::after) with alpha 1 is one of the
// palette's colours, unless the element is drawn through the pack's dither filter (C4, for a list palette); no icon is a glyph of the shared icon set (C2); no picture
// is shown unfiltered unless `imagery` is `photo` (C3). Step 3: a segmented picker, a toggle, a search
// field and a toast render as the pack's nearest controls (C5): radio buttons with no track, a check box
// with no knob, a field with no magnifier, and a message box centred in the screen rather than floating.
// Step 4: the dither of a picture, counted in the pixels, channel by channel (C10). Step 5: the mean of a flat
// patch keeps the picture's tone (C12).
import { readdirSync, readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const PACKS_DIR = new URL("../../../shared/packs/", import.meta.url);
const ICONS = JSON.parse(readFileSync(new URL("../../../shared/icons/icons.json", import.meta.url), "utf8"));
const SHARED_GLYPHS = Object.keys(ICONS.glyphs);
/** The packs declaring a period, with it. */
const PERIOD = readdirSync(PACKS_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) => {
  try {
    const raw = JSON.parse(readFileSync(new URL(`${d.name}/pack.json`, PACKS_DIR), "utf8"));
    return raw.period ? [[d.name, raw.period]] : [];
  } catch {
    return [];
  }
});

/** In the page: what each mockup of the selected tab paints outside `palette` (null: no palette check). */
function audit({ palette, glyphs, imagery, tab }) {
  const toHex = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
  /** Every colour of a computed value with alpha 1, as #rrggbb (unknown notations are kept as written). */
  const colours = (value) => {
    const out = [];
    for (const m of String(value).matchAll(/rgba?\(([^)]*)\)|color\(srgb ([^)]*)\)|(?:oklab|oklch|lab|lch|hsl|hwb)\([^)]*\)/g)) {
      if (m[1] !== undefined) {
        const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
        if (p.length > 3 && p[3] < 1) continue;
        out.push("#" + p.slice(0, 3).map(toHex).join(""));
      } else if (m[2] !== undefined) {
        const p = m[2].split(/[\s/]+/).filter(Boolean).map(Number);
        if (p.length > 3 && p[3] < 1) continue;
        out.push("#" + p.slice(0, 3).map((x) => toHex(x * 255)).join(""));
      } else out.push(m[0]);
    }
    return out;
  };
  const panel = document.getElementById(`tab-${tab}`);
  const problems = [];
  for (const mockup of panel.querySelectorAll("mockitdown-mockup")) {
    const root = mockup.shadowRoot;
    const label = mockup.dataset.label;
    const where = (el, pseudo = "") => `${label}: ${el.tagName.toLowerCase()}.${String(el.className?.baseVal ?? el.className).split(" ")[0]}${pseudo}`;
    /** An element drawn through the period dither filter shows a dither pattern of palette colours (C4). */
    const dithered = (el) => {
      for (let e = el; e; e = e.parentElement) if (getComputedStyle(e).filter.includes("url(")) return true;
      return false;
    };
    const check = (el, s, pseudo, text) => {
      if (!palette || dithered(el)) return;
      const found = [];
      if (text) found.push(["color", s.color]);
      found.push(["background-color", s.backgroundColor], ["background-image", s.backgroundImage]);
      for (const side of ["Top", "Right", "Bottom", "Left"]) {
        if (parseFloat(s[`border${side}Width`]) > 0 && !["none", "hidden"].includes(s[`border${side}Style`])) {
          found.push([`border-${side.toLowerCase()}-color`, s[`border${side}Color`]]);
        }
      }
      if (s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0) found.push(["outline-color", s.outlineColor]);
      if (s.boxShadow !== "none") found.push(["box-shadow", s.boxShadow]);
      if (el instanceof SVGElement && !(el instanceof SVGSVGElement)) {
        if (s.fill !== "none") found.push(["fill", s.fill]);
        if (s.stroke !== "none" && parseFloat(s.strokeWidth) > 0) found.push(["stroke", s.stroke]);
      }
      for (const [prop, value] of found) {
        for (const c of colours(value)) if (!palette.includes(c)) problems.push(`${where(el, pseudo)} ${prop} ${c}`);
      }
    };
    const frame = root.querySelector(".mkd-frame");
    if (!frame) continue;
    for (const el of [frame, ...frame.querySelectorAll("*")]) {
      if (!el.checkVisibility({ visibilityProperty: true })) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      const s = getComputedStyle(el);
      const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      check(el, s, "", text);
      for (const pseudo of ["::before", "::after"]) {
        const p = getComputedStyle(el, pseudo);
        if (p.content === "none" || p.content === "normal" || p.display === "none") continue;
        check(el, p, pseudo, p.content !== '""');
      }
      const icon = el.getAttribute("data-icon");
      if (el.tagName.toLowerCase() === "svg" && icon !== null && (glyphs.includes(icon) || icon === "unknown")) {
        problems.push(`${label}: shared glyph ${icon}`);
      }
      if (el.tagName.toLowerCase() === "img" && imagery !== "photo" && s.filter === "none") {
        problems.push(`${label}: unfiltered picture`);
      }
    }
  }
  return problems;
}

for (const [pack, period] of PERIOD) {
  test(`TC-1 step 2: ${pack} paints only its period palette, its own icons and period pictures (C2-C4)`, async ({ page }) => {
    test.setTimeout(240_000);
    const errors = await open(page, `#pack=${pack}`);
    const summary = await renderPack(page, pack);
    expect(summary.errors).toEqual([]);
    const problems = [];
    for (const appearance of ["light", "dark"]) {
      await page.selectOption("#appearance", appearance);
      await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
      const palette = Array.isArray(period.palette) ? period.palette
        : typeof period.palette === "object" ? period.palette[appearance] : null;
      for (const tab of ["elements", "examples"]) {
        await page.evaluate((t) => window.packGallery.tab(t), tab);
        problems.push(...(await page.evaluate(audit, { palette, glyphs: SHARED_GLYPHS, imagery: period.imagery, tab }))
          .map((p) => `${appearance} ${p}`));
      }
    }
    expect([...new Set(problems)]).toEqual([]);
    expect(errors).toEqual([]);
  });

  test(`TC-1 step 3: ${pack} draws a segmented picker, a toggle, a search field and a toast as its own controls (C5)`, async ({ page }) => {
    const errors = await open(page, `#pack=${pack}`);
    const found = await page.evaluate(async (id) => {
      const m = document.createElement("mockitdown-mockup");
      m.setAttribute("pack", id);
      m.setAttribute("device", "desktop");
      const script = document.createElement("script");
      script.type = "text/mockitdown";
      script.textContent = `VStack(alignment: .leading) {
  Picker("View", selection: "Week") { Text("Day"); Text("Week"); Text("Month") }.pickerStyle(.segmented)
  Toggle("Work", isOn: true)
  SearchField("Search")
  Toast("Saved")
}`;
      m.append(script);
      document.body.append(m);
      await m.rendered;
      const r = m.shadowRoot;
      const box = (e) => e.getBoundingClientRect();
      const shown = (e) => !!e && e.checkVisibility() && box(e).width > 0 && box(e).height > 0;
      const items = r.querySelector(".mkd-segmented__items");
      const marks = [...r.querySelectorAll(".mkd-segmented__item")].map((e) => {
        const p = getComputedStyle(e, "::before");
        return { display: p.display, w: parseFloat(p.width), h: parseFloat(p.height), border: parseFloat(p.borderTopWidth) };
      });
      const track = r.querySelector(".mkd-toggle__track");
      const thumb = r.querySelector(".mkd-toggle__thumb");
      const searchIcon = r.querySelector('[data-el="SearchField"] .mkd-field__icon');
      const toast = r.querySelector(".mkd-toast");
      const screen = r.querySelector(".mkd-screen");
      const t = box(toast);
      const sc = box(screen);
      const ts = getComputedStyle(toast);
      return {
        track: { bg: getComputedStyle(items).backgroundColor, radius: parseFloat(getComputedStyle(items).borderTopLeftRadius) },
        marks,
        toggle: { w: box(track).width, h: box(track).height, border: parseFloat(getComputedStyle(track).borderTopWidth),
          thumb: shown(thumb) },
        searchIcon: searchIcon ? { shown: shown(searchIcon), svg: !!searchIcon.querySelector("svg"), text: searchIcon.textContent } : null,
        toast: { shadow: ts.boxShadow, border: ["Top", "Right", "Bottom", "Left"].map((s) => parseFloat(ts[`border${s}Width`])),
          dx: Math.abs((t.left + t.right) / 2 - (sc.left + sc.right) / 2), dy: Math.abs((t.top + t.bottom) / 2 - (sc.top + sc.bottom) / 2) },
      };
    }, pack);
    // a row of radio buttons: no track, a round or square mark before each option
    expect(found.track.bg).toBe("rgba(0, 0, 0, 0)");
    expect(found.track.radius).toBe(0);
    for (const mark of found.marks) {
      expect(mark.display).not.toBe("none");
      expect(mark.w).toBeGreaterThan(0);
      expect(mark.w).toBe(mark.h);
      expect(mark.border).toBeGreaterThan(0);
    }
    // a check box: a square box with a border and no knob
    expect(found.toggle.w).toBe(found.toggle.h);
    expect(found.toggle.border).toBeGreaterThan(0);
    expect(found.toggle.thumb).toBe(false);
    // a plain field: no magnifier, neither a glyph nor its text
    if (found.searchIcon) expect(found.searchIcon).toEqual({ shown: false, svg: false, text: "" });
    // a message box: framed on every side, without a shadow, centred in the screen
    expect(found.toast.shadow).toBe("none");
    for (const w of found.toast.border) expect(w).toBeGreaterThan(0);
    expect(found.toast.dx).toBeLessThan(2);
    expect(found.toast.dy).toBeLessThan(2);
    expect(errors).toEqual([]);
  });
}

/**
 * Renders a picture of flat patches in `pack` and returns its pixels: `rows` of `columns` patches of 8 × 8
 * pixels, `fill(column, row)` the colour of each, read back from a screenshot (the patches on whole pixels).
 */
async function patches(page, pack, columns, rows, fill) {
  const fills = Array.from({ length: rows }, (_r, y) => Array.from({ length: columns }, (_c, x) => fill(x, y)));
  const box = await page.evaluate(async ([id, cells]) => {
    const rects = cells.flatMap((row, y) => row.map((rgb, x) =>
      `<rect x="${x * 8}" y="${y * 8}" width="8" height="8" fill="rgb(${rgb})"/>`)).join("");
    const w = cells[0].length * 8;
    const h = cells.length * 8;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" shape-rendering="crispEdges">${rects}</svg>`;
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", id);
    m.setAttribute("device", "fit");
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = `Image("data:image/svg+xml;base64,${btoa(svg)}", alt: "Patches").frame(width: ${w}, height: ${h})`;
    m.append(script);
    m.style.cssText = "position:absolute;left:0;top:0;width:800px";
    document.body.replaceChildren(m); // nothing else of the page is needed
    await m.rendered;
    const img = m.shadowRoot.querySelector("img");
    await img.decode();
    const r = img.getBoundingClientRect();
    m.style.left = `${100 - r.x}px`; // the patches on whole pixels
    m.style.top = `${100 - r.y}px`;
    const at = img.getBoundingClientRect();
    return { x: Math.round(at.x), y: Math.round(at.y), width: at.width, height: at.height };
  }, [pack, fills]);
  expect([box.width, box.height]).toEqual([columns * 8, rows * 8]);
  const png = (await page.screenshot({ clip: box })).toString("base64");
  /** Per patch, per channel, its 64 values. */
  return page.evaluate(async ([data, columns, rows]) => {
    const img = new Image();
    img.src = `data:image/png;base64,${data}`;
    await img.decode();
    const canvas = Object.assign(document.createElement("canvas"), { width: img.width, height: img.height });
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    return Array.from({ length: rows }, (_r, y) => Array.from({ length: columns }, (_c, x) => {
      const d = ctx.getImageData(x * 8, y * 8, 8, 8).data;
      return [0, 1, 2].map((ch) => Array.from({ length: 64 }, (_v, k) => d[k * 4 + ch]));
    }));
  }, [png, columns, rows]);
}

// Step 4 (C10, #156): what the filter draws, counted in the pixels. A picture of flat patches, one value of one
// channel each, is shown in the pack: between two levels a patch is a mix of both, in every channel alike.
for (const [pack, counts] of [["news", [5, 9, 5]], ["amiga", [2, 4, 3]], ["win1", [4, 4, 4]]]) {
  test(`TC-1 step 4: ${pack} dithers each colour channel by its own step (C10)`, async ({ page }) => {
    const errors = await open(page, `#pack=${pack}`);
    const N = 64;
    const cells = await patches(page, pack, N, 3, (i, ch) => [0, 1, 2].map((c) => (c === ch ? Math.round((i + 0.5) * 255 / N) : 0)));
    cells.forEach((row, ch) => {
      const values = row.map((cell) => [...new Set(cell[ch])]);
      expect(new Set(values.flat()).size, `${"RGB"[ch]} levels`).toBe(counts[ch]);
      const mixed = values.filter((v) => v.length > 1).length / N;
      expect(mixed, `${"RGB"[ch]}: the share of values drawn as a mix`).toBeGreaterThan(0.75);
    });
    expect(errors).toEqual([]);
  });
}

// Step 5 (C12, #162): the mean of a flat patch keeps the picture's tone. Every tone of each channel, 0 to 255, is
// a patch (the other channels 0); its 64 pixels hold every threshold of the tile four times. The mean is within a
// sixteenth of the gap between the two levels around the tone, plus 2 (of 255), and a tone that is a level is
// drawn as that level alone, evenly spaced (win1), unevenly (win95) or nearly (news).
for (const pack of ["win1", "win95", "news"]) {
  test(`TC-1 step 5: ${pack} keeps the mean tone of each channel (C12)`, async ({ page }) => {
    const errors = await open(page, `#pack=${pack}`);
    const { period } = JSON.parse(readFileSync(new URL(`${pack}/pack.json`, PACKS_DIR), "utf8"));
    const palette = (Array.isArray(period.palette) ? period.palette : period.palette.light).map((c) => c.toLowerCase());
    const levels = [0, 1, 2].map((ch) => [...new Set(palette.map((c) => parseInt(c.slice(1 + 2 * ch, 3 + 2 * ch), 16)))]
      .sort((a, b) => a - b));
    const cells = await patches(page, pack, 32, 24, (x, y) => {
      const ch = Math.floor(y / 8);
      const tone = (y % 8) * 32 + x;
      return [0, 1, 2].map((c) => (c === ch ? tone : 0));
    });
    cells.forEach((row, y) => row.forEach((cell, x) => {
      const ch = Math.floor(y / 8);
      const tone = (y % 8) * 32 + x;
      const lv = levels[ch];
      const values = cell[ch];
      expect(values.every((v) => lv.includes(v)), `${"RGB"[ch]} ${tone}: only the channel's levels`).toBe(true);
      if (lv.includes(tone)) expect(new Set(values), `${"RGB"[ch]} ${tone}: a level unmixed`).toEqual(new Set([tone]));
      const lo = Math.max(...lv.filter((v) => v <= tone));
      const hi = Math.min(...lv.filter((v) => v >= tone));
      const mean = values.reduce((a, b) => a + b, 0) / 64;
      expect(Math.abs(mean - tone), `${"RGB"[ch]} ${tone}: the mean ${mean}`).toBeLessThanOrEqual((hi - lo) / 16 + 2);
    }));
    expect(errors).toEqual([]);
  });
}

test("TC-1: the shipped packs with a period include win1", () => {
  expect(PERIOD.map(([id]) => id)).toContain("win1");
});

test("TC-1: the shipped packs with a period include gem (R-PACK-022)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("gem");
});

test("TC-1: the shipped packs with a period include geos (R-PACK-023)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("geos");
});

test("TC-1: the shipped packs with a period include riscos (R-PACK-024)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("riscos");
});

test("TC-1: the shipped packs with a period include beos (R-PACK-025)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("beos");
});

test("TC-1: the shipped packs with a period include newton (R-PACK-026)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("newton");
});

test("TC-1: the shipped packs with a period include palm (R-PACK-027)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("palm");
});

test("TC-1: the shipped packs with a period include wince (R-PACK-028)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("wince");
});

test("TC-1: the shipped packs with a period include blackberry (R-PACK-029)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("blackberry");
});

test("TC-1: the shipped packs with a period include xerox-alto (R-PACK-036.C11)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("xerox-alto");
});

test("TC-1: the shipped packs with a period include perq (R-PACK-037.C10)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("perq");
});

test("TC-1: the shipped packs with a period include xerox-star (R-PACK-008.C15)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("xerox-star");
});

test("TC-1: the shipped packs with a period include lisa (R-PACK-008.C17)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("lisa");
});

test("TC-1: the shipped packs with a period include visi-on (R-PACK-038.C11)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("visi-on");
});

test("TC-1: the shipped packs with a period include mac-classic (R-PACK-008.C19)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("mac-classic");
});

test("TC-1: the shipped packs with a period include news (R-PACK-039.C11)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("news");
});

test("TC-1: the shipped packs with a period include win2 (R-PACK-008.C21)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("win2");
});

test("TC-1: the shipped packs with a period include gsos (R-PACK-021.C16)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("gsos");
});

test("TC-1: the shipped packs with a period include amiga (R-PACK-019.C12)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("amiga");
});

test("TC-1: the shipped packs with a period include nextstep (R-PACK-008.C23)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("nextstep");
});

test("TC-1: the shipped packs with a period include win31 (R-PACK-008.C25)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("win31");
});

test("TC-1: the shipped packs with a period include irix (R-PACK-033.C10)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("irix");
});

test("TC-1: the shipped packs with a period include win95 (R-PACK-008.C27)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("win95");
});

test("TC-1: the shipped packs with a period include macos9 (R-PACK-008.C29)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("macos9");
});

test("TC-1: the shipped packs with a period include cde (R-PACK-008.C31)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("cde");
});

test("TC-1: the shipped packs with a period include aqua (R-PACK-008.C33)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("aqua");
});

test("TC-1: the shipped packs with a period include winxp (R-PACK-008.C35)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("winxp");
});

test("TC-1: the shipped packs with a period include vista (R-PACK-008.C37)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("vista");
});

test("TC-1: the shipped packs with a period include psion (R-PACK-051.C6)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("psion");
});

test("TC-1: the shipped packs with a period include apple2-desktop (R-PACK-052.C5)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("apple2-desktop");
});

test("TC-1: the shipped packs with a period include qnx-photon (R-PACK-053.C5)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("qnx-photon");
});

test("TC-1: the shipped packs with a period include os2 (R-PACK-054.C5)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("os2");
});

test("TC-1: the shipped packs with a period include globalview (R-PACK-055.C5)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("globalview");
});

test("TC-1: the shipped packs with a period include magic-cap (R-PACK-056.C5)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("magic-cap");
});

test("TC-1: the shipped packs with a period include ms-bob (R-PACK-057.C5)", () => {
  expect(PERIOD.map(([id]) => id)).toContain("ms-bob");
});
