"""The cases of the language and its evaluation: import-*, lang-*, eval-*, template-*, edit-* and diag-*."""

from __future__ import annotations

from .components import PAGE_PILL
from .model import Case


def import_cases() -> list[Case]:
    return [
        Case("import-module", "`import <Module>` selects the pack (Fluent → fluent)",
             'import FluentUI\nVStack { Text("Fluent by import"); Button("OK") }', {"device": "fit"}),
        Case("import-module-alias", "a second module name of the same pack (MUI)",
             'import MaterialUI\nButton("Material")', {"device": "fit"}),
        Case("import-component", "a struct imported from a component file",
             'import "components/pill"\nHStack(spacing: 8) { StatusPill(text: "Online"); '
             'StatusPill(text: "Offline", color: .red) }', {"device": "fit"}),
        Case("import-component-extension", "the .mockitdown extension may be written",
             'import "components/pill.mockitdown"\nStatusPill(text: "Online")', {"device": "fit"}),
        Case("import-nested", "a component file importing another, with trailing content",
             'import "components/person"\nVStack { PersonRow(name: "Ana Lima", role: "Design lead") '
             '{ Button("Message") } }.frame(width: 420)', {"device": "fit"}),
        Case("import-relative-nested", "a component file importing its neighbour with a ./ path",
             'import "components/pills"\nPillRow()', {"device": "fit"}),
        Case("import-component-in-pack", "an imported component rendered in another pack",
             'import Bootstrap\nimport "components/pill"\nStatusPill(text: "Degraded", color: .orange)',
             {"device": "fit"}),
        Case("import-inline-struct", "a struct declared in the block",
             'struct Hello: View {\n  var who: String = "World"\n  var body: some View { Text("Hello, \\(who)!") }\n}\n'
             'VStack { Hello(); Hello(who: "Ana") }', {"device": "fit"}),
        Case("import-libraries", "two libraries declaring Card, called qualified; Row and Panel unqualified (R-IMP-007)",
             'import "acme/cards"\nimport "contoso/cards"\nVStack(alignment: .leading, spacing: 8) {\n'
             '  acme.Card(title: "Vendor")\n  contoso.Card(title: "Ours")\n  Row()\n  acme.Panel()\n}',
             {"device": "fit"}),
        Case("import-library-alias", "`import … as` names the library (R-IMP-007.C1)",
             'import "acme/cards"\nimport "contoso/cards" as Co\nVStack(spacing: 8) {\n  Co.Card()\n  acme.Card()\n}',
             {"device": "fit"}),
        Case("import-page-library", "`import \"#cards\"` resolves to a library block of the page (R-IMP-008.C3, C9)",
             'import "#cards"\nHStack(spacing: 8) { Pill(text: "On"); Pill(text: "Off") }',
             {"device": "fit", "libraries": {"cards": PAGE_PILL}}),
        Case("import-inline-overrides", "a struct in the block replaces an imported one",
             'import "components/pill"\nstruct StatusPill: View {\n  var text: String\n  var color: Color = .blue\n'
             '  var body: some View { Badge(text) }\n}\nStatusPill(text: "Local")', {"device": "fit"}),
    ]


