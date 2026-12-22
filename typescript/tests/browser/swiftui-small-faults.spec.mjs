// Small faults of swiftui and catalyst in a browser (issue #233): a button's badge beside its content on every platform,
// clear of its symbol, its words and the buttons beside it; a Mac form's NavigationLink without its destination; catalyst's
// colour well centred in a centred stack; the Mac alert's generic app icon. Each in the pack's letters and in wider ones.
import { expect, test } from "@playwright/test";
import { open } from "./gallery-helpers.mjs";
import { both } from "./details-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

const TARGETS = [
  { pack: "swiftui", device: "phone" }, { pack: "swiftui", device: "tablet" }, { pack: "swiftui", device: "desktop" },
  { pack: "swiftui", platform: "macos", device: "fit" }, { pack: "swiftui", device: "fit" },
  { pack: "swiftui", device: "watch" }, { pack: "swiftui", device: "vision" }, { pack: "swiftui", device: "tv" },
  { pack: "catalyst", device: "desktop" }, { pack: "catalyst", device: "tablet" },
];
const VARIANTS = ["", "automatic", "plain", "borderless", "link", "bordered", "borderedProminent", "glass", "glassProminent"];
const CONTENT = ['Button("Inbox") {}', 'Button("Inbox", systemImage: "tray") {}', 'Button(systemImage: "bell") {}', 'Button(action: {}) { Image(systemName: "bell") }'];
const BUTTONS = VARIANTS.flatMap((v) => CONTENT.map((c) => `${c}${v ? `.buttonStyle(.${v})` : ""}.badge(3)`));
const STACK = `VStack(alignment: .leading, spacing: 24) {\n${BUTTONS.map((c) => `  ${c}`).join("\n")}\n}.padding(24)`;
const TOOLBAR = 'NavigationStack {\n  Text("Body")\n  .navigationTitle("Mail")\n  .toolbar {\n    ToolbarItem { Button("Inbox", systemImage: "tray") {}.badge(3) }\n    ToolbarItem { Button(action: {}) { Image(systemName: "bell") }.badge(12) }\n  }\n}';

/** Each badged button's badge: the area it covers of the button's symbol and words, of other buttons, and whether the screen cuts it. */
function badges(page, code, attrs) {
  return page.evaluate(async ([code, attrs]) => {
    const m = document.createElement("mockitdown-mockup");
    for (const [k, v] of Object.entries(attrs)) m.setAttribute(k, v);
    m.code = code;
    m.style.cssText = "display:block;width:1500px";
    document.body.replaceChildren(m);
    await m.rendered;
    const frame = m.shadowRoot.querySelector(".mkd-frame");
    const area = (a, b) => Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) * Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
    return { diagnostics: m.diagnostics.map(String), rows: [...frame.querySelectorAll(".mkd-button:has(> .mkd-button__badge)")].map((b) => {
      const badge = b.querySelector(":scope > .mkd-button__badge").getBoundingClientRect();
      const own = [...b.querySelectorAll(".mkd-icon, .mkd-button__label")].map((e) => e.getBoundingClientRect()).filter((x) => x.width);
      const others = [...frame.querySelectorAll(".mkd-button")].filter((o) => o !== b && !o.contains(b) && !b.contains(o)).map((o) => o.getBoundingClientRect());
      const screen = b.closest(".mkd-screen, .mkd-frame").getBoundingClientRect();
      return { button: b.outerHTML.slice(0, 120), shown: badge.width > 0, covers: Math.round(own.reduce((s, p) => s + area(badge, p), 0)),
        neighbour: Math.round(others.reduce((s, o) => s + area(badge, o), 0)), cut: badge.top < screen.top - 0.5 || badge.right > screen.right + 0.5 };
    }) };
  }, [code, attrs]);
}

