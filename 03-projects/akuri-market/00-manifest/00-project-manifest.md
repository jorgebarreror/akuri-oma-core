---
file: 00-project-manifest.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 00_PROJECT_MANIFEST_POINTER
summary: Akuri-Market lives in its repo; A2 declares WHERE. Content and declarations
  are colocated in `<repo>/.akuri/`, discovered LOCAL-FIRST by the engine.
category: 00-manifest
scope: the 00-manifest pointer
repo-location: /mnt/PROJECTS/AKURI/AKURI-MARKET/03-REPOS/akuri-market-monorepo
akuri-root: .akuri
---

# Project Manifest — Akuri-Market (pointer)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this document is a POINTER. The Akuri-Market project's corpus and
declarations (00-manifest, 01-tech-stack, 02-instance-pool, 03-project-specs,
04-engineering-tools, 05-features, docs, PLAN) live colocated in the project repo
under `.akuri/`. A2 only resolves `repo-location` + `akuri-root`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: read in USE_MODE=INFORM to resolve where Akuri-Market lives; the
colocated `.akuri/` is the CONSTRUCT/AUDIT/FIX target, not this pointer.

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

| A2 `03-projects/akuri-market/` | Holds |
|---|---|
| `00-manifest/00-project-manifest.md` | this pointer |
| `README.md` | the project pointer index |

WRITE INFO: the colocated `.akuri/` holds the real corpus: manifest, tech-stack,
instance-pool, project-specs, engineering-tools, features, docs and the PLAN.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with: `python3 <engine>/tools/list-instances.py --project
akuri-market` (resolves from `.akuri` local-first).

### SECTION 02-CLOSING

WRITE INFO: A2 fragmentada by design; the project's `.akuri/` is its source of truth.