# CONTRACT — REPORTS

```
schemaVersion: 1
```

Every run ends with a REPORT. A report is both printed and, optionally, written
as a snapshot so a run can be reproduced and audited later.

## Shape

```
VERDICT: PASS | FAIL
RESULT:  <PASS | FAIL>
DETAILS: <TOOL_ID and its output>
```

## Snapshot JSON

```json
{
  "schemaVersion": 1,
  "source": "<mechanism path>",
  "verdict": "PASS",
  "startedAt": "2026-01-01T00:00:00.000Z",
  "endedAt": "2026-01-01T00:00:01.000Z",
  "steps": [
    {
      "kind": "invoke",
      "tool": "<TOOL_ID>",
      "args": { "--root": "..." },
      "exitCode": 0,
      "verdict": "PASS",
      "counts": { "PASS": 3, "FAIL": 0, "WARN": 0, "INFO": 1 },
      "durationMs": 42
    }
  ]
}
```

## Guarantees

- `verdict` is `FAIL` if the pipeline stopped with `FAIL`, if any invoked tool
  returned `FAIL`, or if execution aborted.
- When `--report <path>` is given the snapshot is written atomically; otherwise
  the report is printed only.
