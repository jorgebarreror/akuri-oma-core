---
file: firestore.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: FIRESTORE
summary: Fill this form to produce a conforming tech-stack artifact.
category: firestore
scope: the firestore specification
---

# Tech-Stack — Firebase Firestore (persistence)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming tech-stack artifact.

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

WRITE INFO: > File: 01-tech-stack/persistence/firestore/firestore.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `persistence.firestore` — Firebase Firestore (NoSQL document store), used via `firebase-admin ^13.6.0` (`firebase ^12.13.0`) in the backend.

2. **major-version** — real version read from the repo
   - **No explicit version** per the versioning policy (case 1): Firestore is a managed cloud
     doc store without a file-named major band; the SDK versions (`firebase-admin ^13.6.0`,
     `firebase ^12.13.0`) are recorded in the stack manifest, not as a file major. File named
     `firestore.md`.

3. **layer** — persistence | backend | frontend
   - persistence.

4. **scope-role** — what this technology is FOR
   - Cache, logs, telemetry, and non-relational reads alongside the operational Data Connect DB.

5. **capabilities** — what features may rely on it providing
   - Doc storage, realtime / subscription, offline-tolerant reads, cache/log/telemetry collections.

6. **depends-on** — dependency registry
   - `persistence.dataconnect` (operational relational DB — sibling, not primary).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `firestore.rules`, `firestore.indexes.json`, Firebase config `firebase.json` entries.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence: firestore-rules (security), canonical-files, field-naming, no-primary-relational-use.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
