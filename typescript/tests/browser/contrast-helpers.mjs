// The contrast of the text a pack draws, measured in the page (for the packs whose colours are their own, ADR-26.D5).

/** Runs in the page: every text of every rendered mockup whose contrast with the ground behind it is below WCAG 2.2 AA
 * (4.5:1, large text 3:1). The ground is the backgrounds of the text's ancestors laid over each other, over white or,
 * in a window of glass, the colour it shows (--mkd-vision-ground). Left out, with the standard: disabled parts, text
 * nobody sees, and text over a picture, a gradient or a hatching. `options` may lower the bar
 * (`normal`, `large`: the ratios asked of normal and large text) and leave out the text inside `skip` (a selector). */
export function lowContrastText({ normal = 4.5, large: largeMin = 3, skip = "" } = {}) {
  const canvas = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const seen = new Map();
  const rgba = (css) => {
    if (!seen.has(css)) {
      canvas.clearRect(0, 0, 1, 1);
      canvas.fillStyle = css;
      canvas.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data;
      seen.set(css, [r, g, b, a / 255]);
    }
    return seen.get(css);
  };
  const over = ([r, g, b, a], ground) => [r, g, b].map((v, i) => v * a + ground[i] * (1 - a));
  const luminance = (c) => {
    const [r, g, b] = c.map((v) => v / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const found = {};
  let measured = 0;
  for (const mockup of document.querySelectorAll("mockitdown-mockup")) {
    if (!mockup.shadowRoot || !mockup.checkVisibility()) continue;
    const walker = document.createTreeWalker(mockup.shadowRoot, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.data.trim();
      const el = node.parentElement;
      if (!text || !el || el.closest("style, :disabled, [data-state='disabled'], [aria-disabled='true']")) continue;
      if (skip && el.closest(skip)) continue;
      if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      const frame = el.closest(".mkd-frame");
      if (!frame) continue;
      const chain = [];
      for (let e = el; e && frame.contains(e); e = e.parentElement) chain.push(getComputedStyle(e));
      if (chain.some((s) => s.clipPath.startsWith("inset"))) continue; // for screen readers only
      const layers = [];
      let picture = false, opacity = 1;
      for (const s of chain) {
        opacity *= parseFloat(s.opacity);
        if (layers.at(-1)?.[3] === 1) continue;
        picture ||= s.backgroundImage !== "none";
        layers.push(rgba(s.backgroundColor));
      }
      if (picture || opacity < 1) continue;
      // a name inside a chart's area, or a heatmap's value, lies on the shape drawn before it; every other text in a
      // drawing on the page
      // (as see-through as it is drawn; a hatching is a picture)
      let shape = el.matches(".mkd-chart__label--on, .mkd-chart__label--cell") ? el.previousElementSibling : null;
      while (shape && !shape.matches("rect, .mkd-chart__slice")) shape = shape.previousElementSibling;
      if (shape) {
        const s = getComputedStyle(shape);
        if (s.fill.startsWith("url(")) continue;
        const [r, g, b, a] = rgba(s.fill);
        layers.unshift([r, g, b, a * parseFloat(s.fillOpacity) * parseFloat(s.opacity)]);
      }
      // under a window of glass, the colour the glass shows over the room (--mkd-vision-ground); white otherwise
      const behind = getComputedStyle(frame).getPropertyValue("--mkd-vision-ground").trim();
      const ground = layers.reduceRight((under, layer) => over(layer, under), behind ? rgba(behind).slice(0, 3) : [255, 255, 255]);
      const ink = over(rgba(el.closest("svg") ? chain[0].fill : chain[0].color), ground);
      const [high, low] = [luminance(ink), luminance(ground)].sort((a, b) => b - a);
      const ratio = (high + 0.05) / (low + 0.05);
      const size = parseFloat(chain[0].fontSize);
      const large = size >= 24 || (size >= 18.66 && Number(chain[0].fontWeight) >= 700);
      measured += 1;
      if (ratio < (large ? largeMin : normal)) {
        const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
        found[`${el.getAttribute("class")} ${hex(ink)} on ${hex(ground)}: ${ratio.toFixed(2)}`] ??= text.slice(0, 40);
      }
    }
  }
  return { measured, found };
}
