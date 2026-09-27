---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: ARCHITECTURE_PATTERNS
summary: General, technology-agnostic architecture patterns (hexagonal, cqrs, saga,
  repository, event-driven, ...), one file per pattern. Each pattern is a spec; the
  ones a project uses are conformed as rules/rulesets with gates.
---

# 01 Methodologies / architecture-patterns

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: general architecture patterns — high-level structural decisions at system
scale (layering, deployment style, data handling, service communication). Technology-
agnostic: the pattern is the invariant; the technology-specific form lives in
`02-technologies`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY-AGNOSTIC. No technology is owned here.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ONE_FILE_PER_PATTERN.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SPEC_PER_PATTERN (a pattern becomes a RULESET/RULE when adopted).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-PATTERNS

WRITE INFO: the architecture patterns are:
  | Pattern | File |
  |---------|------|
  | Layered Architecture | `layered-architecture.md` |
  | Model-View-Controller (MVC) | `mvc.md` |
  | Microservices | `microservices.md` |
  | Event-Driven Architecture | `event-driven.md` |
  | CQRS | `cqrs.md` |
  | Event Sourcing | `event-sourcing.md` |
  | Repository | `repository.md` |
  | Service Layer | `service-layer.md` |
  | Dependency Injection | `dependency-injection.md` |
  | Monolithic | `monolith.md` |
  | Serverless / FaaS | `serverless.md` |
  | API Gateway | `api-gateway.md` |
  | Hexagonal (Ports & Adapters) | `hexagonal.md` |
  | Transactional Outbox | `transactional-outbox.md` |
  | Saga / Saga Orchestration | `saga.md` |
  | Backend for Frontend (BFF) | `bff.md` |
  | Idempotency | `idempotency.md` |
  | CQRS Read Models / Projection | `read-models.md` |
  | Realtime / WebSocket push | `realtime-websocket.md` |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a pattern file follows the shared template (intent, problem, solution,
structure, applicability, consequences, example, related, sources).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
