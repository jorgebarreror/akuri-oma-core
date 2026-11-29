---
file: business-layer-structure.md
doc-type: RULE
level: L3
area: A2
position: 3
title: BUSINESS_LAYER_STRUCTURE
summary: The Angular page logic layer lives in structured files under business/ with
  canonical folders and suffixes.
category: architecture
scope: Angular page logic layer (`business/**`).
gate: deterministic/check-business-layer-structure.py
actions: create, audit, fix
---

# RULE — business-layer-structure (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the page logic layer MUST live in structured files under `business/` with canonical folders and suffixes. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=STRUCTURED_LOGIC_LAYER.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: under `business/` only these folders and suffixes are allowed:
`contracts/<page>.state.contract.ts`, `state/<page>.state.service.ts`,
`data/<page>.data.service.ts`, `data/<page>.mock.data.ts`, `models/<page>.model.ts`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-business-layer-structure.py`. `--action=audit`
fails on any `business/**/*.ts` outside a canonical folder or with a non-canonical suffix.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
