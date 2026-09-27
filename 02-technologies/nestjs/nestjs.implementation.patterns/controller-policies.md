---
file: controller-policies.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: CONTROLLER_POLICIES
summary: Controllers accumulate business logic, DTOs mix request and response shapes, and one
category: nestjs.implementation.patterns
---

# Controller Policies (thin + split by concern) — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Controllers accumulate business logic, DTOs mix request and response shapes, and one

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

WRITE INFO: > Level L4 · Arena A3 · Governs `src/modules/*/infrastructure/http/controllers/` and `dtos/` ·
> Type: implementation · Base: Hexagonal (P1) — interface layer.

## Problem

Controllers accumulate business logic, DTOs mix request and response shapes, and one
giant controller per module exposes every verb in a single class. HTTP translation
becomes coupled to domain decisions; swagger gaps go unnoticed.

## When to use it

- **Every module** with HTTP exposure uses these policies by default.

## Solution / implementation in this stack

### 1. Thin controllers
A controller only translates HTTP ⇄ use-cases: parses params/DTOs, calls ONE use
case per handler, maps the result to a response DTO, returns HTTP status codes.
It holds **no business logic, no entities, no repositories**.

### 2. Split by concern — one controller per concern
```
infrastructure/http/
├── controllers/
│   ├── <entity>.controller.ts        # CRUD verbs for the entity (core use-cases)
│   ├── <entity>.lifecycle.controller.ts  # lifecycle verbs (soft-delete, archive, …)
│   └── <operation>.controller.ts     # operation/business endpoints, grouped by subdomain
└── dtos/
    ├── request/   # input DTOs (validation decorators)
    └── response/  # output DTOs, each with a static from(...) mapper
```
Real A3 reference: `invesback/src/modules/business-operation/delivery-notes/infrastructure/http/`

### 3. Endpoint contract
- Route shape is predictable: CRUD under `/<entity>` and `/<entity>/:id`;
  lifecycle under the same resource; operation under `/<resource>/<action>`.
- Nested resources use nested routes (`POST/GET /delivery-notes/:id/items`).
- Every mutating endpoint is a candidate for the idempotency decorator
  (`@Idempotent(entityType)` — see `idempotency-engine.md`).
- Every list endpoint returns the pagination envelope (`pagination.md`).

### 4. Swagger (bilingual, complete)
- Every handler carries full swagger annotations: summary, tags, responses.
- Bilingual `en: … | es: …` descriptions, English canonical.

## Out of scope / limits

- Does not define validation rules (class-validator on DTOs) nor auth guards
  (core-services/iam) — policies compose.
- Operation controllers are optional; CRUD + lifecycle are mandatory for a
  principal entity.

## Deterministic gate and status

`check-controller-split`, `check-crud-controller`, `check-lifecycle-controller`,
`check-endpoint-contract`, `check-swagger-completeness`, `check-dto-separated`,
`check-response-dto`, `check-controller-spec` via the module audit orchestrator.
**Status: ✅ in use** (`invesback` modules, e.g. `delivery-notes`,
`inventory-stock`, `subscriptions`).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
