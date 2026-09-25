# CONTRACT — CONDITIONS

```
schemaVersion: 1
```

A1 fixes `IF <condition> THEN <action>` and `ELSE <action>` but leaves the
condition expression open. The engine adopts one small dialect so conditions are
deterministic and never evaluated by a model.

## Grammar

```
condition := comparison | exists
comparison := operand ( "==" | "!=" ) operand
exists     := "EXISTS" token
operand    := "RESULT" | variable | number | 'quoted string' | bare-string
```

## Resolution

- `RESULT` (case-insensitive `result`) → the verdict of the last `INVOKE`
  (`PASS` | `FAIL` | `WARN` | `INFO`), or `""` if none.
- a token that names a defined variable → its value.
- a numeric token → a number (numeric comparison when both sides are numbers).
- `'...'` or `"..."` → a string literal.
- anything else → a bare string.

`EXISTS <token>` is true when the token names a defined, non-empty variable.

## Actions

- The action after `THEN` / `ELSE` is a single statement: `STOP with
  REPORT=<VERDICT>`, `CONTINUE`, or an `INVOKE`.
- An `IF` with no `ELSE` and a false condition simply continues.

## Guarantees

- An unparsable condition fails the step with `FAIL` and a message naming the
  offending line — never silently evaluates to false.
