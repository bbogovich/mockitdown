// Geometry checks run inside the page (passed to page.evaluate, so each function is self-contained).
// They read the mockups' shadow roots and return human-readable problems; the tests expect none.

/**
 * R-WEB-004.C13/C15, R-DEV-008.C1–C5 and C11, R-REND-013.C1–C3 over the `mockitdown-mockup` elements matching
 * `selector`. `presentations` also checks presentation surfaces, sheets and tooltips (element samples
 * alone); `fit` checks that fit frames are not squeezed and that wide mockups scroll.
 */
export function inspectMockups({ selector, presentations = true, fit = true }) {
  const TOL = 1.5;
  const problems = [];
  const box = (el) => el.getBoundingClientRect();
  const laidOut = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || cs.position === "absolute" || cs.position === "fixed") return false;
    const r = box(el);
    return r.width > 0 && r.height > 0;
  };
  const overlap = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > TOL
    && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > TOL;
  const inside = (a, b) => a.left >= b.left - TOL && a.right <= b.right + TOL && a.top >= b.top - TOL && a.bottom <= b.bottom + TOL;
  const size = (r) => `${Math.round(r.width)}×${Math.round(r.height)}`;
  const name = (el) => el.dataset.el || [...el.classList].find((c) => c.startsWith("mkd-")) || el.tagName.toLowerCase();
  // Rows (R-REND-013.C1–C3): stacks, toolbars and control groups, form rows, and labelled controls.
  const ROWS = ".mkd-hstack, .mkd-toolbar, .mkd-labeled, .mkd-toggle, .mkd-checkbox, .mkd-radio, .mkd-label";
  const SKIP = ".mkd-deco__layer, .mkd-anchored, .mkd-spacer";

  for (const m of document.querySelectorAll(selector)) {
    if (m.closest("[hidden]")) continue;
    const label = m.dataset.label || m.getAttribute("pack");
    const root = m.shadowRoot;
    const frame = root?.querySelector(".mkd-frame");
    if (!frame) { problems.push(`${label}: no frame`); continue; }
    const fr = box(frame);

    if (fit && frame.dataset.fit === "true") {
      // R-WEB-004.C15 / R-DEV-008.C1: the frame is as wide as its content.
      if (frame.scrollWidth > frame.clientWidth + 1) {
        problems.push(`${label}: fit frame ${frame.clientWidth} px narrower than its content (${frame.scrollWidth} px)`);
      }
      // R-WEB-004.C13: a mockup wider than its card scrolls within the card.
      const cell = frame.closest(".mkd-cell");
      const stage = m.closest(".stage");
      if (stage && fr.width > stage.clientWidth + 1) {
        const scrolls = (cell && cell.scrollWidth > cell.clientWidth) || stage.scrollWidth > stage.clientWidth;
        if (!scrolls) problems.push(`${label}: wider than its card (${Math.round(fr.width)} px) but nothing scrolls`);
      }
    }

    // R-WEB-004.C15: captioned variant cells (the children of the variants row) never intersect, and
    // R-REND-013.C1–C3: the children of every row never intersect.
    for (const row of root.querySelectorAll(ROWS)) {
      if (!laidOut(row)) continue;
      const kids = [...row.children].filter((k) => !k.matches(SKIP) && laidOut(k));
      // A child with a negative leading margin overlaps its predecessor by design (joined segments of a
      // group sharing a border, stacked avatars); that is not a layout overlap.
      const joined = (k) => parseFloat(getComputedStyle(k).marginLeft) < 0 || parseFloat(getComputedStyle(k).marginInlineStart) < 0;
      for (let i = 0; i < kids.length; i++) {
        for (let j = i + 1; j < kids.length; j++) {
          if (!(j === i + 1 && joined(kids[j])) && overlap(box(kids[i]), box(kids[j]))) {
            problems.push(`${label}: in ${name(row)}, ${name(kids[i])} (${size(box(kids[i]))}) and ${name(kids[j])} (${size(box(kids[j]))}) intersect`);
          }
        }
        // R-REND-013.C2: text wraps or truncates in its own box instead of painting over a sibling.
        const k = kids[i];
        if (k.matches(".mkd-text") && getComputedStyle(k).overflowX === "visible" && k.scrollWidth > k.clientWidth + 1) {
          problems.push(`${label}: text "${k.textContent.slice(0, 30)}" in ${name(row)} overflows its box`);
        }
      }
    }

    // R-DEV-008.C11 (#235): a dialog or alert holds its parts — its title, message, fields and every action
    // button lie inside its panel, whatever the frame's width (an alert's buttons spilling out of a narrow
    // panel are not seen whole even when the panel itself is).
    for (const dialog of root.querySelectorAll(".mkd-dialog")) {
      if (!laidOut(dialog) && getComputedStyle(dialog).position !== "absolute") continue;
      const d = box(dialog);
      if (d.width === 0 || d.height === 0) continue;
      const parts = [...dialog.children, ...dialog.querySelectorAll(".mkd-dialog__actions > *")]
        .filter((k) => !k.matches(SKIP) && laidOut(k));
      for (const k of parts) {
        if (!inside(box(k), d)) problems.push(`${label}: ${name(k)} (${size(box(k))}) spills out of its ${name(dialog)} ${size(d)}`);
      }
    }

    if (!presentations) continue;
    // R-DEV-008.C2–C4, R-WEB-004.C15: presentation surfaces drawn whole.
    for (const layer of root.querySelectorAll(".mkd-layer")) {
      const kind = layer.dataset.kind;
      if (kind === "fab") continue;
      if (kind === "toast") {
        const toast = layer.querySelector(".mkd-toast");
        const msg = toast?.querySelector(".mkd-toast__message");
        if (!toast || !msg) { problems.push(`${label}: toast layer without a toast`); continue; }
        const t = box(toast);
        const range = document.createRange();
        range.selectNodeContents(msg);
        const text = range.getBoundingClientRect();
        if (t.height < 16 || !inside(text, t) || !inside(t, fr)) {
          problems.push(`${label}: toast ${size(t)} does not hold its text ${size(text)} inside the frame`);
        }
        continue;
      }
      const surface = layer.querySelector(":scope > .mkd-dialog, :scope > .mkd-presented");
      if (!surface) { problems.push(`${label}: ${kind} layer without a surface`); continue; }
      const s = box(surface);
      if (s.width < 200 - TOL || s.height < 80 - TOL) problems.push(`${label}: ${kind} surface is ${size(s)}, under 200×80`);
      if (!inside(s, fr)) problems.push(`${label}: ${kind} surface ${size(s)} is clipped by the frame ${size(fr)}`);
      const scrim = layer.querySelector(":scope > .mkd-scrim");
      if (scrim && getComputedStyle(scrim).display !== "none" && frame.dataset.fit === "true") {
        const screen = box(frame.querySelector(".mkd-screen"));
        if (!inside(screen, box(scrim))) problems.push(`${label}: the ${kind} scrim does not cover the frame`);
      }
      if (kind === "sheet" && frame.dataset.fit === "true") {
        const top = box(frame.querySelector(".mkd-screen")).top;
        const grabber = surface.querySelector(".mkd-presented__grabber");
        const before = getComputedStyle(surface, "::before");
        const hasGrabber = (grabber && laidOut(grabber)) || (before.content !== "none" && before.display !== "none" && parseFloat(before.width) > 0);
        // macOS's sheet is a card in front of its window: backdrop on every side, as tall as its content, no grabber.
        const mac = frame.closest(".mkd-pack-swiftui, .mkd-pack-catalyst") && ["desktop", "wide"].includes(frame.dataset.device);
        if (mac) {
          const sc = box(frame.querySelector(".mkd-screen"));
          const gaps = [s.top - sc.top, sc.bottom - s.bottom, s.left - sc.left, sc.right - s.right];
          if (Math.min(...gaps) < 16 - TOL) problems.push(`${label}: Mac sheet with ${gaps.map(Math.round)} px of backdrop around it`);
          if (hasGrabber) problems.push(`${label}: Mac sheet with a grabber`);
          continue;
        }
        // A watch's sheet fills the display: nothing of the view behind it shows; a round close
        // button stands where others have a grabber.
        if (frame.closest(".mkd-pack-swiftui, .mkd-pack-catalyst") && frame.dataset.device === "watch") {
          const sc = box(frame.querySelector(".mkd-screen"));
          if (!inside(sc, s)) problems.push(`${label}: watch sheet ${size(s)} does not fill the display ${size(sc)}`);
          const close = grabber && laidOut(grabber) ? box(grabber).width : parseFloat(before.width);
          if (hasGrabber && Math.abs(close - 35) > TOL) problems.push(`${label}: watch sheet with a grabber ${Math.round(close)} px wide`);
          continue;
        }
        if (s.height < 240 - TOL) problems.push(`${label}: sheet is ${Math.round(s.height)} px tall, under 240`);
        if (s.top - top < 48 - TOL) problems.push(`${label}: only ${Math.round(s.top - top)} px of backdrop above the sheet`);
        if (!hasGrabber) problems.push(`${label}: sheet without a grabber`);
      }
    }
    // R-DEV-008.C5: a tooltip shows its anchor and its bubble, neither clipped, the arrow towards the anchor.
    for (const tip of root.querySelectorAll(".mkd-tooltip")) {
      const bubble = tip.querySelector(":scope > .mkd-tooltip__bubble");
      const anchor = tip.querySelector(":scope > .mkd-tooltip__anchor");
      if (!bubble || !laidOut(tip)) continue;
      const b = box(bubble);
      const a = anchor && box(anchor);
      if (!a || a.width === 0 || a.height === 0) { problems.push(`${label}: tooltip without an anchor`); continue; }
      if (!inside(b, fr) || !inside(a, fr)) problems.push(`${label}: tooltip bubble ${size(b)} or anchor clipped by the frame`);
      if (overlap(a, b)) problems.push(`${label}: tooltip bubble covers its anchor`);
      const arrow = bubble.querySelector(":scope > .mkd-tooltip__arrow");
      if (arrow && getComputedStyle(arrow).display !== "none") {
        const c = (r) => [(r.left + r.right) / 2, (r.top + r.bottom) / 2];
        const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
        if (d(c(box(arrow)), c(a)) >= d(c(b), c(a))) problems.push(`${label}: the tooltip arrow does not point at the anchor`);
      }
    }
  }
  return problems;
}

