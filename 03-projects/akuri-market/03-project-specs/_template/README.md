---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: What THIS technology is FOR and what its construction spec governs.
---

# Specification — <Technology> (construction)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: What THIS technology is FOR and what its construction spec governs.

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

WRITE INFO: > File: 03-project-specs/<layer>/<tech>/README.md
> Element-id: <layer>.<tech>.<purpose> · Version: <read from 01-tech-stack>
> Level: L4 (per-technology) · Area: A2 (declares) · Produced by: <how-to-write-a-spec> (or manual, mirroring this template)

What THIS technology is FOR and what its construction spec governs.

## barrel

| Kind | Artifact | Governs / Constructs |
|------|----------|----------------------|
| Rule | `rules/canonical-files.md` | the tech's whitelist (never renamed, never a violation) |
| Rule | `rules/<topic>.md` | <one invariant per file> |
| How-To | `how-tos/how-to-<artifact>/` | constructs ONE <artifact> |
| Orchestrator | `orchestrators/orchestrate-<topic>.md` | assembles <composite action> from how-tos, bundled rules |

## source of truth / coherence

- Real monorepo (A3) is the truth. MUST match `01-tech-stack/` version + `02-instance-pool/` location.
- The first rule of the tech is its `canonical-files.md` whitelist.

---
**Template usage (delete this block when replicating):** copy `_template/` to
`03-project-specs/<layer>/<tech>/`, then create `rules/ how-tos/ orchestrators/` and fill each
README from the filled `backend/nestjs/` exemplar. A technology that does not orchestrate
construction (a pure helper/format) becomes a LIGHT spec: keep only `README.md` + `rules/canonical-files.md`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
