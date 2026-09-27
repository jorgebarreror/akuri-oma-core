---
file: 18-idempotency-engine.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 18_IDEMPOTENCY_ENGINE
summary: A system that **prevents duplicate operations**. If a user clicks "Pay" twice by accident, or a network retry sends the same request twice, the system ensure
category: nestjs
scope: the nestjs specification
---

# Idempotency Engine

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A system that **prevents duplicate operations**. If a user clicks "Pay" twice by accident, or a network retry sends the same request twice, the system ensures the payment only happens once. It's like a "do not repeat" stamp on mutating operations.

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

WRITE INFO: ## What it is

A system that **prevents duplicate operations**. If a user clicks "Pay" twice by accident, or a network retry sends the same request twice, the system ensures the payment only happens once. It's like a "do not repeat" stamp on mutating operations.

## What it does

- **Request Deduplication**: Same request (same key + same entity type) only executes once
- **Result Replay**: On duplicate, the system returns the original result (not an error)
- **Opt-In Per Request**: Only endpoints marked with `@Idempotent` are protected
- **Key Composition**: Deduplication key = entity type + client-provided key

### How it works in practice

1. Client sends `POST /payments` with header `Idempotency-Key: abc-123`
2. System composes key: `payment:abc-123`
3. System checks: has this key been used before?
4. **First time**: Execute the operation, store the result, return it
5. **Second time**: Return the stored result without re-executing

## How it's implemented

1. **@Idempotent decorator** marks a controller method as idempotent
2. **IdempotencyInterceptor** reads the optional `Idempotency-Key` header
3. No header → normal behavior (no deduplication)
4. With header → `IdempotencyEngineService.executeWithIdempotency(key, entityType, fn)` runs the operation
5. **DcIdempotencyRepository** stores keys and results in a dedicated `idempotency_requests` table
6. Duplicate detection: if the key exists and is recent, replay the stored result

### Rules

- The key is namespaced by entity type (`payment:abc-123` ≠ `listing:abc-123`)
- Stored results (not just "done" flags) are replayed — the client gets the same response
- The engine is domain-agnostic: it doesn't know what `payment` or `listing` means
- Keys expire after a configurable period (default: 24 hours)

## Why it matters

- **Safety**: Double-clicks and network retries can't cause duplicate charges or data corruption
- **User confidence**: Users can retry failed requests without worrying about duplicates
- **API reliability**: Clients can implement retry logic safely
- **Financial accuracy**: Critical for payment and billing operations
- **Distributed systems**: In microservices, network partitions cause retries — idempotency handles them

## Technical reasons

- Interceptor-based approach means idempotency is added with a single decorator
- Storing full results (not just flags) ensures exact response replay
- Entity-type namespacing prevents key collisions across different resources
- The engine is `@Global()` — available to any module without re-importing
- In-memory testing is possible by injecting a mock repository

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
