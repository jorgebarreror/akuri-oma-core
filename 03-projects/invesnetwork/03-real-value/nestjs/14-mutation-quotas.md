---
file: 14-mutation-quotas.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 14_MUTATION_QUOTAS
summary: A **rate-limiting system for write operations** that prevents any single user or organization from overwhelming the system with too many changes. It's like a
category: nestjs
scope: the nestjs specification
---

# Mutation Quotas

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A **rate-limiting system for write operations** that prevents any single user or organization from overwhelming the system with too many changes. It's like a speed limit — you can make as many reads as you want, but writes (creates, updates, deletes) are capped per time window.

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

A **rate-limiting system for write operations** that prevents any single user or organization from overwhelming the system with too many changes. It's like a speed limit — you can make as many reads as you want, but writes (creates, updates, deletes) are capped per time window.

## What it does

- **Per-User quotas**: Limit how many mutations a specific user can make per time window
- **Per-Organization quotas**: Limit total mutations across all users in an organization
- **Tier-Based Limits**: Different subscription tiers get different quota levels
- **Decorator-Based**: Easy to apply quotas to any endpoint with `@MutationQuota`
- **Clear Error Messages**: When quota is exceeded, users get a clear `429 Too Many Requests` with retry-after information

## How it's implemented

1. **MutationQuotaGuard** runs before every protected endpoint
2. **@MutationQuota decorator** marks endpoints that count against the quota
3. **MutationQuotaStore** (Firestore or in-memory) tracks usage per user/org per time window
4. **QuotaService** manages plan definitions and quota limits
5. **QuotaExceededError** is thrown when the limit is reached

### How quota enforcement works

1. User creates a property listing → `@MutationQuota({ entity: 'property', action: 'create' })`
2. Guard checks: "Has this user exceeded their mutation quota for this time window?"
3. If under limit: request proceeds, quota counter increments
4. If over limit: request is rejected with `429 Too Many Requests` and `Retry-After` header

## Why it matters

- **System protection**: Prevents abuse and ensures fair usage for all users
- **Cost control**: Limits write operations that consume database resources
- **Business model alignment**: Higher tiers get higher quotas, encouraging upgrades
- **Predictability**: System performance remains stable even under heavy load
- **User fairness**: No single user can degrade the experience for others

## Technical reasons

- Guard-based approach means quotas are enforced before business logic runs
- Decorator pattern makes it trivial to add quotas to new endpoints
- Firestore-backed store scales horizontally and persists across server restarts
- In-memory store option for development/testing without external dependencies
- The quota system is separate from authentication — a valid user can still be rate-limited

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
