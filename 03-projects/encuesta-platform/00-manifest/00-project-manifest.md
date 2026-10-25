---
file: 00-project-manifest.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROJECT_ENCUESTA_PLATFORM_POINTER
summary: Pointer (A2) for the encuesta-platform project. A2 only declares WHERE the
  project lives and WHERE its local corpus/declarations are; the documentation and
  the data of the Akuri-OMA tools live COLOCATED in the repo at .akuri/.
category: 00-manifest
scope: the A2 pointer for encuesta-platform
repo-location: /mnt/PROJECTS/GOINTERACTION/INTT/ENCUESTA/03-REPO/vision0
akuri-root: apps/.akuri
---

# Project Pointer — encuesta-platform (A2 → local)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A2 keeps ONLY this pointer. Everything else — the manifest content,
tech-stack, instance-pool, rules, rulesets, tools and the functional documentation —
lives inside the project at `vision0/apps/.akuri/` and is versioned with the code.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (manifest) · TECH=MARKDOWN · TECH=PYTHON (engine helpers).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_FIRST; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (A2 resolves repo-location + akuri-root).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE POINTER

### SECTION 01-RESOLUTION

WRITE INFO: the engine resolves the local corpus as `<repo-location>/<akuri-root>`:
  - instances: `<akuri>/02-instance-pool/`
  - rules/rulesets: `<akuri>/rules/` and `<akuri>/rulesets/`
  - docs: `<akuri>/docs/` (épicas)
  - manifest content, tech-stack, tools: `<akuri>/…`

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with `oma_instances(project=encuesta-platform)` (reads local first)
and, when the documentation pack is added, with its gates over `.akuri/docs`.

### SECTION 02-CLOSING

WRITE INFO: nothing else lives in A2 for encuesta-platform; the project is the source
of truth of its own documentation and declarations.