/**
 * Mount one `mockitdown-mockup` per entry of `mockups` ({code, label, attrs}) in a container `width`
 * CSS pixels wide, wait until all are rendered, and return how many there are.
 */
export async function mountMockups({ id, width, mockups }) {
  document.getElementById(id)?.remove();
  const host = document.createElement("div");
  host.id = id;
  host.style.cssText = `width:${width}px;position:absolute;left:0;top:0;background:#fff`;
  for (const { code, label, attrs } of mockups) {
    const el = document.createElement("mockitdown-mockup");
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    el.dataset.label = label;
    el.code = code;
    host.append(el);
  }
  document.body.append(host);
  await Promise.all([...host.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered));
  return host.children.length;
}

/**
 * R-REND-014 (TC-1) over the `mockitdown-mockup` elements matching `selector`: each holds one shape whose
 * expected frame is in the mockup's `data-frame` ("w×h"). A circle keeps the frame and draws a square
 * min(w, h) disc centred in it; an ellipse has 50% radii; a capsule's radius is half its shorter side.
 */
export function inspectShapes({ selector }) {
  const TOL = 1.5;
  const problems = [];
  for (const m of document.querySelectorAll(selector)) {
    const label = m.dataset.label;
    const shape = m.shadowRoot?.querySelector(".mkd-shape");
    if (!shape) { problems.push(`${label}: no shape`); continue; }
    const [w, h] = m.dataset.frame.split("×").map(Number);
    const r = shape.getBoundingClientRect();
    const scale = r.width / w; // the frame unit (--u) may differ from 1 px
    if (Math.abs(r.height - h * scale) > TOL) problems.push(`${label}: box ${Math.round(r.width)}×${Math.round(r.height)} is not ${w}×${h}`);
    const cs = getComputedStyle(shape);
    const kind = shape.dataset.shape;
    if (kind === "circle") {
      const before = getComputedStyle(shape, "::before");
      const bw = parseFloat(before.width);
      const bh = parseFloat(before.height);
      const d = Math.min(r.width, r.height);
      if (Math.abs(bw - d) > TOL || Math.abs(bh - d) > TOL) problems.push(`${label}: circle ${bw}×${bh}, expected ${d}×${d}`);
      if (before.borderTopLeftRadius !== "50%") problems.push(`${label}: circle radius ${before.borderTopLeftRadius}`);
      if (cs.justifyItems !== "center" || cs.alignItems !== "center") problems.push(`${label}: circle not centred in its frame`);
      if (cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.backgroundImage !== "none") problems.push(`${label}: the frame of the circle is painted`);
    } else if (kind === "ellipse") {
      if (cs.borderTopLeftRadius !== "50%" || cs.borderBottomRightRadius !== "50%") problems.push(`${label}: ellipse radius ${cs.borderTopLeftRadius}`);
    } else if (kind === "capsule") {
      // a radius at least half the shorter side is drawn as exactly half of it (CSS clamps overlapping radii)
      const radius = parseFloat(cs.borderTopLeftRadius);
      if (!(radius >= Math.min(r.width, r.height) / 2 - TOL)) problems.push(`${label}: capsule radius ${cs.borderTopLeftRadius}`);
    } else if (kind === "rounded") {
      if (Math.abs(parseFloat(cs.borderTopLeftRadius) - 12 * scale) > TOL) problems.push(`${label}: corner radius ${cs.borderTopLeftRadius}`);
    }
  }
  return problems;
}

