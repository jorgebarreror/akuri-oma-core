---
file: README.md
doc-type: CONTRACTS
level: A1
area: adl-engine
position: 1
title: ENGINE_CONTRACTS
summary: Index of the stable, versioned contracts the engine promises — the
  vocabulary, the semantic tree (AST), the Design Plan and the tool output.
---

# ENGINE CONTRACTS

## CHAPTER 1: CONTRACTS

### SECTION 01-THE-CONTRACTS

WRITE INFO: the engine promises four contracts, each with its own version:

| Contract | Version | Document | Schema |
|---|---|---|---|
| Vocabulary | `schemaVersion: 1` | `02-language/README.md` | `schemas/vocab.schema.json` |
| Semantic tree (AST) | `schemaVersion: 1` | this folder | `schemas/ast.schema.json` |
| Design Plan | `schemaVersion: 1` | `plan.md` | `schemas/plan.schema.json` |
| Tool output | — | `PASS:/FAIL:/WARN:/INFO:` | `src/reporter.mjs` |

WRITE RULE: the versioning rule is per ADR-0002 of `akuri-pseudocode`: a required
field change bumps the contract's `schemaVersion`; an optional field does not.
