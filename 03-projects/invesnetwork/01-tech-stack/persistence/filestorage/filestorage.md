---
file: filestorage.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: FILESTORAGE
summary: Fill this form to produce a conforming tech-stack artifact.
category: filestorage
scope: the filestorage specification
---

# Tech-Stack — Firebase Storage (file storage, persistence)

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

WRITE INFO: > File: 01-tech-stack/persistence/filestorage/filestorage.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `persistence.filestorage` — Firebase Cloud Storage (media/file/object store), via the Firebase SDKs in the backend and clients.

2. **major-version** — real version read from the repo
   - **No explicit version** (case 1): Cloud Storage is a managed object store; SDK versions
     (Firebase SDK family) are recorded in the stack manifest, not as a file major. File named
     `filestorage.md`.

3. **layer** — persistence | backend | frontend
   - persistence.

4. **scope-role** — what this technology is FOR
   - Media, files, and images (property photos, inspection media, documents) referenced by records.

5. **capabilities** — what features may rely on it providing
   - Object upload/download, media serving, signed URLs, per-path access rules.

6. **depends-on** — dependency registry
   - `persistence.dataconnect` (metadata kept relational); `frontend.*` (upload/download clients).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - Firebase Storage rules (`storage.rules`), bucket config in `firebase.json`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - persistence: storage-rules, canonical-files, media-types, path-naming.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