def lang_cases() -> list[Case]:
    out = [
        Case("lang-let-if", "let bindings and if/else", 'let n = 3\nVStack {\n  if n > 2 { Text("many") } else { Text("few") }\n'
             '  Text("n = \\(n)")\n}'),
        Case("lang-foreach", "ForEach over a list", 'List { ForEach(["Ana", "Ben", "Cy"]) { name in Text(name) } }'),
        Case("lang-text-markdown", "inline Markdown in Text", 'Text("**Bold**, *italic*, `code` and [link](#x)")'),
        Case("lang-fonts", "font styles", 'VStack(alignment: .leading) { Text("Title").font(.title); '
             'Text("Headline").font(.headline); Text("Caption").font(.caption).foregroundStyle(.secondary) }'),
        Case("lang-modifiers-layout", "padding, frame, background, border, corner radius",
             'Text("Box").padding(12).frame(width: 160, height: 60).background(.surface).border(.separator)'
             '.cornerRadius(8)'),
        Case("lang-colors", "colour values (Color(red:green:blue:) is that colour, #216)",
             'HStack { Color(.red); Color(.blue); Color("#336699"); '
             'Color(red: 0.2, green: 0.6, blue: 0.4) }.frame(height: 40)'),
        Case("lang-escape", "HTML is escaped", 'Text("<b>not bold</b> & \\"quoted\\"")'),
        Case("lang-text-linefeed", "a line feed in text is a `<br>` (R-REND-005.C3)", 'Text("first\\nsecond")'),
        Case("lang-colour-not-accepted", "a colour that is not accepted emits no style (R-REND-004.C7)",
             'VStack {\n  Text("a").foregroundStyle("red;background:url(x)")\n  Text("b").background("zzz")\n'
             '  Text("c").foregroundStyle("#336699")\n}'),
        Case("lang-modifiers-behaviour-only", "behaviour-only modifiers are ignored silently (R-EVAL-009.C5)",
             'Text("Plain").accessibilityHint("x").animation(.easeIn).allowsTightening(true).onTapGesture { }'),
        Case("lang-unicode", "non-ASCII text", 'Text("Grüße · 東京 · ⌘K · 🚀")'),
        Case("lang-ids-refs", "`.id()` and `.ref()` attributes",
             'VStack { Button("Save").id("save").ref("R-X-001") }'),
        Case("lang-stacks-spacing", "stack spacing and alignment",
             'HStack(alignment: .top, spacing: 24) { VStack(alignment: .trailing, spacing: 4) { Text("a"); Text("bb") }; '
             'Spacer(); Text("c") }.frame(width: 300)'),
        Case("lang-expressions", "operators, line feeds in a ternary, values and their text (R-LANG-006, R-EVAL-008)",
             'let on = true\nlet t = (name: "Ana", 3)\nlet m = ["k": [1, 2]]\nVStack(alignment: .leading) {\n'
             '  Text(on\n    ? "on"\n    : "off")\n'
             '  Text("\\(1 + 2 * 3) \\(7 / 2) \\(7.0 / 2) \\(1.0 / 3) \\(3.0) \\("a" + 1) \\(!on || false && on)")\n'
             '  Text("\\(nil) \\([1, 2]) \\(1...3) \\(0..<2) \\(.red) \\(t.name) \\(t.1) \\(m["k"]!.last)")\n'
             '  Text("\\("ab".uppercased()) \\(["a", "b"].joined(separator: "-")) \\("".isEmpty) \\(m.count) \\($on)")\n'
             '}'),
    ]
    for c in out:
        c.options.setdefault("device", "fit")
    return out


def eval_cases() -> list[Case]:
    """Name resolution (R-EVAL-003): dotted element names (C9, C10, TC-2)."""
    out = [
        Case("eval-dotted-names", "a dotted name calls the pack's joined element and keeps its name; Color.red is a colour",
             'VStack {\n  Badge.Ribbon("New")\n  BadgeRibbon("New")\n  Color.red.frame(height: 8)\n}'),
        Case("eval-dotted-names-unknown", "an unresolved dotted name is unknown under its dotted name",
             'Nope.Thing { Text("in") }', diagnostics=True),
        Case("eval-dotted-names-variable", "a variable as the first part makes it a member access",
             'let Badge = "x"\nBadge.Ribbon("New")', diagnostics=True),
        Case("eval-number-stepper", "a pack's row of steps written as the core's number stepper is one (R-EVAL-004.C13)",
             'VStack {\n  Stepper("Guests", value: 2)\n  Stepper("Quantity: 1")\n  Stepper(value: 3)\n'
             '  Stepper(["Cart", "Pay"], active: 1)\n  Stepper(["Cart", "Pay"], value: 1)\n}',
             {"pack": "mantine"}, diagnostics=True),
        Case("eval-positional-label-clash", "positional arguments fill, in order, the parameters no labelled "
             "argument gives; one left without a parameter is dropped and reported (R-EVAL-004.C14, C15)",
             'VStack {\n  Alert("Heads up", message: "The import finished.")\n  Alert("Saved", message: "Saved")\n'
             '  Alert("Positional only")\n  Alert(message: "Labelled only", title: "Title")\n'
             '  Alert("Heads up", "Second", message: "Kept")\n}',
             {"pack": "mui"}, diagnostics=True),
        Case("eval-positional-label-dropped", "a positional argument whose only parameter a labelled argument gives "
             "is dropped and reported, unless both give the same value (R-EVAL-004.C15)",
             'VStack {\n  Alert("Heads up", message: "The import finished.")\n  Alert("Same", message: "Same")\n'
             '  Alert("Positional only")\n  TextField("Name", text: "Ana Lima")\n}',
             {"pack": "lisa"}, diagnostics=True),
    ]
    for c in out:
        c.options.setdefault("device", "fit")
        c.options.setdefault("pack", "antd")
    return out


