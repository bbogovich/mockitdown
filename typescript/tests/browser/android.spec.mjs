// The android pack's readability and its sheets in a browser (R-PACK-008 C44, TC-2 step 23): the text of every example
// and element sample of the gallery at WCAG 2.2 AA in both appearances, text in each named colour on each surface, the
// names in a chart's areas, white text only over a picture, a filled button whose text has a colour of its own, an
// alert's destructive button, and the side margins of a bottom sheet, also in a Linux reader's wider letters; then the same
// sheet in flutter, which extends the pack. Expected values are written by hand from the clause.
import { expect, test } from "@playwright/test";
import { lowContrastText } from "./contrast-helpers.mjs";
import { open, patternsFor, renderPack } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const CLEAR = "rgba(0, 0, 0, 0)";

/** Draws one source alone on a phone; returns its diagnostics and what `read` (run in the page on the shadow root) says. */
const draw = async (page, pack, appearance, source) => {
  const diagnostics = await page.evaluate(async ([p, look, src]) => {
    const m = document.createElement("mockitdown-mockup");
    for (const [k, v] of Object.entries({ pack: p, device: "phone", appearance: look })) m.setAttribute(k, v);
    const script = document.createElement("script");
    script.type = "text/mockitdown";
    script.textContent = src;
    m.append(script);
    document.body.replaceChildren(m);
    await m.rendered;
    return m.diagnostics.map(String);
  }, [pack, appearance, source]);
  expect(diagnostics, source).toEqual([]);
};

/** The named elements' ground and text colour. */
const colours = (page, names) => page.evaluate((wanted) => {
  const buttons = [...document.querySelector("mockitdown-mockup").shadowRoot.querySelectorAll(".mkd-button")];
  return Object.fromEntries(wanted.map((n) => {
    const css = getComputedStyle(buttons.find((b) => b.textContent.trim() === n || b.id === n));
    return [n, { bg: css.backgroundColor, colour: css.color, line: css.boxShadow !== "none" }];
  }));
}, names);

/** Each part of the sheet's content: its distance to the sheet's left and right edge in the pack's pixels. */
const insets = (page, selectors) => page.evaluate((sels) => {
  const root = document.querySelector("mockitdown-mockup").shadowRoot;
  const sheet = root.querySelector('.mkd-layer[data-kind="sheet"] > .mkd-dialog, .mkd-presented[data-kind="sheet"]');
  const s = sheet.getBoundingClientRect();
  const unit = s.width / sheet.offsetWidth || 1;
  return Object.fromEntries(sels.map((sel) => {
    const r = sheet.querySelector(sel).getBoundingClientRect();
    return [sel, [Math.round((r.left - s.left) / unit), Math.round((s.right - r.right) / unit)]];
  }));
}, selectors);

for (const [tab, what] of [["examples", "example"], ["elements", "element sample"]]) test(`TC-2: every ${what} of the android gallery is readable in light and dark (R-PACK-008 C44)`, async ({ page }) => {
  test.setTimeout(180_000);
  await open(page, `#pack=android&tab=${tab}`);
  expect((await patternsFor(page, "android")).length).toBeGreaterThan(5);
  await renderPack(page, "android");
  await page.evaluate((t) => window.packGallery.tab(t), tab);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    const { measured, found } = await page.evaluate(lowContrastText, {});
    expect(measured).toBeGreaterThan(300);
    expect(found, appearance).toEqual({});
  }
});

const HUES = ["red", "orange", "yellow", "green", "mint", "teal", "cyan", "blue", "indigo", "purple", "pink", "brown", "gray"];
const SURFACES = ["background", "surfaceVariant", "surfaceContainerLowest", "surfaceContainerLow", "surfaceContainer", "surfaceContainerHigh", "surfaceContainerHighest"];

/** Each selector's computed text colour (an SVG text's fill), ground and shadow. */
const styles = (page, selectors) => page.evaluate((sels) => {
  const root = document.querySelector("mockitdown-mockup").shadowRoot;
  return Object.fromEntries(Object.entries(sels).map(([name, sel]) => {
    const css = getComputedStyle(root.querySelector(sel));
    return [name, { colour: css.color, bg: css.backgroundColor, shadow: css.textShadow !== "none" }];
  }));
}, selectors);

