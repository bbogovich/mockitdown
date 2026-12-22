"""Evaluator: syntax tree → resolved :class:`~mockitdown.model.Screen`.

It selects the pack, has imported component files loaded into their libraries
(:mod:`mockitdown.component_loader`, :mod:`mockitdown.libraries`), instantiates user ``struct`` views, expands
``ForEach``/``if``/``let``, interpolates strings and maps call arguments onto element attributes. Its scope and
limits are in :mod:`mockitdown.env`, self-embedding structs in :mod:`mockitdown.struct_cycles`, value operators in
:mod:`mockitdown.operators`; none of them imports this module.
Problems are reported to a :class:`~mockitdown.diagnostics.Diagnostics`; evaluation always
completes, substituting an ``unknown`` view for anything it cannot resolve.
"""

from __future__ import annotations

from . import roles, slots, vocabulary
from .component_loader import ComponentLoader, ImportCache
from .diagnostics import Diagnostics, Location, MockitdownError
from .env import MAX_DEPTH, MAX_ITERATIONS, ONCE_MODIFIERS, Env, ImportContext, format_value, truthy
from .inherit import apply_style
from .libraries import Libraries, ambiguous_message, missing_message
from .model import CallValue, EnumValue, Modifier, Screen, Thunk, View, ViewList
from .operators import binary_op, dotted_name, text_call
from .packs import ElementDef, Pack, PackRegistry
from .struct_cycles import StructKey, struct_cycle
from .syntax import ast as A
from .syntax.nodes import struct_view_nodes, view_nodes

#: The evaluator and the names of its parts that callers import from here (A-EVAL-1).
__all__ = ["MAX_DEPTH", "MAX_ITERATIONS", "Env", "Evaluator", "ImportCache", "ImportContext", "StructKey",
           "format_value", "truthy"]