/**
 * R-REND-014 (TC-2) over the `mockitdown-mockup` elements matching `selector`: each holds one stack of
 * `data-stack` points ("w×h") with one shape in it, whose expected box in the stack is in `data-box`
 * ("x,y,w,h", in points; `*` for a value not checked).
 */
export function inspectPlacedShapes({ selector }) {
  const problems = [];
  for (const m of document.querySelectorAll(selector)) {
    const stack = m.shadowRoot?.querySelector(".mkd-zstack, .mkd-hstack, .mkd-vstack")?.getBoundingClientRect();
    const shape = m.shadowRoot?.querySelector(".mkd-shape")?.getBoundingClientRect();
    if (!stack || !shape) { problems.push(`${m.dataset.label}: no shape in a stack`); continue; }
    const unit = stack.width / Number(m.dataset.stack.split("×")[0]); // the frame unit (--u) may differ from 1 px
    const got = [shape.left - stack.left, shape.top - stack.top, shape.width, shape.height].map((v) => v / unit);
    const want = m.dataset.box.split(",");
    if (want.some((v, i) => v !== "*" && Math.abs(got[i] - Number(v)) > 0.6)) {
      problems.push(`${m.dataset.label}: the shape is at ${got.map((v) => Math.round(v * 10) / 10)}, expected ${want}`);
    }
  }
  return problems;
}

