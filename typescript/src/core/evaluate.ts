/**
 * Evaluator: syntax tree → resolved {@link Screen} (port of `mockitdown.evaluate`).
 *
 * It selects the pack, loads imported component files into their libraries (`libraries.ts`), instantiates
 * user `struct` views, expands
 * `ForEach`/`if`/`let`, interpolates strings and maps call arguments onto element attributes.
 * Problems are reported to a {@link Diagnostics}; evaluation always completes, substituting an
 * `unknown` view for anything it cannot resolve.
 */

import { loadComponent } from "./components.js";
import { missingMessage as importMissingMessage, nestedDirectory, resolveImport, type ImportMap } from "./imports.js";
import { Diagnostics, Location, MockitdownError, MockitdownSyntaxError } from "./diagnostics.js";
import { ambiguousMessage, isIdentifier, Libraries, libraryName, missingMessage, notIdentifierMessage } from "./libraries.js";
import { CallValue, EnumValue, Modifier, Screen, Thunk, View, ViewList, type Value } from "./model.js";
import type { ImportResolver } from "./options.js";
import type { ElementDef, Pack, PackRegistry } from "./packs/registry.js";
import type * as A from "./syntax/ast.js";
import { isViewProperty } from "./syntax/ast.js";
import { isViewArgument, trailingSlot } from "./slots.js";
import { structViewNodes, viewNodeOrdinals } from "./syntax/tree.js";
import {
  codePoints, isDigits, isFloat, isIntLike, isList, isNumberLike, isSeq, isTuple, num, parseDigits, pyAdd,
  pyBool, pyCompare, PyDict, pyDiv, pyEq, PyError, PyFloat, pyLen, pyMul, pyNeg, pyStr, pySub, pyTypeName,
  strLen, strRepr, strTitle, toFloat, tuple, floatRepr, formatG, intStr,
} from "./values.js";
import { ACTION_LABELS, labelUnderstood } from "./roles.js";
import { IGNORED, NEUTRAL_MODULES, RENDERED } from "./vocabulary.js";

export const MAX_DEPTH = 48;
export const MAX_ITERATIONS = 500;

const MISSING = Symbol("missing");
/** Closure-valued labelled arguments discarded without evaluation (R-EVAL-004.C5). */
const ONCE_MODIFIERS = new Set(["callout", "annotation", "pointer", "cursor", "marquee", "dragSelect", "highlight", "tap"]);

export class Env {
  readonly vars: Map<string, Value>;
  readonly parent: Env | null;
  /** In edit mode, the ordinal of the innermost ForEach, if or struct call evaluating here (R-EDIT-004.C5). */
  derived: string;
  /** The library of the struct whose body is evaluated here, null for the block (R-IMP-007.C5). */
  library: string | null;

  constructor(parent: Env | null = null, values?: Map<string, Value>) {
    this.vars = new Map(values ?? []);
    this.parent = parent;
    this.derived = parent !== null ? parent.derived : "";
    this.library = parent !== null ? parent.library : null;
  }

  lookup(name: string): [boolean, Value] {
    for (let e: Env | null = this; e !== null; e = e.parent) {
      if (e.vars.has(name)) return [true, e.vars.get(name)];
    }
    return [false, null];
  }

  child(values?: Map<string, Value>): Env {
    return new Env(this, values);
  }

  /** A child environment whose views are derived from `ordinal` (this one when it is ""). */
  deriving(ordinal: string): Env {
    if (!ordinal) return this;
    const env = new Env(this);
    env.derived = ordinal;
    return env;
  }
}

/** A struct as a node of the self-embedding search: its library (null for the block's own) and name. */
type StructKey = string;
const structKey = (library: string | null, name: string): StructKey => JSON.stringify([library, name]);
const keyParts = (key: StructKey): [string | null, string] => JSON.parse(key) as [string | null, string];

/** Where `import "path"` statements are resolved (R-IMP-002, `imports.ts`). */
export interface ImportContext {
  /** The import map. */
  imports: ImportMap;
  /** Directory of the file holding the block (for relative imports), if known. */
  base_dir: string | null;
  /** Supplies a candidate's text when no registered component holds it. */
  resolver: ImportResolver | null;
  /** The page's library blocks, name → source, for `import "#name"` (R-IMP-008.C3, C9). */
  libraries?: Readonly<Record<string, string>>;
}

/** How a value is written into text: `nil`, `true`, `3`, `0.5`, `[a, b]`. */
export function formatValue(v: Value): string {
  if (v === null || v === undefined) return "nil";
  if (typeof v === "boolean") return v ? "true" : "false";
  if (v instanceof PyFloat) {
    return Number.isInteger(v.value) ? intStr(v.value) : formatG(v.value);
  }
  if (v instanceof EnumValue) return v.name;
  if (isList(v)) return "[" + v.map(formatValue).join(", ") + "]";
  if (v instanceof ViewList) return "";
  return pyStr(v);
}

/** Python truthiness: empty strings and collections are false. */
export const truthy = pyBool;

