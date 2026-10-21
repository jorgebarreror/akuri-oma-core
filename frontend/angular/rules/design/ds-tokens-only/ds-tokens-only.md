---
file: ds-tokens-only.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DS_TOKENS_ONLY
summary: Elements and components are semantically coupled to the tokens; no literal
  visual value (hex/rgb/hsl/oklch) — the look is a small group of token files.
category: design
scope: Angular components and templates.
gate: deterministic/check-ds-tokens-only.py
actions: create, audit, fix
---

# RULE — ds-tokens-only (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: an element or component MUST NOT hold a literal visual value; every value is a token. — MUST NOT

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. The norm is OMA-wide.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_SOURCE_OF_TRUTH (tokens are the source).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SEMANTIC_COUPLING.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: no component/template contains a literal color (hex/rgb/rgba/hsl/oklch);
visual values come from tokens. — MUST NOT

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-ds-tokens-only.py`. `--action=audit` fails on
any `*.ts`/`*.html` (excluding `.d.ts`/`.spec.ts`) holding a literal color.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
