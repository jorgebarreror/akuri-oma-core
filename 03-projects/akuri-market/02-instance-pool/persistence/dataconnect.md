---
file: dataconnect.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: DATACONNECT
summary: The AkuriMarket operational relational DB (Firebase Data Connect / Cloud SQL Postgres).
layer: persistence
technology: dataconnect
instance: The AkuriMarket operational relational DB (Firebase Data Connect / Cloud SQL Postgres).
repo-location: akuri-market-backend/dataconnect/ (schema + connectors + generated client).
path: akuri-market-backend/dataconnect/dataconnect.yaml
entry-point: akuri-market-backend/dataconnect/dataconnect.yaml (specVersion: "v1").
status: declared
ruleset: []
---

# Instance Pool — Data Connect (persistence)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1. **instance** — ONE concrete deployment of the technology in the repo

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

WRITE INFO: > File: 02-instance-pool/persistence/dataconnect.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket operational relational DB (Firebase Data Connect / Cloud SQL Postgres).

2. **repo-location** — `akuri-market-backend/dataconnect/` (schema + connectors + generated client).

3. **entry-point** — `akuri-market-backend/dataconnect/dataconnect.yaml` (`specVersion: "v1"`).

4. **naming** — identity `akuri-market-service`; tables/fields per the DB naming rules; generated query/mutation API consumed by the backend.

5. **version-reality** — `specVersion: "v1"` matches tech-stack `persistence/dataconnect/dataconnect-v1.md` (L3).

6. **independent-core** — yes: the operational relational store, owned by the integrated backend only (never the sandbox).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
