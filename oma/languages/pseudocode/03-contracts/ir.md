# CONTRACT — INTERMEDIATE REPRESENTATION (IR)

```
schemaVersion: 1
```

The parser turns pseudocode text into an IR program. The interpreter executes the
IR and nothing else, so parsing and execution can evolve independently. The IR is
plain JSON and is defined by `schemas/ir.schema.json`.

## Program

```
{
  "schemaVersion": 1,
  "source": "<path or label>",
  "markers": [ { "kind": "chapter" | "section", "label": "<text>" } ],
  "body": [ <statement> ]
}
```

## Statements

| `kind` | Required fields | Meaning |
|---|---|---|
| `write` | `type` (INFO/RULE/AGREEMENT/DEF/EXAMPLE), `content` (string[]), `target` (string), `template` (string) | records a content block; with `target` it writes a file, and with `template` it renders an external template file into the target |
| `invoke` | `tool` (string) or `rule` (string), `args` (object of string) | call a tool, or apply a rule through its gate, through the barrel; stores the RESULT |
| `read` | `target` (string) | select a section/frontmatter; stores `READ_RESULT` |
| `if` | `condition` (string), `then` (statement[]), `else` (statement[]) | conditional branch |
| `loop` | `over` (string), `body` (statement[]) | repeat body once per element |
| `stop` | `verdict` (`PASS`/`FAIL`) | end the pipeline immediately |
| `continue` | — | proceed to the next statement |
| `end` | — | closes a block (kept for fidelity; blocks are nested at parse time) |

## Guarantees

- Blocks are nested at parse time; `end` never appears inside a nested block
  except as the terminator of the enclosing `if`/`loop`.
- `stop.verdict` is exactly `PASS` or `FAIL`.
- Argument values are strings; interpolation is resolved at execution time, not
  in the IR.
- For a `write` with `target`, `${name}` placeholders are interpolated at
  execution time in the body (or in the `template` file) and in the target path;
  an undefined variable fails the step.
