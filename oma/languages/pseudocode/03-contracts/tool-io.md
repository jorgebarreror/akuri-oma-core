# CONTRACT — TOOL I/O

```
schemaVersion: 1
```

A tool is a deterministic program. The engine invokes it and reads back a RESULT.
This is the same contract already used by the A2 tools, so existing tools run
unchanged.

## Input — ENTRY ARGUMENTS

- Passed as process arguments, in the order the barrel declares them.
- `--key=value` form is the convention. The engine does not interpret them.
- Every argument the mechanism needs comes from `--entry` or a previous RESULT;
  the engine never invents a value.

## Output — RESULT

- **stdout**: zero or more finding lines, one per result:

  ```
  PASS: [<tool>/<domain>] (<subject>) <message>
  FAIL: [<tool>/<domain>] (<subject>) <message> @ <file>:<line>
  WARN: [<tool>/<domain>] (<subject>) <message>
  INFO: [<tool>/<domain>] (<subject>) <message>
  ```

  The engine counts `PASS:`/`FAIL:`/`WARN:`/`INFO:` lines and derives the
  tool VERDICT: any `FAIL:` → `FAIL`; else any `WARN:` → `WARN`; else `PASS`.

- **stderr**: free-form diagnostics; captured and attached to DETAILS.
- **exit code**: `0` = the tool ran; non-zero = the tool aborted. A non-zero
  exit forces VERDICT `FAIL` regardless of stdout.

## Guarantees

- The RESULT is stored in the engine as `RESULT` (verdict string) and as a record
  with `exitCode`, `stdout`, `stderr`, `verdict`, `counts.snapshot`.
- Each invocation is time-boxed; a timeout forces VERDICT `FAIL`.
