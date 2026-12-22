---
id: R-EVAL-004
title: Binding element arguments
status: active
version: 0.31.9
rev: 6
page: LANG.2
slot: reqs
order: 4
source: [SRC-2, SRC-12]
realizes: [F-2, F-3, F-12]
constrained_by: [A-EVAL-1, M-PACK-2, M-VIEW-1]
reverse_engineered: true
hash: f22d3ae46c50
refs: [R-PACK-011, R-PACK-017]
pins: [specification@0.26.25]
---

C1: When an element is called, the evaluator MUST start the view's attributes from the element definition's defaults, then set one attribute per labelled argument, named by its label.
C2: The evaluator MUST assign positional arguments in order to those of the element definition's `params` whose attribute no labelled argument of the call sets; positional arguments beyond the number of `params` MUST be kept as extra arguments.
C3: The evaluator MUST evaluate an element's unlabelled trailing closure as its children and each labelled trailing closure as a named slot.
C4: When a labelled argument's value is a closure, the evaluator MUST evaluate it as views: the argument `content` becomes the children when there are none yet, any other label becomes a slot of that name.
C5: The evaluator MUST discard closure-valued arguments labelled `action`, `onCommit`, `onEditingChanged` or `perform` without evaluating them.
C6: When a labelled argument's value is a list of views (a view call used as an argument, such as `label: Label(…)`), the evaluator MUST also make it the slot of that label unless a slot of that name already exists.
V1: `Button("Save", systemImage: "tray") { … }` with params `["label"]` yields attributes `label="Save"`, `systemImage="tray"`; `Section("A") { X() } footer: { Y() }` yields children `[X]` and slot `footer: [Y]`; `Button("Go", action: { doIt() })` evaluates nothing for `action`.
C7: A labelled argument of an element call is understood when its label is a name in the element definition's `params` or `defaults`, an argument alias of the element or its pack (R-PACK-011), a label its render role reads (C8), a name the element definition's `types` gives a type (R-PACK-017.C3) or a discarded action label (C5), or when its value is a closure or views (C3, C4, C6).
C8: `shared/language/roles.json` MUST list the labels each render role reads as the keys of `params` (R-PACK-017.C1), at the top level those every role reads through the common element markup and in each role's rule those it reads besides, and both variants MUST take the labels of C7 from that file.
C9: If a labelled argument of an element call is not understood (C7) and its value is not a binding (`$name`), then the evaluator MUST report the warning "'<label>' is not understood by <Element> in pack '<id>'" with code `argument`, at the argument's location, and still render the element.
C10: The shipped design patterns, the reference samples and the example site MUST render without a warning of C9 or C15.
C11: When a role's rule has no `params`, or the TypeScript core has no role rules loaded, the evaluator MUST NOT report the warning of C9 for that role's elements.
C12: The Python test suite MUST fail when rendering the conformance corpus looks up a label on a view that neither the common `params` nor its role's name.
C13: Where a pack makes the name of an inherited element of role `stepper` an element of role `steps` (Mantine's, MUI's and PrimeVue's `Stepper`), and a call of it has no trailing closure, none of the labels `steps`, `items`, `active`, `activeStep`, `current`, `selection` and `errors`, and either a first positional argument that is a text or, without positional arguments, a `label` or `value` label, the evaluator MUST bind the call to the inherited element, so that it draws the number stepper; any other call stays the pack's row of steps.
C14: The attribute a positional argument sets MUST be its parameter's name renamed as a label of that name would be (the element's argument aliases, then its pack's, R-PACK-011), so that a labelled argument and a positional one giving the same attribute meet in C2 and the labelled one is kept.
C15: If a positional argument within the number of `params` finds no parameter left (C2), then the evaluator MUST drop it and report the warning "argument <n> of <Element> is dropped in pack '<id>': a labelled argument gives its parameter" with code `argument`, at the argument's location, unless the parameter at its own position is set by a labelled argument to an equal value.
V2: `Text("Hi", colour: .red)` warns "'colour' is not understood by Text in pack 'base'" at line 1, column 12 and still renders `Hi`; `Toggle("Wi-Fi", unheard: $on)`, `Button("Go", action: { … })`, `Button("Save", type: "primary")` in antd and `Card(cover: Image("photo.png"))` warn nothing.
V3: In `mantine`, `Stepper("Guests", value: 2)` is the number stepper with the label Guests and the value 2, without a warning; `Stepper(["Cart", "Pay"], active: 1)` is a row of two steps, the second current.
V4: In `mui`, whose `Alert` has params `["message", "title"]`, `Alert("Heads up", message: "The import finished.")` yields `title="Heads up"`, `message="The import finished."` without a warning; in `lisa`, whose `Alert` has params `["message"]`, the same call keeps the message and warns "argument 1 of Alert is dropped in pack 'lisa': a labelled argument gives its parameter"; `Alert("Same", message: "Same")` warns nothing; `TextField("Name", text: "Ana Lima")` with params `["text", "placeholder"]` yields `text="Ana Lima"`, `placeholder="Name"`.
