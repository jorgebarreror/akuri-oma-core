---
file: 00-index.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 00_INDEX
summary: Each capability file follows a consistent structure:
category: nestjs
scope: the nestjs specification
---

# InvesNetwork Backend — Capabilities Index

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Each capability file follows a consistent structure:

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

WRITE INFO: > Non-technical guide to every capability in the NestJS backend.
> Each file explains what the capability does, how it's implemented, and why it matters.

---

## How to read this index

Each capability file follows a consistent structure:
1. **What it is** — plain-English explanation
2. **What it does** — specific features and behaviors
3. **How it's implemented** — technical details (for developers)
4. **Why it matters** — business value and benefits
5. **Technical reasons** — architecture decisions

---

## Security & Access

| # | Capability | File | Summary |
|---|-----------|------|---------|
| 01 | Authentication & Authorization | [01-authentication.md](./01-authentication.md) | Who you are and what you can do |
| 03 | Row-Level Data Scoping | [03-row-level-scoping.md](./03-row-level-scoping.md) | Each user only sees their own data |
| 14 | Mutation Quotas | [14-mutation-quotas.md](./14-mutation-quotas.md) | Rate limits on write operations |
| 15 | Request Controls | [15-request-controls.md](./15-request-controls.md) | Rate limiting, request IDs, audit logging |

## Data Architecture

| # | Capability | File | Summary |
|---|-----------|------|---------|
| 02 | Query DSL | [02-query-dsl.md](./02-query-dsl.md) | Universal filter/sort/page language |
| 04 | Entity Profiles | [04-entity-profiles.md](./04-entity-profiles.md) | Declarative rules for each entity type |
| 05 | Audit Fields | [05-audit-fields.md](./05-audit-fields.md) | Every record tracks its own history |
| 06 | Dual-State Entities | [06-dual-state-entities.md](./06-dual-state-entities.md) | Two independent statuses per record |
| 16 | Hexagonal Architecture | [16-hexagonal-architecture.md](./16-hexagonal-architecture.md) | Business logic separated from infrastructure |
| 17 | Pagination | [17-pagination.md](./17-pagination.md) | Uniform list response format |

## Data Integrity

| # | Capability | File | Summary |
|---|-----------|------|---------|
| 07 | Entity Revisions | [07-entity-revisions.md](./07-entity-revisions.md) | Remember every change, revert to any version |
| 08 | Content Versions | [08-content-versions.md](./08-content-versions.md) | Draft/published lifecycle for content |
| 18 | Idempotency Engine | [18-idempotency-engine.md](./18-idempotency-engine.md) | Prevent duplicate operations |
| 19 | Outbox Engine | [19-outbox-engine.md](./19-outbox-engine.md) | Reliable event publication |
| 20 | Saga Engine | [20-saga-engine.md](./20-saga-engine.md) | Multi-step processes with automatic undo |
| 21 | Workflow Engine | [21-workflow-engine.md](./21-workflow-engine.md) | Declarative state machine validation |
| 22 | Deterministic Gates | [22-deterministic-gates.md](./22-deterministic-gates.md) | Automated quality verification |

## Automation & AI

| # | Capability | File | Summary |
|---|-----------|------|---------|
| 09 | Automation & Flows | [09-automation-flows.md](./09-automation-flows.md) | Automate business processes |
| 10 | AI Tools Registry | [10-ai-tools-registry.md](./10-ai-tools-registry.md) | AI agent toolbox |
| 11 | AI Chat | [11-ai-chat.md](./11-ai-chat.md) | Natural language assistant |

## Communication

| # | Capability | File | Summary |
|---|-----------|------|---------|
| 13 | WebSocket & Real-Time | [13-websocket-realtime.md](./13-websocket-realtime.md) | Instant updates without page refresh |
| 23 | Notifications | [23-notifications.md](./23-notifications.md) | Email, SMS, push, and in-app messaging |

## Infrastructure

| # | Capability | File | Summary |
|---|-----------|------|---------|
| 12 | Storage Abstraction | [12-storage-abstraction.md](./12-storage-abstraction.md) | Universal file storage interface |
| 24 | File Upload & Media | [24-file-upload-media.md](./24-file-upload-media.md) | Upload, optimize, and serve files |
| 25 | Calendar | [25-calendar.md](./25-calendar.md) | Shared scheduling system |
| 26 | Payments & Subscriptions | [26-payments-subscriptions.md](./26-payments-subscriptions.md) | Stripe integration and billing |
| 27 | Seed System | [27-seed-system.md](./27-seed-system.md) | Initial data population |

---

## Capability count by category

| Category | Count |
|----------|-------|
| Security & Access | 4 |
| Data Architecture | 6 |
| Data Integrity | 6 |
| Automation & AI | 3 |
| Communication | 2 |
| Infrastructure | 6 |
| **Total** | **27** |

---

## Related documents

- [CAPABILITIES.md](./CAPABILITIES.md) — Technical capability matrix (Directus vs NestJS)
- [../../technologies/nestjs/nestjs.implementation.patterns/](../../technologies/nestjs/nestjs.implementation.patterns/) — Implementation patterns catalog

---

*Generated: 2026-09-21*

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