for (const wide of [false, true]) test(`TC-1: a button's badge covers neither its symbol nor its words nor the buttons beside it, and the screen does not cut it, on every swiftui platform and in catalyst${wide ? ", in a Linux reader's wider letters" : ""}`, async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1700, height: 1200 });
  if (wide) await wideLetters(page, "-apple-system");
  const errors = await open(page, "#pack=swiftui");
  if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
  for (const target of TARGETS) for (const appearance of ["light", "dark"]) for (const code of [STACK, TOOLBAR]) {
    if (code === TOOLBAR && target.device === "fit") continue;
    const attrs = { ...target, appearance }, r = await badges(page, code, attrs);
    expect(r.diagnostics, JSON.stringify(attrs)).toEqual([]);
    // a watch draws only the first of the two automatic toolbar items, pinned beneath the navigation bar (#252)
    expect(r.rows.length, JSON.stringify(attrs)).toBe(code === STACK ? BUTTONS.length : target.device === "watch" ? 1 : 2);
    for (const row of r.rows) {
      const name = `${JSON.stringify(attrs)} ${row.button}`;
      expect(row.shown, name).toBe(true);
      expect(row.covers, name).toBe(0);
      expect(row.neighbour, name).toBe(0);
      expect(row.cut, name).toBe(false);
    }
  }
  expect(errors).toEqual([]);
});

const FORM = 'Form {\n  NavigationLink("General") { Text("General settings") }\n  NavigationLink("Length") { Text("25 m") }\n  Toggle("Sync", isOn: true)\n}';

both("a NavigationLink in a Mac form shows its title and no text of its destination, in the automatic and the grouped style", async (read) => {
  for (const attrs of [{ pack: "swiftui", device: "desktop" }, { pack: "swiftui", platform: "macos", device: "fit" }, { pack: "catalyst", device: "desktop" }]) {
    for (const code of [FORM, `${FORM}.formStyle(.grouped)`]) {
      const r = await read(code, attrs, { title: '.mkd-listitem[data-el="NavigationLink"]', destination: '.mkd-listitem[data-el="NavigationLink"] .mkd-listitem__trailing > [data-el]' });
      const name = `${JSON.stringify(attrs)}: ${code}`;
      expect(r.title.length, name).toBe(2);
      expect(r.destination.every((d) => !d.shown), name).toBe(true);
    }
  }
});

both("a NavigationLink in an iPhone form still shows its destination as the row's detail", async (read) => {
  const r = await read(FORM, { pack: "swiftui", device: "phone" }, { destination: '.mkd-listitem[data-el="NavigationLink"] .mkd-listitem__trailing > [data-el]' });
  expect(r.destination.every((d) => d.shown)).toBe(true);
});

both("catalyst's UIColorWell stands in the middle of a centred stack, as its spinner does, in the Mac and the iPad idiom", async (read) => {
  for (const code of ['VStack(spacing: 20) {\n  UIColorWell(.red)\n  UIActivityIndicatorView()\n  Text("A wider line of text here")\n}',
    'VStack(spacing: 20) {\n  UIColorWell(.red)\n  UIActivityIndicatorView()\n  Text("A wider line of text here")\n}\n.userInterfaceIdiom(.pad)']) {
    const r = await read(code, { pack: "catalyst", device: "desktop" }, { well: '.mkd-color[data-el="UIColorWell"]', spinner: ".mkd-progress__track" });
    const [well] = r.well, [spinner] = r.spinner;
    expect(Math.abs((well.left + well.right) / 2 - (spinner.left + spinner.right) / 2), code).toBeLessThan(1.5);
  }
});

both("a Mac alert without an icon of its own shows a generic app icon in its tile, not an empty tile", async (read) => {
  const code = 'Alert("Delete file?", message: "This cannot be undone.") { Button("Cancel", role: .cancel) {}; Button("Delete", role: .destructive) {} }';
  for (const attrs of [{ pack: "swiftui", device: "desktop" }, { pack: "swiftui", platform: "macos", device: "fit" }]) {
    const r = await read(code, attrs, { alert: '.mkd-dialog[data-variant="alert"]' });
    const [alert] = r.alert;
    expect(alert.before, JSON.stringify(attrs)).not.toBe("none");
    expect(alert.beforeImage, JSON.stringify(attrs)).toContain("data:image/svg+xml");
  }
});
