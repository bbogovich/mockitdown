/**
 * The recursive-descent JSON reader shared by {@link parseJson} (`core/json.ts`, Python values) and
 * `parseOrdered` (`design/json.ts`, plain values in read order). The skeleton walks whitespace,
 * objects, arrays, `true`, `false` and `null`, and finds an error's line and column; the hooks give
 * each reader its own strings, numbers, containers, messages and error class. Internal: not exported
 * from the package.
 */

/** The reader's position in the text, as a hook sees it. */
export interface JsonCursor {
  readonly text: string;
  readonly n: number;
  /** The index of the next character to read. */
  i: number;
  /** Throw the reader's error for `reason` at `at` (by default the current index). */
  fail(reason: string, at?: number): never;
}

/** What makes a reader: its messages, error, strings, other scalars and objects. */
export interface JsonReaderHooks<O> {
  /** The skeleton's messages: no value, no key, no `:`, no `,` or end of an object, of an array, text after the value. */
  readonly messages: {
    readonly value: string;
    readonly key: string;
    readonly colon: string;
    readonly objectEnd: string;
    readonly arrayEnd: string;
    readonly extra: string;
  };
  /** The error for `reason` at character `at`, its 1-based line and column (UTF-16 code units). */
  error(reason: string, line: number, column: number, at: number): Error;
  /** Read a string; the cursor stands on its opening quote and is left after its closing one. */
  string(c: JsonCursor): string;
  /** Read a value that is not an object, array, string, `true`, `false` or `null`, or fail. */
  scalar(c: JsonCursor): unknown;
  /** A new, empty object. */
  object(): O;
  /** Set a key read from the text. */
  set(obj: O, key: string, value: unknown): void;
  /** The value of a complete object. */
  done(obj: O): unknown;
}

const LITERALS = [["true", true], ["false", false], ["null", null]] as const;

/** Read the JSON text `text` with `hooks`. */
export function readJson<O>(text: string, hooks: JsonReaderHooks<O>): unknown {
  const n = text.length;
  const m = hooks.messages;

  const c: JsonCursor = {
    text,
    n,
    i: 0,
    fail(reason: string, at = c.i): never {
      let line = 1;
      let col = 1;
      for (let k = 0; k < at && k < n; k++) {
        if (text.charCodeAt(k) === 10) {
          line++;
          col = 1;
        } else col++;
      }
      throw hooks.error(reason, line, col, at);
    },
  };

  const ws = (): void => {
    while (c.i < n) {
      const ch = text.charCodeAt(c.i);
      if (ch === 32 || ch === 9 || ch === 10 || ch === 13) c.i++;
      else break;
    }
  };

  const value = (): unknown => {
    ws();
    if (c.i >= n) return c.fail(m.value);
    const ch = text[c.i];
    if (ch === "{") return object();
    if (ch === "[") return array();
    if (ch === '"') return hooks.string(c);
    for (const [word, v] of LITERALS) {
      if (text.startsWith(word, c.i)) {
        c.i += word.length;
        return v;
      }
    }
    return hooks.scalar(c);
  };

  const object = (): unknown => {
    const out = hooks.object();
    c.i++;
    ws();
    if (text[c.i] === "}") {
      c.i++;
      return hooks.done(out);
    }
    for (;;) {
      ws();
      if (text[c.i] !== '"') return c.fail(m.key);
      const key = hooks.string(c);
      ws();
      if (text[c.i] !== ":") return c.fail(m.colon);
      c.i++;
      hooks.set(out, key, value());
      ws();
      if (text[c.i] === ",") {
        c.i++;
        continue;
      }
      if (text[c.i] === "}") {
        c.i++;
        return hooks.done(out);
      }
      return c.fail(m.objectEnd);
    }
  };

  const array = (): unknown[] => {
    const out: unknown[] = [];
    c.i++;
    ws();
    if (text[c.i] === "]") {
      c.i++;
      return out;
    }
    for (;;) {
      out.push(value());
      ws();
      if (text[c.i] === ",") {
        c.i++;
        continue;
      }
      if (text[c.i] === "]") {
        c.i++;
        return out;
      }
      return c.fail(m.arrayEnd);
    }
  };

  const result = value();
  ws();
  if (c.i < n) c.fail(m.extra);
  return result;
}
