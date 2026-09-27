---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: Akuri-OMA has THREE kinds of documented decisions. They must NEVER be mixed in one
---

# AKURI-OMA NestJS Implementation Patterns — Catalog

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Akuri-OMA has THREE kinds of documented decisions. They must NEVER be mixed in one

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > **Catalog of implementation patterns for the NestJS stack** (L4, arena A3).
> Each pattern documents HOW a standard is implemented in NestJS with real A3 paths,
> its deterministic gate and its status.
> Modules do NOT re-document the pattern — they reference this catalog from
> `docs/info/02-strategies.md` (section `## Implementation Patterns`).

## What belongs here — the classification rule

Akuri-OMA has THREE kinds of documented decisions. They must NEVER be mixed in one
file, because they change at different rates and are guaranteed by different gates:

| Kind | Question it answers | Lives in | Example | Gate |
|------|---------------------|----------|---------|------|
| **Methodology** | *Why / with what invariant?* | `akuri-oma-system/` (A1) | Rule 9: probabilistic proposes, deterministic guarantees; the four gates | level discipline (rule authoring) |
| **Architecture pattern** | *What structure, framework-agnostic?* | `../nestjs-arcitecture-patterns/` | Hexagonal (P1), Transactional Outbox (P2), Saga (P7) | `00-audit/tools/05-audit-patterns/check-*.ts` |
| **Implementation pattern** | *How exactly in NestJS?* | **THIS catalog** | dual-state entity, cross-module port wiring, core/lifecycle/operation use-cases, controller split | module audit checks (`check-*.ts`) + `deterministic/check.py` |

**Decision rule:** *"Would this change if we switched the framework (e.g. Express,
FastAPI, a plain TS lib)?"*
- **No** → architecture pattern (or methodology if it is an invariant).
- **Yes** → implementation pattern: it belongs here, in NestJS terms.

The cross-module port management (`cross-module-ports.md`) is an implementation
pattern: the *concept* (only ports cross module boundaries) is the architectural
base of Hexagonal (P1); the *official mode* (DI token, consumer-owned port, adapter
placement, NestJS `imports/exports`, `@Global`, composition root) is NestJS mechanics.

## How to use this catalog

1. A module can combine several patterns. Every pattern it uses is declared in
   `docs/info/02-strategies.md → Implementation Patterns`, one row per pattern,
   linking to its doc here.
2. Each entry declares the **deterministic gate** that verifies it. If the gate does
   not exist yet or does not apply, the doc says so explicitly (verification is never
   assumed).
3. The source of truth for implementation is the A3 code (`invesback/`); this catalog
   is the specification (A2) that declares how the standards are implemented.

## Patterns

| # | Pattern | Doc | Solves | Deterministic gate | Status |
|---|---------|-----|--------|--------------------|--------|
| IM-01 | **Dual-State Entity** | `dual-state.md` | Two orthogonal statuses: structural lifecycle (`recordStatus`) + business process (`workflowStatus`) | `check-dual-status` | ✅ in use (`delivery-notes`, `inventory-stock`, …) |
| IM-02 | **Audit Fields (Golden Rule)** | `audit-fields.md` | Every record traces its own history (created/updated/deleted + who) | persistence gate (Prisma schema) | ✅ in use (A2 `rules/audit-fields`) |
| IM-03 | **Use-Case Standard (core / lifecycle / operation)** | `use-case-standard.md` | Predictable use-case sets per module, one folder per kind | `check-core-crud-set`, `check-lifecycle-set`, `check-operation-folder` | ✅ in use |
| IM-04 | **Controller Policies (thin + split by concern)** | `controller-policies.md` | Thin HTTP translators split per concern; separated DTOs; bilingual swagger | `check-controller-split`, `check-crud-controller`, `check-lifecycle-controller`, `check-endpoint-contract` | ✅ in use |
| IM-05 | **Cross-Module Ports (official mode)** | `cross-module-ports.md` | How modules communicate without coupling (consumer-owned port, provider adapter) | `check-cross-module-imports` / `check-cross-module.py` | ✅ in use (`inventory-stock` ← `delivery-notes`) |
| IM-06 | **Deterministic Gate Wiring** | `deterministic-gates.md` | How gates are declared and run in this stack (not the methodology concept) | each gate is its own executable | ✅ in use |
| IM-07 | **Pagination Envelope** | `pagination.md` | Uniform `{items,total,page,limit,totalPages}` list contract | `check-use-cases-paginated` | ✅ in use (A2 `rules/pagination`) |
| IM-08 | **Engine Standard** | `engine-standard.md` | Official NestJS mode for `@Global` platform engines (pure FSM, own table, token) | per-engine `check-*.ts` | ✅ implemented (`engines/*-engine/`) |
| IM-09 | **Idempotency Engine** | `idempotency-engine.md` | Dedupe of mutating requests via `@Idempotent` + `Idempotency-Key` | `check-idempotency.ts` | ✅ implemented |
| IM-10 | **Outbox Engine** | `outbox-engine.md` | Transactional at-least-once event publication + relay | `check-outbox.ts` | ✅ implemented |
| IM-11 | **Saga Engine** | `saga-engine.md` | Cross-module processes with reverse compensation | `check-saga.ts` | ✅ implemented |
| IM-12 | **Workflow Engine** | `workflow-engine.md` | Declarative stateless FSM transition validator | engine specs | ✅ implemented |

## Pattern document structure (mandatory)

Every `*.md` in this catalog uses this fixed structure (aligned with
`../nestjs-arcitecture-patterns/*.md`):

```
# <Pattern> — Implementation Pattern
> Level L4 · Arena A3 · Governs <paths/files it governs> · Type: implementation
## Problem (what it solves)
## When to use it (application criteria for a module)
## Solution / implementation in this stack (real A3 paths)
## Out of scope / limits
## Deterministic gate and status
```

## Structural rule — documentation language

**English is ALWAYS the language of documentation** (code comments, module docs,
`docs/info/*.md`, this catalog). Spanish (es) may only appear as a bilingual
companion translated after the English text — never as the primary language.
This is a structural rule: an English-only doc is the canonical artifact.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
