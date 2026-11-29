---
file: README.md
doc-type: ENGINE-DESIGN
level: A1
area: pseudocode-engine
position: 1
title: ENGINE_DESIGN
summary: Internal design of the engine — the module map, the data flow from text
  to REPORT, and the invariants each module upholds.
---

# ENGINE DESIGN

## CHAPTER 1: MODULES

### SECTION 01-MODULE-MAP

WRITE INFO: `src/yaml-lite.mjs` parses the small YAML subset used by vocab and
barrel files, with zero dependencies.

WRITE INFO: `src/vocab.mjs` loads and normalizes the vocabulary.

WRITE INFO: `src/parse.mjs` turns pseudocode text plus a vocabulary into the IR.

WRITE INFO: `src/barrel.mjs` resolves a `TOOL_ID` to a runnable descriptor.

WRITE INFO: `src/runner.mjs` spawns a tool, captures stdout/stderr and derives a
verdict from the finding lines and the exit code.

WRITE INFO: `src/interpreter.mjs` executes the IR: control flow, INVOKE, REPORT.

WRITE INFO: `src/reporter.mjs` emits VERDICT/RESULT/DETAILS and snapshots.

WRITE INFO: `src/condition.mjs` evaluates the condition dialect.

WRITE INFO: `src/audit.mjs` wraps `check-syntax` as a deterministic gate.

WRITE INFO: `src/index.mjs` is the public API surface.

### SECTION 02-DATA-FLOW

WRITE INFO: text → parse → IR → interpreter → runner → tool → RESULT → REPORT.

WRITE RULE: parsing never spawns a process; execution never re-parses text.

### SECTION 03-INVARIANTS

WRITE RULE: an unknown TOOL_ID is a step FAIL, never a crash.

WRITE RULE: the engine is stateless between runs; all state lives in the IR
execution context and is emitted in the snapshot.

## CHAPTER 2: EVALUATION

INVOKE --tool=check-syntax --path=05-engine/README.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE
