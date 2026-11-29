---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  **English is ALWAYS the language of documentation** (code comments, module docs,
---

# AKURI-OMA NestJS Architecture Patterns — Catalog

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: **English is ALWAYS the language of documentation** (code comments, module docs,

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

WRITE INFO: > **Catalog of architecture patterns for the InvesNetwork NestJS stack** (L4, arena A3).
> Each pattern is **clearly specified and documented** in its own file, covering: what it
> solves, when to use it, how it is implemented in this stack (real A3 paths), its
> **deterministic gate** (`src/modules/00-audit/tools/05-audit-patterns/check-*.ts`) and its
> **status**.
> Modules do NOT re-document the pattern itself — they **reference this catalog** from
> `docs/info/02-strategies.md` (section `## Architecture Patterns`).

## Structural rule — documentation language

**English is ALWAYS the language of documentation** (code comments, module docs,
`docs/info/*.md`, this catalog, error prompts, README.md). Spanish (es) may only appear as a
bilingual companion translated after the English text — never as the primary language. This is
a structural rule: an English-only doc is the canonical artifact.

## How to use this catalog

1. A module can **combine several patterns**. The rule: every pattern a module uses is
   declared in `02-strategies.md → Architecture Patterns`, one row per pattern, linking to its
   doc here.
2. Each catalog entry declares the **deterministic gate** that verifies it. If the gate does
   not exist yet or does not apply, the doc says so explicitly (verification is never assumed).
3. The source of truth for implementation is the A3 code; this catalog is the specification
   (A2) that declares how patterns are implemented in InvesNetwork.

## Patterns

| # | Pattern | Doc | Solves | Deterministic gate | Status |
|---|---------|-----|--------|--------------------|--------|
| P1 | **Hexagonal / Port-Adapter (Clean)** | `hexagonal.md` | Decouple domain from framework and infrastructure; ports as SSOT boundaries | `00-audit/tools/02..04-*` (structure, ports, adapters) | Active — base of all modules |
| P2 | **Transactional Outbox** | `transactional-outbox.md` | Atomic publication of events with external side effects (at-least-once, idempotent) | `check-outbox.ts` | ✅ IMPLEMENTED |
| P3 | **Upload Strategy (R1–R10) + Signed URLs** | `upload-strategy.md` | Upload bytes to Storage with validation, registration and compensation | `check-upload-pipeline.ts`, `check-storage-rules.ts` | ✅ IMPLEMENTED |
| P4 | **Media Pipeline (workflowStatus)** | `media-pipeline.md` | Async post-upload processing (validation, READY/FAILED) | `check-media-pipeline.ts` | ✅ IMPLEMENTED |
| P5 | **Storage with DataConnect** | `storage-dataconnect.md` | Relational file metadata + hardened Storage policies | `check-storage-rules.ts` | ✅ IMPLEMENTED |
| P6 | **Business Idempotency Engine** | `idempotency.md` | Dedupe of mutating requests (retry / double-click) | `check-idempotency.ts` | ✅ IMPLEMENTED |
| P7 | **Saga Orchestration** | `saga.md` | Cross-module processes with per-step compensation | `check-saga.ts` | ✅ IMPLEMENTED |
| P8 | **CQRS / Read Models** | `read-models.md` | Denormalized SQL views for heavy reads | `check-read-models.ts` | ✅ IMPLEMENTED |
| P9 | **PostGIS / Geospatial** | `postgis.md` | Server-side geo queries (radius, polygon, clusters) | `check-postgis.ts` | ✅ IMPLEMENTED |
| P10 | **BFF / Aggregation** | `bff.md` | Compose reads in ≤2 calls per screen | `check-bff.ts` | ✅ IMPLEMENTED |
| P11 | **Realtime WebSocket Gateway** | `realtime-websocket.md` | Real-time push via Socket.IO with `@OnEvent` bridge | — (no own gate; see doc) | Active — chat, task |
| P12 | **Engine (global platform `@Global`)** | `engine.md` | Global cross-cutting service convention with pure FSM | gates of each engine (P2, P6, P7) | ✅ IMPLEMENTED |

## Pattern document structure (mandatory)

Every `*.md` in this catalog uses this fixed structure (aligned with the `00-patterns/*.md`
docs):

```
# <Pattern> — Pattern
> Level L4 · Arena A3 · Governs <paths/files it governs> · Closes <gaps or refs>
## Problem (what it solves)
## When to use it (application criteria for a module)
## Solution / implementation in this stack (real A3 paths)
## Out of scope / limits
## Deterministic gate (check-*.ts) and status
```

> Modules do **not** copy this content: they reference `nestjs-arcitecture-patterns/<pattern>.md`
> from their `02-strategies.md`. The `Architecture Patterns` section of each module declares
> WHICH patterns it combines and HOW (columns: Pattern | How it applies here | A3 refs | Gate).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
