/**
 * Where `import "path"` finds its component file (R-IMP-002, R-WEB-001.C6, C10): the registered
 * components, the importing file's directory and the import map. Python's `mockitdown.imports`.
 *
 * An import map maps keys to targets (R-IMP-002.C7, C8):
 *
 *   { "": "docs/mockups", "shared/": "docs/mockups/shared/", "acme/": ["vendor/acme/", "https://x/acme/"] }
 *
 * A key ending in `/` matches every path starting with it, the rest of the path joined to the target;
 * another non-empty key matches only the identical path, its target naming the file; `""` matches every
 * path. The longest matching key wins, and a shorter one is never tried after it. A candidate is a POSIX
 * path or a URL (`http:`, `https:`, `file:`), tried as written and then with `.mockitdown` (C3); its text
 * comes from the registered components or the render options' `import_resolver`.
 *
 * `import "#name"` is different (R-IMP-008.C3): it names a library block of the page, given to the
 * render as the option `libraries`, and is never looked up in the registered components, the map or the
 * resolver. Its location is the path itself (`#cards`), and the imports inside it resolve as the
 * importing block's do.
 */

import { joinPath, normalizePath, readComponent, registeredComponent } from "./components.js";
import type { ImportResolver } from "./options.js";
import { strRepr } from "./values.js";

/** An import map as the render option `imports` takes it: key → a path, a URL or a list of them. */
export type ImportMap = Readonly<Record<string, string | readonly string[]>>;

/** Why nothing was tried, when nothing was. */
export const NO_IMPORTING_FILE = "no importing file is known";
export const NO_KEY = "no import map key matches";

/** The first character of an import naming a library block of the page (R-IMP-008.C3). */
export const PAGE_LIBRARY = "#";

/** Whether `import "path"` names a library block of the page. */
export function isPageLibrary(path: string): boolean {
  return path.startsWith(PAGE_LIBRARY);
}

/** The error of an import that found nothing (R-IMP-002.C4, R-IMP-008.C4); `tried` says what was tried. */
export function missingMessage(path: string, tried: string): string {
  if (isPageLibrary(path)) return `no library block ${strRepr(path)} earlier on this page`;
  return `cannot find import ${strRepr(path)} (${tried})`;
}

/**
 * Where the imports of a loaded file resolve: beside it, or for a library block of the page where the
 * importing file's do (`baseDir`).
 */
export function nestedDirectory(location: string, baseDir: string | null): string | null {
  return isPageLibrary(location) ? baseDir : locationDir(location);
}

/** A URL target or candidate (R-IMP-002.C8); anything else is a POSIX path. */
export function isUrl(text: string): boolean {
  return /^(https?|file):/i.test(text);
}

/**
 * The reason `value` is not an import map (an object whose values are a string or a list of strings),
 * or null when it is one (R-WEB-002.C15).
 */
export function importMapProblem(value: unknown): string | null {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return "the map must be a JSON object";
  for (const [key, target] of Object.entries(value as Record<string, unknown>)) {
    const targets = typeof target === "string" ? [target] : target;
    if (!Array.isArray(targets) || !targets.every((t) => typeof t === "string")) {
      return `${JSON.stringify(key)} must map to a path, a URL or a list of them`;
    }
  }
  return null;
}

/** `rest` under the directory `base` (a POSIX path, or a URL). */
export function joinLocation(base: string, rest: string): string {
  if (isUrl(base)) return new URL(rest, base.endsWith("/") ? base : base + "/").href;
  return joinPath(base, rest);
}

/** The directory of a resolved component file: a POSIX path, or a URL ending in `/`. */
export function locationDir(location: string): string {
  if (isUrl(location)) return new URL(".", location).href;
  const n = normalizePath(location);
  const i = n.lastIndexOf("/");
  if (i < 0) return ".";
  return i === 0 ? "/" : n.slice(0, i);
}

/** The longest key matching `path` and the rest of the path (null for an exact key), or null. */
export function matchKey(imports: ImportMap, path: string): [string, string | null] | null {
  let best: [string, string | null] | null = null;
  for (const key of Object.keys(imports)) {
    let hit: [string, string | null] | null = null;
    if (key === "") hit = [key, path];
    else if (key.endsWith("/")) hit = path.startsWith(key) ? [key, path.slice(key.length)] : null;
    else hit = path === key ? [key, null] : null;
    if (hit && (best === null || key.length > best[0].length)) best = hit;
  }
  return best;
}

/**
 * The candidates for `import "path"` in order (each before its `.mockitdown` form), and why there are
 * none when there are none. With neither an importing file nor an import map, the path itself is the
 * candidate (R-WEB-001.C10).
 */
export function importCandidates(path: string, importingDir: string | null, imports: ImportMap): [string[], string] {
  if (path.startsWith("/")) return [[path], ""];  // C1
  if (path.startsWith("./") || path.startsWith("../")) {  // C2
    return importingDir !== null ? [[joinLocation(importingDir, path)], ""] : [[], NO_IMPORTING_FILE];
  }
  const out = importingDir !== null ? [joinLocation(importingDir, path)] : [];  // C6
  if (importingDir === null && !Object.keys(imports).length) return [[path], ""];  // R-WEB-001.C10
  const hit = matchKey(imports, path);
  if (hit) {
    const [key, rest] = hit;
    const t = imports[key]!;
    for (const target of typeof t === "string" ? [t] : t) out.push(rest === null ? target : joinLocation(target, rest));
  }
  return [out, out.length ? "" : NO_KEY];
}

/** A candidate as the diagnostics name it: Python's `str(Path(p))` for a path, a URL as it is. */
export function candidateName(candidate: string): string {
  return isUrl(candidate) ? candidate : normalizePath(candidate);
}

/** A resolved import: where the file is (its normalised path or URL) and its text. */
export interface FoundImport {
  location: string;
  text: string;
}

/**
 * Find the file for `import "path"`: first among the registered components (a path that is not
 * relative, as written and with `.mockitdown`, R-WEB-001.C6), then each candidate of R-IMP-002 through
 * the registered components and `resolver`. When none exists, the message part saying what was tried
 * (`tried a, a.mockitdown` or `tried nothing: <why>`, R-IMP-002.C4).
 */
export function resolveImport(
  path: string, importingDir: string | null, imports: ImportMap, resolver: ImportResolver | null,
  libraries: Readonly<Record<string, string>> = {},
): FoundImport | { tried: string } {
  if (isPageLibrary(path)) {  // a library block of the page, nothing else (R-IMP-008.C3)
    const name = path.slice(PAGE_LIBRARY.length);
    return Object.hasOwn(libraries, name) ? { location: path, text: libraries[name]! } : { tried: "" };
  }
  if (!path.startsWith("./") && !path.startsWith("../")) {
    for (const cand of [path, path + ".mockitdown"]) {
      const text = registeredComponent(cand);
      if (text !== null) return { location: normalizePath(cand), text };
    }
  }
  const tried: string[] = [];
  const [candidates, why] = importCandidates(path, importingDir, imports);
  for (const c of candidates) {
    for (const cand of [c, c + ".mockitdown"]) {
      const name = candidateName(cand);
      tried.push(name);
      const text = readComponent(name, resolver);
      if (text !== null) return { location: name, text };
    }
  }
  return { tried: tried.length ? `tried ${tried.join(", ")}` : `tried nothing: ${why}` };
}
