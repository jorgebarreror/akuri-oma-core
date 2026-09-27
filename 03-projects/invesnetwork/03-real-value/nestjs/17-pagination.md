---
file: 17-pagination.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 17_PAGINATION
summary: A **uniform way to break large lists into pages**. Every list endpoint in the system returns data in the same format, making it easy for frontend code to han
category: nestjs
scope: the nestjs specification
---

# Pagination

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A **uniform way to break large lists into pages**. Every list endpoint in the system returns data in the same format, making it easy for frontend code to handle any list — whether it's properties, users, or tasks.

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

A **uniform way to break large lists into pages**. Every list endpoint in the system returns data in the same format, making it easy for frontend code to handle any list — whether it's properties, users, or tasks.

## What it does

Every list endpoint returns this envelope:

```json
{
  "items": [...],
  "total": 150,
  "page": 1,
  "limit": 20,
  "totalPages": 8
}
```

| Field | Meaning |
|-------|---------|
| `items` | The records for this page |
| `total` | Total records matching the filter (not just this page) |
| `page` | Current page number (1-based) |
| `limit` | How many items per page |
| `totalPages` | Total number of pages (calculated as `ceil(total / limit)`) |

## How it's implemented

1. **QueryDslDto** accepts `page` and `limit` parameters with validation
2. **QueryEngineService** applies `offset = (page - 1) * limit` and `LIMIT` to the database query
3. **Repository adapters** return both the items and the total count (often with a separate `COUNT(*)` query)
4. **Response DTOs** map the result to the uniform envelope using a `static from(...)` method
5. The envelope contract is defined once in `shared/` — all modules import it, never redefine it

### How pagination flows

1. Client requests `GET /properties?page=3&limit=20&filter[status][_eq]=ACTIVE`
2. `QueryDslDto` validates: page=3, limit=20, filter is valid
3. Query engine calculates: offset = 40, limit = 20
4. Database query: `SELECT * FROM properties WHERE status = 'ACTIVE' LIMIT 20 OFFSET 40`
5. Separate count query: `SELECT COUNT(*) FROM properties WHERE status = 'ACTIVE'` → 150
6. Response: `{ items: [...20 properties...], total: 150, page: 3, limit: 20, totalPages: 8 }`

## Why it matters

- **Consistency**: Frontend pagination components work with any endpoint
- **Performance**: Only loads a small batch of records at a time
- **User experience**: Users can navigate through large result sets smoothly
- **API predictability**: Generated SDKs handle pagination uniformly
- **Mobile-friendly**: Small page sizes reduce bandwidth on mobile networks

## Technical reasons

- Offset/limit pagination is simple and widely understood
- The total count enables the frontend to show "Page 3 of 8"
- Separate count queries are necessary because database `LIMIT` doesn't return the total
- The uniform envelope prevents per-endpoint custom pagination logic
- The DTO validation rejects invalid page/limit values (e.g., page=0, limit=-1)

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
