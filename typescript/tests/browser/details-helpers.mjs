// The helpers of the swiftui-details specs (issues #213 and #216): draw a mockup in the gallery's page and read the boxes,
// in points, and the styles the tests ask about, once in the pack's letters and once in a Linux reader's wider ones.
import { expect, test } from "@playwright/test";
import { open } from "./gallery-helpers.mjs";
import { wideLetters, wideLettersLoaded } from "./wide-fonts.mjs";

/** Draws code in the page and reads every named element: its box in points, and what the tests ask of its style. */
export function measure(page, code, attrs, parts) {
  return page.evaluate(async ([code, attrs, parts]) => {
    const m = document.createElement("mockitdown-mockup");
    for (const [k, v] of Object.entries(attrs)) m.setAttribute(k, v);
    m.code = code;
    m.style.cssText = "display:block;width:1500px";
    document.body.replaceChildren(m);
    await m.rendered;
    const frame = m.shadowRoot.querySelector(".mkd-frame"), out = { diagnostics: m.diagnostics.map(String) };
    const screen = frame.querySelector(".mkd-screen"), scale = screen.getBoundingClientRect().width / screen.offsetWidth || 1;
    for (const [name, selector] of Object.entries(parts)) {
      out[name] = [...frame.querySelectorAll(selector)].map((e) => {
        const b = e.getBoundingClientRect(), s = getComputedStyle(e), after = getComputedStyle(e, "::after"), before = getComputedStyle(e, "::before");
        return { left: b.left / scale, right: b.right / scale, top: b.top / scale, bottom: b.bottom / scale, width: b.width / scale, height: b.height / scale,
          shown: b.width > 0 && s.display !== "none", image: s.backgroundImage, background: s.backgroundColor, align: s.textAlign, radius: s.borderTopLeftRadius,
          mask: s.maskImage, animation: s.animationName, after: `${after.backgroundImage} ${after.backgroundColor}`, before: before.content, beforeImage: before.backgroundImage,
          color: s.color, shadow: s.boxShadow, r: s.r, afterLeft: after.left, afterRight: after.right, order: s.order,
          cut: e.scrollWidth > e.clientWidth + 1 };
      });
    }
    return out;
  }, [code, attrs, parts]);
}

/** One test in normal letters and one in wide ones, titled with the test case it builds. */
export function both(title, body, label = "TC-1") {
  for (const wide of [false, true]) test(`${label}: ${title}${wide ? ", in a Linux reader's wider letters" : ""}`, async ({ page }) => {
    await page.setViewportSize({ width: 1700, height: 1200 });
    if (wide) await wideLetters(page, "-apple-system");
    const errors = await open(page, "#pack=swiftui");
    if (wide) test.skip(!await wideLettersLoaded(page), "neither DejaVu Sans nor Verdana is installed");
    await body(async (code, attrs, parts) => {
      const r = await measure(page, code, attrs, parts);
      expect(r.diagnostics, code).toEqual([]);
      for (const name of Object.keys(parts)) expect(r[name].length, `${name} in ${JSON.stringify(attrs)}: ${code}`).toBeGreaterThan(0);
      return r;
    });
    expect(errors).toEqual([]);
  });
}
