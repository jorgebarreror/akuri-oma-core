---
file: README.md
doc-type: ENGINE-DESIGN
level: A1
area: adl-engine
position: 1
title: ENGINE_DESIGN
summary: Internal design of the engine — the module map, the data flow from
  sketch to Design Plan, and the invariants each module upholds.
---

# ENGINE DESIGN

## CHAPTER 1: MODULE MAP

### SECTION 01-MODULES

WRITE INFO: the engine is zero-dependency ES modules:

| Module | Responsibility |
|---|---|
| `src/vocab.mjs` | load and normalize the vocabulary (`02-language/vocab.base.yaml`). |
| `src/datalite.mjs` | parse the data layer (JSON / small YAML) and resolve `getPath`. |
| `src/adl.mjs` | parse a sketch into the semantic tree; structural parent rules. |
| `src/check.mjs` | the hard norms N01…N11. |
| `src/plan.mjs` | build the renderer-agnostic Design Plan. |
| `src/reporter.mjs` | the `PASS:/FAIL:/WARN:/INFO:` tool contract. |
| `src/index.mjs` | the public surface. |

## CHAPTER 2: DATA FLOW

### SECTION 01-FLOW

WRITE INFO: `sketch text → parseAdl → { root, errors, docType } → checkNorms
(with data) → PASS/FAIL` and `{ page, layout, data } → buildPlan → Plan JSON →
adapter`.

## CHAPTER 3: INVARIANTS

### SECTION 01-INVARIANTS

WRITE RULE: the parser never rejects on the vocabulary alone — it classifies with
the loaded vocab and reports unknown words as errors.

WRITE RULE: the Plan is built only from a successfully parsed page; directives
are preserved apart from block children.

WRITE RULE: the engine has no runtime dependencies and no network.
