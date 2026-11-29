/**
 * The import map of the custom elements (R-WEB-002.C3, C14, C15): the document's map, held by the
 * first `<script type="mockitdown-imports">`, with an element's `imports` attribute on top of it; its
 * relative targets resolve against the element's import base, which is also the target of the empty
 * key when the map has none.
 *
 *   <script type="mockitdown-imports">{"acme/": "libs/acme/", "": "mockups/"}</script>
 *   <mockitdown-mockup import-base="/docs/" imports='{"acme/": "other/"}'>…</mockitdown-mockup>
 */

import { importMapProblem, type ImportMap } from "../core/index.js";

/** The `type` of the script that holds the document's import map. */
export const IMPORTS_SCRIPT_TYPE = "mockitdown-imports";

/** A map parsed from JSON text, or the reason it is not one (`invalid import map: <reason>`, C15). */
export function parseImportMap(text: string): { map: ImportMap; problem: string | null } {
  let value: unknown;
  try {
    value = JSON.parse(text);
  } catch (e) {
    return { map: {}, problem: `invalid import map: ${e instanceof Error ? e.message : String(e)}` };
  }
  const problem = importMapProblem(value);
  return problem ? { map: {}, problem: `invalid import map: ${problem}` } : { map: value as ImportMap, problem: null };
}

/** The document's import map (C14): the first `<script type="mockitdown-imports">`, or none. */
export function documentImportMap(doc: Document = document): { map: ImportMap; problem: string | null } {
  const script = doc.querySelector(`script[type="${IMPORTS_SCRIPT_TYPE}"]`);
  return script ? parseImportMap(script.textContent ?? "") : { map: {}, problem: null };
}

/**
 * The map an element renders with: the document's, its `imports` attribute's keys replacing the
 * document's, every relative target resolved against `importBase`, and `""` → `importBase` when no key
 * is empty. The problems are the invalid maps, which are left out.
 */
export function elementImportMap(el: Element | null, importBase: string): { map: ImportMap; problems: string[] } {
  const problems: string[] = [];
  const doc = documentImportMap(el?.ownerDocument ?? document);
  if (doc.problem) problems.push(doc.problem);
  let own: ImportMap = {};
  const attr = el?.getAttribute("imports") ?? null;
  if (attr !== null) {
    const parsed = parseImportMap(attr);
    if (parsed.problem) problems.push(parsed.problem);
    own = parsed.map;
  }
  const map: Record<string, string | string[]> = {};
  for (const [key, target] of Object.entries({ ...doc.map, ...own })) {
    map[key] = typeof target === "string" ? new URL(target, importBase).href : target.map((t) => new URL(t, importBase).href);
  }
  if (!("" in map)) map[""] = importBase;
  return { map, problems };
}
