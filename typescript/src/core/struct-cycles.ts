/**
 * Struct self-embedding (R-EVAL-005.C10), decided statically over the loaded structs: which structs a
 * struct names, and the path by which a struct reaches itself. Pure functions of the {@link Libraries};
 * the evaluator memoizes the answer per screen.
 */

import type { Libraries } from "./libraries.js";
import type * as A from "./syntax/ast.js";

/** A struct as a node of the self-embedding search: its library (null for the block's own) and name. */
export type StructKey = string;
export const structKey = (library: string | null, name: string): StructKey => JSON.stringify([library, name]);
export const keyParts = (key: StructKey): [string | null, string] => JSON.parse(key) as [string | null, string];

/**
 * The structs named in a struct's body, computed properties and property defaults, in source order,
 * counting branches that may never run; a name resolves as it would inside that struct (R-IMP-007.C4,
 * C5), so a struct calling another library's struct of its own name is no cycle.
 */
export function structUses(libraries: Libraries, key: StructKey): StructKey[] {
  const [library, structName] = keyParts(key);
  const decl = libraries.lookup(library, structName);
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
        const r = libraries.resolve(name, library);
        if (r.decl !== null) use(structKey(r.library, name));
      }
      return;
    }
    if (n.kind === "Member") {
      const m = n as unknown as A.Member;
      if (m.base.kind === "Ident" && !props.has(m.base.name) && libraries.isLibrary(m.base.name)) {
        if (libraries.qualified(m.base.name, m.name) !== null) use(structKey(m.base.name, m.name));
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

/** The path by which a struct reaches itself (`[S, T, S]`, by struct name), or null. */
export function structCycle(libraries: Libraries, name: StructKey): string[] | null {
  const uses = new Map<StructKey, StructKey[]>();
  const edges = (n: StructKey): StructKey[] => {
    let e = uses.get(n);
    if (e === undefined) {
      e = structUses(libraries, n);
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
  return found !== null ? found.map((k) => keyParts(k)[1]) : null;
}
