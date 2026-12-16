/**
 * The browser side of the reference data the package publishes in `dist/shared/reference/` (R-WEB-001.C17,
 * R-PACK-013): the elements of each pack, which the gallery lists (R-TOOL-004.C2), and the index of the
 * packs in their groups, which the inspector offers (R-PACK-047.C9). Each file is fetched once per URL,
 * beside the shared assets `loadAssetsFromUrl` loads.
 */

import type { PackEntry, PackIndex } from "../design/platforms.js";
import { defaultAssetsUrl } from "./assets.js";

/** One element of a pack's reference data (`shared/reference/<pack>.json`, R-PACK-013). */
export interface ReferenceElement {
  name: string;
  role: string;
  doc: string;
  /** Whether the pack defines it itself (else it is inherited). */
  own: boolean;
  /** Its sample code, or null when the data has none. */
  sample: string | null;
  /** The platforms it is available on; without it, every one (R-PACK-047.C2). */
  platforms?: readonly string[];
  /** Platform id → its sample there (R-PACK-048). */
  platform_samples?: Readonly<Record<string, { sample: string }>>;
}

/** A pack's reference data: what the gallery reads of it. */
export interface ReferenceData {
  id: string;
  elements: ReferenceElement[];
  /** The platforms the pack is presented on, the default first; without it, none. */
  platforms?: readonly { id: string }[];
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** The samples an element has of its own on some platforms. */
function samplesOf(raw: Record<string, unknown>): Record<string, { sample: string }> {
  const out: Record<string, { sample: string }> = {};
  for (const [platform, own] of Object.entries(raw)) {
    if (isObject(own) && typeof own.sample === "string" && own.sample) out[platform] = { sample: own.sample };
  }
  return out;
}

const references = new Map<string, Promise<ReferenceData>>();

/** The URL of the reference data file `name` under the shared-assets base. */
function dataUrl(name: string, base: string | URL): string {
  let href = new URL(String(base), (globalThis as { location?: { href: string } }).location?.href).href;
  if (!href.endsWith("/")) href += "/";
  return new URL(`reference/${encodeURIComponent(name)}.json`, href).href;
}

/** The URL of a pack's reference data: `reference/<pack>.json` under the shared-assets base (C2). */
export function referenceUrl(pack: string, base: string | URL = defaultAssetsUrl()): string {
  return dataUrl(pack, base);
}

/** Fetch a pack's reference data once per URL; a failed fetch is forgotten so it can be retried. */
export function loadReference(pack: string, base?: string | URL): Promise<ReferenceData> {
  const url = referenceUrl(pack, base);
  let p = references.get(url);
  if (!p) {
    p = (async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`mockitdown: cannot load ${url} (HTTP ${res.status})`);
      const raw = (await res.json()) as { id?: unknown; elements?: unknown; platforms?: unknown };
      const elements: ReferenceElement[] = [];
      for (const e of Array.isArray(raw.elements) ? raw.elements : []) {
        const r = e as Record<string, unknown>;
        if (typeof r.name !== "string") continue;
        elements.push({
          name: r.name,
          role: typeof r.role === "string" ? r.role : "unknown",
          doc: typeof r.doc === "string" ? r.doc : "",
          own: r.own === true,
          sample: typeof r.sample === "string" && r.sample ? r.sample : null,
          ...(Array.isArray(r.platforms) ? { platforms: r.platforms.map(String) } : {}),
          ...(isObject(r.platform_samples) ? { platform_samples: samplesOf(r.platform_samples) } : {}),
        });
      }
      const platforms = (Array.isArray(raw.platforms) ? raw.platforms : []).filter((p): p is { id: string } => isObject(p) && typeof p.id === "string");
      return { id: typeof raw.id === "string" ? raw.id : pack, elements, ...(platforms.length ? { platforms } : {}) };
    })();
    references.set(url, p);
    p.catch(() => references.delete(url));
  }
  return p;
}

const indexes = new Map<string, Promise<PackIndex>>();

/** Fetch the index of the packs and their groups once per URL; a failed fetch is forgotten so it can be retried. */
export function loadPackIndex(base: string | URL = defaultAssetsUrl()): Promise<PackIndex> {
  const url = dataUrl("index", base);
  let p = indexes.get(url);
  if (!p) {
    p = (async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`mockitdown: cannot load ${url} (HTTP ${res.status})`);
      const raw = (await res.json()) as { groups?: unknown; hidden?: unknown };
      const groups = (Array.isArray(raw.groups) ? raw.groups : []).filter(isObject).map((g) => ({
        title: String(g.title ?? ""),
        packs: Array.isArray(g.packs) ? g.packs.map(String) : [],
        ...(Array.isArray(g.entries) ? { entries: g.entries.filter((e): e is PackEntry & Record<string, unknown> => isObject(e) && typeof e.pack === "string") } : {}),
      }));
      return { groups, hidden: Array.isArray(raw.hidden) ? raw.hidden.map(String) : [] };
    })();
    indexes.set(url, p);
    p.catch(() => indexes.delete(url));
  }
  return p;
}
