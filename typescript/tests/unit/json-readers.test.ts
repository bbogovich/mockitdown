// The two JSON readers (A-WEB-1 core/json.ts, A-WEB-4 design/json.ts) share one reader skeleton
// (core/json-reader.ts, #249). These characterisation tests pin each reader's values, error class,
// exact message and position, as they were before the skeleton was shared.
import assert from "node:assert/strict";
import { test } from "node:test";
import { JsonError, parseJson } from "../../dist/core/json.js";
import { PyDict, PyFloat } from "../../dist/core/values.js";
import { JsonSyntaxError, keysOf, parseOrdered } from "../../dist/design/json.js";

/** [input, parseJson's message, parseOrdered's message, its line, its column] */
const ERRORS: [string, string, string, number, number][] = [
  ["", "Expecting value: line 1 column 1 (char 0)", "expected a value", 1, 1],
  ["tru", "Expecting value: line 1 column 1 (char 0)", "expected a value", 1, 1],
  ["[-a]", "Expecting value: line 1 column 2 (char 1)", "expected a value", 1, 2],
  ["[1,]", "Expecting value: line 1 column 4 (char 3)", "expected a value", 1, 4],
  ["{", "Expecting property name enclosed in double quotes: line 1 column 2 (char 1)", "expected a string key", 1, 2],
  ['{"a":1,}', "Expecting property name enclosed in double quotes: line 1 column 8 (char 7)", "expected a string key", 1, 8],
  ['\n\n  {\n  "a": 1,\n  x\n}', "Expecting property name enclosed in double quotes: line 5 column 3 (char 18)", "expected a string key", 5, 3],
  ['{"a" 1}', "Expecting ':' delimiter: line 1 column 6 (char 5)", "expected ':'", 1, 6],
  ['{"a":1 "b":2}', "Expecting ',' delimiter: line 1 column 8 (char 7)", "expected ',' or '}'", 1, 8],
  ['{"a":1]', "Expecting ',' delimiter: line 1 column 7 (char 6)", "expected ',' or '}'", 1, 7],
  ["[1 2]", "Expecting ',' delimiter: line 1 column 4 (char 3)", "expected ',' or ']'", 1, 4],
  ["[1,2}", "Expecting ',' delimiter: line 1 column 5 (char 4)", "expected ',' or ']'", 1, 5],
  ['"abc', "Unterminated string starting at: line 1 column 5 (char 4)", "unterminated string", 1, 1],
  ['"\\x"', "Invalid \\escape: line 1 column 2 (char 1)", "invalid string", 1, 1],
  ['"\\u00G1"', "Invalid \\uXXXX escape: line 1 column 2 (char 1)", "invalid string", 1, 1],
  ['"a\nb"', "Invalid control character at: line 1 column 3 (char 2)", "control character in a string", 1, 3],
  ["1 2", "Extra data: line 1 column 3 (char 2)", "unexpected text after the document", 1, 3],
];

for (const [text, core, design, line, column] of ERRORS) {
  test(`parseJson and parseOrdered refuse ${JSON.stringify(text)} with their own message and position`, () => {
    assert.throws(() => parseJson(text), (e: unknown) => e instanceof JsonError && e.message === core);
    assert.throws(() => parseOrdered(text), (e: unknown) =>
      e instanceof JsonSyntaxError && e.message === `${design} at line ${line}, column ${column}` &&
      e.line === line && e.column === column);
  });
}

test("parseJson reads NaN, Infinity and -Infinity as floats; parseOrdered refuses them", () => {
  const v = parseJson("[NaN, Infinity, -Infinity]") as unknown[];
  assert.ok(v.every((x) => x instanceof PyFloat));
  assert.deepEqual(v.map((x) => (x as InstanceType<typeof PyFloat>).value), [NaN, Infinity, -Infinity]);
  for (const t of ["NaN", "Infinity", "-Infinity"]) {
    assert.throws(() => parseOrdered(t), { message: "expected a value at line 1, column 1" });
  }
});

test("parseJson keeps ints and floats apart and object key order in a PyDict", () => {
  const d = parseJson('{"b": 1, "a": 1.0, "0": [2e3, -0, "\\u0041\\n"], "b": true}') as InstanceType<typeof PyDict>;
  assert.ok(d instanceof PyDict);
  assert.deepEqual(d.keys(), ["b", "a", "0"]);
  assert.equal(d.item("b"), true);
  assert.ok(d.item("a") instanceof PyFloat);
  const list = d.item("0") as unknown[];
  assert.ok(list[0] instanceof PyFloat);
  assert.ok(Object.is(list[1], -0));
  assert.equal(list[2], "A\n");
});

test("parseOrdered gives plain objects, keeps read order, and treats a repeated key and __proto__ as JSON.parse does", () => {
  const v = parseOrdered('{"b": 1, "0": [1.5, null], "a": {}, "b": 2, "__proto__": {"x": 1}}') as Record<string, unknown>;
  assert.equal(Object.getPrototypeOf(v), Object.prototype);
  assert.deepEqual(keysOf(v), ["b", "0", "a", "__proto__"]);
  assert.equal(v.b, 2);
  assert.deepEqual(v["0"], [1.5, null]);
  assert.ok(Object.hasOwn(v, "__proto__"));
  assert.equal(Object.getPrototypeOf(v), Object.prototype);
  assert.deepEqual(keysOf(v.a as object), []);
  assert.equal(parseOrdered('"\\ud83d\\ude00"'), "😀");
});