#: The template of the template-* cases (R-IMP-009.C5): a `content` slot, a slot with a default, an optional
#: slot and a defaulted value property.
APP_SHELL = """\
struct AppShell: View {
  var title = "App"
  @ViewBuilder var sidebar: some View = Text("Nav")
  @ViewBuilder var toolbar: (some View)?
  @ViewBuilder var content: some View
  var body: some View {
    HStack(alignment: .top, spacing: 16) {
      sidebar
      VStack(alignment: .leading, spacing: 8) { Text(title).font(.headline); toolbar; content }
    }
  }
}
"""


def template_cases() -> list[Case]:
    """Components as templates (R-IMP-009.C5): filling every slot, and only `content`."""
    out = [
        Case("template-slots", "a template filled completely, then only its content slot (R-IMP-009)",
             APP_SHELL + 'VStack(alignment: .leading, spacing: 24) {\n'
             '  AppShell(title: "Orders", toolbar: Button("New")) { Text("Table") }\n'
             '  AppShell { Text("Table") }\n}'),
    ]
    for c in out:
        c.options.setdefault("device", "fit")
    return out


def edit_cases() -> list[Case]:
    """Edit-mode rendering (R-EDIT-004.C9): `data-mkd-node` on every role root a view node produced and
    `data-mkd-derived` on those a ForEach, an if or a struct body produced."""
    out = [
        Case("edit-nested-stacks", "edit mode: nested stacks, a bare identifier as a view", """
VStack(spacing: 8) {
  HStack {
    Text("A")
    Spacer()
    Text("B")
  }
  HStack(spacing: 4) {
    Image(systemName: "star")
    Text("C")
  }
  Divider
}"""),
        Case("edit-list-cards", "edit mode: a list of cards", """
List {
  Card("Standup") {
    Text("9:00")
    Button("Join")
  }
  Card("Review") {
    Text("14:00")
  }
}"""),
        Case("edit-modifier-chain", "edit mode: modifier chains and a view in a modifier's closure", """
VStack {
  Text("Title")
    .font(.title)
    .bold()
    .padding(8)
  Button("Go")
    .buttonStyle(.borderedProminent)
    .disabled(true)
  Image(systemName: "bell")
    .overlay(alignment: .topTrailing) {
      Badge("3")
    }
}"""),
        Case("edit-slots", "edit mode: labelled closures and a view-valued argument", """
VStack(alignment: .leading, spacing: 12) {
  Label {
    Text("Inbox")
  } icon: {
    Image(systemName: "tray")
  }
  Card("Plan", subtitle: Text("Due today")) {
    Text("Body")
  } header: {
    Badge("New")
  }
}"""),
        Case("edit-presentation", "edit mode: an alert and a sheet", """
VStack {
  Text("Inbox")
  Button("Delete")
    .alert("Delete?", isPresented: true) {
      Button("Cancel")
      Button("Delete", role: .destructive)
    } message: {
      Text("This cannot be undone.")
    }
}
.sheet(isPresented: true) {
  VStack {
    Text("New message")
    Button("Send")
  }
}"""),
        Case("edit-foreach", "edit mode: views of a ForEach, and of an if inside one, are derived", """
VStack {
  ForEach(["Mon", "Tue"], id: \\.self) { day in
    Text(day)
  }
  ForEach(1...2, id: \\.self) { i in
    if i == 1 {
      Text("one")
    } else {
      Badge("\\(i)")
    }
  }
}"""),
        Case("edit-if-else", "edit mode: views of an if/else and an else-if branch are derived", """
let signedIn = false
VStack {
  if signedIn {
    Text("Welcome back")
  } else {
    Button("Sign in")
    Text("or create an account")
  }
  if signedIn {
    Text("A")
  } else if !signedIn {
    Label("Offline", systemImage: "wifi.slash")
  }
}"""),
        Case("edit-struct", "edit mode: a struct component's body is derived from each call; its content is not", """
struct TaskRow: View {
  var title: String
  var done: Bool = false
  @ViewBuilder var trailing: Content
  var body: some View {
    HStack {
      Image(systemName: done ? "checkmark.circle" : "circle")
      Text(title)
      Spacer()
      trailing
    }
  }
}

VStack {
  TaskRow(title: "Write spec", done: true) {
    Badge("2")
  }
  TaskRow(title: "Review") {
    Text("today")
  }
}"""),
        Case("edit-literal", "edit mode: a string literal and variables used as views carry no attribute", """
let name = "Ada"
VStack {
  "A plain string"
  Text("A text")
  name
  ForEach(["x"], id: \\.self) { s in
    s
  }
}"""),
        Case("edit-import", "edit mode: an imported component's views are derived from the call, with no node", """
import "components/pill"
HStack(spacing: 8) {
  StatusPill(text: "Online")
}"""),
        Case("edit-marks", "edit mode: annotation marks, the Elements table and the source carry no attribute", """
VStack(spacing: 8) {
  Text("Inbox").id("title").callout(1, "Title")
  Button("Compose").id("compose").ref("R-MAIL-001")
}""", {"elements": True, "source": True}),
    ]
    for c in out:
        c.options.setdefault("device", "fit")
        c.options["edit"] = True
    return out


