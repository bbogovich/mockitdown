/**
 * What the canvas and the designer's template picker share to show a design's mockup through a
 * `mockitdown-mockup` at its natural size: the attributes a mockup's options give it, and the width its
 * rendering has by itself. Imports no element.
 */

import { FENCE_OPTIONS } from "../core/index.js";

/** A mockup's options as `mockitdown-mockup` attributes: the fence options among them, as text. */
export function optionAttributes(options: Record<string, unknown>): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of Object.entries(options)) {
    if (!FENCE_OPTIONS.has(key) || value === null || value === undefined) continue;
    out.set(key, typeof value === "string" ? value : String(value));
  }
  return out;
}

/**
 * The natural width of a rendering in a shadow root, in its own CSS pixels: the width of one of its
 * cells' frames, the widest (the device width `--mkd-w`, or a fit frame's own width); null when it shows
 * no frame. With the appearance `both` the rendering has two cells, which the page stylesheet lays out
 * side by side within that width, each shrinking its frame to half of it (R-APP-003.C2), so a frame
 * keeps the footprint of a single rendering and covers no neighbour (#135). A fit frame is
 * `max-content` wide whatever its cell's width, so a frame narrowed to one cell measures the same again.
 */
export function naturalWidth(root: ShadowRoot | null): number | null {
  const stage = root?.querySelector(".mkd-stage");
  if (!stage) return null;
  let widest: number | null = null;
  for (const frame of stage.querySelectorAll<HTMLElement>(":scope > .mkd-cell > .mkd-frame")) {
    const device = Number.parseFloat(frame.style.getPropertyValue("--mkd-w"));
    const w = frame.dataset.fit === "true" || !Number.isFinite(device) ? fitWidth(frame) : device;
    if (widest === null || w > widest) widest = w;
  }
  return widest;
}

/**
 * A fit frame's own width in layout pixels, unconstrained: the frame is `max-content` wide (page.css)
 * whatever its cell leaves it, so narrowing the canvas frame to one cell does not halve it on the next
 * measure; `offsetWidth` ignores the canvas's transform.
 */
function fitWidth(frame: HTMLElement): number {
  return frame.offsetWidth;
}
