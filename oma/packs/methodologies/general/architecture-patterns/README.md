---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: ARCHITECTURE_PATTERNS
summary: General, technology-agnostic architecture patterns, organized by domain
  (structural, integration, data), one file per pattern. Each pattern is a spec; the
  ones a project uses are conformed as rules/rulesets with gates.
---

# 01 Methodologies / architecture-patterns

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: general architecture patterns — high-level structural decisions at system
scale. Technology-agnostic: the pattern is the invariant; the technology-specific form
lives in the technology pack.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY-AGNOSTIC. No technology is owned here.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DOMAIN_FOLDERS (structural / integration / data).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SPEC_PER_PATTERN (a pattern becomes a RULESET/RULE when adopted).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-STRUCTURAL

WRITE INFO: `structural/` — how the application is organized:
  | Pattern | File |
  |---------|------|
  | Layered Architecture | `structural/layered-architecture.md` |
  | Model-View-Controller (MVC) | `structural/mvc.md` |
  | Hexagonal (Ports & Adapters) | `structural/hexagonal.md` |
  | Monolithic | `structural/monolith.md` |
  | Microservices | `structural/microservices.md` |
  | Serverless / FaaS | `structural/serverless.md` |
  | Service Layer | `structural/service-layer.md` |
  | Repository | `structural/repository.md` |
  | Dependency Injection | `structural/dependency-injection.md` |
  | Backend for Frontend (BFF) | `structural/bff.md` |

### SECTION 02-INTEGRATION

WRITE INFO: `integration/` — how parts talk:
  | Pattern | File |
  |---------|------|
  | API Gateway | `integration/api-gateway.md` |
  | Event-Driven Architecture | `integration/event-driven.md` |
  | Realtime / WebSocket push | `integration/realtime-websocket.md` |

### SECTION 03-DATA

WRITE INFO: `data/` — how data is handled and kept consistent:
  | Pattern | File |
  |---------|------|
  | CQRS | `data/cqrs.md` |
  | Event Sourcing | `data/event-sourcing.md` |
  | CQRS Read Models / Projection | `data/read-models.md` |
  | Transactional Outbox | `data/transactional-outbox.md` |
  | Idempotency | `data/idempotency.md` |
  | Saga / Saga Orchestration | `data/saga.md` |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a pattern file follows the shared template (intent, problem, solution,
structure, applicability, consequences, example, related, sources).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
