// The catalyst pack in a browser (R-PACK-041 TC-1 steps 3 and 4, and TC-2): its own examples and the shared ones
// rendered through the gallery page (pages/packs.html) in both appearances, and one screen in both idioms with and
// without NSToolbar, checked through computed styles and geometry. Expected values are written by hand from the
// clauses: 13-point text at 100 % in the Mac idiom, 17-point text at 77 % (13.09 points) in the iPad idiom.
import { expect, test } from "@playwright/test";
import { open, patternsFor, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";
import { lowContrastText } from "./contrast-helpers.mjs";

const WIDE = ", in a Linux reader's wider letters";
/** C6: the pack's own examples, first in the gallery. */
const OWN = ["catalyst-mac-idiom", "catalyst-ipad-idiom", "catalyst-settings"];

/** The examples' geometry and styles, and every example's diagnostics, read in the page. */
function readExamples(own) {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const out = { diagnostics: [] };
  for (const p of document.querySelectorAll(".pattern")) {
    for (const d of p.querySelector("mockitdown-mockup")?.diagnostics ?? []) out.diagnostics.push(`${p.dataset.pattern}: ${String(d)}`);
  }
  for (const id of own) {
    const root = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
    const frame = root?.querySelector(".mkd-frame");
    if (!frame) { out[id] = null; continue; }
    const css = (e, p) => e && getComputedStyle(e)[p];
    const screen = frame.querySelector(".mkd-screen");
    const cell = frame.querySelector('[data-el="UITableViewCell"] .mkd-listitem__title');
    const sw = frame.querySelector('[data-el="UISwitch"]');
    out[id] = {
      idiom: frame.dataset.idiom, device: frame.dataset.device, titlebar: frame.querySelector("[data-titlebar]")?.dataset.titlebar ?? frame.dataset.titlebar,
      frame: box(frame), screen: box(screen), zoom: css(screen, "zoom"),
      accent: getComputedStyle(frame).getPropertyValue("--mkd-accent").trim(), bg: css(screen, "backgroundColor"),
      cellPx: cell && cell.getBoundingClientRect().height, cellFont: cell && parseFloat(css(cell, "fontSize")),
      track: sw && box(sw.querySelector(".mkd-toggle__track")), thumb: sw && css(sw.querySelector(".mkd-toggle__thumb"), "display"),
      wheel: !!frame.querySelector(".mkd-wheel"), popup: !!frame.querySelector('.mkd-select[data-el="UIPickerView"]'),
      toolbar: !!frame.querySelector('[data-el="NSToolbar"]'),
      overflow: [...frame.querySelectorAll(".mkd-text, .mkd-label__title, .mkd-listitem__title, .mkd-listitem__subtitle, .mkd-button, .mkd-toggle__label")]
        .filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).textOverflow !== "ellipsis")
        .map((e) => e.textContent.trim().slice(0, 30)),
    };
  }
  return out;
}

for (const wide of [false, true]) test(`TC-1 step 3, TC-2: catalyst shows its recipes app in the Mac and the iPad idiom, its settings window and every shared example, in both appearances (R-PACK-041 C1 to C7)${wide ? WIDE : ""}`, async ({ page }) => {
  test.setTimeout(240_000);
  await page.setViewportSize({ width: 1700, height: 1100 });
  const external = [];
  page.on("request", (req) => { if (!req.url().startsWith("http://127.0.0.1") && !req.url().startsWith("data:")) external.push(req.url()); });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=catalyst&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "catalyst");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  expect(summary.patterns.slice(0, OWN.length)).toEqual(OWN);  // the pack's own first (C6)
  expect(summary.patterns).toEqual(patternsFor("catalyst").map((p) => p.id));
  expect(summary.patterns.length).toBeGreaterThan(OWN.length + 5);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const bgs = {};
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const s = await page.evaluate(readExamples, OWN);
    const at = appearance, dark = appearance === "dark";
    expect(s.diagnostics, at).toEqual([]);
    const mac = s["catalyst-mac-idiom"], pad = s["catalyst-ipad-idiom"];
    for (const x of [mac, pad]) {
      expect(x.accent, at).toBe(dark ? "#0a84ff" : "#007aff");
      expect(x.titlebar, at).toBe("unified");  // NSToolbar: the navigation bars' titles in the toolbar (C5)
      expect(x.toolbar, at).toBe(false);
      expect(x.overflow, at).toEqual([]);
    }
    // the Mac idiom at 100 %: 13-point text, check boxes, a pop-up button for the picker (C3)
    expect([mac.idiom, mac.device, mac.zoom], at).toEqual(["mac", "desktop", "1"]);
    expect(mac.cellFont, at).toBe(13);
    expect([Math.round(mac.track.width / (mac.screen.width / 1280)), mac.thumb], at).toEqual([16, "none"]);
    expect([mac.popup, mac.wheel], at).toEqual([true, false]);
    // the iPad idiom at 77 %: 17-point text shown at 13.09, the switch and the wheel (C3)
    expect([pad.idiom, pad.device, pad.zoom], at).toEqual(["pad", "tablet", "0.77"]);
    expect(pad.cellFont, at).toBe(17);
    const u = mac.screen.width / 1280;  // the gallery may scale a wide mockup
    expect([Math.round(pad.track.width / u), pad.thumb], at).toEqual([Math.round(51 * 0.77), "block"]);
    expect([pad.popup, pad.wheel], at).toEqual([false, true]);
    expect(pad.screen.width, at).toBeCloseTo(mac.screen.width, 0);  // the same window
    bgs[appearance] = mac.bg;
    // every example's text readable in this appearance (C7): macOS's tertiary placeholders aside
    const skip = ['[data-filled="false"] .mkd-field__input', '[style*="color:var(--mkd-color-"]'].join(", ");
    const { measured, found } = await page.evaluate(lowContrastText, { normal: 3, large: 3, skip });
    expect(measured, at).toBeGreaterThan(300);
    expect(found, at).toEqual({});
  }
  expect(bgs.dark).not.toBe(bgs.light);
  expect(external).toEqual([]);  // nothing fetched at run time
  expect(errors).toEqual([]);
});

