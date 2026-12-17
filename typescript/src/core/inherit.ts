/**
 * A style modifier on a container reaches the controls inside it (R-PACK-014); mirrors `inherit.py`.
 *
 * `.datePickerStyle(.graphical)` written on a Form or a VStack styles every DatePicker inside it, as in
 * SwiftUI, unless the picker, or a container nearer to it, names its own style. Modifier specs that list
 * `roles` apply this way; the evaluator applies inner modifiers first, so the nearest style wins.
 */

import type { Value, View } from "./model.js";

/** Every view inside `view` (children, slots and the content of its modifiers), depth first. */
export function* descendants(view: View): Generator<View> {
  const stack = inside(view).reverse();
  while (stack.length) {
    const v = stack.pop()!;
    yield v;
    stack.push(...inside(v).reverse());
  }
}

function inside(view: View): View[] {
  const out = [...view.children];
  for (const views of view.slots.values()) out.push(...views);
  for (const m of view.modifiers) {
    if (m.content) out.push(...m.content);
    for (const views of m.slots.values()) out.push(...views);
  }
  return out;
}

/**
 * Sets `attr` on `view` if its role is listed or nothing is inside it (a pack's own picker of another role keeps
 * the style written on it), else on each listed view inside it not yet styled.
 * `styled` holds, per view, the attributes a style was set on, by the view itself or by a container.
 */
export function applyStyle(view: View, roles: readonly unknown[], attr: string, value: Value,
  styled: WeakMap<View, Set<string>>): void {
  const mark = (v: View): void => {
    v.attrs.set(attr, value);
    const set = styled.get(v) ?? new Set<string>();
    set.add(attr);
    styled.set(v, set);
  };
  if (roles.includes(view.role) || inside(view).length === 0) {
    mark(view);
    return;
  }
  for (const v of descendants(view)) {
    if (roles.includes(v.role) && !styled.get(v)?.has(attr)) mark(v);
  }
}