def diag_cases() -> list[Case]:
    out = [
        Case("diag-syntax-error", "a syntax error stops rendering", 'VStack { Text("open"'),
        Case("diag-syntax-unterminated-string", "an unterminated string", 'Text("never closed)'),
        Case("diag-unknown-element", "an unknown element is reported", 'VStack { Text("ok"); Frobnicate("x") }'),
        Case("diag-unknown-module", "an import naming no known pack", 'import NoSuchKit\nText("x")'),
        Case("diag-module-conflict", "a second pack import is ignored", 'import SwiftUI\nimport FluentUI\nText("x")'),
        Case("diag-import-missing", "a missing component file", 'import "components/nope"\nText("x")'),
        Case("diag-import-libraries",
             "libraries: a name that is not an identifier, an ambiguous Card, a missing qualified component (R-IMP-007)",
             'import "acme/cards"\nimport "contoso/cards"\nimport "my-lib/tags"\nVStack {\n  Card()\n'
             '  acme.Nope()\n  Tag()\n}'),
        Case("diag-import-page-library",
             "library blocks: top-level views in one are ignored; none named #nope precedes the block (R-IMP-008.C4)",
             'import "#cards"\nimport "#nope"\nText("x")', {"libraries": {"cards": PAGE_PILL + 'Text("demo")\n'}}),
        Case("diag-import-relative", "a ./ import in a block with no importing file",
             'import "./components/pill"\nText("x")'),
        Case("diag-image-missing", "a local image with no asset paths", 'Image("photo.png").frame(width: 80, height: 60)'),
        Case("diag-image-scheme", "an unsupported image scheme", 'Image("javascript:alert(1)")'),
        Case("diag-image-data-not-image", "a data: URI that is not an image", 'Image("data:text/html,hi")'),
        Case("diag-unknown-icon", "an unknown icon name", 'Icon("unknown-glyph-name")'),
        Case("diag-unknown-appearance", "an unknown appearance from @Screen",
             '@Screen(appearance: .sepia)\nText("x")'),
        Case("diag-unknown-chrome", "an unknown chrome", 'Text("x")', {"chrome": "spaceship"}),
        Case("diag-unknown-device", "an unknown device", 'Text("x")', {"device": "toaster"}),
        Case("diag-unknown-device-pack", "an unknown device lists the pack's own forms too (swiftui: watch, vision, tv)",
             'Text("x")', {"pack": "swiftui", "device": "toaster"}),
        Case("diag-unknown-pack-option", "an unknown pack option", 'Text("x")', {"pack": "no-such-pack"}),
        Case("diag-warnings-hidden", "warnings are reported but not shown by default",
             'import NoSuchKit\nText("x")'),
        Case("diag-warnings-shown", "show_warnings puts warnings above the figure",
             'import NoSuchKit\nText("x")', {"show_warnings": True}),
        Case("diag-errors-shown", "errors are shown above the figure with the rest rendered",
             'VStack { Text("kept"); Frobnicate() }', {"show_warnings": True}),
        Case("diag-unknown-label",
             "unknown labelled arguments: a misspelt label on a core and on a pack element warn; an alias, "
             "a default, a slot, an action and a binding do not (R-EVAL-004.C7-C9)",
             'let query = "rain"\nVStack(spacng: 8) {\n'
             '  Button("Save", type: "primary", variant: "default", action: { save() })\n'
             '  Input("Search", allowClear: true, onSearch: $query)\n'
             '  Card(title: "Orders", extra: Link("More")) { Text("Body") }\n'
             '  Switch("Wi-Fi", chekced: true)\n}', {"pack": "antd"}),
        Case("diag-template-slots",
             "a template's slots: a missing content, an unknown labelled closure, a trailing closure with no slot "
             "(R-EVAL-005.C2, C4)",
             'struct Panel: View {\n  var title = "Panel"\n  @ViewBuilder var content: some View\n'
             '  var body: some View { VStack { Text(title); content } }\n}\n'
             'struct Caption: View {\n  var text: String\n  var body: some View { Text(text) }\n}\n'
             'VStack {\n  Panel()\n  Panel { Text("in") } footer: { Text("x") }\n'
             '  Caption(text: "a") { Text("b") }\n}'),
    ]
    for c in out:
        c.diagnostics = True
        c.options.setdefault("device", "fit")
    return out
