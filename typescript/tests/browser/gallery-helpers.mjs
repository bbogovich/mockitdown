// IT-15: the pack gallery (R-WEB-004) in a browser. pages/packs.html renders lazily; the tests use
// the page's `window.packGallery` hooks to select a pack and to render every mockup of it at once.
// Shared by the gallery-*.spec.mjs files: the pack index, the references and patterns, and the page helpers.
import { readFileSync } from "node:fs";
import { patternsFor as patternsIn } from "../../pages/patterns.js";
import { elementsOn, entriesOf, examplesOn, platformOf } from "../../pages/platforms.js";

export const INDEX = JSON.parse(readFileSync(new URL("../../../shared/reference/index.json", import.meta.url), "utf8"));
export const PACKS = INDEX.groups.flatMap((g) => g.packs);
export const REFERENCES = Object.fromEntries(PACKS.map((id) => [id,
  JSON.parse(readFileSync(new URL(`../../../shared/reference/${id}.json`, import.meta.url), "utf8"))]));
/** Every entry of the side panel, `{pack}` or `{pack, platform, name}` (R-PACK-047.C7), in its order. */
export const ENTRIES = INDEX.groups.flatMap(entriesOf);
export const entryName = ({ pack, platform }) => (platform ? `${pack} ${platform}` : pack);
export const PATTERNS = JSON.parse(readFileSync(new URL("../../../shared/patterns/index.json", import.meta.url), "utf8")).patterns;
/** The patterns the gallery shows for `pack`: those naming it in `packs` (C14), then the core ones, each group
 * in index order (C33), without those omitting it, each with the file shown for it (C34; pages/patterns.js). */
export const patternsFor = (pack) => patternsIn(PATTERNS, pack);

export async function open(page, hash = "") {
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(`/pages/packs.html${hash}`);
  await page.waitForFunction(() => window.packGallery?.state === "ready");
  return errors;
}

/** What an entry shows: its platform, its elements in page order and its examples (pages/platforms.js). */
export function shownFor({ pack, platform = null }) {
  const reference = REFERENCES[pack];
  const on = platformOf(reference, platform);
  const { only, own, core } = elementsOn(reference, on);
  return { platform: on, elements: [...only, ...own, ...core], patterns: examplesOn(PATTERNS, reference, on) };
}

/** Select `id`, on `platform` (null: its default), through the page and render all its mockups; the page's summary of them. */
export function renderPack(page, id, platform = null) {
  return page.evaluate(async ([pack, on]) => {
    await window.packGallery.select(pack, on);
    return window.packGallery.renderAll();
  }, [id, platform]);
}

/** The browser tests that cover every entry split them into this many parallel chunks. */
export const CHUNKS = 4;
