/**
 * The side panels of `<mockitdown-designer>` (R-TOOL-003.C2, C3, A-WEB-5): the layout's types, its
 * default and limits, the resizers dragged or moved with the arrow keys through a {@link ResizeHost},
 * and the main grid drawn from the layout. It changes nothing in the session (A-WEB-5.K2). Imports
 * nothing from designer.ts, which re-exports its public names.
 */

/** The sizes and collapsed states of the side panels (C3). */
export interface DesignerLayout {
  left: { size: number; collapsed: boolean };
  right: { size: number; collapsed: boolean };
}

/** What a host may set as `layout`: any part of a {@link DesignerLayout}. */
export interface DesignerLayoutUpdate {
  left?: Partial<DesignerLayout["left"]>;
  right?: Partial<DesignerLayout["right"]>;
}

/** The default layout (C2): a 240 px left column and a 260 px right panel. */
export const DEFAULT_LAYOUT: DesignerLayout = { left: { size: 240, collapsed: false }, right: { size: 260, collapsed: false } };
/** The sizes a side panel may be dragged to, in CSS pixels. */
export const PANEL_MIN = 120;
export const PANEL_MAX = 640;
/** One arrow-key step on a panel edge, in CSS pixels. */
const KEY_STEP = 16;
/** A resizer's width in the grid, in CSS pixels. */
const EDGE = 5;

/** A panel size within {@link PANEL_MIN} and {@link PANEL_MAX}, in whole pixels. */
export const clampPanel = (n: number): number => Math.min(PANEL_MAX, Math.max(PANEL_MIN, Math.round(n)));

/** A copy of a layout, sharing nothing with it. */
export function copyLayout(l: DesignerLayout): DesignerLayout {
  return { left: { ...l.left }, right: { ...l.right } };
}

/** Apply the parts of `value` that are valid to `layout`, a size clamped; anything else is ignored. */
export function updateLayout(layout: DesignerLayout, value: DesignerLayoutUpdate): void {
  for (const side of ["left", "right"] as const) {
    const v = value?.[side];
    if (!v || typeof v !== "object") continue;
    if (typeof v.size === "number" && Number.isFinite(v.size)) layout[side].size = clampPanel(v.size);
    if (typeof v.collapsed === "boolean") layout[side].collapsed = v.collapsed;
  }
}

/** What a resizer reads from, and asks of, its designer. */
export interface ResizeHost {
  /** The designer's live layout. */
  layout(): DesignerLayout;
  /** Set a part of the layout, as the designer's `layout` setter does. */
  update(value: DesignerLayoutUpdate): void;
  /** Draw the layout after a change to the live layout. */
  draw(): void;
}

/** Make a panel edge (its `data-panel` naming the side) resizable by dragging and with the arrow keys. */
export function makeResizable(edge: HTMLElement, host: ResizeHost): void {
  const side = edge.dataset.panel as "left" | "right";
  let start: { x: number; size: number } | null = null;
  edge.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    edge.setPointerCapture?.(e.pointerId);
    start = { x: e.clientX, size: host.layout()[side].size };
    edge.classList.add("mkd-designer__resizer--dragging");
  });
  edge.addEventListener("pointermove", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    host.layout()[side].size = clampPanel(side === "left" ? start.size + dx : start.size - dx);
    host.draw();
  });
  const end = (e: PointerEvent): void => {
    if (!start) return;
    start = null;
    edge.releasePointerCapture?.(e.pointerId);
    edge.classList.remove("mkd-designer__resizer--dragging");
  };
  edge.addEventListener("pointerup", end);
  edge.addEventListener("pointercancel", end);
  edge.addEventListener("keydown", (e) => {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    host.update({ [side]: { size: host.layout()[side].size + (side === "left" ? dir : -dir) * KEY_STEP } });
  });
}

/** The parts {@link drawLayout} writes. */
export interface LayoutParts {
  main: HTMLElement;
  left: HTMLElement;
  right: HTMLElement;
  leftEdge: HTMLElement;
  rightEdge: HTMLElement;
}

/**
 * The main grid's columns from the layout, the side panels and their edges shown unless collapsed or
 * in Preview mode, the edges' values and the toolbar's toggles (in `root`) pressed by the layout.
 */
export function drawLayout(el: LayoutParts, root: ParentNode, layout: DesignerLayout, preview: boolean): void {
  const shown = (side: "left" | "right"): boolean => !preview && !layout[side].collapsed;
  const l = shown("left") ? `${layout.left.size}px ${EDGE}px ` : "";
  const r = shown("right") ? ` ${EDGE}px ${layout.right.size}px` : "";
  el.main.style.gridTemplateColumns = `${l}minmax(0,1fr)${r}`;
  el.left.hidden = !shown("left");
  el.leftEdge.hidden = !shown("left");
  el.right.hidden = !shown("right");
  el.rightEdge.hidden = !shown("right");
  for (const side of ["left", "right"] as const) {
    const edge = side === "left" ? el.leftEdge : el.rightEdge;
    edge.setAttribute("aria-valuenow", String(layout[side].size));
    edge.setAttribute("aria-valuemin", String(PANEL_MIN));
    edge.setAttribute("aria-valuemax", String(PANEL_MAX));
    const toggle = root.querySelector(`.mkd-designer__toggle[data-panel="${side}"]`);
    toggle?.setAttribute("aria-pressed", String(!layout[side].collapsed));
  }
}
