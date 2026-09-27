---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Propose the how-to to ADD ONE design token to its TIER + domain file under
---

# Proposer — how-to-ds-token

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose the how-to to ADD ONE design token to its TIER + domain file under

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

WRITE INFO: Propose the how-to to ADD ONE design token to its TIER + domain file under
`src/shared/design/tokens/`:

- Name is semantic (role, not value): `--ds-color-brand-primary`, `--ds-surface-card`,
  `--ds-status-success`, `--ds-duration-fast`. Never `--ds-color-…-blue`.
- Added to its OWN tier + domain file only: primitives (colors/gradients/typography/effects/
  shadows/spacing) or composites (surfaces/status/forms/components/data-viz/design-mode); never
  mix domains.
- Background/surface tokens are contrast-paired with their `-on-`/`-fg` counterpart in the same
  file.
- Consumers use `var(--ds-…)`; the token is the single source.
- The token is added BEFORE any consumer uses it.

The how-to MUST contain a `> File:` header, its purpose, architecture, engineering, preconditions,
steps, gate and invocation. Gate: `deterministic/check.py <how-to.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
