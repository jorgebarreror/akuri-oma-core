---
file: 02-query-dsl.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 02_QUERY_DSL
summary: A **universal language for asking questions** about data. Instead of writing custom query logic for every endpoint, the system provides a single, consistent 
category: nestjs
scope: the nestjs specification
---

# Query DSL (Filter/Sort/Page/Aggregate)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A **universal language for asking questions** about data. Instead of writing custom query logic for every endpoint, the system provides a single, consistent way to filter, sort, paginate, and aggregate data across all resources.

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

A **universal language for asking questions** about data. Instead of writing custom query logic for every endpoint, the system provides a single, consistent way to filter, sort, paginate, and aggregate data across all resources.

## What it does

- **Filter**: Find records matching specific conditions (e.g., "properties where price > 500000 AND status = ACTIVE")
- **Sort**: Order results by any field (e.g., "sort by price descending")
- **Paginate**: Break large result sets into pages (page 1 of 20 items each)
- **Select Fields**: Ask for only the fields you need (e.g., "give me just name and price, not the full object")
- **Search**: Full-text search across text fields
- **Aggregate**: Calculate summaries (count, sum, average) across records
- **Logical Groups**: Combine conditions with AND/OR logic

### Supported filter operators

| Operator | Meaning | Example |
|----------|---------|---------|
| `_eq` | Equals | `{"status": {"_eq": "ACTIVE"}}` |
| `_neq` | Not equals | `{"type": {"_neq": "DRAFT"}}` |
| `_gt` / `_gte` | Greater than (or equal) | `{"price": {"_gt": 100000}}` |
| `_lt` / `_lte` | Less than (or equal) | `{"price": {"_lt": 500000}}` |
| `_in` | In a list | `{"status": {"_in": ["ACTIVE", "PENDING"]}}` |
| `_contains` | Text contains | `{"name": {"_contains": "beach"}}` |
| `_between` | Within a range | `{"price": {"_between": [100000, 500000]}}` |
| `_null` / `_nnull` | Is / is not null | `{"deletedAt": {"_null": true}}` |

## How it's implemented

1. **QueryDslDto** defines the query shape with validation decorators — the system rejects any unrecognized query parameter at the boundary
2. **QueryEngineService** processes the validated query against any data source (Firestore, DataConnect/Postgres)
3. Each controller accepts the same `QueryDslDto` for list endpoints, so the query language is identical everywhere
4. Filters are applied at the data layer (not in memory), keeping pagination counts accurate

## Why it matters

- **Consistency**: One query language for the entire API — developers learn it once
- **Performance**: Filters execute at the database level, not in application memory
- **Security**: Query validation at the boundary prevents injection attacks
- **Client simplicity**: Frontend code doesn't need custom query builders per endpoint
- **SDK generation**: Generated API clients work uniformly across all resources

## Technical reasons

- DTO validation with `class-validator` rejects bad queries before they reach business code
- The query engine compiles to Firestore queries or DataConnect GraphQL, adapting to the storage layer
- Field selection reduces payload size and improves response times
- Logical groups (`_and`, `_or`) enable complex queries without custom SQL generation

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