for (const pack of ["android", "flutter"]) {
  test(`TC-2: text in each named colour reads on each surface of ${pack}, fills keep the colour (R-PACK-008 C44)`, async ({ page }) => {
    await open(page, `#pack=${pack}`);
    const words = HUES.map((h) => `Text("${h}").foregroundStyle(.${h})`).join("\n");
    for (const appearance of ["light", "dark"]) {
      for (const ground of SURFACES) {
        await draw(page, pack, appearance, `VStack {\n${words}\nLabel("label", systemImage: "star").foregroundStyle(.yellow)\nButton("word").buttonStyle(.plain).foregroundStyle(.orange)\n}.background(.${ground})`);
        const { measured, found } = await page.evaluate(lowContrastText, {});
        expect(measured).toBeGreaterThanOrEqual(HUES.length + 2);
        expect(found, `${appearance} ${ground}`).toEqual({});
      }
      // a fill, a symbol alone, the stars of a rating and text on a strong ground of the author's keep the hue itself
      await draw(page, pack, appearance, `VStack {
  Rectangle().fill(.yellow).frame(width: 20, height: 20)
  Rating(value: 3).foregroundStyle(.yellow)
  Icon("star.fill").foregroundStyle(.yellow)
  IconButton("star.fill").foregroundStyle(.yellow)
  Text("On black").foregroundStyle(.yellow).background(.black)
  VStack { Text("In a dark box").foregroundStyle(.yellow) }.background(.black)
}`);
      const s = await styles(page, { fill: ".mkd-shape", stars: ".mkd-rating", icon: '[data-el="Icon"]', iconButton: '[data-el="IconButton"]', own: '.mkd-text[style*="background"]', box: ".mkd-vstack .mkd-vstack .mkd-text" });
      const yellow = appearance === "dark" ? "rgb(253, 214, 99)" : "rgb(249, 171, 0)";
      expect([s.fill.bg, s.stars.colour, s.icon.colour, s.iconButton.colour, s.own.colour, s.box.colour], appearance).toEqual(Array(6).fill(yellow));
    }
  });

  test(`TC-2: the names and shares in a chart of ${pack} read on every series colour (R-PACK-008 C44)`, async ({ page }) => {
    await open(page, `#pack=${pack}`);
    const six = "labels: [\"A\", \"B\", \"C\", \"D\", \"E\", \"F\"], values: [20, 19, 18, 17, 16, 15], showValues: true";
    for (const appearance of ["light", "dark"]) {
      await draw(page, pack, appearance, `VStack {\nTreemap(${six})\nPieChart(${six})\nDonutChart(${six})\n}`);
      expect(await page.evaluate(() => document.querySelector("mockitdown-mockup").shadowRoot.querySelectorAll(".mkd-chart__label--on").length)).toBe(24);
      expect((await page.evaluate(lowContrastText, {})).found, appearance).toEqual({});
    }
  });

  test(`TC-2: white text of ${pack} stands only over a picture (R-PACK-008 C44)`, async ({ page }) => {
    await open(page, `#pack=${pack}`);
    const WHITE = "rgb(255, 255, 255)";
    for (const appearance of ["light", "dark"]) {
      await draw(page, pack, appearance, `HomeScreen { AtAGlance("Mon, Nov 23"); AppGrid { AppIcon("Gmail", icon: "android.gmail") } }`);
      const home = await styles(page, { date: '[data-el="AtAGlance"]', app: '[data-el="AppIcon"]' });
      expect(home, appearance).toMatchObject({ date: { colour: WHITE, shadow: true }, app: { colour: WHITE, shadow: true } });
      await draw(page, pack, appearance, `VStack {
  CarouselItem { Image("photo"); Text("Over it"); Button("Open") }.frame(width: 200, height: 160)
  CarouselItem { Text("Alone"); Button("Act") }
}`);
      const item = (n, part) => `[data-el="CarouselItem"]:nth-child(${n}) ${part}`;
      const s = await styles(page, { over: item(1, ".mkd-text"), open: item(1, ".mkd-button"), alone: item(2, ".mkd-text"), act: item(2, ".mkd-button") });
      expect(s.over, appearance).toMatchObject({ colour: WHITE, shadow: true });
      expect([s.alone.shadow, s.open.shadow, s.open.colour], appearance).toEqual([false, false, s.act.colour]);
      expect((await page.evaluate(lowContrastText, { skip: item(1, ".mkd-text") })).found, appearance).toEqual({});
    }
  });

  test(`TC-2: a disabled button of ${pack} looks disabled whatever colour its text was given (R-PACK-008 C44)`, async ({ page }) => {
    await open(page, `#pack=${pack}`);
    for (const appearance of ["light", "dark"]) {
      for (const kind of ["Button", "FilledTonalButton", "OutlinedButton", "TextButton", "ElevatedButton"]) {
        await draw(page, pack, appearance, `VStack {
  ${kind}("Plain").disabled(true)
  ${kind}("Red").foregroundStyle(.red).disabled(true)
  ${kind}("White").foregroundStyle(.white).disabled(true)
  ${kind}("Erase", role: .destructive).disabled(true)
}`);
        const b = await colours(page, ["Plain", "Red", "White", "Erase"]);
        for (const n of ["Red", "White", "Erase"]) expect(b[n], `${appearance} ${kind} ${n}`).toEqual(b.Plain);
      }
    }
  });

  test(`TC-2: coloured and destructive buttons of ${pack} are readable (R-PACK-008 C44)`, async ({ page }) => {
    await open(page, `#pack=${pack}`);
    for (const appearance of ["light", "dark"]) {
      await draw(page, pack, appearance, `VStack {
  Button("Delete account").foregroundStyle(.red)
  Button("Accent").foregroundStyle(.accentColor)
  Button("Quiet").foregroundStyle(.secondary)
  Button("Save")
  Button("White").foregroundStyle(.white)
  Button("Own ground").foregroundStyle(.red).background(.white)
  Button("Off").foregroundStyle(.red).disabled(true)
  Button("Remove", role: .destructive)
  FilledTonalButton("Tonal").foregroundStyle(.red)
}`);
      const b = await colours(page, ["Delete account", "Accent", "Quiet", "Save", "White", "Own ground", "Off", "Remove"]);
      for (const n of ["Delete account", "Accent", "Quiet"]) expect(b[n], n).toMatchObject({ bg: CLEAR, line: true });
      for (const n of ["Save", "White", "Own ground", "Off", "Remove"]) expect(b[n].bg, n).not.toBe(CLEAR);
      expect(b.White.bg).toBe(b.Save.bg);
      // left out: the two whose ground or text is a fixed white of the author's, which does not follow the appearance
      const { found } = await page.evaluate(lowContrastText, { skip: '.mkd-button[style*="#fff"]' });
      expect(found, appearance).toEqual({});
      await draw(page, pack, appearance, `Text("Screen")
Alert("Delete the album?", message: "This cannot be undone.", actions: {
  Button("Cancel")
  Button("Delete", role: .destructive)
  TextButton("Erase", role: .destructive)
  FilledTonalButton("Discard", role: .destructive)
})`);
      expect((await page.evaluate(lowContrastText, {})).found, `alert ${appearance}`).toEqual({});
    }
  });

  for (const wide of [false, true]) {
    test(`TC-2: a sheet's content in ${pack} keeps 24 from its edges, its list rows reach them${wide ? ", in wider letters" : ""} (R-PACK-008 C44)`, async ({ page }) => {
      if (wide) await wideLetters(page, "Roboto");
      await open(page, `#pack=${pack}`);
      if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
      const IN = [24, 24], EDGE = [0, 0];
      await draw(page, pack, "light", `Text("Screen")
Sheet("New task", message: "It is added to Today.", actions: { Button("Add") }) {
  Text("Details")
  TextField("Title", text: "Call the dentist")
  Toggle("Remind me", isOn: true)
  Slider(value: 0.4)
  Divider()
  ListItem("Share")
  VStack(alignment: .leading) { Checkbox("Urgent"); ListItem("Copy link") }
  Button("Save").frame(maxWidth: .infinity)
}`);
      const body = await insets(page, [".mkd-dialog__body > .mkd-field", ".mkd-dialog__body > .mkd-slider", ".mkd-dialog__body > .mkd-button",
        ".mkd-dialog__body > .mkd-divider", ".mkd-dialog__body > .mkd-listitem", ".mkd-vstack > .mkd-listitem", ".mkd-dialog__body > .mkd-text", ".mkd-dialog__body > .mkd-toggle", ".mkd-checkbox"]);
      const left = Object.fromEntries(Object.entries(body).map(([k, v]) => [k, v[0]]));
      expect(left).toEqual({ ".mkd-dialog__body > .mkd-field": 24, ".mkd-dialog__body > .mkd-slider": 24, ".mkd-dialog__body > .mkd-button": 24,
        ".mkd-dialog__body > .mkd-divider": 0, ".mkd-dialog__body > .mkd-listitem": 0, ".mkd-vstack > .mkd-listitem": 0, ".mkd-dialog__body > .mkd-text": 24, ".mkd-dialog__body > .mkd-toggle": 24, ".mkd-checkbox": 24 });
      for (const s of [".mkd-field", ".mkd-slider", ".mkd-button"]) expect(body[`.mkd-dialog__body > ${s}`], s).toEqual(IN);
      for (const s of [".mkd-divider", ".mkd-listitem"]) expect(body[`.mkd-dialog__body > ${s}`], s).toEqual(EDGE);
      for (const [k, v] of Object.entries(body)) expect(v[1], k).toBeGreaterThanOrEqual(/divider|listitem/.test(k) ? 0 : 24);

      const gap = await page.evaluate(() => {
        const parts = document.querySelector("mockitdown-mockup").shadowRoot.querySelector(".mkd-dialog__body");
        const [field, toggle, dialog] = [parts.querySelector(".mkd-field"), parts.querySelector(".mkd-toggle"), parts.parentElement];
        return Math.round((toggle.getBoundingClientRect().top - field.getBoundingClientRect().bottom) / (dialog.getBoundingClientRect().width / dialog.offsetWidth));
      });
      expect(gap, "between the field and the switch").toBe(8);

      await draw(page, pack, "light", `VStack { Text("Screen") }.sheet(isPresented: true) {
  VStack(alignment: .leading) {
    Text("New task")
    TextField("Title", text: "Call the dentist")
    ListItem("Share")
    Button("Done")
  }
}`);
      const own = await insets(page, [".mkd-text", ".mkd-field", ".mkd-listitem", ".mkd-button"]);
      expect([own[".mkd-text"][0], own[".mkd-field"], own[".mkd-listitem"], own[".mkd-button"][0]]).toEqual([24, IN, EDGE, 24]);

      await draw(page, pack, "light", `VStack { Text("Screen") }.sheet(isPresented: true) { VStack(alignment: .leading) { TextField("Title") }.padding(32) }`);
      expect((await insets(page, [".mkd-field"]))[".mkd-field"], "the author's own padding").toEqual([32, 32]);
    });
  }
}
