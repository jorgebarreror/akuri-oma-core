# CONTRACT — BARREL

```
schemaVersion: 1
```

The barrel is the only door from pseudocode to the outside world. It maps a
`TOOL_ID` to a runnable tool. Defined by `schemas/barrel.schema.json`.

## File

```yaml
schemaVersion: 1
barrel: <name>
tools:
  <TOOL_ID>:
    path: tools/relative/path.(mjs|js|ts|py)
    runtime: node | ts-node | python3   # optional; inferred from extension
    args: [--flag]                      # optional; prepended to entry args
catalog:
  patterns: ../relative/README.md       # optional; documentation pointer
```

## Resolution rules

- `TOOL_ID` is the exact string used by `INVOKE --tool=<TOOL_ID>`.
- `path` is resolved relative to the directory that contains the barrel file.
- If `runtime` is omitted the engine infers it: `.mjs`/`.js` → `node`,
  `.ts` → `ts-node` (or `node` of a compiled sibling in `dist/` when present),
  `.py` → `python3`.
- The engine passes the **tool's own entry arguments** after any `args` from the
  barrel. It never guesses domain arguments.

## Guarantees

- An unknown `TOOL_ID` fails the step with `FAIL` and a clear message.
- A tool that cannot be spawned (missing runtime/binary) fails the step, not the
  whole engine.
