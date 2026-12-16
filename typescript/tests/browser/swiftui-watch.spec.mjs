// What a watch app needs in swiftui (R-PACK-048.TC-1 steps 2 to 4) in a browser: the examples on a watch's display,
// the samples in a watch's width, and the parts drawn as watchOS 26 draws them. Geometry and computed styles; the
// expected values are by hand, from the sizes of Apple's pictures (1 point of the 208 by 248 display is 1 px).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const WIDE = ", in a Linux reader's wider letters";
const EXAMPLES = ["swiftui-watch-face", "swiftui-watch-workout", "swiftui-watch-list", "swiftui-watch-notification", "swiftui-watch-now-playing"];

/** Per example: the display's size, and every text that is cut off without an ellipsis or leaves the display. */
function readDisplays(ids) {
  const box = (e) => e.getBoundingClientRect();
  return Object.fromEntries(ids.map((id) => {
    const frame = document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`).shadowRoot.querySelector(".mkd-frame");
    const screen = frame.querySelector(".mkd-screen"), b = box(screen), cut = [];
    const walk = document.createTreeWalker(screen, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      if (!n.data.trim() || !n.parentElement.getClientRects().length) continue;
      const range = document.createRange();
      range.selectNodeContents(n);
      const t = box(range);
      let clip = n.parentElement;
      while (clip !== screen && getComputedStyle(clip).overflowX === "visible") clip = clip.parentElement;
      const ellipsis = [clip, n.parentElement].some((e) => getComputedStyle(e).textOverflow === "ellipsis");
      if ((t.right > box(clip).right + 1 && !ellipsis) || t.left < b.left || t.bottom > b.bottom + 1) cut.push(n.data.trim());
    }
    const buttons = [...screen.querySelectorAll(".mkd-button")].map((e) => b.bottom - box(e).bottom);
    return [id, { size: [screen.offsetWidth, screen.offsetHeight], device: frame.dataset.device, cut, buttons }];
  }));
}

for (const wide of [false, true]) test(`TC-1: the watch examples hold on the display${wide ? WIDE : ""}`, async ({ page }) => {
  await page.setViewportSize({ width: 1500, height: 1000 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui&platform=watchos&tab=examples");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "swiftui", "watchos");
  expect([summary.errors, summary.empty]).toEqual([[], []]);
  expect(summary.patterns).toEqual(EXAMPLES);
  await page.evaluate(() => window.packGallery.tab("examples"));
  const all = await page.evaluate(readDisplays, EXAMPLES);
  for (const [id, { size, device, cut, buttons }] of Object.entries(all)) {
    expect([device, ...size], id).toEqual(["watch", 208, 248]);
    expect(cut, id).toEqual([]);
    for (const gap of buttons) expect(gap, id).toBeGreaterThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});

for (const wide of [false, true]) test(`TC-1: every sample of the watchOS entry fits a watch's display in width${wide ? WIDE : ""}`, async ({ page }) => {
  await page.setViewportSize({ width: 1500, height: 1000 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui&platform=watchos");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  const summary = await renderPack(page, "swiftui", "watchos");
  expect([summary.errors, summary.empty]).toEqual([[], []]);
  expect(summary.elements.slice(0, 6)).toEqual(["Complication", "NowPlayingView", "SmartStack", "TextFieldLink", "WKNotificationScene", "WatchFace"]);
  const widths = await page.evaluate(() => [...document.querySelectorAll("article.element")].flatMap((card) =>
    [...card.querySelectorAll("mockitdown-mockup")].map((m) => {
      const frame = m.shadowRoot.querySelector(".mkd-frame"), screen = frame.querySelector(".mkd-screen");
      return [card.dataset.name ?? card.id, frame.dataset.device, screen.firstElementChild.getBoundingClientRect().width, screen.scrollWidth - screen.clientWidth];
    })));
  expect(widths.length).toBeGreaterThan(100);
  for (const [name, device, width, over] of widths) {
    expect(device, name).toBe("watch");
    expect(width, name).toBeLessThanOrEqual(210);
    expect(over, name).toBeLessThanOrEqual(1);
  }
  expect(errors).toEqual([]);
});

/** Draw `code` alone and read it with `read(frame)`. */
function draw(page, code, attrs, read) {
  return page.evaluate(async ([code, attrs, read]) => {
    const m = document.createElement("mockitdown-mockup");
    for (const [k, v] of Object.entries(attrs)) m.setAttribute(k, v);
    m.code = code;
    m.style.cssText = "display:block;width:600px";
    document.body.replaceChildren(m);
    await m.rendered;
    return { diagnostics: m.diagnostics.map(String), ...new Function("frame", `return (${read})(frame)`)(m.shadowRoot.querySelector(".mkd-frame")) };
  }, [code, attrs, String(read)]);
}

// the watch's look stands on a watch and, without one, at fit
const PLACES = [{ pack: "swiftui", device: "watch" }, { pack: "swiftui", platform: "watchos", device: "fit" }];

for (const scheme of ["light", "dark"]) test(`TC-1: the slider, the stepper and the date picker in the watch's own form, ${scheme}`, async ({ page }) => {
  await page.emulateMedia({ colorScheme: scheme });
  const errors = await open(page, "#pack=swiftui");
  for (const attrs of PLACES) {
    const at = Object.values(attrs).join(" ");
    for (const [code, down, up] of [['Slider(value: 4, in: 0...10)', ".mkd-slider__min", ".mkd-slider__max"],
      ['Stepper("Lengths", value: 12)', '[data-step="down"]', '[data-step="up"]']]) {
      const r = await draw(page, `VStack { ${code} }`, attrs, new Function("frame", `const box = (s) => frame.querySelector(s).getBoundingClientRect();
        const d = box('${down}'), u = box('${up}'), s = box('.mkd-screen'), thumb = frame.querySelector('.mkd-slider__thumb');
        return { d: [d.left - s.left, d.width, d.height], u: [s.right - u.right, u.width, u.height], level: d.top - u.top, between: u.left - d.right, thumb: Boolean(thumb?.getClientRects().length) };`));
      expect(r.diagnostics, at).toEqual([]);
      expect(r.d[2], `${at} ${code}`).toBeCloseTo(52, 0);
      expect(Math.abs(r.d[1] - r.u[1]), `${at} ${code}`).toBeLessThanOrEqual(1);
      expect(Math.abs(r.d[0] - r.u[0]), `${at} ${code}`).toBeLessThanOrEqual(1);
      expect([r.level, r.thumb], `${at} ${code}`).toEqual([0, false]);
      expect(r.between, `${at} ${code}`).toBeGreaterThan(60);
    }
    const date = await draw(page, 'DatePicker("Starts", selection: "2026-11-23", displayedComponents: .date)', attrs, (frame) => {
      const s = frame.querySelector(".mkd-screen").getBoundingClientRect();
      return { parts: [...frame.querySelectorAll(".mkd-wheel__part > .mkd-wheel__column")].map((c) => {
        const b = c.getBoundingClientRect(), on = c.querySelector('[aria-selected="true"]');
        return [on.textContent, getComputedStyle(c).borderTopColor, b.left >= s.left && b.right <= s.right && on.scrollWidth <= b.width];
      }) };
    });
    expect(date.diagnostics, at).toEqual([]);
    expect(date.parts.map((p) => p[0]), at).toEqual(["11", "23", "2026"]);
    expect(date.parts.map((p) => p[2]), at).toEqual([true, true, true]);
    expect(date.parts.map((p) => p[1] === date.parts[1][1]), at).toEqual([false, true, false]);
  }
  const phone = await draw(page, "Slider(value: 4, in: 0...10)", { pack: "swiftui", device: "phone" },
    (frame) => ({ thumb: Boolean(frame.querySelector(".mkd-slider__thumb").getClientRects().length) }));
  expect(phone.thumb).toBe(true);
  expect(errors).toEqual([]);
});

for (const scheme of ["light", "dark"]) test(`TC-1: Now Playing and a notification fill the display with the parts named, ${scheme}`, async ({ page }) => {
  await page.emulateMedia({ colorScheme: scheme });
  const errors = await open(page, "#pack=swiftui");
  for (const attrs of PLACES) {
    const at = Object.values(attrs).join(" ");
    const now = await draw(page, 'NowPlayingView("Low Tide", artist: "Harbour Lights", progress: 0.4)', attrs, (frame) => {
      const c = frame.querySelector('[data-el="NowPlayingView"]'), b = c.getBoundingClientRect();
      const keys = [...c.querySelectorAll(".mkd-card__key")].map((k) => [k.dataset.key, k.getBoundingClientRect().width]);
      const p = c.querySelector('[data-key="play"]').getBoundingClientRect();
      return { size: [b.width, b.height], keys, middle: (p.left + p.right - b.left - b.right) / 2, ground: getComputedStyle(c).backgroundColor };
    });
    expect(now.diagnostics, at).toEqual([]);
    expect(now.size, at).toEqual([208, 248]);
    expect(now.keys.map((k) => k[0]), at).toEqual(["back", "play", "forward", "output", "more"]);
    expect(now.keys[1][1], at).toBeGreaterThan(now.keys[0][1]);
    expect(Math.abs(now.middle), at).toBeLessThanOrEqual(1);
    const long = await draw(page, 'WKNotificationScene("High Water", body: "Slack at 10:40") { Button("Snooze") }', attrs, (frame) => {
      const c = frame.querySelector('[data-el="WKNotificationScene"]'), o = c.getBoundingClientRect();
      const box = (e) => (({ left, top, width, height }) => [left - o.left, top - o.top, width, height].map(Math.round))(e.getBoundingClientRect());
      return { size: [o.width, o.height], icon: box(c.querySelector(".mkd-card__appicon")), platter: box(c.querySelector(".mkd-card__platter")),
        buttons: [...c.querySelectorAll(".mkd-button")].map((e) => [e.textContent, ...box(e)]) };
    });
    expect(long.diagnostics, at).toEqual([]);
    expect(long.size, at).toEqual([208, 248]);
    expect(long.icon, at).toEqual([14, 19, 35, 35]);
    expect([long.platter[0], long.platter[1], long.platter[2]], at).toEqual([2, 40, 204]);
    expect(long.buttons.map((b) => b[0].trim()), at).toEqual(["Snooze", "Dismiss"]);
    for (const b of long.buttons) expect([b[3], b[4]], at).toEqual([178, 52]);
    const short = await draw(page, 'WKNotificationScene("High Water", body: "Slack at 10:40").variant(.shortLook)', attrs, (frame) => {
      const c = frame.querySelector('[data-el="WKNotificationScene"]'), o = c.getBoundingClientRect(), i = c.querySelector(".mkd-card__appicon").getBoundingClientRect();
      return { icon: i.width, middle: (i.left + i.right - o.left - o.right) / 2, buttons: c.querySelectorAll(".mkd-button").length };
    });
    expect([short.icon, short.buttons], at).toEqual([116, 0]);
    expect(Math.abs(short.middle), at).toBeLessThanOrEqual(1);
  }
  expect(errors).toEqual([]);
});

test("TC-1: a list's styles, a columns form and a face keep to the display", async ({ page }) => {
  const errors = await open(page, "#pack=swiftui");
  const rows = (style) => `List { Text("Harbour Walk"); Text("Pool Laps"); Text("Evening Row") }.listStyle(${style})`;
  for (const attrs of PLACES) {
    const at = Object.values(attrs).join(" ");
    const read = (frame) => ({ widths: [...frame.querySelectorAll(".mkd-listitem")].map((e) => Math.round(e.getBoundingClientRect().width)) });
    const ell = (await draw(page, rows(".elliptical"), attrs, read)).widths, car = (await draw(page, rows(".carousel"), attrs, read)).widths;
    expect(ell[0], at).toBe(ell[1]);
    expect(ell[2], at).toBeLessThan(ell[1]);
    expect(car[0] > car[1] && car[1] > car[2], `${at} ${car}`).toBe(true);
    const form = await draw(page, 'Form { Toggle("Auto Pause", isOn: true) }.formStyle(.columns)', attrs, (frame) => {
      const l = frame.querySelector(".mkd-toggle__label").getBoundingClientRect(), t = frame.querySelector(".mkd-toggle__track").getBoundingClientRect();
      return { label: l.height, track: t.width, apart: t.left - l.right };
    });
    expect(form.label, at).toBeLessThan(40);
    expect(form.track, at).toBe(42);
    expect(form.apart, at).toBeGreaterThanOrEqual(0);
    const face = await draw(page, 'WatchFace(time: "10:09", date: "FRI 23") { Complication("Rowing", value: "42 min").complicationFamily(.rectangular) }', attrs,
      (frame) => ({ width: frame.querySelector('[data-el="WatchFace"]').getBoundingClientRect().width }));
    expect(face.width, at).toBe(208);
  }
  expect(errors).toEqual([]);
});

test("TC-1: a sheet written as on a phone has its confirming button on top and its wheels within", async ({ page }) => {
  const errors = await open(page, "#pack=swiftui");
  const code = 'Sheet("New Swim", actions: { Button("Cancel"); Button("Add") }) { DatePicker("Starts", selection: "2026-11-23", displayedComponents: .date) }';
  for (const attrs of PLACES) {
    const at = Object.values(attrs).join(" ");
    const r = await draw(page, code, attrs, (frame) => {
      const s = frame.querySelector(".mkd-dialog").getBoundingClientRect(), w = frame.querySelector(".mkd-wheel__parts").getBoundingClientRect();
      const [cancel, add] = [...frame.querySelectorAll(".mkd-dialog__actions > .mkd-button")].map((b) => [b.getBoundingClientRect().top, getComputedStyle(b).color]);
      return { within: w.left >= s.left + 10 && w.right <= s.right - 10, above: add[0] < cancel[0], cancel: cancel[1], add: add[1] };
    });
    expect(r.diagnostics, at).toEqual([]);
    expect([r.within, r.above, r.add], at).toEqual([true, true, "rgb(0, 0, 0)"]);
    expect(r.cancel, at).not.toBe(r.add);
  }
  expect(errors).toEqual([]);
});
