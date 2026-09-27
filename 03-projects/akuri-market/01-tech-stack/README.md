---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: Fill this form to produce a conforming tech-stack. This index declares the engineering
---

# Tech-Stack — AkuriMarket Ecosystem

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming tech-stack. This index declares the engineering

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

WRITE INFO: > File: 01-tech-stack/README.md
> Produced by: how-to-write-a-tech-stack.template.md (index; per-tech docs in the folders)
> Level: L2 (declaration of elements + index); each technology folder is L3.

Fill this form to produce a conforming tech-stack. This index declares the engineering
elements(element-ids)and points to each L3 technology file.

## 1. Structure

The tech-stack decomposes into the **three physical layers**; each layer holds its technologies,
each technology is a **folder**,and inside the folder each version is a **document** named
`<tech>-<major>.md`.

```
tech-stack/
├── README.md          ← declaration of elements (L2) + this index
├── persistence/       ← LAYER: dataconnect/ firestore/ sqlite-prisma/
├── backend/           ← LAYER: nestjs/ orval/
└── frontend/          ← LAYER: angular/ capacitor/ lucide/ tailwind-4/
```

## 2. The Declared Elements (L2)

Each element is declared once,with its `element-id` as the binding key. Every feature declares
dependencies by `element-id`;the `used-by` column is the impact index.

| element-id | layer | role / purpose |
|------------|-------|----------------|
| `persistence.dataconnect` | persistence | Operational relational DB (Firebase Data Connect / Cloud SQL Postgres) |
| `persistence.firestore` | persistence | Cache, logs, telemetry (NoSQL); NOT the primary relational store |
| `persistence.sqlite-prisma` | persistence | SANDBOX relational store (SQLite via Prisma ORM) — `akuri-back` only, never production |
| `backend.nestjs.api` | backend | NestJS API (modules per supradomain) |
| `frontend.angular.akuri-market` | frontend | Main web SPA (the mobile-first Angular surface) |
| `frontend.capacitor.akuri-mobile` | frontend | Mobile wrapper — akuri-market (Android + iOS) |
| `library.orval` | library | API SDK generation from OpenAPI |
| `library.lucide` | library | Icon set |
| `library.tailwindcss` | library | CSS utility framework (v4) |

## 3. Change Rule

Adding or removing ANY element requires re-validating EVERY feature that lists it in its
dependencies. The `used-by` column is the impact index. Reads real versions from the repo
(declared = built): Angular 22, Capacitor 8, NestJS 11, Tailwind 4, Orval 8, Data Connect v1;

## 4. Client surface (web + mobile)
- **Web** primary: Angular SPA (`akuri-market`).
- **Mobile** primary: Capacitor wrapper (Android + iOS) over the Angular surface (`akuri-mobile`).
- Each layer's tech is a **folder-right tech** (one folder per technology, one doc per major version).

## 5. Persistence decision (2026-09-07)
**Hybrid** (mirrors invesnetwork): `persistence.dataconnect` (SQL, relational) is the OPERATIONAL
store for the grocery domain (products, pricing, sessions,, purchase history — relational + aggregation-heavy;;
`persistence.firestore` (NoSQL) is cache/logs/telemetry only; `persistence.sqlite-prisma` is the
sandbox store for `akuri-back`. Rationale:the domain is relational and aggregation-heavy; SQL is the
right fit for operational data, Firestore stays out of the primary relational path.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
