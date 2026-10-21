---
file: 06-environment-and-styling.md
doc-type: PRINCIPLES
level: L3
area: A2
position: 7
title: PRINCIPLE_ENVIRONMENT_AND_STYLING
summary: Styling and environment in Next.js — CSS Modules or Tailwind bound to semantic
  tokens, the design system applied after the structure, environment config per stage.
---

# 06 — Environment and styling

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how the look is bound (tokens) and how the environment is configured.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LAYERED_CONFIG.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=OPT_IN_STYLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the design system is applied AFTER the structure and is non-invasive by
default; the look is a small group of token files. Styling is opt-in per container or
section and semantically coupled to tokens — never a literal color or measure.

WRITE RULE: no raw color or measure; bind to `--ds-*` / `--color-*` tokens. — MUST NOT

WRITE INFO: environment configuration is layered (base → machine → env); secrets never
live in the repo.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principle holds when `ds-tokens-only` passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
