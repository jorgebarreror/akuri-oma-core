---
file: README.md
doc-type: CONTRACTS
level: A1
area: pseudocode-engine
position: 1
title: ENGINE_CONTRACTS
summary: Index of the stable, versioned contracts the engine guarantees — the
  IR, the barrel, the tool I/O, the condition dialect and the report format.
  Every contract carries a schemaVersion so consumers can pin it.
---

# ENGINE CONTRACTS

WRITE INFO: a contract is a promise the engine keeps across versions. Each one
carries a `schemaVersion`; a breaking change bumps it.

| Contract | File | schemaVersion | Promise |
|---|---|---|---|
| Intermediate Representation | `ir.md` | 1 | the engine executes a stable JSON program |
| Barrel | `barrel.md` | 1 | `TOOL_ID` resolves to a runnable tool |
| Tool I/O | `tool-io.md` | 1 | ENTRY ARGUMENTS in, RESULT + VERDICT out |
| Conditions | `conditions.md` | 1 | one small expression dialect |
| Reports | `reports.md` | 1 | VERDICT / RESULT / DETAILS + snapshot |

WRITE RULE: a consumer may rely on every field marked required in these
documents. Optional fields may appear without notice.

INVOKE --tool=check-syntax --path=03-contracts/README.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

WRITE INFO: contracts close only when they validate.
