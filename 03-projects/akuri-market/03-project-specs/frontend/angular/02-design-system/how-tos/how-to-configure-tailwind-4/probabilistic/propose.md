---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the Tailwind CSS 4 wiring for `akuri-front`. You are the PROBABILISTIC
---

# Proposer — how-to-configure-tailwind-4

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the Tailwind CSS 4 wiring for `akuri-front`. You are the PROBABILISTIC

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

WRITE INFO: Your job: PROPOSE the Tailwind CSS 4 wiring for `akuri-front`. You are the PROBABILISTIC
proposer; the co-located `deterministic/build.py` GUARANTEES after you (idempotent devDeps
merge + postcss.config.js + styles.css import).

## what to propose
- devDeps `tailwindcss@^4` + `@tailwindcss/postcss@^4`.
- `postcss.config.js` with `{ plugins: { "@tailwindcss/postcss": {} } }` at the workspace root.
- `@import "tailwindcss";` prepended to `src/styles.css` (plain CSS preserved).

## conditions of entry you must honor
- A bootstrapped workspace exists (angular.json + src/styles.css). If not → do NOT propose.
- Version band 4 only (matches tech-stack `frontend/tailwind-4.md`); system uses CSS (no SCSS).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
