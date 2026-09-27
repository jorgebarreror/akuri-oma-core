---
file: dataconnect-v1.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: DATACONNECT_V1
summary: 1. **technology** — the implementation actually used
category: dataconnect
scope: the dataconnect specification
---

# Tech-Stack — Firebase Data Connect v1 (persistence)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **technology** — the implementation actually used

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

WRITE INFO: > File: 01-tech-stack/persistence/dataconnect/dataconnect-v1.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

## Fields

1. **technology** — the implementation actually used
   - `persistence.dataconnect` — Firebase Data Connect (the implementation actually used; the underlying Cloud SQL / Postgres is HOW it works, not the declared technology).

2. **major-version** — real version read from the repo
   - v1 — `specVersion: "v1"` in `akuri-market-backend/dataconnect/dataconnect.yaml`.

3. **layer** — persistence | backend | frontend
   - persistence.

4. **scope-role** — what this technology is FOR
   - Operational database of the product: relational persistence, generated query/mutation API consumed by the backend, DB-structural rules (table/field naming, generated-id, audit columns, queries).

5. **capabilities** — what features may rely on it providing
   - Relational storage (products, prices, sessions, purchase history, audit), generated queries/mutations, transactionality, identity (generated-id), audit columns, Data Connect GQL clients.



6. **depends-on** — dependency registry
   - `backend.nestjs.api` (consumes the generated client); `persistence.firestore` (cache/logs/telemetry) as a sibling. NOT `persistence.sqlite-prisma` (that is sandbox-only.



7. **canonical-files** — the technology-native file inventory (whitelist)
   - `dataconnect.yaml`, `.schema/`, `.connectors/`, generated clients.



8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence: canonical-files, db-table-naming, field-naming, generated-id, audit-columns, queries.



## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
