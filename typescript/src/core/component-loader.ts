/**
 * Loading imported component files into their libraries (R-IMP-003, R-IMP-004, R-IMP-007): each
 * `import "path"` is resolved (`imports.ts`), parsed once per mockup, its own imports loaded depth first,
 * and its structs joined to the library it is imported as. Owned by one {@link Evaluator} per screen.
 */

import { loadComponent } from "./components.js";
import { Diagnostics, MockitdownSyntaxError } from "./diagnostics.js";
import type { ImportContext } from "./env.js";
import { missingMessage, nestedDirectory, resolveImport } from "./imports.js";
import { isIdentifier, Libraries, libraryName, notIdentifierMessage } from "./libraries.js";
import type * as A from "./syntax/ast.js";

export class ComponentLoader {
  /** Component files loaded in this mockup, by resolved location, and the libraries each joined. */
  private readonly loaded = new Map<string, A.Module>();
  private readonly joined = new Set<string>();

  constructor(
    private readonly libraries: Libraries,
    private readonly diags: Diagnostics,
    private readonly context: ImportContext,
  ) {}

  /**
   * Load file imports depth first (R-IMP-003), each into its library (R-IMP-007.C1, C3); `importing` is
   * the importing component file's library, null for the block.
   */
  load(imports: readonly A.Import[], baseDir: string | null, importing: string | null, blockSource = ""): void {
    for (const imp of imports) {
      if (imp.path === null) continue;
      const resolved = resolveImport(imp.path, baseDir, this.context.imports, this.context.resolver, this.context.libraries);
      if ("tried" in resolved) {
        this.diags.error(missingMessage(imp.path, resolved.tried), imp.loc, "import");
        continue;
      }
      const { location: key, text } = resolved;
      const library = libraryName(imp.path, imp.alias ?? null, importing, blockSource);
      // Reachable unqualified only (R-IMP-007.C2).
      if (!isIdentifier(library)) this.diags.warning(notIdentifierMessage(imp.path), imp.loc, "import");
      const name = key.slice(key.lastIndexOf("/") + 1);
      const known = this.loaded.get(key);
      if (known !== undefined) {
        // Loaded once (R-IMP-003.C2); imported again under another library name, it joins that one too.
        this.join(key, known, library, name);
        continue;
      }
      let mod: A.Module;
      try {
        mod = loadComponent(key, text);
      } catch (e) {
        if (e instanceof MockitdownSyntaxError) {
          this.diags.extend([e.diagnostic]);
          continue;
        }
        throw e;
      }
      this.loaded.set(key, mod);
      this.libraries.open(library);
      this.load(mod.imports, nestedDirectory(key, baseDir), library);
      this.join(key, mod, library, name);
      if (mod.statements.length) {
        this.diags.warning(`${name}: top-level views in an imported file are ignored`,
          mod.statements[0].loc, "import");
      }
    }
  }

  /** Add a loaded file's structs to `library`, once per library (R-IMP-004.C1, C4). */
  private join(location: string, mod: A.Module, library: string, name: string): void {
    const key = `${location}\u0000${library}`;
    if (this.joined.has(key)) return;
    this.joined.add(key);
    this.libraries.open(library);
    for (const s of mod.structs) {
      if (this.libraries.put(library, s)) {
        this.diags.warning(`struct ${s.name} from ${name} replaces an earlier definition`, s.loc, "import");
      }
    }
  }
}
