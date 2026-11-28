/**
 * The layout geometry of `<mockitdown-editor>` (R-TOOL-005.C3, R-TOOL-011.C8, A-WEB-5): boxes relative
 * to the editor's host, the scale of a zoomed ancestor, the outermost elements' box, the axis a
 * container lays its children out along and the insertion bar. Functions of elements and rectangles;
 * no editing rule, and nothing imported from editor.ts.
 */

/** The thickness of the insertion bar, in CSS pixels (R-TOOL-005.C3). */
export const BAR = 3;

/** A rectangle relative to the editor's host. */
export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** The axis a container's children are laid out along. */
export type Axis = "vertical" | "horizontal";

/** A client rectangle in the editor's own CSS pixels: relative to the host's rectangle, divided by the scale. */
export function relativeBox(r: DOMRect | Box, host: DOMRect, scale: number): Box {
  return { left: (r.left - host.left) / scale, top: (r.top - host.top) / scale, width: r.width / scale, height: r.height / scale };
}

/**
 * How many client pixels one of the editor's CSS pixels covers: 1, except inside a scaled or zoomed
 * ancestor such as `mockitdown-canvas` (R-TOOL-011.C8), where the overlay's boxes are divided by it.
 * `probe` is the overlay (absolute, inset 0), a block box even when the host is inline; without it the
 * host's own width is compared.
 */
export function scaleOf(probe: HTMLElement | null, hostWidth: number, host: DOMRect): number {
  const w = probe ? probe.offsetWidth : hostWidth;
  const shown = probe ? probe.getBoundingClientRect().width : host.width;
  const k = w > 0 && shown > 0 ? shown / w : 1;
  return Number.isFinite(k) && k > 0 ? k : 1;
}

/** The client box around the outermost of some elements, skipping those without a size; null when none has one. */
export function outerBox(found: readonly Element[]): Box | null {
  const outer = found.filter((el) => !found.some((o) => o !== el && o.contains(el)));
  let box: Box | null = null;
  for (const el of outer) {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    if (!box) box = { left: r.left, top: r.top, width: r.width, height: r.height };
    else {
      const right = Math.max(box.left + box.width, r.right);
      const bottom = Math.max(box.top + box.height, r.bottom);
      box.left = Math.min(box.left, r.left);
      box.top = Math.min(box.top, r.top);
      box.width = right - box.left;
      box.height = bottom - box.top;
    }
  }
  return box;
}

/**
 * The axis a container lays its children out along: by the first two children's boxes (side by side
 * is horizontal), else by the container's flex direction, else vertical.
 */
export function layoutAxis(container: Element, boxes: readonly Box[]): Axis {
  if (boxes.length >= 2) {
    const [a, b] = [boxes[0]!, boxes[1]!];
    const sideBySide = b.left >= a.left + a.width - 1 || a.left >= b.left + b.width - 1;
    const stacked = b.top >= a.top + a.height - 1 || a.top >= b.top + b.height - 1;
    if (sideBySide && !stacked) return "horizontal";
    return "vertical";
  }
  const style = typeof getComputedStyle === "function" ? getComputedStyle(container) : null;
  if (style && /flex/.test(style.display) && style.flexDirection.startsWith("row")) return "horizontal";
  return "vertical";
}

/**
 * The insertion bar (C3): across the axis, spanning the container, at the middle of the gap between
 * the children before and after the position, at the edge of the one there is, or at the container's start.
 */
export function insertionBar(axis: Axis, c: Box, prev: Box | undefined, next: Box | undefined): Box {
  if (axis === "vertical") {
    const y = prev && next ? (prev.top + prev.height + next.top) / 2
      : next ? next.top - 1 : prev ? prev.top + prev.height + 1 : c.top + 4;
    return { left: c.left + 2, top: Math.round(y - BAR / 2), width: Math.max(c.width - 4, 8), height: BAR };
  }
  const x = prev && next ? (prev.left + prev.width + next.left) / 2
    : next ? next.left - 1 : prev ? prev.left + prev.width + 1 : c.left + 4;
  return { left: Math.round(x - BAR / 2), top: c.top + 2, width: BAR, height: Math.max(c.height - 4, 8) };
}

/** Position an absolutely placed element at a box, in CSS pixels. */
export function placeAt(el: HTMLElement, at: Box): void {
  el.style.left = `${at.left}px`;
  el.style.top = `${at.top}px`;
  el.style.width = `${at.width}px`;
  el.style.height = `${at.height}px`;
}
