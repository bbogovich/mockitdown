---
id: R-LANG-001
title: Lexical structure
status: active
version: 0.2.0
rev: 0
page: LANG.1
slot: reqs
order: 1
source: [SRC-2]
realizes: [F-2]
constrained_by: [A-SYN-1]
decisions: [ADR-2]
reverse_engineered: true
hash: cbe8b18acc6b
pins: [specification@0.24.6]
---

C1: The lexer MUST accept mockitdown source as Unicode text and report positions as 1-based line and column numbers.
C2: The lexer MUST treat spaces, tabs, carriage returns and a byte-order mark as insignificant, and MUST emit each line feed as a NEWLINE token.
C3: The lexer MUST skip line comments (`//` to the end of the line) and block comments (`/*` … `*/`), and block comments MUST nest.
C4: If a block comment is not terminated, then the lexer MUST raise a syntax error "unterminated block comment" located at the comment's start.
C5: The lexer MUST recognise identifiers as a letter or `_` followed by letters, digits or `_`, and MUST recognise a backtick-escaped identifier (`` `default` ``) as an identifier whose name is the text between the backticks.
C6: The lexer MUST treat exactly these words as keywords: `import`, `struct`, `var`, `let`, `if`, `else`, `in`, `true`, `false`, `nil`, `some`, `private`, `public`, `fileprivate`, `internal`, `static`, `return`.
C7: The lexer MUST recognise integer literals (digits, with `_` separators ignored) and floating-point literals (digits `.` digits); a `.` not followed by a digit MUST NOT be part of a number, so `0...5` lexes as a range.
C8: The lexer MUST recognise the punctuation `..<` `...` `==` `!=` `&&` `->` `<=` `>=` `{` `}` `(` `)` `[` `]` `,` `:` `;` `.` `=` `!` `@` `#` `+` `-` `*` `/` `<` `>` `?` `\` `$` `&` and the or-operator (two vertical bars), matching the longest first.
C9: If the lexer meets any other character outside a string or comment, then it MUST raise a syntax error "unexpected character" at that position.
V1: A source mixing nested block comments, line comments, `_`-separated numbers, escaped identifiers and a range `0...5` tokenizes without error and with correct positions; a stray `%` is a located syntax error.
<!-- file: TC-1.md -->
---
id: TC-1
title: Comments, numbers and ranges
verifies: [C3, C7, C9]
---

**Given** the source `/* a /* nested */ comment */ Text("x") // tail` followed by a line `ForEach(0...5) { i in Text("\(i)") }`,
**when** it is tokenized, **then** the comment produces no tokens, `0...5` produces NUMBER, RANGE_CLOSED,
NUMBER, and no error is raised. **Given** `Text(%)`, **then** a syntax error "unexpected character '%'"
is raised at line 1, column 6.

Automated by `tests/test_syntax.py` (`test_comments_and_semicolons`, `test_errors_are_located`).
<!-- file: prose.md -->
The lexical layer is Swift's, reduced to what a declarative view description needs. Newlines are
tokens because, as in Swift, they separate statements; the parser decides where they are
insignificant (inside argument lists, before a leading-dot modifier). Keywords that only matter in
pasted Swift (`private`, `static`, `some`, `return`) are recognised so that such code parses.
