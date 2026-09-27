---
file: propose.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the engineering plan for ONE design-system element of `akuri-front` (token,
category: probabilistic
scope: the probabilistic specification
---

# Proposer — orchestrate-create-design-system-element

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the engineering plan for ONE design-system element of `akuri-front` (token,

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

WRITE INFO: Your job: PROPOSE the engineering plan for ONE design-system element of `akuri-front` (token,
component, layout primitive, or fonts) using this orchestrator. You are the PROBABILISTIC
proposer; the co-located `deterministic/check.py` GUARANTEES after you.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality.
- The element scope + name (and token domain / layout kind when applicable) are gathered
  Socratically; abort on invalid/missing values.

## conditions of entry you must honor
- The instance is bootstrapped + laid out + tailwind-4 configured.
- The design-system SKELETON exists (tokens/index.css + components/layout/index.ts + components/index.ts
  from how-to-ds-create).
- Scope valid: token | component | layout | fonts. Names use the universal `ds-` prefix, are
  kebab-case, and are NOT already present. Token domains and layout kinds come from the declared
  lists. Tokens are semantic, domain-separated, contrast-paired; no hardcoded styling; layout is
  outside-in.

## gate you must satisfy
- `deterministic/check.py <orchestrator.md> --check-doc` PASS (exit 0).
- When invoked to build: `--gather <instance> <scope> <name> [<domain|kind>]` and
  `--probe <instance>` must both PASS.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