const SCREEN = `UINavigationController {
  Form {
    UISwitch("Show nutrition facts", isOn: true)
    UILabel("Serves eight")
  }
  .navigationTitle("Lemon Tart")
  .toolbar { UIBarButtonItem("Share", systemImage: "square.and.arrow.up") }
}`;

/** Renders a source in the pack and reads what `pick` returns from its frame. */
async function readFrame(page, code, appearance, pick) {
  await page.evaluate(async ([src, look]) => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", "catalyst");
    m.setAttribute("appearance", look);
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = src;
    m.append(script);
    m.style.cssText = "position:absolute;left:0;top:0;width:1280px";
    document.body.replaceChildren(m);
    await m.rendered;
  }, [code, appearance]);
  expect(await page.evaluate(() => document.querySelector("mockitdown-mockup").diagnostics.map(String))).toEqual([]);
  return page.locator("mockitdown-mockup .mkd-frame").evaluate(pick);
}
const PAD = "\n.userInterfaceIdiom(.pad)";

const DATES = `VStack(alignment: .leading) {
  UIDatePicker("Cook on", selection: "2026-12-18").variant(.wheels)
  UIDatePicker("Serve on", selection: "2026-12-18").variant(.compact)
}`;

test("TC-1 step 5: UIDatePicker's wheels are the compact date field in the Mac idiom, wheels in the iPad idiom (R-PACK-041 C3)", async ({ page }) => {
  const errors = await open(page, "#pack=catalyst");
  for (const appearance of ["light", "dark"]) {
    const pick = (frame) => [...frame.querySelectorAll('[data-el="UIDatePicker"]')].map((e) => {
      const control = e.querySelector(".mkd-field__control"), css = control && getComputedStyle(control);
      return {
        wheel: e.classList.contains("mkd-wheel"), columns: e.querySelectorAll(".mkd-wheel__column").length,
        text: control?.textContent.trim(), label: e.querySelector(".mkd-field__label")?.textContent.trim(),
        height: control?.offsetHeight, font: css && parseFloat(css.fontSize), radius: css?.borderRadius,
        outlined: !!css && css.boxShadow !== "none",
      };
    });
    const mac = await readFrame(page, DATES, appearance, pick);
    // the Mac's date field, as high as its text fields, at 13 points; both styles alike
    const field = { wheel: false, columns: 0, text: "12/18/2026, 9:41 AM", height: 22, font: 13, radius: "6px", outlined: true };
    expect(mac, appearance).toEqual([{ ...field, label: "Cook on" }, { ...field, label: "Serve on" }]);
    const [wheels, compact] = await readFrame(page, DATES + PAD, appearance, pick);
    expect([wheels.wheel, wheels.columns], appearance).toEqual([true, 4]);  // the day, the hour, the minute, AM/PM
    expect([compact.wheel, compact.text, compact.outlined], appearance).toEqual([false, "Dec 18, 20269:41 AM", false]);
  }
  expect(errors).toEqual([]);
});

const BUTTONS = `HStack {
  UIButton("Edit")
  UIButton("Edit").variant(.gray)
  UIButton("Edit").variant(.tinted)
  UIButton("Edit").variant(.filled)
  UIButton("Edit", role: .destructive).variant(.tinted)
}`;