class Evaluator:
    def __init__(self, registry: PackRegistry, diagnostics: Diagnostics, *, default_pack: str = "base",
                 pack_override: str | None = None, imports: ImportContext | None = None,
                 edit: bool = False) -> None:
        self.registry = registry
        self.diags = diagnostics
        self.default_pack = default_pack
        self.pack_override = pack_override
        self.imports = imports or ImportContext()
        #: The block's structs and those of each loaded library (R-IMP-007).
        self.libraries = Libraries()
        self._loader = ComponentLoader(self.libraries, diagnostics, self.imports)
        self.pack: Pack | None = None
        self.depth = 0
        #: Per struct: the cycle it reaches itself through (a list of names), or None (R-EVAL-005.C10).
        self._cycles: dict[StructKey, list[str] | None] = {}
        self._cycles_reported: set[StructKey] = set()
        self.used_components: list[str] = []
        #: True while rendering the implicit preview of a declarations-only block.
        self.preview = False
        #: Edit mode (R-EDIT-004): views record the view node they came from and what derived them.
        self.edit = edit
        #: id() of a view node's syntax node of the rendered source → its ordinal.
        self._ordinals: dict[int, str] = {}
        #: id() of the view nodes' syntax nodes of other sources (imported structs), which have no ordinal.
        self._foreign: set[int] = set()
        self._foreign_done: set[int] = set()
        #: (id(view), attr) → the views a style modifier listing roles was set on (R-PACK-014).
        self._styled: dict[tuple[int, str], View] = {}

    # --- entry -----------------------------------------------------------------------------------

    def evaluate(self, module: A.Module) -> Screen:
        meta = self._directives(module)
        self.pack = self._select_pack(module, meta)
        self._loader.load(module.imports, self.imports.base_dir, None, module.source)
        for s in module.structs:
            self.libraries.declare(s)
        if self.edit:
            self._ordinals = {id(n.node): n.ordinal for n in view_nodes(module)}
            self._foreign_done = {id(s) for s in module.structs}
        env = Env()
        statements = module.statements
        if not statements and module.structs:
            # A block holding only declarations renders its last struct, as an Xcode preview would.
            last = module.structs[-1]
            statements = [A.ExprStmt(A.Call(A.Ident(last.name, last.loc), [], [], last.loc), last.loc)]
            self.preview = True
        views = self.block(statements, env)
        if not views:
            self.diags.warning("the mockup has no views", Location(1, 1, module.source), "empty")
        return Screen(views=views, pack=self.pack, meta=meta, components=self.used_components)

    def _directives(self, module: A.Module) -> dict[str, object]:
        meta: dict[str, object] = {}
        env = Env()
        for attr in module.attributes:
            if attr.name != "Screen":
                self.diags.warning(f"unknown directive @{attr.name}", attr.loc, "directive")
                continue
            for i, arg in enumerate(attr.args):
                key = arg.label or ("title" if i == 0 else f"_{i}")
                val = self.value(arg.value, env)
                meta[key] = val.name if isinstance(val, EnumValue) else val
        return meta

    def _select_pack(self, module: A.Module, meta: dict) -> Pack:
        chosen: str | None = None
        fallback: str | None = None
        for imp in module.imports:
            if imp.module is None:
                continue
            pid = self.registry.for_module(imp.module)
            if pid and imp.module in vocabulary.NEUTRAL_MODULES:
                # A neutral module a pack declares (UIKit: catalyst) selects it only when no other import or
                # directive selects a pack, and never warns (R-EVAL-011.C3).
                fallback = fallback or pid
            elif pid:
                if chosen and chosen != pid:
                    self.diags.warning(f"import {imp.module} selects pack {pid!r}, but {chosen!r} is already "
                                       "selected; the first import wins", imp.loc, "pack")
                    continue
                chosen = chosen or pid
            elif imp.module not in vocabulary.NEUTRAL_MODULES:
                self.diags.warning(f"import {imp.module} names no known pack", imp.loc, "pack")
        if not chosen and isinstance(meta.get("pack"), str):
            chosen = str(meta["pack"])
        chosen = chosen or fallback
        pid = self.pack_override or chosen or self.default_pack
        try:
            return self.registry.get(pid)
        except MockitdownError as e:
            self.diags.error(str(e.diagnostic.message), Location(1, 1, module.source), "pack")
            return self.registry.get("base")

    def load_library(self, module: A.Module, library: str) -> None:
        """Load the imports of a library block as importing it would (R-IMP-008.C7), into ``library``."""
        self._loader.load(module.imports, self.imports.base_dir, library)

    # --- statements → views ----------------------------------------------------------------------

    def block(self, stmts: list[A.Node], env: Env) -> list[View]:
        out: list[View] = []
        local = env.child()
        for st in stmts:
            if isinstance(st, A.LetStmt):
                local.vars[st.name] = self.value(st.value, local)
            elif isinstance(st, A.IfStmt):
                branch = st.then if truthy(self.value(st.cond, local)) else st.other
                out.extend(self.block(branch, local.deriving(self._ordinals.get(id(st), "")) if self.edit else local))
            elif isinstance(st, A.ExprStmt):
                out.extend(self.views(st.expr, local))
            else:  # pragma: no cover - parser produces only the above
                self.diags.error("unsupported statement", st.loc, "view")
        return out

    def run_thunk(self, thunk: Thunk, args: list | None = None) -> list[View]:
        closure: A.Closure = thunk.closure  # type: ignore[assignment]
        values = {}
        if closure.params:
            args = args or []
            if len(closure.params) > 1 and len(args) == 1 and isinstance(args[0], (tuple, list)):
                args = list(args[0])
            for i, name in enumerate(closure.params):
                if name != "_":
                    values[name] = args[i] if i < len(args) else None
        return self.block(closure.body, thunk.env.child(values))  # type: ignore[union-attr]

    def views(self, expr: A.Node, env: Env) -> list[View]:
        if isinstance(expr, A.Call):
            callee = expr.callee
            if isinstance(callee, A.Member):
                if (qualified := self._qualified(callee, env)) is not None:  # `acme.Card()` (R-IMP-007.C4)
                    return self._call_qualified(*qualified, expr, env)
                dotted = dotted_name(callee, env)
                if dotted is not None:
                    return self._call_view(dotted.replace(".", ""), expr, env, written=dotted)
                return self._apply_modifier(callee, expr, env)
            if isinstance(callee, A.Ident):
                return self._call_view(callee.name, expr, env)
            self.diags.error("this expression does not produce a view", expr.loc, "view")
            return []
        if isinstance(expr, A.Member):
            if (qualified := self._qualified(expr, env)) is not None:  # a bare `acme.Card`
                return self._call_qualified(*qualified, A.Call(expr, [], [], expr.loc), env)
            if isinstance(expr.base, A.Ident) and expr.base.name == "Color" and self.pack.element("Color"):
                return [self._mark(self._element_view("Color", A.Call(A.Ident("Color", expr.loc),
                                                            [A.Arg(None, A.EnumCase(expr.name, expr.loc))],
                                                            [], expr.loc), env), expr.base, env)]
            # `view.modifier` without parentheses: Swift requires them; accept leniently.
            return self._apply_modifier(expr, A.Call(expr, [], [], expr.loc), env)
        if isinstance(expr, A.Ident):
            found, val = env.lookup(expr.name)
            if found:
                return self._views_from_value(val, expr.loc)
            if self.libraries.known(expr.name) or self.pack.element(expr.name):
                return self._call_view(expr.name, A.Call(expr, [], [], expr.loc), env)
            self.diags.error(f"unknown view or variable {expr.name!r}", expr.loc, "unknown")
            return [self._mark(View(expr.name, "unknown", loc=expr.loc), expr, env)]
        if isinstance(expr, (A.Literal, A.StringLit)) and self.pack.element("Text"):
            text = self.value(expr, env)
            return [self._element_view("Text", text_call(text, expr.loc), env)]
        if isinstance(expr, A.Ternary):
            return self.views(expr.then if truthy(self.value(expr.cond, env)) else expr.other, env)
        self.diags.error("this expression does not produce a view", expr.loc, "view")
        return []

    def _views_from_value(self, val: object, loc: Location) -> list[View]:
        if isinstance(val, Thunk):
            return self.run_thunk(val)
        if isinstance(val, ViewList):
            return val.views
        if isinstance(val, (str, int, float)) and self.pack.element("Text"):
            return [self._element_view("Text", text_call(val, loc), Env())]
        if val is None:
            return []
        self.diags.error(f"a {type(val).__name__} value is not a view", loc, "view")
        return []

    def _qualified(self, node: A.Node, env: Env) -> tuple[str, str] | None:
        """R-IMP-007.C4: the library and name of ``L.Name`` when ``L`` names a loaded library and is not a
        variable in scope (a variable shadows a library, as in Swift); else None."""
        if isinstance(node, A.Member) and isinstance(node.base, A.Ident) and not node.base.binding:
            lib = node.base.name
            if self.libraries.is_library(lib) and not env.lookup(lib)[0]:
                return lib, node.name
        return None

    def _call_qualified(self, library: str, name: str, call: A.Call, env: Env) -> list[View]:
        """Instantiate ``library.name`` (R-IMP-007.C4, C8), or report it missing with an ``unknown`` view."""
        decl = self.libraries.qualified(library, name)
        if decl is not None:
            return self._instantiate(decl, call, env, library, f"{library}.{name}")
        self.diags.error(missing_message(library, name), call.loc, "unknown")
        v = self._mark(View(f"{library}.{name}", "unknown", loc=call.loc), call, env)
        v.children = self._trailing_children(call, env)
        return [v]

    def _call_view(self, name: str, call: A.Call, env: Env, written: str | None = None) -> list[View]:
        """Resolve a call by R-EVAL-003.C1. ``written`` is a dotted name as written (C9): ``name`` is it
        joined, and the view keeps the dotted name (C10)."""
        if name == "ForEach":
            return self._for_each(call, env)
        found_struct = self.libraries.resolve(name, env.library)  # R-IMP-007.C5
        if found_struct.decl is not None:
            return self._instantiate(found_struct.decl, call, env, found_struct.library, name)
        if found_struct.ambiguous:  # R-IMP-007.C6
            self.diags.error(ambiguous_message(name, found_struct.ambiguous), call.loc, "import")
            v = self._mark(View(written or name, "unknown", loc=call.loc), call, env)
            v.children = self._trailing_children(call, env)
            return [v]
        found, val = env.lookup(name)
        if found:  # calling a view-typed property: `content()`
            return self._views_from_value(val, call.loc)
        if self.pack.element(name):
            view = self._element_view(name, call, env)
            if written:
                view.name = written
            return [view]
        name = written or name
        self.diags.error(f"{name!r} is not an element of pack {self.pack.id!r} and no struct of that name "
                         "is declared or imported", call.loc, "unknown")
        v = self._mark(View(name, "unknown", loc=call.loc), call, env)
        v.children = self._trailing_children(call, env)
        return [v]

    def _trailing_children(self, call: A.Call, env: Env) -> list[View]:
        out: list[View] = []
        for label, closure in call.trailing:
            if label is None:
                out.extend(self.block(closure.body, env))
        return out

    def _for_each(self, call: A.Call, env: Env) -> list[View]:
        data: object = []
        body: Thunk | None = None
        for i, arg in enumerate(call.args):
            if arg.label in (None, "data") and i == 0:
                data = self.value(arg.value, env)
            elif arg.label == "content":
                v = self.value(arg.value, env)
                body = v if isinstance(v, Thunk) else None
        for label, closure in call.trailing:
            if label in (None, "content"):
                body = Thunk(closure, env)
        if body is None:
            self.diags.error("ForEach needs a content closure", call.loc, "foreach")
            return []
        if self.edit:
            ordinal = self._ordinal(call)
            if ordinal:
                body = Thunk(body.closure, body.env.deriving(ordinal))
        if isinstance(data, int):
            data = list(range(data))
        elif isinstance(data, dict):
            data = list(data.items())
        elif isinstance(data, str):
            data = [data]
        if not isinstance(data, (list, tuple)):
            self.diags.error("ForEach needs an array, a range or a count", call.loc, "foreach")
            return []
        if len(data) > MAX_ITERATIONS:
            self.diags.warning(f"ForEach truncated to {MAX_ITERATIONS} items", call.loc, "foreach")
            data = list(data)[:MAX_ITERATIONS]
        out: list[View] = []
        for item in data:
            out.extend(self.run_thunk(body, [item]))
        return out

    # --- self-embedding (R-EVAL-005.C10) --------------------------------------------------------

    def _cycle(self, name: StructKey) -> list[str] | None:
        """:func:`struct_cycle`, memoized per screen."""
        if name not in self._cycles:
            self._cycles[name] = struct_cycle(self.libraries, name)
        return self._cycles[name]

    def _instantiate(self, decl: A.StructDecl, call: A.Call, env: Env, library: str | None,
                     recorded: str) -> list[View]:
        """Instantiate a struct found in ``library`` (None: the block's own), recorded among the used
        components as ``recorded``: ``acme.Card`` for a qualified call (R-IMP-007.C8)."""
        key = (library, decl.name)
        cycle = self._cycle(key)
        if cycle is not None:
            if key not in self._cycles_reported:
                self._cycles_reported.add(key)
                self.diags.error(f"struct {decl.name} uses itself ({' → '.join(cycle)})", call.loc, "recursion")
            return []
        if self.depth >= MAX_DEPTH:
            self.diags.error(f"struct {decl.name} nests too deeply", call.loc, "recursion")
            return []
        if recorded not in self.used_components:
            self.used_components.append(recorded)
        props = [p for p in decl.properties]
        by_name = {p.name: p for p in props}
        bound: dict[str, object] = {}
        positional: list[object] = []
        for arg in call.args:
            if arg.label is None:
                positional.append(self.value(arg.value, env))
            elif arg.label in by_name:
                if slots.is_view_argument(by_name[arg.label], arg.value):  # `toolbar: Button("New")`
                    bound[arg.label] = ViewList(self.views(arg.value, env))
                else:
                    bound[arg.label] = self.value(arg.value, env)
            else:
                self.diags.warning(f"struct {decl.name} has no property {arg.label!r}", call.loc, "argument")
        for label, closure in call.trailing:
            thunk = Thunk(closure, env)
            if label is None:
                target = slots.trailing_slot(props, bound)
                if target is None:
                    self.diags.warning(f"struct {decl.name} has no view property for a trailing closure",
                                       call.loc, "argument")
                else:
                    bound[target.name] = thunk
            elif label in by_name:
                bound[label] = thunk
            else:
                self.diags.warning(f"struct {decl.name} has no property {label!r}", call.loc, "argument")
        senv = Env()
        senv.library = library  # the body resolves names in its own library first (R-IMP-007.C5)
        if self.edit:
            senv.derived = self._ordinal(call) or env.derived
            self._note_foreign(decl)
        pos_iter = iter(positional)
        for p in props:
            if "computed" in p.attributes:
                senv.vars[p.name] = Thunk(p.default, senv)
                continue
            if p.name in bound:
                senv.vars[p.name] = bound[p.name]
                continue
            nxt = next(pos_iter, _MISSING)
            if nxt is not _MISSING:
                senv.vars[p.name] = nxt
            elif p.default is not None:
                senv.vars[p.name] = self.value(p.default, senv)
            elif self.preview and self.depth == 0:
                senv.vars[p.name] = None if p.is_view else p.name  # placeholder text in a preview
            else:
                if not p.type.endswith("?"):
                    self.diags.error(f"missing argument {p.name!r} for struct {decl.name}", call.loc, "argument")
                senv.vars[p.name] = None
        if next(pos_iter, _MISSING) is not _MISSING:
            self.diags.warning(f"too many arguments for struct {decl.name}", call.loc, "argument")
        if decl.body is None:
            self.diags.error(f"struct {decl.name} has no `var body: some View {{ … }}`", decl.loc, "struct")
            return []
        self.depth += 1
        try:
            views = self.block(decl.body, senv)
        finally:
            self.depth -= 1
        for v in views:
            v.component = v.component or decl.name
        return views

    # --- edit mode (R-EDIT-004) -------------------------------------------------------------------

    def _ordinal(self, call: A.Call) -> str:
        """The ordinal of the view node a call is: the call itself, or the bare identifier it was made for."""
        found = self._ordinals.get(id(call))
        if found is None and isinstance(call.callee, A.Ident):
            found = self._ordinals.get(id(call.callee))
        return found or ""

    def _note_foreign(self, decl: A.StructDecl) -> None:
        if id(decl) not in self._foreign_done:
            self._foreign_done.add(id(decl))
            self._foreign.update(id(n) for n in struct_view_nodes(decl))

    def _mark(self, view: View, node: A.Node, env: Env) -> View:
        """In edit mode, record the view node a view came from (C4) and what derived it (C5). A view no
        view node produced (a literal or a variable used as a view, C7) gets neither."""
        if not self.edit:
            return view
        ordinal = self._ordinal(node) if isinstance(node, A.Call) else self._ordinals.get(id(node), "")
        foreign = id(node) in self._foreign or (isinstance(node, A.Call) and isinstance(node.callee, A.Ident)
                                                and id(node.callee) in self._foreign)
        if ordinal or foreign:
            view.node = ordinal
            view.derived = env.derived
        return view

    def _element_view(self, name: str, call: A.Call, env: Env) -> View:
        el = self.pack.element(name)
        assert el is not None
        values = [self.value(arg.value, env) for arg in call.args]
        el = self._number_stepper(el, call, values) or el
        attrs: dict[str, object] = el.default_attrs
        extra: list[object] = []
        positional: list[tuple[A.Arg, object]] = []
        labelled: set[str] = set()  # the attributes labelled arguments give
        renames = dict(el.attrs)
        for arg, val in zip(call.args, values):
            if arg.label is None:
                positional.append((arg, val))
            else:
                if not self._understood(el, arg, val):
                    self.diags.warning(f"'{arg.label}' is not understood by {name} in pack '{self.pack.id}'",
                                       arg.loc or call.loc, "argument")
                label = renames.get(arg.label) or self.pack.attrs.get(arg.label, arg.label)
                attrs[label] = val
                labelled.add(label)
        # A positional argument takes its parameter's name through the same renames as a labelled one.
        keys = [renames.get(p) or self.pack.attrs.get(p, p) for p in el.params]
        # R-EVAL-004.C2, C14: positional arguments fill, in order, the parameters no labelled argument gives.
        free = [k for k in keys if k not in labelled]
        for i, (arg, val) in enumerate(positional):
            if i < len(free):
                attrs[free[i]] = val
            elif i < len(keys):
                # C15: no parameter is left for it; reported unless the label gives its own parameter the same value.
                if not (keys[i] in labelled and val == attrs.get(keys[i])):
                    self.diags.warning(f"argument {i + 1} of {name} is dropped in pack '{self.pack.id}': "
                                       f"a labelled argument gives its parameter",
                                       getattr(arg.value, "loc", None) or call.loc, "argument")
            else:
                extra.append(val)
        view = self._mark(View(name, el.role, el, attrs, extra, loc=call.loc), call, env)
        for label, closure in call.trailing:
            views = self.block(closure.body, env)
            if label is None:
                view.children = views
            else:
                view.slots[dict(el.attrs).get(label) or self.pack.attrs.get(label, label)] = views
        # A closure passed as a labelled argument (`content: { … }`) is a slot too.
        for key, val in list(attrs.items()):
            if isinstance(val, Thunk):
                if key in _ACTION_LABELS:
                    del attrs[key]
                    continue
                views = self.run_thunk(val)
                del attrs[key]
                if key == "content" and not view.children:
                    view.children = views
                else:
                    view.slots[key] = views
            elif isinstance(val, ViewList):
                view.slots.setdefault(key, val.views)
        return view

    def _number_stepper(self, el: ElementDef, call: A.Call, values: list[object]) -> ElementDef | None:
        """R-EVAL-004.C13: the inherited number stepper an element of the same name stands for when a pack made
        that name a row of steps (Mantine's, MUI's and PrimeVue's Stepper) and the call gives a text or a value
        but no steps; None for any other call."""
        if el.role != "steps" or call.trailing or any(a.label in _STEPS_LABELS for a in call.args):
            return None
        given = [v for a, v in zip(call.args, values) if a.label is None]
        if not (isinstance(given[0], str) if given else any(a.label in ("label", "value") for a in call.args)):
            return None
        return next((p.elements[el.name] for p in reversed(self.pack.lineage())
                     if el.name in p.elements and p.elements[el.name].role == "stepper"), None)

    def _understood(self, el, arg: A.Arg, val: object) -> bool:
        """R-EVAL-004.C7: a labelled argument is understood when the element's params or defaults name it,
        an argument alias of the element or its pack renames it, its role reads it, its pack types it for the
        element (``types``, R-PACK-017.C3), it is a closure or views (a slot), or a discarded action; a
        binding (`$name`) is never reported (C9)."""
        label = arg.label
        read = roles.reads(el.role)
        if read is None or label in read or label in _ACTION_LABELS:
            return True
        if label in el.params or any(k == label for k, _ in el.defaults) or any(k == label for k, _ in el.attrs):
            return True
        if label in el.typed or label in self.pack.attrs:
            return True
        if isinstance(val, (Thunk, ViewList)):
            return True
        return isinstance(arg.value, A.Ident) and arg.value.binding

    def _apply_modifier(self, member: A.Member, call: A.Call, env: Env) -> list[View]:
        targets = self.views(member.base, env)
        name = member.name
        if name in vocabulary.IGNORED and name not in self.pack.modifiers:
            return targets  # behaviour only (.onTapGesture { … }): its closures are never evaluated
        args: list[object] = []
        kwargs: dict[str, object] = {}
        for arg in call.args:
            val = self.value(arg.value, env)
            if arg.label is None:
                args.append(val)
            else:
                kwargs[arg.label] = val
        content: list[View] | None = None
        slots: dict[str, list[View]] = {}
        for label, closure in call.trailing:
            views = self.block(closure.body, env)
            if label is None:
                content = views
            else:
                slots[label] = views
        for key in list(kwargs):
            val = kwargs[key]
            if isinstance(val, Thunk):
                del kwargs[key]
                if key not in ("action", "perform"):
                    slots[key] = self.run_thunk(val)
            elif isinstance(val, ViewList) and content is None and key == "content":
                content = val.views
        if content is None:
            for i, a in enumerate(args):
                if isinstance(a, ViewList):
                    content = a.views
                    args.pop(i)
                    break
        spec = self.pack.modifiers.get(name)
        if spec is None and name not in vocabulary.RENDERED and name not in vocabulary.IGNORED:
            self.diags.warning(f"unknown modifier .{name}() is ignored", member.loc, "modifier")
            return targets
        if name in vocabulary.IGNORED and spec is None:
            return targets
        if name in ONCE_MODIFIERS and len(targets) > 1:
            targets_to_mark = targets[:1]  # one callout/pointer for a multi-view component, not one per view
        else:
            targets_to_mark = targets
        for v in targets_to_mark:
            if spec is not None:
                attr = spec.get("attr", name)
                if "value" in spec:
                    value = spec["value"]
                elif args:
                    value = args[0]
                elif kwargs:
                    value = next(iter(kwargs.values()))
                else:
                    value = True
                if isinstance(value, EnumValue):
                    # .blue.gradient names its colour (.containerBackground(.blue.gradient, for: .navigation))
                    value = value.namespace.rpartition(".")[2] if value.name == "gradient" and value.namespace \
                        else value.name
                if "roles" in spec:
                    apply_style(v, spec["roles"], attr, value, self._styled)
                else:
                    v.attrs[attr] = value
            else:
                v.modifiers.append(Modifier(name, list(args), dict(kwargs), content, slots, member.loc))
        return targets

    # --- values ----------------------------------------------------------------------------------

    def value(self, expr: A.Node, env: Env) -> object:
        if isinstance(expr, A.Literal):
            return expr.value
        if isinstance(expr, A.StringLit):
            return "".join(p if isinstance(p, str) else format_value(self.value(p, env)) for p in expr.parts)
        if isinstance(expr, A.Ident):
            found, val = env.lookup(expr.name)
            if found:
                return val
            if self.libraries.known(expr.name) or (self.pack and self.pack.element(expr.name)):
                return ViewList(self.views(expr, env))
            self.diags.error(f"unknown name {expr.name!r}", expr.loc, "unknown")
            return None
        if isinstance(expr, A.EnumCase):
            return EnumValue(expr.name)
        if isinstance(expr, A.Member):
            return self._member_value(expr, env)
        if isinstance(expr, A.Call):
            return self._call_value(expr, env)
        if isinstance(expr, A.ArrayLit):
            return [self.value(i, env) for i in expr.items]
        if isinstance(expr, A.DictLit):
            return {format_value(self.value(k, env)) if not isinstance(k, A.Literal) else k.value:
                    self.value(v, env) for k, v in expr.items}
        if isinstance(expr, A.TupleLit):
            if any(a.label for a in expr.items):
                return {a.label or str(i): self.value(a.value, env) for i, a in enumerate(expr.items)}
            return tuple(self.value(a.value, env) for a in expr.items)
        if isinstance(expr, A.RangeExpr):
            lo, hi = self.value(expr.lo, env), self.value(expr.hi, env)
            if isinstance(lo, (int, float)) and isinstance(hi, (int, float)) and not (
                    isinstance(lo, int) and isinstance(hi, int)):
                return [float(lo), float(hi)]  # a continuous range (Slider in: 0.2...0.8): its bounds
            if not isinstance(lo, int) or not isinstance(hi, int):
                self.diags.error("a range needs numeric bounds", expr.loc, "value")
                return []
            return list(range(lo, hi + 1 if expr.inclusive else hi))
        if isinstance(expr, A.Unary):
            v = self.value(expr.operand, env)
            if expr.op == "!":
                return not truthy(v)
            if isinstance(v, (int, float)):
                return -v
            self.diags.error("'-' needs a number", expr.loc, "value")
            return None
        if isinstance(expr, A.Binary):
            return self._binary(expr, env)
        if isinstance(expr, A.Ternary):
            return self.value(expr.then if truthy(self.value(expr.cond, env)) else expr.other, env)
        if isinstance(expr, A.Subscript):
            base, idx = self.value(expr.base, env), self.value(expr.index, env)
            try:
                return base[idx]  # type: ignore[index]
            except (KeyError, IndexError, TypeError):
                self.diags.error("subscript out of range", expr.loc, "value")
                return None
        if isinstance(expr, A.KeyPath):
            return None
        if isinstance(expr, A.Closure):
            return Thunk(expr, env)
        self.diags.error("unsupported expression", expr.loc, "value")
        return None

    def _binary(self, expr: A.Binary, env: Env) -> object:
        op = expr.op
        if op == "&&":
            return truthy(self.value(expr.left, env)) and truthy(self.value(expr.right, env))
        if op == "||":
            return truthy(self.value(expr.left, env)) or truthy(self.value(expr.right, env))
        a, b = self.value(expr.left, env), self.value(expr.right, env)
        try:
            return binary_op(op, a, b)
        except (TypeError, ZeroDivisionError):
            self.diags.error(f"cannot apply {op!r} to these values", expr.loc, "value")
            return None

    def _is_view_expr(self, expr: A.Node, env: Env) -> bool:
        """Whether an expression's root is a view call (so a member call on it is a modifier)."""
        while isinstance(expr, (A.Call, A.Member)):
            if self._qualified(expr.callee if isinstance(expr, A.Call) else expr, env) is not None:
                return True
            if isinstance(expr, A.Call) and (dotted := dotted_name(expr.callee, env)) is not None:
                joined = dotted.replace(".", "")
                return self.libraries.known(joined) or joined == "ForEach" or bool(self.pack and self.pack.element(joined))
            expr = expr.callee if isinstance(expr, A.Call) else expr.base
        if isinstance(expr, A.Ident):
            if env.lookup(expr.name)[0]:
                found = env.lookup(expr.name)[1]
                return isinstance(found, (Thunk, ViewList))
            return self.libraries.known(expr.name) or bool(self.pack and self.pack.element(expr.name))
        return False

    def _member_value(self, expr: A.Member, env: Env) -> object:
        base = expr.base
        if isinstance(base, A.Ident):
            found, _ = env.lookup(base.name)
            if not found and not self.libraries.known(base.name):
                return EnumValue(expr.name, namespace=base.name)
        val = self.value(base, env)
        name = expr.name
        if isinstance(val, dict):
            if name in val:
                return val[name]
        if isinstance(val, (list, tuple, str, dict)):
            if name == "count":
                return len(val)
            if name == "isEmpty":
                return len(val) == 0
            if isinstance(val, (list, tuple)) and name in ("first", "last"):
                return (val[0] if name == "first" else val[-1]) if val else None
        if isinstance(val, tuple) and name.isdigit() and int(name) < len(val):
            return val[int(name)]
        if isinstance(val, EnumValue):
            return EnumValue(name, namespace=val.name)
        if isinstance(val, str) and name in ("self",):
            return val
        self.diags.error(f"value has no member {name!r}", expr.loc, "value")
        return None

    def _call_value(self, expr: A.Call, env: Env) -> object:
        callee = expr.callee
        args = [self.value(a.value, env) for a in expr.args if a.label is None]
        kwargs = tuple((a.label, self.value(a.value, env)) for a in expr.args if a.label is not None)
        if isinstance(callee, A.EnumCase):
            if callee.name == "constant" and len(args) == 1:  # Binding.constant(x)
                return args[0]
            return EnumValue(callee.name, args=tuple(args), kwargs=kwargs)
        if isinstance(callee, A.Ident):
            n = callee.name
            if self.libraries.known(n) or n == "ForEach" or (self.pack and self.pack.element(n)):
                return ViewList(self.views(expr, env))
            found, val = env.lookup(n)
            if found and isinstance(val, Thunk):
                return ViewList(self.run_thunk(val))
            return CallValue(n, tuple(args), kwargs)
        if isinstance(callee, A.Member):
            if self._qualified(callee, env) is not None:  # `acme.Card()` (R-IMP-007.C4)
                return ViewList(self.views(expr, env))
            dotted = dotted_name(callee, env)
            if dotted is not None and self._is_view_expr(expr, env):  # `Badge.Ribbon("New")` (R-EVAL-003.C9)
                return ViewList(self.views(expr, env))
            # String / collection methods; otherwise a view with modifiers used as a value.
            if callee.name in ("uppercased", "lowercased", "capitalized"):
                s = self.value(callee.base, env)
                if isinstance(s, str):
                    return s.upper() if callee.name == "uppercased" else (
                        s.lower() if callee.name == "lowercased" else s.title())
            if callee.name in ("contains", "hasPrefix", "hasSuffix") and len(args) == 1:
                seq = self.value(callee.base, env)
                if callee.name == "contains" and isinstance(seq, (list, tuple, str, dict)):
                    return args[0] in seq if not isinstance(seq, str) else str(args[0]) in seq
                if isinstance(seq, str):
                    return seq.startswith(str(args[0])) if callee.name == "hasPrefix" else seq.endswith(str(args[0]))
            if callee.name == "joined":
                seq = self.value(callee.base, env)
                if isinstance(seq, (list, tuple)):
                    sep = dict(kwargs).get("separator", "")
                    return str(sep).join(format_value(x) for x in seq)
            if isinstance(callee.base, (A.EnumCase, A.Member, A.Call)) and not self._is_view_expr(callee.base, env):
                base_val = self.value(callee.base, env)
                if isinstance(base_val, EnumValue):  # .red.opacity(0.3), .title.bold()
                    return EnumValue(callee.name, namespace=base_val.name, args=tuple(args), kwargs=kwargs)
            if isinstance(callee.base, A.Ident) and not env.lookup(callee.base.name)[0] \
                    and not self.pack.element(callee.base.name) and not self.libraries.known(callee.base.name):
                return EnumValue(callee.name, namespace=callee.base.name, args=tuple(args), kwargs=kwargs)
            return ViewList(self.views(expr, env))
        return CallValue("", tuple(args), kwargs)


_MISSING = object()
#: Closure-valued labelled arguments discarded without evaluation (R-EVAL-004.C5).
_STEPS_LABELS = frozenset({"steps", "items", "active", "activeStep", "current", "selection", "errors"})
_ACTION_LABELS = frozenset({"action", "onCommit", "onEditingChanged", "perform"})
