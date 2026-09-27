---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the design-system skeleton for `akuri-front`. You are the PROBABILISTIC
---

# Proposer — how-to-ds-create

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the design-system skeleton for `akuri-front`. You are the PROBABILISTIC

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

WRITE INFO: Your job: PROPOSE the design-system skeleton for `akuri-front`. You are the PROBABILISTIC
proposer; the co-located `deterministic/build.py` GUARANTEES after you (idempotent creation of
tokens/theme/fonts/components + styles.css wiring).

## what to propose
- `design-system/`: tokens.css (CSS custom properties) + theme.css (Tailwind-4 `@theme` block)
  + index.ts.
- `fonts/`: font-faces.css + assets/ + index.ts.
- `components/`: standalone OnPush components (design-button, design-card) + index.ts barrel.
- `styles.css` importing the tokens (single source of theming).

## conditions of entry you must honor
- A bootstrapped + laid-out workspace exists (`src/shared/design/` present). If not → do NOT
  propose.
- Tailwind-4 configured (design-system-consumption + styling-css-tailwind rules): pure CSS, no
  SCSS, tokens drive theming.

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
