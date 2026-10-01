---
file: README.md
doc-type: README
level: A1
area: adl-engine
position: 1
title: AKURI_ADL_ENGINE
summary: Standalone deterministic engine that OWNS the Akuri Design Language
  (ADL) — grammar, vocabulary, parser, hard norms and the renderer-agnostic
  Design Plan. A PROPOSER (probabilistic) writes a sketch; the ENGINE
  (deterministic) guarantees it and turns it into a Plan any technology adapter
  consumes.
---

# AKURI ADL ENGINE

`akuri-adl` is the **owner and runtime** of the Akuri Design Language. It owns
the grammar (`02-language/adl-language.md`) and the vocabulary
(`02-language/vocab.base.yaml`), and it is independent of any application:
`akuri-studio`, the design-maker, the technology adapters (Angular, React, Vue,
Svelte, Next, HTML, Kotlin, Flutter…) and any external project **use** it.

It does three things, and only three:

1. **VALIDATE** a sketch against the hard norms N01…N11 (`adl check`).
2. **PARSE** a sketch into a semantic tree with addressable blocks (`adl parse`, `adl tree`).
3. **PLAN** — build the renderer-agnostic **Design Plan** (`schemaVersion: 1`) that
   every technology adapter consumes; an adapter never parses ADL itself.

## The rule this engine enforces

WRITE RULE: a PROPOSER writes a sketch with the official words; the ENGINE
guarantees every norm and produces the Plan. The engine OWNS the base vocabulary
and grammar; a consumer may pass a wider vocabulary (`--vocab`), but never
redefines the base.

## Quick start

```bash
# Validate sketches (emits the tool contract PASS:/FAIL:/WARN:/INFO:).
node bin/adl.mjs check examples/index.adl examples/landing.adl \
  --data examples/data/index.data.yaml

# Semantic tree with addressable blocks.
node bin/adl.mjs tree examples/index.adl

# Which binds does a page use, and do they resolve?
node bin/adl.mjs binds examples/index.adl --data examples/data/index.data.yaml

# The Design Plan every technology adapter consumes.
node bin/adl.mjs plan examples/index.adl --data examples/data/index.data.yaml

# Expose the engine to any agent as an MCP server (stdio).
node bin/adl.mjs mcp
```

## Map of this repository

| Path | What it holds |
|---|---|
| `01-philosophy/` | Why the design is data; the four beliefs. |
| `02-language/` | The normative grammar + the source-of-truth `vocab.base.yaml`. |
| `03-contracts/` | Stable contracts: the Design Plan, the semantic tree, the tool output. |
| `04-how-to/` | Write a sketch, add a technology adapter, run and validate. |
| `05-engine/` | Internal engine design. |
| `99-AGREEMENTS/` | Closed decisions (ADRs). |
| `schemas/` | Versioned JSON Schemas for vocab, AST and Plan. |
| `src/` | The engine (zero runtime dependencies). |
| `bin/adl.mjs` | Command-line interface. |
| `adapters/mcp/` | MCP server adapter (reuse from any agent). |
| `examples/` | A vertical, runnable sketch (a page, its layout and its data). |
| `tests/` | Deterministic test suite (`node --test`). |

## Governance

WRITE RULE: this repository **owns** the language. The grammar
(`02-language/adl-language.md`) and the vocabulary (`02-language/vocab.base.yaml`)
are normative here and nowhere else. `akuri-studio` and every other consumer
**use** the engine; they neither restate the grammar, nor keep a copy of the
vocabulary, nor ship their own checker.

WRITE RULE: the **Design Plan** is the only interface to technology adapters. An
adapter consumes the Plan; it never parses ADL.

WRITE AGREEMENT: see `99-AGREEMENTS/ADR-0001-standalone-language.md`.

## Close

INVOKE --tool=check --path=README.md

IF result != PASS THEN STOP with REPORT=FAIL
ELSE CONTINUE

WRITE INFO: this README closes when the checker validates the sketches of this
repository.
