---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE an adjustment to the canonical `akuri-front` layout when a page/feature needs a
---

# Proposer — how-to-adjust-layout (engineering)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE an adjustment to the canonical `akuri-front` layout when a page/feature needs a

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

WRITE INFO: Your job: PROPOSE an adjustment to the canonical `akuri-front` layout when a page/feature needs a
new/renamed folder under `src/core`, `src/modules` or `src/shared`. You are the PROBABILISTIC
proposer; the co-located `deterministic/build.py` GUARANTEES after you (idempotent add/remove
+ alias consistency).

## what to propose
- Add/remove a folder under `core/`, `modules/` or `shared/` (with `.gitkeep` on empty leaves), per
  the source-layout rule.
- Keep tsconfig aliases (`@core/*`, `@modules/*`, `@shared/*`) consistent.

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists (`src/core` + `src/modules` + `src/shared`). If not → do
  NOT propose..
- The path is in scope: core/modules/shared — NEVER `shared/design` nor `shared/api-sdk` (they
  have their own how-tos/orchestrators per element..
- Folder name kebab-case; no speculative folders (rule 10: only when a page/feature needs it..

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name> --add <relpath>` exit 0 when executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