export class Evaluator {
  readonly registry: PackRegistry;
  readonly diags: Diagnostics;
  readonly default_pack: string;
  readonly pack_override: string | null;
  readonly imports: ImportContext;
  /** The block's structs and those of each loaded library (R-IMP-007). */
  readonly libraries = new Libraries();
  /** Component files loaded in this mockup, by resolved location, and the libraries each joined. */
  private readonly loaded = new Map<string, A.Module>();
  private readonly joined = new Set<string>();
  pack: Pack | null = null;
  depth = 0;
  /** Per struct: the cycle it reaches itself through (by struct name), or null (R-EVAL-005.C10). */
  private readonly cycles = new Map<StructKey, string[] | null>();
  private readonly cyclesReported = new Set<StructKey>();
  used_components: string[] = [];
  /** True while rendering the implicit preview of a declarations-only block. */
  preview = false;
  /** Edit mode (R-EDIT-004): views record the view node they came from and what derived them. */
  readonly edit: boolean;
  /** A view node's syntax node of the rendered source → its ordinal. */
  private ordinals = new Map<A.Node, string>();
  /** The view nodes' syntax nodes of other sources (imported structs), which have no ordinal. */
  private readonly foreign = new Set<A.Node>();
  private readonly foreignDone = new Set<A.StructDecl>();

  constructor(registry: PackRegistry, diagnostics: Diagnostics, opts: {
    default_pack?: string; pack_override?: string | null; imports?: ImportContext; edit?: boolean;
  } = {}) {
    this.edit = opts.edit ?? false;
    this.registry = registry;
    this.diags = diagnostics;
    this.default_pack = opts.default_pack ?? "base";
    this.pack_override = opts.pack_override ?? null;
    this.imports = opts.imports ?? { imports: {}, base_dir: null, resolver: null };
  }

  private get p(): Pack {
    return this.pack!;
  }

  private element(name: string): boolean {
    return !!this.pack && this.pack.element(name) !== null;
  }

  // --- entry -----------------------------------------------------------------------------------

  evaluate(module: A.Module): Screen {
    const meta = this.directives(module);
    this.pack = this.selectPack(module, meta);
    this.loadImports(module.imports, this.imports.base_dir, null, module.source);
    for (const s of module.structs) this.libraries.declare(s);
    if (this.edit) {
      this.ordinals = viewNodeOrdinals(module);
      for (const s of module.structs) this.foreignDone.add(s);
    }
    const env = new Env();
    let statements = module.statements;
    if (!statements.length && module.structs.length) {
      // A block holding only declarations renders its last struct, as an Xcode preview would.
      const last = module.structs[module.structs.length - 1];
      statements = [{ kind: "ExprStmt", expr: { kind: "Call", callee: { kind: "Ident", name: last.name, loc: last.loc },
        args: [], trailing: [], loc: last.loc }, loc: last.loc }];
      this.preview = true;
    }
    const views = this.block(statements, env);
    if (!views.length) this.diags.warning("the mockup has no views", new Location(1, 1, module.source), "empty");
    return new Screen(views, this.p, meta, this.used_components);
  }

  private directives(module: A.Module): PyDict<Value> {
    const meta = new PyDict<Value>();
    const env = new Env();
    for (const attr of module.attributes) {
      if (attr.name !== "Screen") {
        this.diags.warning(`unknown directive @${attr.name}`, attr.loc, "directive");
        continue;
      }
      attr.args.forEach((arg, i) => {
        const key = arg.label || (i === 0 ? "title" : `_${i}`);
        const val = this.value(arg.value, env);
        meta.set(key, val instanceof EnumValue ? val.name : val);
      });
    }
    return meta;
  }

  private selectPack(module: A.Module, meta: PyDict<Value>): Pack {
    let chosen: string | null = null;
    for (const imp of module.imports) {
      if (imp.module === null) continue;
      const pid = this.registry.forModule(imp.module);
      if (pid) {
        if (chosen && chosen !== pid) {
          this.diags.warning(`import ${imp.module} selects pack ${strRepr(pid)}, but ${strRepr(chosen)} is already `
            + "selected; the first import wins", imp.loc, "pack");
          continue;
        }
        chosen = chosen || pid;
      } else if (!NEUTRAL_MODULES.has(imp.module)) {
        this.diags.warning(`import ${imp.module} names no known pack`, imp.loc, "pack");
      }
    }
    if (!chosen && typeof meta.get("pack") === "string") chosen = meta.get("pack") as string;
    const pid = this.pack_override || chosen || this.default_pack;
    try {
      return this.registry.get(pid);
    } catch (e) {
      if (!(e instanceof MockitdownError)) throw e;
      this.diags.error(e.diagnostic.message, new Location(1, 1, module.source), "pack");
      return this.registry.get("base");
    }
  }

  /** Every struct name of the mockup (the libraries' in load order, then the block's). */
  structNames(): string[] {
    return this.libraries.names();
  }

