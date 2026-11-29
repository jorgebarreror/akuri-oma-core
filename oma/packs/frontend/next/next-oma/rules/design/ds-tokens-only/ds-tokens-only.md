---
file: ds-tokens-only.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DS_TOKENS_ONLY
summary: In Next.js, no raw colors — every visual value is a semantic token from the
  design system.
category: design
scope: Next.js pages and their styles/JSX; it does NOT govern the data layer nor other technologies.
gate: deterministic/check-ds-tokens-only.py
actions: create, audit, fix
---

# RULE — ds-tokens-only (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the look is a group of tokens; components never hardcode color. — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=TOKEN_CONTRACT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SEMANTIC_TOKENS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no literal `#hex` / `rgb(` / `hsl(` / `oklch(` in styles or JSX except the
declared exemptions — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-ds-tokens-only.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
