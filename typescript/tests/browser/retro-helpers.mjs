// Shared by the retro-<pack>.spec.mjs files, one per retro pack: the colour and geometry helpers more than one
// of them uses. Opening the gallery page and rendering a pack are in gallery-helpers.mjs.

/** The rgb() colours of a background-image, in order. */
export const colours = (image) => image.match(/rgb\([^)]*\)/g) ?? [];

/** The rgb() colours of a computed background-image. */
export const rgbs = (image) => image?.match(/rgb\([^)]*\)/g) ?? [];

export const inside = (inner, outer) => inner.left >= outer.left - 1 && inner.right <= outer.right + 1 && inner.top >= outer.top - 1 && inner.bottom <= outer.bottom + 1;

/** Two boxes overlap (by more than a border's width). */
export const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2;

/**
 * On an opened gallery page (with `allWide` called when `wide`): draws `code` alone in `pack` with the mockup attributes
 * `attrs`, in wide letters when `wide`, and returns every part of an element matching `selector` that lies outside it
 * ("<part> spills out of <element>"), plus every word of a `words` element broken across lines (#235).
 */
export const drawAlone = (page, { pack, code, attrs = {}, wide = false, selector, words = null }) => page.evaluate(async ([p, src, a, wider, sel, wordSel]) => {
  document.getElementById("draw-alone")?.remove();
  const m = document.createElement("mockitdown-mockup");
  m.id = "draw-alone";
  m.setAttribute("pack", p);
  m.setAttribute("caption", "false");
  for (const [k, v] of Object.entries(a)) m.setAttribute(k, v);
  m.code = src;
  document.body.append(m);
  await m.rendered;
  const root = m.shadowRoot;
  if (wider) window.widen(root.querySelector(".mkd-frame"));
  await document.fonts.ready;
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  const name = (e) => `${e.dataset.el ?? e.className.split(" ")[0]} "${(e.textContent ?? "").trim().slice(0, 24)}"`;
  const found = [];
  for (const el of root.querySelectorAll(sel)) {
    const o = el.getBoundingClientRect();
    for (const k of el.querySelectorAll("*")) {
      const b = k.getBoundingClientRect();
      if (!b.width || !b.height || getComputedStyle(k).visibility === "hidden") continue;
      if (b.left < o.left - 1 || b.right > o.right + 1 || b.top < o.top - 1 || b.bottom > o.bottom + 1) found.push(`${name(k)} spills out of ${name(el)}`);
    }
  }
  // a word broken across lines: its letters' boxes lie on more than one line
  for (const el of wordSel ? root.querySelectorAll(wordSel) : []) {
    const text = el.firstChild?.nodeType === 3 ? el.firstChild : [...el.childNodes].find((n) => n.nodeType === 3);
    if (!text) continue;
    let at = 0;
    for (const word of text.data.split(/(\s+)/)) {
      if (word.trim()) {
        const r = document.createRange();
        r.setStart(text, at);
        r.setEnd(text, at + word.length);
        const tops = new Set([...r.getClientRects()].filter((c) => c.width > 0).map((c) => Math.round(c.top)));
        if (tops.size > 1) found.push(`"${word}" broken across lines in ${name(el)}`);
      }
      at += word.length;
    }
  }
  m.remove();
  return found;
}, [pack, code, attrs, wide, selector, words]);
