---
file: 03-row-level-scoping.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 03_ROW_LEVEL_SCOPING
summary: The system that ensures **each user only sees data they own or are authorized to access**. When a user queries properties, they only see properties belonging
category: nestjs
scope: the nestjs specification
---

# Row-Level Data Scoping

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The system that ensures **each user only sees data they own or are authorized to access**. When a user queries properties, they only see properties belonging to their organization — not everyone's properties.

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

The system that ensures **each user only sees data they own or are authorized to access**. When a user queries properties, they only see properties belonging to their organization — not everyone's properties.

## What it does

- **Organization Scoping**: Every query is automatically filtered to the user's current organization (`X-Organization-Id` header)
- **Field-Level Projection**: Users only see fields they're allowed to see (some fields may be hidden based on role)
- **Data Scope Interceptor**: Automatically injects organization filters into every database query
- **Ownership Checks**: Certain resources are scoped to the individual user (e.g., "my favorites", "my portfolio")

## How it's implemented

1. **OrgContextMiddleware** reads the `X-Organization-Id` header from every request and stores it in the request context
2. **DataScopeInterceptor** runs before every controller action and injects the organization filter into the query
3. The interceptor uses a **DataScope** type that defines which field holds the org ID on each entity (e.g., `organizationId` for properties, `orgId` for users)
4. Repository adapters apply the scope automatically — business code never manually adds org filters
5. **Field allow-lists** restrict which columns are returned based on the user's role and permissions

## Why it matters

- **Multi-tenancy safety**: Impossible for user A to accidentally see user B's data
- **Compliance**: Data isolation satisfies privacy regulations (GDPR, SOC2)
- **Performance**: Scoped queries hit fewer rows, improving response times
- **Developer simplicity**: Developers don't need to remember to add org filters — the system does it automatically
- **Correct pagination**: Counts and page numbers are accurate because scoping happens at the database level

## Technical reasons

- Interceptor-based approach means scoping is applied uniformly without per-controller code
- The `X-Organization-Id` header (not JWT claims) allows the same auth token to access different organizations
- Field projection reduces payload size and prevents accidental data exposure
- Scoping happens at the query level, not post-filtering, so pagination remains correct

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
