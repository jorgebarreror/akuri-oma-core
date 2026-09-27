---
file: cifraflow-docs.md
doc-type: INSTANCE
level: L4
area: A2
position: 1
title: CIFRAFLOW_DOCS
summary: The CifraFlow documentation instance: product/design/DTA docs plus the backend specification
layer: documentation
technology: unknown
instance: The CifraFlow documentation instance: product/design/DTA docs plus the backend specification
repo-location: cifraflow-docs/ and cifraflow-backend/docs/ in cifraflow-monorepo/.
path: cifraflow-docs/
entry-point: cifraflow-backend/docs/specification/README.md (the specification index: filosofía, modelo
status: production
ruleset: []
---

# Instance Pool — cifraflow-docs (Documentation — REAL)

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

WRITE INFO: > File: 02-instance-pool/documentation/cifraflow-docs.md
> Produced by: how-to-write-a-instance-pool.template.md
> Level: L4

## Fields

1. **instance** — ONE concrete deployment of the technology in the repo
   - The CifraFlow documentation instance: product/design/DTA docs plus the backend specification
     documents that govern the platform.

2. **repo-location** — where it lives
   - `cifraflow-docs/` and `cifraflow-backend/docs/` in `cifraflow-monorepo/`.

3. **entry-point** — its entry point / main
   - `cifraflow-backend/docs/specification/README.md` (the specification index: filosofía, modelo
     de datos, contrato api, workflows, UX, análisis, arquitectura objetivo).

4. **naming** — how it is named in code, scripts, config
   - `cifraflow-docs`; product docs grouped in `01-DISEÑO`, `02-ADMINISTRACION`, `03-ENDPOINT-DTO`,
     `04-FRONTEND-ANGULAR`, `05-BACKEND-NEST`; spec docs numbered `0X-*.md`.

5. **version-reality** — declared version matches the real one
   - The docs mirror the current backend structure (supradomains as of the spec) and the A2
     artifacts in this project.

6. **independent-core** — confirms it is an independent core
   - Yes — documentation is an independent core; it describes, never executes.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