  /**
   * Load file imports depth first (R-IMP-003), each into its library (R-IMP-007.C1, C3); `importing` is
   * the importing component file's library, null for the block.
   */
  private loadImports(imports: readonly A.Import[], baseDir: string | null, importing: string | null, blockSource = ""): void {
    for (const imp of imports) {
      if (imp.path === null) continue;
      const resolved = resolveImport(imp.path, baseDir, this.imports.imports, this.imports.resolver, this.imports.libraries);
      if ("tried" in resolved) {
        this.diags.error(importMissingMessage(imp.path, resolved.tried), imp.loc, "import");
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
      this.loadImports(mod.imports, nestedDirectory(key, baseDir), library);
      this.join(key, mod, library, name);
      if (mod.statements.length) {
        this.diags.warning(`${name}: top-level views in an imported file are ignored`,
          mod.statements[0].loc, "import");
      }
    }
  }

  /** Load the imports of a library block as importing it would (R-IMP-008.C7), into `library`. */
  loadLibrary(module: A.Module, library: string): void {
    this.loadImports(module.imports, this.imports.base_dir, library);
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

  // --- statements → views ----------------------------------------------------------------------

  block(stmts: readonly A.Node[], env: Env): View[] {
    const out: View[] = [];
    const local = env.child();
    for (const st of stmts) {
      if (st.kind === "LetStmt") local.vars.set(st.name, this.value(st.value, local));
      else if (st.kind === "IfStmt") {
        const branch = truthy(this.value(st.cond, local)) ? st.then : st.other;
        out.push(...this.block(branch, this.edit ? local.deriving(this.ordinals.get(st) ?? "") : local));
      } else if (st.kind === "ExprStmt") out.push(...this.views(st.expr, local));
      else this.diags.error("unsupported statement", st.loc);
    }
    return out;
  }

  runThunk(thunk: Thunk, args?: Value[] | null): View[] {
    const closure = thunk.closure;
    const values = new Map<string, Value>();
    if (closure.params.length) {
      let a: readonly Value[] = args ?? [];
      if (closure.params.length > 1 && a.length === 1 && isSeq(a[0])) a = [...(a[0] as readonly Value[])];
      closure.params.forEach((name, i) => {
        if (name !== "_") values.set(name, i < a.length ? a[i] : null);
      });
    }
    return this.block(closure.body, (thunk.env as Env).child(values));
  }

  views(expr: A.Node, env: Env): View[] {
    if (expr.kind === "Call") {
      const callee = expr.callee;
      if (callee.kind === "Member") {
        const qualified = this.qualified(callee, env); // `acme.Card()` (R-IMP-007.C4)
        if (qualified !== null) return this.callQualified(qualified[0], qualified[1], expr, env);
        const dotted = dottedName(callee, env);
        if (dotted !== null) return this.callView(dotted.replaceAll(".", ""), expr, env, dotted);
        return this.applyModifier(callee, expr, env);
      }
      if (callee.kind === "Ident") return this.callView(callee.name, expr, env);
      this.diags.error("this expression does not produce a view", expr.loc, "view");
      return [];
    }
    if (expr.kind === "Member") {
      const qualified = this.qualified(expr, env); // a bare `acme.Card`
      if (qualified !== null) {
        return this.callQualified(qualified[0], qualified[1], { kind: "Call", callee: expr, args: [], trailing: [], loc: expr.loc }, env);
      }
      if (expr.base.kind === "Ident" && expr.base.name === "Color" && this.p.element("Color")) {
        return [this.mark(this.elementView("Color", { kind: "Call", callee: { kind: "Ident", name: "Color", loc: expr.loc },
          args: [{ label: null, value: { kind: "EnumCase", name: expr.name, loc: expr.loc } }], trailing: [], loc: expr.loc }, env),
        expr.base, env)];
      }
      // `view.modifier` without parentheses: Swift requires them; accept leniently.
      return this.applyModifier(expr, { kind: "Call", callee: expr, args: [], trailing: [], loc: expr.loc }, env);
    }
    if (expr.kind === "Ident") {
      const [found, val] = env.lookup(expr.name);
      if (found) return this.viewsFromValue(val, expr.loc);
      if (this.libraries.known(expr.name) || this.p.element(expr.name)) {
        return this.callView(expr.name, { kind: "Call", callee: expr, args: [], trailing: [], loc: expr.loc }, env);
      }
      this.diags.error(`unknown view or variable ${strRepr(expr.name)}`, expr.loc, "unknown");
      return [this.mark(new View(expr.name, "unknown", { loc: expr.loc }), expr, env)];
    }
    if ((expr.kind === "Literal" || expr.kind === "StringLit") && this.p.element("Text")) {
      const text = this.value(expr, env);
      return [this.elementView("Text", textCall(text, expr.loc), env)];
    }
    if (expr.kind === "Ternary") {
      return this.views(truthy(this.value(expr.cond, env)) ? expr.then : expr.other, env);
    }
    this.diags.error("this expression does not produce a view", expr.loc, "view");
    return [];
  }

  private viewsFromValue(val: Value, loc: Location): View[] {
    if (val instanceof Thunk) return this.runThunk(val);
    if (val instanceof ViewList) return val.views;
    if ((typeof val === "string" || isNumberLike(val)) && this.p.element("Text")) {
      return [this.elementView("Text", textCall(val, loc), new Env())];
    }
    if (val === null || val === undefined) return [];
    this.diags.error(`a ${pyTypeName(val)} value is not a view`, loc, "view");
    return [];
  }

  /**
   * Resolve a call by R-EVAL-003.C1. `written` is a dotted name as written (C9): `name` is it joined,
   * and the view keeps the dotted name (C10).
   */
  /**
   * R-IMP-007.C4: the library and name of `L.Name` when `L` names a loaded library and is not a variable in
   * scope (a variable shadows a library, as in Swift); else null.
   */
  private qualified(node: A.Node, env: Env): [string, string] | null {
    if (node.kind === "Member" && node.base.kind === "Ident" && !node.base.binding) {
      const lib = node.base.name;
      if (this.libraries.isLibrary(lib) && !env.lookup(lib)[0]) return [lib, node.name];
    }
    return null;
  }

  /** Instantiate `library.name` (R-IMP-007.C4, C8), or report it missing with an `unknown` view. */
  private callQualified(library: string, name: string, call: A.Call, env: Env): View[] {
    const decl = this.libraries.qualified(library, name);
    if (decl !== null) return this.instantiate(decl, call, env, library, `${library}.${name}`);
    this.diags.error(missingMessage(library, name), call.loc, "unknown");
    const v = this.mark(new View(`${library}.${name}`, "unknown", { loc: call.loc }), call, env);
    v.children = this.trailingChildren(call, env);
    return [v];
  }

  private callView(name: string, call: A.Call, env: Env, written: string | null = null): View[] {
    if (name === "ForEach") return this.forEach(call, env);
    const struct = this.libraries.resolve(name, env.library); // R-IMP-007.C5
    if (struct.decl !== null) return this.instantiate(struct.decl, call, env, struct.library, name);
    if (struct.ambiguous.length) { // R-IMP-007.C6
      this.diags.error(ambiguousMessage(name, struct.ambiguous), call.loc, "import");
      const v = this.mark(new View(written || name, "unknown", { loc: call.loc }), call, env);
      v.children = this.trailingChildren(call, env);
      return [v];
    }
    const [found, val] = env.lookup(name);
    if (found) return this.viewsFromValue(val, call.loc); // calling a view-typed property: `content()`
    if (this.p.element(name)) {
      const view = this.elementView(name, call, env);
      if (written) view.name = written;
      return [view];
    }
    if (written) name = written;
    this.diags.error(`${strRepr(name)} is not an element of pack ${strRepr(this.p.id)} and no struct of that name `
      + "is declared or imported", call.loc, "unknown");
    const v = this.mark(new View(name, "unknown", { loc: call.loc }), call, env);
    v.children = this.trailingChildren(call, env);
    return [v];
  }

  private trailingChildren(call: A.Call, env: Env): View[] {
    const out: View[] = [];
    for (const [label, closure] of call.trailing) if (label === null) out.push(...this.block(closure.body, env));
    return out;
  }

  private forEach(call: A.Call, env: Env): View[] {
    let data: Value = [];
    let body: Thunk | null = null;
    for (const [i, arg] of call.args.entries()) {
      if ((arg.label === null || arg.label === "data") && i === 0) data = this.value(arg.value, env);
      else if (arg.label === "content") {
        const v = this.value(arg.value, env);
        body = v instanceof Thunk ? v : null;
      }
    }
    for (const [label, closure] of call.trailing) {
      if (label === null || label === "content") body = new Thunk(closure, env);
    }
    if (body === null) {
      this.diags.error("ForEach needs a content closure", call.loc, "foreach");
      return [];
    }
    if (this.edit) {
      const ordinal = this.ordinal(call);
      if (ordinal) body = new Thunk(body.closure, (body.env as Env).deriving(ordinal));
    }
    if (isIntLike(data)) data = range(0, num(data));
    else if (data instanceof PyDict) data = data.items().map((kv) => tuple(kv));
    else if (typeof data === "string") data = [data];
    if (!isSeq(data)) {
      this.diags.error("ForEach needs an array, a range or a count", call.loc, "foreach");
      return [];
    }
    let items = data as readonly Value[];
    if (items.length > MAX_ITERATIONS) {
      this.diags.warning(`ForEach truncated to ${MAX_ITERATIONS} items`, call.loc, "foreach");
      items = items.slice(0, MAX_ITERATIONS);
    }
    const out: View[] = [];
    for (const item of items) out.push(...this.runThunk(body, [item]));
    return out;
  }

  // --- self-embedding (R-EVAL-005.C10) ---------------------------------------------------------

  /**
   * The structs named in a struct's body, computed properties and property defaults, in source order,
   * counting branches that may never run; a name resolves as it would inside that struct (R-IMP-007.C4,
   * C5), so a struct calling another library's struct of its own name is no cycle.
   */
  private structUses(key: StructKey): StructKey[] {
    const [library, structName] = keyParts(key);
    const decl = this.libraries.lookup(library, structName);
    const props = new Set(decl.properties.map((p) => p.name));
    const out: StructKey[] = [];
    const use = (found: StructKey): void => {
      if (!out.includes(found)) out.push(found);
    };
    const walk = (node: unknown, callee = false): void => {
      if (node === null || typeof node !== "object") return;
      if (Array.isArray(node)) {
        for (const item of node) walk(item);
        return;
      }
      const n = node as { kind?: string; [key: string]: unknown };
      if (n.kind === "Ident") {
        const name = (n as unknown as A.Ident).name;
        // A bare name that is one of the struct's own properties is that property, not the struct.
        if (callee || !props.has(name)) {
          const r = this.libraries.resolve(name, library);
          if (r.decl !== null) use(structKey(r.library, name));
        }
        return;
      }
      if (n.kind === "Member") {
        const m = n as unknown as A.Member;
        if (m.base.kind === "Ident" && !props.has(m.base.name) && this.libraries.isLibrary(m.base.name)) {
          if (this.libraries.qualified(m.base.name, m.name) !== null) use(structKey(m.base.name, m.name));
          return;
        }
      }
      if (n.kind === "Call") {
        const c = n as unknown as A.Call;
        walk(c.callee, true);
        walk(c.args);
        walk(c.trailing);
        return;
      }
      for (const [key, value] of Object.entries(n)) if (key !== "loc" && key !== "start" && key !== "end") walk(value);
    };
    for (const p of decl.properties) walk(p.default);
    walk(decl.body);
    return out;
  }

  /** The path by which a struct reaches itself (`[S, T, S]`, by struct name), or null; memoized per screen. */
  private cycle(name: StructKey): string[] | null {
    const known = this.cycles.get(name);
    if (known !== undefined) return known;
    const uses = new Map<StructKey, StructKey[]>();
    const edges = (n: StructKey): StructKey[] => {
      let e = uses.get(n);
      if (e === undefined) {
        e = this.structUses(n);
        uses.set(n, e);
      }
      return e;
    };
    let found: StructKey[] | null = null;
    const path = [name];
    const onPath = new Set([name]);
    const visited = new Set<StructKey>();
    // Iterative depth-first search, so a long chain of structs cannot exhaust the stack.
    const stack = [edges(name)[Symbol.iterator]()];
    while (stack.length && found === null) {
      const step = stack[stack.length - 1].next();
      if (step.done) {
        stack.pop();
        const done = path.pop()!;
        onPath.delete(done);
        visited.add(done);
        continue;
      }
      const next = step.value;
      if (next === name) found = [...path, name];
      else if (!onPath.has(next) && !visited.has(next)) {
        path.push(next);
        onPath.add(next);
        stack.push(edges(next)[Symbol.iterator]());
      }
    }
    const names = found !== null ? found.map((k) => keyParts(k)[1]) : null;
    this.cycles.set(name, names);
    return names;
  }

  /**
   * Instantiate a struct found in `library` (null: the block's own), recorded among the used components as
   * `recorded`: `acme.Card` for a qualified call (R-IMP-007.C8).
   */
  private instantiate(decl: A.StructDecl, call: A.Call, env: Env, library: string | null, recorded: string): View[] {
    const key = structKey(library, decl.name);
    const cycle = this.cycle(key);
    if (cycle !== null) {
      if (!this.cyclesReported.has(key)) {
        this.cyclesReported.add(key);
        this.diags.error(`struct ${decl.name} uses itself (${cycle.join(" → ")})`, call.loc, "recursion");
      }
      return [];
    }
    if (this.depth >= MAX_DEPTH) {
      this.diags.error(`struct ${decl.name} nests too deeply`, call.loc, "recursion");
      return [];
    }
    if (!this.used_components.includes(recorded)) this.used_components.push(recorded);
    const props = [...decl.properties];
    const byName = new Map(props.map((p) => [p.name, p]));
    const bound = new Map<string, Value>();
    const positional: Value[] = [];
    for (const arg of call.args) {
      if (arg.label === null) positional.push(this.value(arg.value, env));
      else if (byName.has(arg.label)) {
        bound.set(arg.label, isViewArgument(byName.get(arg.label), arg.value) // `toolbar: Button("New")`
          ? new ViewList(this.views(arg.value, env)) : this.value(arg.value, env));
      } else this.diags.warning(`struct ${decl.name} has no property ${strRepr(arg.label)}`, call.loc, "argument");
    }
    for (const [label, closure] of call.trailing) {
      const thunk = new Thunk(closure, env);
      if (label === null) {
        const target = trailingSlot(props, bound);
        if (target === null) {
          this.diags.warning(`struct ${decl.name} has no view property for a trailing closure`, call.loc, "argument");
        } else bound.set(target.name, thunk);
      } else if (byName.has(label)) bound.set(label, thunk);
      else this.diags.warning(`struct ${decl.name} has no property ${strRepr(label)}`, call.loc, "argument");
    }
    const senv = new Env();
    senv.library = library; // the body resolves names in its own library first (R-IMP-007.C5)
    if (this.edit) {
      senv.derived = this.ordinal(call) || env.derived;
      this.noteForeign(decl);
    }
    let posIndex = 0;
    const nextPositional = (): Value | typeof MISSING => (posIndex < positional.length ? positional[posIndex++] : MISSING);
    for (const p of props) {
      if (p.attributes.includes("computed")) {
        senv.vars.set(p.name, new Thunk(p.default as A.Closure, senv));
        continue;
      }
      if (bound.has(p.name)) {
        senv.vars.set(p.name, bound.get(p.name));
        continue;
      }
      const nxt = nextPositional();
      if (nxt !== MISSING) senv.vars.set(p.name, nxt);
      else if (p.default !== null) senv.vars.set(p.name, this.value(p.default, senv));
      else if (this.preview && this.depth === 0) senv.vars.set(p.name, isViewProperty(p) ? null : p.name); // placeholder text in a preview
      else {
        if (!p.type.endsWith("?")) {
          this.diags.error(`missing argument ${strRepr(p.name)} for struct ${decl.name}`, call.loc, "argument");
        }
        senv.vars.set(p.name, null);
      }
    }
    if (nextPositional() !== MISSING) this.diags.warning(`too many arguments for struct ${decl.name}`, call.loc, "argument");
    if (decl.body === null) {
      this.diags.error(`struct ${decl.name} has no \`var body: some View { … }\``, decl.loc, "struct");
      return [];
    }
    this.depth += 1;
    let views: View[];
    try {
      views = this.block(decl.body, senv);
    } finally {
      this.depth -= 1;
    }
    for (const v of views) v.component = v.component || decl.name;
    return views;
  }

  /**
   * R-EVAL-004.C7: a labelled argument is understood when the element's params or defaults name it, an
   * argument alias of the element or its pack renames it, its role reads it, its pack types it for the
   * element (`types`, R-PACK-017.C3), it is a closure or views (a slot), or a discarded action; a binding
   * (`$name`) is never reported (C9).
   */
  private understood(el: ElementDef, arg: A.Arg, val: Value): boolean {
    if (labelUnderstood(this.p, el, arg.label!)) return true;
    if (val instanceof Thunk || val instanceof ViewList) return true;
    return arg.value.kind === "Ident" && arg.value.binding === true;
  }

  private labelFor(el: { attrFor(l: string): string | undefined }, label: string): string {
    const own = el.attrFor(label);
    if (own) return own;
    return this.p.attrs.get(label, label) as string;
  }

  // --- edit mode (R-EDIT-004) -------------------------------------------------------------------

  /** The ordinal of the view node a call is: the call itself, or the bare identifier it was made for. */
  private ordinal(call: A.Call): string {
    return this.ordinals.get(call) ?? (call.callee.kind === "Ident" ? this.ordinals.get(call.callee) : undefined) ?? "";
  }

  private noteForeign(decl: A.StructDecl): void {
    if (this.foreignDone.has(decl)) return;
    this.foreignDone.add(decl);
    for (const n of structViewNodes(decl)) this.foreign.add(n);
  }

  /**
   * In edit mode, record the view node a view came from (C4) and what derived it (C5). A view no view
   * node produced (a literal or a variable used as a view, C7) gets neither.
   */
  private mark(view: View, node: A.Node, env: Env): View {
    if (!this.edit) return view;
    const ordinal = node.kind === "Call" ? this.ordinal(node) : this.ordinals.get(node) ?? "";
    const foreign = this.foreign.has(node) || (node.kind === "Call" && node.callee.kind === "Ident" && this.foreign.has(node.callee));
    if (ordinal || foreign) {
      view.node = ordinal;
      view.derived = env.derived;
    }
    return view;
  }

  private elementView(name: string, call: A.Call, env: Env): View {
    const el = this.p.element(name)!;
    const attrs = el.default_attrs;
    const extra: Value[] = [];
    const positional: Value[] = [];
    for (const arg of call.args) {
      const val = this.value(arg.value, env);
      if (arg.label === null) positional.push(val);
      else {
        if (!this.understood(el, arg, val)) {
          this.diags.warning(`'${arg.label}' is not understood by ${name} in pack '${this.p.id}'`, arg.loc ?? call.loc, "argument");
        }
        attrs.set(this.labelFor(el, arg.label), val);
      }
    }
    positional.forEach((val, i) => {
      // A positional argument takes its parameter's name through the same renames as a labelled one.
      if (i < el.params.length) attrs.set(this.labelFor(el, el.params[i]), val);
      else extra.push(val);
    });
    const view = this.mark(new View(name, el.role, { element: el, attrs, extra_args: extra, loc: call.loc }), call, env);
    for (const [label, closure] of call.trailing) {
      const views = this.block(closure.body, env);
      if (label === null) view.children = views;
      else view.slots.set(this.labelFor(el, label), views);
    }
    // A closure passed as a labelled argument (`content: { … }`) is a slot too.
    for (const [k, val] of attrs.items()) {
      const key = k as string;
      if (val instanceof Thunk) {
        if (ACTION_LABELS.has(key)) {
          attrs.delete(key);
          continue;
        }
        const views = this.runThunk(val);
        attrs.delete(key);
        if (key === "content" && !view.children.length) view.children = views;
        else view.slots.set(key, views);
      } else if (val instanceof ViewList) {
        if (!view.slots.has(key)) view.slots.set(key, val.views);
      }
    }
    return view;
  }

  private applyModifier(member: A.Member, call: A.Call, env: Env): View[] {
    const targets = this.views(member.base, env);
    const name = member.name;
    if (IGNORED.has(name) && !this.p.modifiers.has(name)) {
      return targets; // behaviour only (.onTapGesture { … }): its closures are never evaluated
    }
    const args: Value[] = [];
    const kwargs = new PyDict<Value>();
    for (const arg of call.args) {
      const val = this.value(arg.value, env);
      if (arg.label === null) args.push(val);
      else kwargs.set(arg.label, val);
    }
    let content: View[] | null = null;
    const slots = new Map<string, View[]>();
    for (const [label, closure] of call.trailing) {
      const views = this.block(closure.body, env);
      if (label === null) content = views;
      else slots.set(label, views);
    }
    for (const k of kwargs.keys()) {
      const key = k as string;
      const val = kwargs.get(key);
      if (val instanceof Thunk) {
        kwargs.delete(key);
        if (key !== "action" && key !== "perform") slots.set(key, this.runThunk(val));
      } else if (val instanceof ViewList && content === null && key === "content") {
        content = val.views;
      }
    }
    if (content === null) {
      const i = args.findIndex((a) => a instanceof ViewList);
      if (i >= 0) {
        content = (args[i] as ViewList).views;
        args.splice(i, 1);
      }
    }
    const spec = this.p.modifiers.get(name, null) as PyDict<Value> | null;
    if (spec === null && !RENDERED.has(name) && !IGNORED.has(name)) {
      this.diags.warning(`unknown modifier .${name}() is ignored`, member.loc, "modifier");
      return targets;
    }
    if (IGNORED.has(name) && spec === null) return targets;
    const targetsToMark = ONCE_MODIFIERS.has(name) && targets.length > 1 ? targets.slice(0, 1) : targets;
    for (const v of targetsToMark) {
      if (spec !== null) {
        const attr = spec.get("attr", name) as string;
        let value: Value;
        if (spec.has("value")) value = spec.get("value");
        else if (args.length) value = args[0];
        else if (kwargs.size) value = kwargs.values()[0];
        else value = true;
        if (value instanceof EnumValue) value = value.name;
        v.attrs.set(attr, value);
      } else {
        v.modifiers.push(new Modifier(name, [...args], kwargs.copy(), content, slots, member.loc));
      }
    }
    return targets;
  }

  // --- values ----------------------------------------------------------------------------------

  value(expr: A.Node, env: Env): Value {
    switch (expr.kind) {
      case "Literal":
        return expr.value;
      case "StringLit":
        return expr.parts.map((p) => (typeof p === "string" ? p : formatValue(this.value(p, env)))).join("");
      case "Ident": {
        const [found, val] = env.lookup(expr.name);
        if (found) return val;
        if (this.libraries.known(expr.name) || this.element(expr.name)) return new ViewList(this.views(expr, env));
        this.diags.error(`unknown name ${strRepr(expr.name)}`, expr.loc, "unknown");
        return null;
      }
      case "EnumCase":
        return new EnumValue(expr.name);
      case "Member":
        return this.memberValue(expr, env);
      case "Call":
        return this.callValue(expr, env);
      case "ArrayLit":
        return expr.items.map((i) => this.value(i, env));
      case "DictLit": {
        const d = new PyDict<Value>();
        for (const [k, v] of expr.items) {
          const key = k.kind === "Literal" ? k.value : formatValue(this.value(k, env));
          d.set(key, this.value(v, env));
        }
        return d;
      }
      case "TupleLit": {
        if (expr.items.some((a) => a.label)) {
          const d = new PyDict<Value>();
          expr.items.forEach((a, i) => d.set(a.label || String(i), this.value(a.value, env)));
          return d;
        }
        return tuple(expr.items.map((a) => this.value(a.value, env)));
      }
      case "RangeExpr": {
        const lo = this.value(expr.lo, env);
        const hi = this.value(expr.hi, env);
        if (isNumberLike(lo) && isNumberLike(hi) && !(isIntLike(lo) && isIntLike(hi))) {
          return [toFloat(lo), toFloat(hi)]; // a continuous range (Slider in: 0.2...0.8): its bounds
        }
        if (!isIntLike(lo) || !isIntLike(hi)) {
          this.diags.error("a range needs numeric bounds", expr.loc, "value");
          return [];
        }
        return range(num(lo), expr.inclusive ? num(hi) + 1 : num(hi));
      }
      case "Unary": {
        const v = this.value(expr.operand, env);
        if (expr.op === "!") return !truthy(v);
        if (isNumberLike(v)) return pyNeg(v);
        this.diags.error("'-' needs a number", expr.loc, "value");
        return null;
      }
      case "Binary":
        return this.binary(expr, env);
      case "Ternary":
        return this.value(truthy(this.value(expr.cond, env)) ? expr.then : expr.other, env);
      case "Subscript": {
        const base = this.value(expr.base, env);
        const idx = this.value(expr.index, env);
        try {
          return subscript(base, idx);
        } catch (e) {
          if (!(e instanceof PyError)) throw e;
          this.diags.error("subscript out of range", expr.loc, "value");
          return null;
        }
      }
      case "KeyPath":
        return null;
      case "Closure":
        return new Thunk(expr, env);
      default:
        this.diags.error("unsupported expression", expr.loc, "value");
        return null;
    }
  }

  private binary(expr: A.Binary, env: Env): Value {
    const op = expr.op;
    if (op === "&&") return truthy(this.value(expr.left, env)) && truthy(this.value(expr.right, env));
    if (op === "||") return truthy(this.value(expr.left, env)) || truthy(this.value(expr.right, env));
    const a = this.value(expr.left, env);
    const b = this.value(expr.right, env);
    try {
      switch (op) {
        case "==": return pyEq(a, b);
        case "!=": return !pyEq(a, b);
        case "+":
          if (typeof a === "string" || typeof b === "string") return formatValue(a) + formatValue(b);
          return pyAdd(a, b);
        case "-": return pySub(a, b);
        case "*": return pyMul(a, b);
        case "/": return pyDiv(a, b);
        case "<": return pyCompare(a, b, "<") < 0;
        case ">": return pyCompare(a, b, ">") > 0;
        case "<=": return pyCompare(a, b, "<=") <= 0;
        case ">=": return pyCompare(a, b, ">=") >= 0;
        default: return null;
      }
    } catch (e) {
      if (e instanceof PyError && (e.kind === "TypeError" || e.kind === "ZeroDivisionError")) {
        this.diags.error(`cannot apply ${strRepr(op)} to these values`, expr.loc, "value");
        return null;
      }
      throw e;
    }
  }

  /** Whether an expression's root is a view call (so a member call on it is a modifier). */
  private isViewExpr(expr: A.Node, env: Env): boolean {
    while (expr.kind === "Call" || expr.kind === "Member") {
      if (this.qualified(expr.kind === "Call" ? expr.callee : expr, env) !== null) return true;
      const dotted = expr.kind === "Call" ? dottedName(expr.callee, env) : null;
      if (dotted !== null) {
        const joined = dotted.replaceAll(".", "");
        return this.libraries.known(joined) || joined === "ForEach" || this.element(joined);
      }
      expr = expr.kind === "Call" ? expr.callee : expr.base;
    }
    if (expr.kind === "Ident") {
      const [found, val] = env.lookup(expr.name);
      if (found) return val instanceof Thunk || val instanceof ViewList;
      return this.libraries.known(expr.name) || this.element(expr.name);
    }
    return false;
  }

  private memberValue(expr: A.Member, env: Env): Value {
    const base = expr.base;
    if (base.kind === "Ident") {
      const [found] = env.lookup(base.name);
      if (!found && !this.libraries.known(base.name)) return new EnumValue(expr.name, base.name);
    }
    const val = this.value(base, env);
    const name = expr.name;
    if (val instanceof PyDict && val.has(name)) return val.get(name);
    if (typeof val === "string" || isSeq(val) || val instanceof PyDict) {
      if (name === "count") return pyLen(val);
      if (name === "isEmpty") return pyLen(val) === 0;
      if (isSeq(val) && (name === "first" || name === "last")) {
        return val.length ? (name === "first" ? val[0] : val[val.length - 1]) : null;
      }
    }
    if (isTuple(val) && isDigits(name) && parseDigits(name) < val.length) return val[parseDigits(name)];
    if (val instanceof EnumValue) return new EnumValue(name, val.name);
    if (typeof val === "string" && name === "self") return val;
    this.diags.error(`value has no member ${strRepr(name)}`, expr.loc, "value");
    return null;
  }

  private callValue(expr: A.Call, env: Env): Value {
    const callee = expr.callee;
    const args = expr.args.filter((a) => a.label === null).map((a) => this.value(a.value, env));
    const kwargs = expr.args.filter((a) => a.label !== null).map((a) => [a.label as string, this.value(a.value, env)] as const);
    if (callee.kind === "EnumCase") {
      if (callee.name === "constant" && args.length === 1) return args[0]; // Binding.constant(x)
      return new EnumValue(callee.name, "", args, kwargs);
    }
    if (callee.kind === "Ident") {
      const n = callee.name;
      if (this.libraries.known(n) || n === "ForEach" || this.element(n)) return new ViewList(this.views(expr, env));
      const [found, val] = env.lookup(n);
      if (found && val instanceof Thunk) return new ViewList(this.runThunk(val));
      return new CallValue(n, args, kwargs);
    }
    if (callee.kind === "Member") {
      if (this.qualified(callee, env) !== null) return new ViewList(this.views(expr, env)); // `acme.Card()` (R-IMP-007.C4)
      // `Badge.Ribbon("New")` (R-EVAL-003.C9)
      if (dottedName(callee, env) !== null && this.isViewExpr(expr, env)) return new ViewList(this.views(expr, env));
      // String / collection methods; otherwise a view with modifiers used as a value.
      if (callee.name === "uppercased" || callee.name === "lowercased" || callee.name === "capitalized") {
        const s = this.value(callee.base, env);
        if (typeof s === "string") {
          return callee.name === "uppercased" ? s.toUpperCase() : callee.name === "lowercased" ? s.toLowerCase() : strTitle(s);
        }
      }
      if ((callee.name === "contains" || callee.name === "hasPrefix" || callee.name === "hasSuffix") && args.length === 1) {
        const seq = this.value(callee.base, env);
        if (callee.name === "contains" && (typeof seq === "string" || isSeq(seq) || seq instanceof PyDict)) {
          if (typeof seq === "string") return seq.includes(pyStr(args[0]));
          if (seq instanceof PyDict) return seq.has(args[0]);
          return seq.some((x) => pyEq(x, args[0]));
        }
        if (typeof seq === "string") {
          return callee.name === "hasPrefix" ? seq.startsWith(pyStr(args[0])) : seq.endsWith(pyStr(args[0]));
        }
      }
      if (callee.name === "joined") {
        const seq = this.value(callee.base, env);
        if (isSeq(seq)) {
          let sep: Value = "";
          for (const [k, v] of kwargs) if (k === "separator") sep = v;
          return seq.map(formatValue).join(pyStr(sep));
        }
      }
      if ((callee.base.kind === "EnumCase" || callee.base.kind === "Member" || callee.base.kind === "Call")
        && !this.isViewExpr(callee.base, env)) {
        const baseVal = this.value(callee.base, env);
        if (baseVal instanceof EnumValue) { // .red.opacity(0.3), .title.bold()
          return new EnumValue(callee.name, baseVal.name, args, kwargs);
        }
      }
      if (callee.base.kind === "Ident" && !env.lookup(callee.base.name)[0]
        && !this.element(callee.base.name) && !this.libraries.known(callee.base.name)) {
        return new EnumValue(callee.name, callee.base.name, args, kwargs);
      }
      return new ViewList(this.views(expr, env));
    }
    return new CallValue("", args, kwargs);
  }
}

/**
 * R-EVAL-003.C9: the dotted name a callee writes (`Badge.Ribbon`), when every part begins with an
 * uppercase letter and the first is neither a variable in scope nor `Color`; else null.
 */
function dottedName(callee: A.Node, env: Env): string | null {
  const parts: string[] = [];
  while (callee.kind === "Member") {
    parts.push(callee.name);
    callee = callee.base;
  }
  if (!parts.length || callee.kind !== "Ident" || callee.binding) return null;
  parts.push(callee.name);
  parts.reverse();
  if (!parts.every((p) => /^\p{Lu}/u.test(p)) || parts[0] === "Color" || env.lookup(parts[0])[0]) return null;
  return parts.join(".");
}

function textCall(text: Value, loc: Location): A.Call {
  return {
    kind: "Call", callee: { kind: "Ident", name: "Text", loc },
    args: [{ label: null, value: { kind: "Literal", value: text as A.LiteralValue, loc: new Location() } }],
    trailing: [], loc,
  };
}

/** Python's `list(range(lo, hi))`. */
function range(lo: number, hi: number): number[] {
  const out: number[] = [];
  for (let i = lo; i < hi; i++) out.push(i);
  return out;
}

/** Python's `base[idx]` for lists, tuples, strings and dicts. */
function subscript(base: Value, idx: Value): Value {
  if (base instanceof PyDict) return base.item(idx);
  if (isSeq(base) || typeof base === "string") {
    if (!isIntLike(idx)) throw new PyError("TypeError", "indices must be integers");
    const items: readonly Value[] = typeof base === "string" ? codePoints(base) : base;
    let i = num(idx);
    if (i < 0) i += items.length;
    if (i < 0 || i >= items.length) throw new PyError("IndexError", "index out of range");
    return items[i];
  }
  throw new PyError("TypeError", `'${pyTypeName(base)}' object is not subscriptable`);
}

// Re-exported for callers that format values the way the evaluator does.
export { floatRepr, formatG, isFloat, strLen };
