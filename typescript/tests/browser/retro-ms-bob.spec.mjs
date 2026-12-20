// The retro pack ms-bob in a browser (R-PACK-057 TC-1): the pack's examples are rendered through the gallery page
// (pages/packs.html) and checked through computed styles and geometry. Expected colours are written by hand from the
// requirement's clauses and the pack page's sources: Bob 1.0's 640 x 480 screen in 256 colours (the README of Bob
// 1.00a), the pale yellow balloon with its black outline and the guide on its ledge at the bottom right, measured in
// Nathan Lineback's screenshots; in dark every colour one step down the colour cube (Bob had no dark mode).
import { expect, test } from "@playwright/test";
import { open, renderPack } from "./gallery-helpers.mjs";

const BALLOON = { light: "rgb(255, 255, 206)", dark: "rgb(206, 206, 156)" };
const WALL = { light: "rgb(206, 99, 49)", dark: "rgb(156, 49, 0)" };
const INK = "rgb(0, 0, 0)";

/** Geometry and computed styles of the ms-bob system examples, read in the page. */
function readBob() {
  const box = (e) => e && (({ left, right, top, bottom, width, height }) => ({ left, right, top, bottom, width, height }))(e.getBoundingClientRect());
  const host = (id) => document.querySelector(`.pattern[data-pattern="${id}"] mockitdown-mockup`)?.shadowRoot;
  const screen = (r, el) => {
    const frame = r?.querySelector(".mkd-frame");
    const root = frame?.querySelector(`.mkd-canvas[data-el="${el}"]`);
    if (!root) return null;
    frame.scrollIntoView({ block: "center" });
    const balloon = root.querySelector(':scope > [data-el="GuideBalloon"], :scope > [data-el="BalloonBar"]');
    const guide = root.querySelector(':scope > [data-el="Guide"]');
    const options = [...root.querySelectorAll('[data-el="BalloonOption"]')];
    return {
      frame: { clientWidth: frame.clientWidth, clientHeight: frame.clientHeight, ...box(frame) },
      root: box(root),
      bg: getComputedStyle(root).backgroundImage,
      balloon: { ...box(balloon), bg: getComputedStyle(balloon).backgroundColor, border: getComputedStyle(balloon).borderTopColor,
        radius: parseFloat(getComputedStyle(balloon).borderTopLeftRadius) },
      guide: { ...box(guide), icon: guide?.querySelector("svg")?.getAttribute("data-icon") },
      exit: box(root.querySelector(':scope > [data-el="ExitSign"]')),
      options: options.map((o) => ({ ...box(o), bullet: parseFloat(getComputedStyle(o, "::before").width), round: getComputedStyle(o, "::before").borderTopLeftRadius })),
      objects: [...root.querySelectorAll('[data-el="RoomObject"]')].map((o) => {
        const t = o.querySelector(".mkd-label__title");
        return { ...box(o), wall: o.dataset.kind === "wall", name: t?.textContent, shown: t ? getComputedStyle(t).visibility === "visible" : false };
      }),
      knocker: box(root.querySelector('[data-el="DoorKnocker"]')),
    };
  };
  return {
    desktop: screen(host("ms-bob-desktop"), "Room"),
    running: screen(host("ms-bob-running"), "ProgramScreen"),
    door: screen(host("ms-bob-front-door"), "FrontDoor"),
  };
}

const inside = (a, b) => a.left >= b.left - 0.5 && a.right <= b.right + 0.5 && a.top >= b.top - 0.5 && a.bottom <= b.bottom + 0.5;
const overlap = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;

test("TC-1: ms-bob draws Bob's 640 x 480 rooms, the guide on its ledge at the bottom right and its balloon (R-PACK-057 C2-C4, C6)", async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1400, height: 1000 });
  const errors = await open(page, "#pack=ms-bob&tab=examples");
  const summary = await renderPack(page, "ms-bob");
  expect(summary.errors).toEqual([]);
  expect(summary.empty).toEqual([]);
  // the pack's own examples first, in index order
  expect(summary.patterns.slice(0, 3)).toEqual(["ms-bob-desktop", "ms-bob-running", "ms-bob-front-door"]);
  for (const appearance of ["light", "dark"]) {
    await page.selectOption("#appearance", appearance);
    await page.evaluate(() => Promise.all([...document.querySelectorAll("mockitdown-mockup")].map((m) => m.rendered)));
    await page.evaluate(() => window.packGallery.tab("examples"));
    const s = await page.evaluate(readBob);
    for (const [id, x] of Object.entries(s)) {
      const at = `${appearance} ${id}`;
      expect(x, at).not.toBeNull();
      // C2: the whole 640 x 480 screen, the room filling it
      expect([x.frame.clientWidth, x.frame.clientHeight], at).toEqual([640, 480]);
      expect(Math.round(x.root.width), at).toBe(640);
      expect(Math.round(x.root.height), at).toBe(480);
      // C3: the guide, the pack's own teapot, on its ledge at the bottom right; the exit sign in the corner
      expect(x.guide.icon, at).toBe("ms-bob:teapot");
      expect(x.root.right - x.guide.right, at).toBeLessThan(16);
      expect(x.root.bottom - x.guide.bottom, at).toBeLessThan(40);
      expect(x.root.right - x.exit.right, at).toBeLessThan(1);
      expect(x.root.bottom - x.exit.bottom, at).toBeLessThan(1);
      // C3, C4: the pale yellow balloon with its black outline and round corners, inside the screen, its choices round buttons
      expect(x.balloon.bg, at).toBe(BALLOON[appearance]);
      expect(x.balloon.border, at).toBe(INK);
      expect(x.balloon.radius, at).toBeGreaterThanOrEqual(12);
      expect(inside(x.balloon, x.root), at).toBe(true);
      expect(overlap(x.balloon, x.guide), at).toBe(false);
      expect(x.options.length, at).toBeGreaterThanOrEqual(3);
      for (const o of x.options) {
        expect(o.bullet, at).toBeGreaterThanOrEqual(14);
        expect(o.round, at).toBe("50%");
      }
    }
    // C3: the room's wall in Bob's red-brown; every program object named as F1 showed them, none under the balloon
    expect(s.desktop.bg).toContain(WALL[appearance]);
    expect(s.desktop.objects.filter((o) => o.wall).length).toBeGreaterThan(0);
    for (const o of s.desktop.objects) {
      expect(o.shown, o.name).toBe(true);
      expect(overlap(o, s.desktop.balloon), o.name).toBe(false);
      expect(overlap(o, s.desktop.guide), o.name).toBe(false);
    }
    // C6: the letter writer's balloon along the bottom, left of the guide; the knocker on the door, clear of the balloon
    expect(s.running.balloon.bottom).toBeGreaterThan(s.running.guide.top);
    expect(s.running.balloon.right).toBeLessThanOrEqual(s.running.guide.left + 0.5);
    expect(s.door.knocker.width).toBeGreaterThan(40);
    expect(overlap(s.door.knocker, s.door.balloon)).toBe(false);
  }
  expect(errors).toEqual([]);
});
