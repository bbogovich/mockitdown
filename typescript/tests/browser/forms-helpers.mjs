// Shared by forms-watch, forms-vision and forms-tv (R-DEV-011): the figure sources' helpers. Each test renders with the
// package's Node entry onto a blank page holding only the stylesheet (no script) and measures in Chromium.
import { expect } from "@playwright/test";
import { loadSharedAssets, render, stylesheet } from "../../dist/node.js";

loadSharedAssets();

/** A blank page holding the figures in a column `width` px wide; the requests it makes are collected. */
export async function show(page, figures, { width = 700 } = {}) {
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const css = stylesheet(["base", "swiftui"]);
  await page.setContent(`<!doctype html><html><head><style>${css}</style><style>body{margin:0}.col{width:${width}px}</style>`
    + `</head><body>${figures.map((f) => `<div class="col">${f}</div>`).join("")}</body></html>`);
  expect(await page.locator("script").count()).toBe(0);
  return requests;
}

export function fig(source, options) {
  const r = render(source, { pack: "swiftui", device: "watch", ...options });
  expect(r.diagnostics.map(String)).toEqual([]);
  return r.html;
}
