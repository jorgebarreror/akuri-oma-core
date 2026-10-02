---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: PROJECT_AKURI_MARKET_POINTER
summary: Akuri-Market lives in its repo; A2 declares WHERE. Corpus and declarations
  are colocated in the project's `.akuri/` (repo-location + akuri-root), discovered
  LOCAL-FIRST by the engine.
---

# 03 Projects / akuri-market — Pointer

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this section is a POINTER. The Akuri-Market corpus and declarations live
in the project repo under `.akuri/`: `repo-location:
/mnt/PROJECTS/AKURI/AKURI-MARKET/03-REPOS/akuri-market-monorepo` + `akuri-root:
.akuri`. The engine resolves them via `_akuri.project_akuri_root` and discovers the
instance-pool, rules and specs local-first.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=POINTER.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: STEPS

### SECTION 01-THE-POINTER

WRITE INFO: A2 declares WHERE; the project's `.akuri/` is the source of truth:
00-manifest, 01-tech-stack, 02-instance-pool, 03-project-specs, 04-engineering-tools,
05-features, docs, PLAN-adaptacion-akuri-market.md.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with `list-instances.py --project akuri-market` (reads `.akuri`
local-first).

### SECTION 02-CLOSING

WRITE INFO: A2 fragmentada by design.