/**
 * R-REND-014 (TC-3) over pairs of `mockitdown-mockup` elements matching `selector`, in order: the first of a pair
 * holds a stack with its children, the second the same stack with some of them in a `Group`. Through the groups,
 * every child MUST have the same box in its stack as in the first, and the stacks the same size.
 */
export function inspectGroupedStacks({ selector }) {
  const problems = [];
  const all = [...document.querySelectorAll(selector)];
  const boxes = (m) => {
    const stack = m.shadowRoot?.querySelector(".mkd-zstack, .mkd-hstack, .mkd-vstack");
    if (!stack) return null;
    const s = stack.getBoundingClientRect();
    const flat = (el) => [...el.children].flatMap((c) => (c.classList.contains("mkd-group") ? flat(c) : [c]));
    return [[0, 0, s.width, s.height], ...flat(stack).map((c) => {
      const r = c.getBoundingClientRect();
      return [r.left - s.left, r.top - s.top, r.width, r.height];
    })];
  };
  const fmt = (b) => b.map((v) => Math.round(v * 10) / 10).join(",");
  for (let i = 0; i + 1 < all.length; i += 2) {
    const [want, got] = [boxes(all[i]), boxes(all[i + 1])];
    const label = all[i + 1].dataset.label;
    if (!want || !got) { problems.push(`${label}: no stack`); continue; }
    if (want.length !== got.length) { problems.push(`${label}: ${got.length - 1} children, expected ${want.length - 1}`); continue; }
    want.forEach((w, k) => {
      if (w.some((v, j) => Math.abs(v - got[k][j]) > 0.6)) {
        problems.push(`${label}: ${k ? `child ${k}` : "the stack"} at ${fmt(got[k])}, expected ${fmt(w)}`);
      }
    });
  }
  return problems;
}
