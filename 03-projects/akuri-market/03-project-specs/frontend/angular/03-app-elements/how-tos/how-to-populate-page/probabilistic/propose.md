---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the FUNCTIONAL page for `akuri-front` under `src/modules/<page>/`. You are the
---

# Proposer — how-to-populate-page (engineering)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the FUNCTIONAL page for `akuri-front` under `src/modules/<page>/`. You are the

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

WRITE INFO: Your job: PROPOSE the FUNCTIONAL page for `akuri-front` under `src/modules/<page>/`. You are the
PROBABILISTIC proposer; the co-located `deterministic/build.py` GUARANTEES after you (shell →
functional component with api-sdk call + design-system rendering).

## what to propose
- Replacing the skeleton shell with a standalone OnPush component that injects the api-sdk service
  and calls an akuri-back operation (real data, no mock).
- Rendering with design-system components + design tokens + Tailwind utilities (plain CSS`.
- The lazy route already exists from the skeleton (no re-wiring needed.

.

## conditions of entry you must honor
- The page SKELETON exists (`src/modules/<page>/` + route wired). If not → do NOT propose; report
  that how-to-create-page must run first..
- The api-sdk GENERATED client exists (`generated/` populated). If not → report that
  how-to-populate-api-sdk must run first..
- The design-system exists (populated tokens + components. If not → report how-to-ds-populate..
- akuri-back is running (the page calls it at runtime).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name> --page <kebab>` exit 0 when executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
