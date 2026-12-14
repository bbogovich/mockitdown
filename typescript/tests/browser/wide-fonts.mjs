// A Linux reader's letters on any machine (R-WEB-005.C7): a pack's own font (Roboto, Noto Sans, …) is bundled nowhere,
// and where Linux has none of the stack `system-ui` is DejaVu Sans, about a tenth wider than the fonts of macOS and
// Windows. `wideLetters` gives the family a pack names first those letters: DejaVu Sans itself where it is installed,
// else Verdana, drawn by the same designer to nearly the same widths.

/** Call before the page is opened: `family` is drawn in wide letters in every page opened afterwards. */
export async function wideLetters(page, family) {
  await page.addInitScript((name) => {
    const face = (weight, ...local) => new FontFace(name, local.map((n) => `local("${n}")`).join(", "), { weight });
    const faces = [face("100 500", "DejaVu Sans", "DejaVuSans", "Verdana"), face("501 900", "DejaVu Sans Bold", "DejaVuSans-Bold", "Verdana Bold", "Verdana-Bold")];
    for (const f of faces) document.fonts.add(f);
    window.wideLetters = Promise.all(faces.map((f) => f.load())).then(() => true, () => false);
  }, family);
}

/** After the page is opened: waits for the letters; false when the machine has neither font. */
export const wideLettersLoaded = (page) => page.evaluate(() => window.wideLetters);