test("TC-1 step 6: UIButton .gray and .tinted have a grey and a tinted fill of their own in both idioms (R-PACK-041 C4)", async ({ page }) => {
  const errors = await open(page, "#pack=catalyst");
  for (const appearance of ["light", "dark"]) {
    const accent = appearance === "dark" ? [10, 132, 255] : [0, 122, 255];
    const grey = `rgba(118, 118, 128, ${appearance === "dark" ? 0.24 : 0.12})`;
    const label = appearance === "dark" ? "rgb(255, 255, 255)" : "rgb(0, 0, 0)";
    const tint = `rgb(${accent.join(", ")})`;
    const pick = (frame) => [...frame.querySelectorAll('[data-el="UIButton"]')].map((e) => {
      const css = getComputedStyle(e);
      return { fill: css.backgroundColor, color: css.color, height: e.offsetHeight, font: parseFloat(css.fontSize) };
    });
    /** A colour as [r, g, b, alpha], each channel from 0 to 255. */
    const channels = (c) => {
      const n = c.match(/-?[\d.]+(?=[ ,)/])/g).map(Number);
      return c.startsWith("color(srgb") ? [...n.slice(0, 3).map((x) => Math.round(x * 255)), n[3] ?? 1] : [...n.slice(0, 3), n[3] ?? 1];
    };
    for (const [idiom, src, height, font] of [["mac", BUTTONS, 24, 13], ["pad", BUTTONS + PAD, 34, 17]]) {
      const at = `${appearance} ${idiom}`;
      const [plain, gray, tinted, filled, destructive] = await readFrame(page, src, appearance, pick);
      expect(gray.fill, at).toBe(grey);
      expect(channels(tinted.fill), at).toEqual([...accent, 0.15]);
      expect(filled.fill, at).toBe(tint);
      expect(new Set([plain, gray, tinted, filled, destructive].map((b) => b.fill)).size, at).toBe(5);
      expect([gray.color, tinted.color], at).toEqual([idiom === "mac" ? label : tint, tint]);
      for (const b of [gray, tinted]) expect([b.height, b.font], at).toEqual([height, font]);
    }
  }
  expect(errors).toEqual([]);
});

test("TC-1 step 4: one screen in both idioms, with and without NSToolbar (R-PACK-041 C2, C3, C5, V1)", async ({ page }) => {
  const errors = await open(page, "#pack=catalyst");
  const read = (src) => page.evaluate(async (code) => {
    const m = document.createElement("mockitdown-mockup");
    m.setAttribute("pack", "catalyst");
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = code;
    m.append(script);
    m.style.cssText = "position:absolute;left:0;top:0;width:1280px";
    document.body.replaceChildren(m);
    await m.rendered;
    const frame = m.shadowRoot.querySelector(".mkd-frame");
    const label = frame.querySelector('[data-el="UILabel"]');
    const sw = frame.querySelector('[data-el="UISwitch"]');
    const bar = frame.querySelector(".mkd-chrome--titlebar");
    const nav = frame.querySelector(".mkd-navbar");
    const scale = frame.getBoundingClientRect().width / 1280;
    return {
      idiom: frame.dataset.idiom, titlebar: frame.dataset.titlebar ?? null,
      text: label.getBoundingClientRect().height && parseFloat(getComputedStyle(label).fontSize) * parseFloat(getComputedStyle(frame.querySelector(".mkd-screen")).zoom) / scale,
      check: getComputedStyle(sw.querySelector(".mkd-toggle__thumb")).display === "none",
      barBottom: bar.getBoundingClientRect().bottom, navTop: nav ? nav.getBoundingClientRect().top : null,
      navShown: !!nav && nav.checkVisibility() && nav.getBoundingClientRect().height > 0,
      diagnostics: m.diagnostics.map(String),
    };
  }, src);
  const mac = await read(SCREEN);
  const pad = await read(SCREEN + "\n.userInterfaceIdiom(.pad)");
  const macBar = await read("NSToolbar()\n" + SCREEN);
  const padBar = await read("NSToolbar()\n" + SCREEN + "\n.userInterfaceIdiom(.pad)");
  for (const x of [mac, pad, macBar, padBar]) expect(x.diagnostics).toEqual([]);
  // V1: a check box at 100 % in the Mac idiom, a switch at 77 % in the iPad idiom
  expect([mac.idiom, mac.check], "mac").toEqual(["mac", true]);
  expect(mac.text, "mac").toBeCloseTo(13, 1);
  expect([pad.idiom, pad.check], "pad").toEqual(["pad", false]);
  expect(pad.text, "pad").toBeCloseTo(13.09, 1);
  // C5: without NSToolbar the navigation bar stays in the window below the title bar; with it, unified
  for (const x of [mac, pad]) {
    expect(x.titlebar).toBe(null);
    expect(x.navShown).toBe(true);
    expect(x.navTop).toBeGreaterThanOrEqual(x.barBottom - 0.5);
  }
  for (const x of [macBar, padBar]) expect(x.titlebar).toBe("unified");
  expect(errors).toEqual([]);
});
