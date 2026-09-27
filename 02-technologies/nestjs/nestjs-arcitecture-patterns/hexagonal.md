---
file: hexagonal.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: HEXAGONAL
summary: The business domain must not depend on the framework (NestJS), the persistence (Firebase Data
category: nestjs-arcitecture-patterns
---

# Hexagonal / Port-Adapter (Clean Architecture) — Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The business domain must not depend on the framework (NestJS), the persistence (Firebase Data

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

WRITE INFO: > Level L4 · Arena A3. Base of ALL modules in `src/modules/`. Governs the `domain/`,
> `application/`, `infrastructure/` structure.

## Problem

The business domain must not depend on the framework (NestJS), the persistence (Firebase Data
Connect / Postgres) nor the transports (HTTP, WebSocket, FCM). If the domain imports
infrastructure, changing the DB or the framework pollutes the business rules and breaks tests.

## When to use it

- **Every L4 business module** uses this pattern by default.
- A module can combine Hexagonal with other catalog patterns (outbox, realtime, read models…)
  — see the module's `02-strategies.md → Architecture Patterns`.

## Solution / implementation in this stack

```
src/modules/<layer>/<domain>/
├── domain/            # Entities, enums, errors, contracts (inputs/outputs/ports-repository)
│   └── contracts/ports-repository/<entity>.repository.port.ts   # outbound ports (SSOT)
├── application/       # use-cases (core/ CRUD · lifecycle/ · operation/ or subdomain/actions)
└── infrastructure/    # http/controllers+dtos · repositories/adapters · realtime/ · (frameworks)
```

A3 rules (verified by `00-audit/tools/02..04-audit-*`):
- `domain/` does not import NestJS nor infrastructure (`check-no-framework-in-domain.ts`).
- Repository ports declared as canonical symbol+file in
  `domain/contracts/ports-repository/` (`check-repository-port.ts`).
- Adapters live in `infrastructure/repositories/` or `infrastructure/adapters/`
  (`check-repository-adapters.ts`), never in `domain/`.
- Every use-case has a co-located spec (`check-use-case-spec.ts`).
- `infrastructure/` declares no entities of its own (`check-zero-entities-infra.ts`).

## Out of scope / limits

- Does not decide the persistence pattern to use (that is decided by the other patterns).
- Does not forbid dependency injection: injection happens on **ports**, not concrete classes.

## Deterministic gate and status

Verified by the `02-audit-domain`, `03-audit-application`, `04-audit-infrastructure` suites
(all `check-*.ts` cited above) via `tools/audit-pipeline/audit-oma.ts`. **Status: active —
base of the 50+ modules in the repository.**

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
