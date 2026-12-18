// A Linux reader's letters on any machine (R-WEB-005.C7): a pack's own font (Roboto, Noto Sans, …) is bundled nowhere,
// and where Linux has none of the stack `system-ui` is DejaVu Sans, about a tenth wider than the fonts of macOS and
// Windows, its digits a quarter wider than macOS's. The wide letters are DejaVu Sans itself where it is installed, else
// Verdana, drawn by the same designer to nearly the same widths. `wideLetters` gives them to the family a pack names first,
// `allWide` to every pack's text.

const REGULAR = ["DejaVu Sans", "DejaVuSans", "Verdana"];
const BOLD = ["DejaVu Sans Bold", "DejaVuSans-Bold", "Verdana Bold", "Verdana-Bold"];
const src = (names) => names.map((n) => `local("${n}")`).join(", ");
const FACES = [[src(REGULAR), "100 500"], [src(BOLD), "501 900"]];

/** Call before the page is opened: `family` is drawn in wide letters in every page opened afterwards. */
export async function wideLetters(page, family) {
  await page.addInitScript(([name, list]) => {
    const faces = list.map(([local, weight]) => new FontFace(name, local, { weight }));
    for (const f of faces) document.fonts.add(f);
    window.wideLetters = Promise.all(faces.map((f) => f.load())).then(() => true, () => false);
  }, [family, FACES]);
}

/** After the page is opened: waits for the letters; false when the machine has neither font. */
export const wideLettersLoaded = (page) => page.evaluate(() => window.wideLetters);

/**
 * For a test over many packs, on an opened page: gives it `window.widen(root)`, which draws the text under `root` in wide
 * letters whatever family its pack names, so that a width is the same on every machine. A stack that ends in a
 * fixed-width or a serif font keeps it: those are about as wide on Linux as elsewhere. False when the machine has neither font.
 */
export const allWide = (page) => page.evaluate((list) => {
  const name = "Wide letters";
  const faces = list.map(([local, weight]) => new FontFace(name, local, { weight }));
  for (const f of faces) document.fonts.add(f);
  window.widen = (root) => {
    // a split's columns keep no style attribute: one there marks widths the author set, and stops a phone showing one column
    const parts = [...root.querySelectorAll("*:not(.mkd-split__col)")].map((e) => [e, getComputedStyle(e).fontFamily]);
    for (const [e, stack] of parts) {
      if (!/(^|[\s,])(monospace|serif)$/.test(stack)) e.style.setProperty("font-family", `"${name}", ${stack}`, "important");
    }
  };
  return Promise.all(faces.map((f) => f.load())).then(() => true, () => false);
}, FACES);
