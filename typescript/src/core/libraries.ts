/**
 * Libraries of components (R-IMP-007, R-IMP-004): which library an import belongs to, and which struct a
 * name or a qualified name `L.Name` resolves to. Python's `mockitdown.libraries`.
 *
 * Every file import belongs to a library: its `as` alias, the name of `import "#name"`, the importing
 * file's library for a `./` or `../` path (a block's: its source file's base name), else the first
 * segment of the path without a leading `@`. Structs of one library replace one another in load order;
 * structs of different libraries never do. An unqualified name resolves to a struct of the block, then,
 * inside a library's struct, that library's own, then the one library declaring it; when several do, it
 * is ambiguous. The evaluator keeps one {@link Libraries} per mockup.
 */
import type * as A from "./syntax/ast.js";
import { strRepr } from "./values.js";

const EXTENSION = ".mockitdown";

/** A name of the lexer's identifier form (a letter or `_`, then letters, digits or `_`). */
export function isIdentifier(name: string): boolean {
  return /^[\p{L}_][\p{L}\p{N}_]*$/u.test(name);
}

/** A file's base name without its extension (`docs/guide/page.md` → `page`). */
function stem(source: string): string {
  const name = source.slice(source.lastIndexOf("/") + 1);
  const dot = name.lastIndexOf(".");
  return dot > 0 ? name.slice(0, dot) : name;
}

/**
 * R-IMP-007.C1: the library of `import "path" [as alias]`; `importing` is the library of the importing
 * component file (null for the block), `blockSource` the block's source file.
 */
export function libraryName(path: string, alias: string | null, importing: string | null, blockSource: string): string {
  if (alias) return alias;
  if (path.startsWith("#")) return path.slice(1);
  if (path.startsWith("./") || path.startsWith("../")) return importing !== null ? importing : stem(blockSource);
  const segments = path.split("/").filter((s) => s !== "");
  let first = segments[0] ?? "";
  if (segments.length === 1 && first.endsWith(EXTENSION)) first = first.slice(0, -EXTENSION.length);
  return first.startsWith("@") ? first.slice(1) : first;
}

/**
 * What an unqualified name resolves to: a struct and the library it was found in (null for the block's
 * own), or, when it is ambiguous, the libraries declaring it in load order.
 */
export interface Resolution {
  decl: A.StructDecl | null;
  library: string | null;
  ambiguous: string[];
}

/** The structs of one mockup: the block's own and those of each loaded library, in load order. */
export class Libraries {
  readonly local = new Map<string, A.StructDecl>();
  readonly libraries = new Map<string, Map<string, A.StructDecl>>();

  /** A struct declared in the block (R-IMP-004.C2). */
  declare(decl: A.StructDecl): void {
    this.local.set(decl.name, decl);
  }

  /** Register a library on its first import, so that load order is import order. */
  open(library: string): Map<string, A.StructDecl> {
    let structs = this.libraries.get(library);
    if (structs === undefined) {
      structs = new Map();
      this.libraries.set(library, structs);
    }
    return structs;
  }

  /** Add `decl` to `library`; true when it replaces another file's struct of that name (R-IMP-004.C1). */
  put(library: string, decl: A.StructDecl): boolean {
    const structs = this.open(library);
    const prev = structs.get(decl.name);
    structs.set(decl.name, decl);
    return prev !== undefined && prev.source !== decl.source;
  }

  isLibrary(name: string): boolean {
    return this.libraries.has(name);
  }

  /** Whether any struct of the mockup has this name (so a call or a bare name of it is a view). */
  known(name: string): boolean {
    if (this.local.has(name)) return true;
    for (const structs of this.libraries.values()) if (structs.has(name)) return true;
    return false;
  }

  /** R-IMP-007.C4: the struct `name` of `library`. */
  qualified(library: string, name: string): A.StructDecl | null {
    return this.libraries.get(library)?.get(name) ?? null;
  }

  /** R-IMP-007.C5, C6: `name` as written inside a struct of `library` (null: the block or one of its structs). */
  resolve(name: string, library: string | null): Resolution {
    const own = this.local.get(name);
    if (own) return { decl: own, library: null, ambiguous: [] };
    const mine = library !== null ? this.libraries.get(library)?.get(name) : undefined;
    if (mine) return { decl: mine, library, ambiguous: [] };
    const hits: [string, A.StructDecl][] = [];
    for (const [lib, structs] of this.libraries) {
      const decl = structs.get(name);
      if (decl) hits.push([lib, decl]);
    }
    if (!hits.length) return { decl: null, library: null, ambiguous: [] };
    if (new Set(hits.map(([, d]) => d)).size === 1) return { decl: hits[0][1], library: hits[0][0], ambiguous: [] };
    return { decl: null, library: null, ambiguous: hits.map(([lib]) => lib) };
  }

  /** The struct a resolution named (`library` null: the block's own). */
  lookup(library: string | null, name: string): A.StructDecl {
    return (library === null ? this.local.get(name) : this.libraries.get(library)?.get(name))!;
  }

  /** Every struct name, the libraries' in load order, then the block's. */
  names(): string[] {
    const out = new Set<string>();
    for (const structs of this.libraries.values()) for (const n of structs.keys()) out.add(n);
    for (const n of this.local.keys()) out.add(n);
    return [...out];
  }
}

/** R-IMP-007.C6. */
export function ambiguousMessage(name: string, libraries: readonly string[]): string {
  return `${strRepr(name)} is ambiguous: declared by libraries ${libraries.join(", ")}; `
    + `write ${libraries.map((lib) => `${lib}.${name}`).join(" or ")}`;
}

/** R-IMP-007.C4. */
export function missingMessage(library: string, name: string): string {
  return `library ${strRepr(library)} has no component ${strRepr(name)}`;
}

/** R-IMP-007.C2. */
export function notIdentifierMessage(path: string): string {
  return `library name of ${strRepr(path)} is not an identifier; import it with \`as\``;
}
