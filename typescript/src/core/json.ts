/**
 * JSON → Python values, as `json.loads` gives them: `1` is an `int`, `1.0` and `1e3` are `float`s
 * ({@link PyFloat}), objects are {@link PyDict}s keeping their key order. `JSON.parse` cannot keep
 * the int/float distinction, which the packs' data carry (`"opacity": 1.0`).
 */

import { readJson, type JsonCursor, type JsonReaderHooks } from "./json-reader.js";
import { PyDict, PyFloat } from "./values.js";

export class JsonError extends Error {}

const ESCAPES: Record<string, string> = { '"': '"', "\\": "\\", "/": "/", b: "\b", f: "\f", n: "\n", r: "\r", t: "\t" };

/** A string, decoded escape by escape, with Python's messages. */
function string(c: JsonCursor): string {
  const { text, n } = c;
  c.i++;
  let out = "";
  for (;;) {
    if (c.i >= n) c.fail("Unterminated string starting at");
    const ch = text[c.i];
    if (ch === '"') {
      c.i++;
      return out;
    }
    if (ch === "\\") {
      const e = text[c.i + 1];
      if (e === "u") {
        const hex = text.slice(c.i + 2, c.i + 6);
        if (!/^[0-9a-fA-F]{4}$/.test(hex)) c.fail("Invalid \\uXXXX escape");
        out += String.fromCharCode(parseInt(hex, 16));
        c.i += 6;
        continue;
      }
      if (!(e in ESCAPES)) c.fail("Invalid \\escape");
      out += ESCAPES[e];
      c.i += 2;
      continue;
    }
    if (ch < " ") c.fail("Invalid control character at");
    out += ch;
    c.i++;
  }
}

/** A number (an `int`, or a {@link PyFloat} when it has a fraction or an exponent), NaN or ±Infinity. */
function scalar(c: JsonCursor): unknown {
  const { text, i } = c;
  const ch = text[i];
  if (ch === "-" || (ch >= "0" && ch <= "9")) {
    const m = /^-?(?:0|[1-9]\d*)(\.\d+)?([eE][+-]?\d+)?/.exec(text.slice(i, i + 400));
    if (!m) {
      if (text.startsWith("-Infinity", i)) {
        c.i += 9;
        return new PyFloat(-Infinity);
      }
      return c.fail("Expecting value");
    }
    c.i += m[0].length;
    return m[1] !== undefined || m[2] !== undefined ? new PyFloat(Number(m[0])) : Number(m[0]);
  }
  if (text.startsWith("NaN", i)) {
    c.i += 3;
    return new PyFloat(NaN);
  }
  if (text.startsWith("Infinity", i)) {
    c.i += 8;
    return new PyFloat(Infinity);
  }
  return c.fail("Expecting value");
}

const HOOKS: JsonReaderHooks<PyDict> = {
  messages: {
    value: "Expecting value",
    key: "Expecting property name enclosed in double quotes",
    colon: "Expecting ':' delimiter",
    objectEnd: "Expecting ',' delimiter",
    arrayEnd: "Expecting ',' delimiter",
    extra: "Extra data",
  },
  error: (reason, line, column, at) => new JsonError(`${reason}: line ${line} column ${column} (char ${at})`),
  string,
  scalar,
  object: () => new PyDict(),
  set: (d, k, v) => d.set(k, v),
  done: (d) => d,
};

/** Parse JSON text into Python values. */
export function parseJson(text: string): unknown {
  return readJson(text, HOOKS);
}

/** A JSON object as a {@link PyDict}, or an empty one when the value is not an object. */
export function asDict(v: unknown): PyDict {
  return v instanceof PyDict ? v : new PyDict();
}
