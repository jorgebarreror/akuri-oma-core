---
file: 00-project-manifest.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 00_PROJECT_MANIFEST_POINTER
summary: CifraFlow lives in its repo; A2 declares WHERE. Content and declarations
  are colocated in `<repo>/.akuri/`, discovered LOCAL-FIRST by the engine.
category: 00-manifest
scope: the 00-manifest pointer
repo-location: /mnt/PROJECTS/AIK/CIFRAFLOW/03-repos/cifraflow-monorepo
akuri-root: .akuri
---

# Project Manifest — CifraFlow (pointer)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this document is a POINTER. The CifraFlow project's corpus and
declarations (00-manifest, 01-tech-stack, 02-instance-pool, 03-project-specs,
05-features) live colocated in the project repo under `.akuri/`. A2 only resolves
`repo-location` + `akuri-root`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: read in USE_MODE=INFORM to resolve where CifraFlow lives; the colocated
`.akuri/` is the CONSTRUCT/AUDIT/FIX target, not this pointer.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=POINTER (registry resolves the project location).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: STEPS

### SECTION 01-THE-POINTER

WRITE INFO: A2 declares, the project holds:

| A2 `03-projects/cifraflow/` | Holds |
|---|---|
| `00-manifest/00-project-manifest.md` | this pointer |
| `README.md` | the project pointer index |

WRITE INFO: the colocated `.akuri/` holds the real corpus: manifest, tech-stack,
instance-pool, project-specs and features.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with: `python3 <engine>/tools/list-instances.py --project cifraflow`
(resolves from `.akuri` local-first).

### SECTION 02-CLOSING

WRITE INFO: A2 fragmentada by design; the project's `.akuri/` is its source of truth.