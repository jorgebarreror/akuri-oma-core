---
file: README.md
doc-type: README
level: A1
area: pseudocode-engine
position: 1
title: AKURI_PSEUDOCODE_ENGINE
summary: Standalone deterministic engine that parses, validates and executes the
  akuri-oma pseudocode language. A PROPOSER (probabilistic) writes pseudocode;
  the ENGINE (deterministic) guarantees it by invoking TOOLS through a BARREL.
  Installable in any project that declares a vocabulary and a barrel.
---

# AKURI PSEUDOCODE ENGINE

`akuri-pseudocode` is the **runtime** of the akuri-oma pseudocode language. It is
independent of any application: it can be used by `akuri-oma-system` (A1),
`akuri-oma-specifications` (A2), a real codebase (A3), the `akuri-design` fork, or any
external project that needs deterministic, reproducible pipelines.

It does three things, and only three:

1. **VALIDATE** a document against the official vocabulary (`check-syntax`).
2. **PARSE** pseudocode into a versioned intermediate representation (IR).
3. **EXECUTE** the IR: control flow (`IF/ELSE/LOOP/END/STOP/CONTINUE`), tool
   invocation (`INVOKE`) through a **barrel**, and reporting (`REPORT`).

## The rule this engine enforces

WRITE RULE: a PROPOSER writes pseudocode with the official words; a TOOL
guarantees every RULE; the ENGINE is the only executor. The engine never
legislates language meaning: it loads the vocabulary with `--vocab`.

## Quick start

```bash
# Validate a document against a vocabulary.
node bin/oma.mjs check-syntax --vocab 02-language/vocab.base.yaml --path README.md

# Parse pseudocode to IR (no execution).
node bin/oma.mjs parse examples/angular-endpoints/mechanism.pseudo --vocab 02-language/vocab.base.yaml

# Execute a mechanism through its barrel.
node bin/oma.mjs run examples/angular-endpoints/mechanism.pseudo \
  --barrel examples/angular-endpoints/barrel.yaml \
  --entry page-root=examples/angular-endpoints/fixtures/modules/orders/pages/orders-list \
  --entry api-base=https://api.example.test

# Expose the engine to any agent as an MCP server (stdio).
node bin/oma.mjs mcp
```

## Map of this repository

| Path | What it holds |
|---|---|
| `01-philosophy/` | Why determinism; PROPOSER vs TOOLS; the minimal vocabulary. |
| `02-language/` | The normative grammar reference + a standalone `vocab.base.yaml`. |
| `03-contracts/` | Stable contracts: IR, barrel, tool I/O, conditions, reports. |
| `04-how-to/` | Create a mechanism, add a tool, run and validate. |
| `05-engine/` | Internal engine design. |
| `99-AGREEMENTS/` | Closed decisions (ADRs). |
| `schemas/` | Versioned JSON Schemas for vocab, barrel and IR. |
| `src/` | The engine (zero runtime dependencies). |
| `bin/oma.mjs` | Command-line interface. |
| `adapters/mcp/` | MCP server adapter (reuse from any agent). |
| `examples/` | A vertical, runnable mechanism. |
| `tests/` | Deterministic test suite (`node --test`). |

## Governance

WRITE RULE: the language is normative in `akuri-oma-system/05-pseudocode`; this
repository **implements** it. The bundled `02-language/vocab.base.yaml` is a
convenience copy for standalone use; when A1 is available, pass its file with
`--vocab`.

WRITE AGREEMENT: see `99-AGREEMENTS/ADR-0001-standalone-engine.md`.

## Close

INVOKE --tool=check-syntax --path=README.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

WRITE INFO: this README closes only when its own pseudocode validates.
