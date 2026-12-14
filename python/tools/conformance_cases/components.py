"""The component libraries the import-* and library cases import (R-IMP-007, R-IMP-008)."""

from __future__ import annotations

#: The library block of the page-library cases (the render option `libraries`, R-IMP-008.C9).
PAGE_PILL = ('struct Pill: View {\n  var text: String\n  var body: some View {\n'
             '    Text(text).font(.footnote).padding(.horizontal, 10).padding(.vertical, 4).border(.separator)\n  }\n}\n')

COMPONENTS: dict[str, str] = {
    "components/pill.mockitdown": """\
// A status pill: a coloured dot and a short label.
struct StatusPill: View {
  var text: String
  var color: Color = .green
  var body: some View {
    HStack(spacing: 6) {
      Circle().fill(color).frame(width: 8, height: 8)
      Text(text).font(.footnote)
    }
    .padding(.horizontal, 10).padding(.vertical, 4)
    .background(.surface).border(.separator).cornerRadius(12)
  }
}
""",
    "components/person.mockitdown": """\
// A person row with trailing content; imports the pill library.
import "pill"

struct PersonRow: View {
  var name: String
  var role: String
  var status: String = "Online"
  @ViewBuilder var trailing: Content
  var body: some View {
    HStack(spacing: 12) {
      Avatar(name)
      VStack(alignment: .leading, spacing: 2) {
        Text(name).font(.headline)
        Text(role).font(.footnote).foregroundStyle(.secondary)
      }
      Spacer()
      StatusPill(text: status)
      trailing
    }
    .padding(.vertical, 6)
  }
}
""",
    "components/pills.mockitdown": """\
// A row of status pills; imports the pill library beside it with a ./ path.
import "./pill"

struct PillRow: View {
  var body: some View {
    HStack(spacing: 8) {
      StatusPill(text: "Online")
      StatusPill(text: "Away", color: .orange)
    }
  }
}
""",
    "acme/cards.mockitdown": """\
// Library `acme` (R-IMP-007): a Card, a Row, and a Panel whose body uses acme's own Card.
struct Card: View {
  var title: String = "Acme"
  var body: some View {
    VStack(alignment: .leading, spacing: 2) {
      Text(title).font(.headline)
      Text("by Acme").font(.caption)
    }
    .padding(8)
  }
}

struct Row: View {
  var body: some View {
    HStack(spacing: 6) {
      Image(systemName: "star")
      Text("Acme row")
    }
  }
}

struct Panel: View {
  var body: some View {
    VStack(alignment: .leading, spacing: 4) {
      Text("Panel").font(.caption)
      Card(title: "In panel")
    }
  }
}
""",
    "contoso/cards.mockitdown": """\
// Library `contoso` (R-IMP-007): a Card with the name of acme's.
struct Card: View {
  var title: String = "Contoso"
  var body: some View {
    HStack(spacing: 6) {
      Text(title).bold()
      Text("by Contoso")
    }
    .padding(8)
  }
}
""",
    "my-lib/tags.mockitdown": """\
// A library whose name, `my-lib`, is not an identifier (R-IMP-007.C2).
struct Tag: View {
  var body: some View { Text("tag") }
}
""",
}
