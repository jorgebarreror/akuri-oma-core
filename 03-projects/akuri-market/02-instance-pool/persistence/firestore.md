---
file: firestore.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: FIRESTORE
summary: The AkuriMarket NoSQL store for cache/logs/telemetry (NOT the primary relational store).
layer: persistence
technology: firestore
instance: The AkuriMarket NoSQL store for cache/logs/telemetry (NOT the primary relational store).
repo-location: akuri-market-backend/ (config firebase.json; firestore.rules, firestore.indexes.json).
path: akuri-market-backend/ (config firebase.json; firestore.rules, firestore.indexes.json).
entry-point: Firebase Admin SDK consumed inside the integrated backend.
status: declared
ruleset: []
---

# Instance Pool — Firestore (persistence)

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

WRITE INFO: > File: 02-instance-pool/persistence/firestore.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The AkuriMarket NoSQL store for cache/logs/telemetry (NOT the primary relational store).

2. **repo-location** — `akuri-market-backend/` (config `firebase.json`; `firestore.rules`, `firestore.indexes.json`).

3. **entry-point** — Firebase Admin SDK consumed inside the integrated backend.

4. **naming** — cache/log/telemetry collections per the field-naming rules; no primary relational use.

5. **version-reality** — managed cloud doc store (no file major); SDK versions recorded in the stack manifest.

6. **independent-core** — yes: a NoSQL sibling of Data Connect, used for cache/logs/telemetry only.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
