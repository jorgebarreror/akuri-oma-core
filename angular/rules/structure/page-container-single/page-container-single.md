---
file: page-container-single.md
doc-type: RULE
level: L3
area: A2
position: 1
title: PAGE_CONTAINER_SINGLE
summary: Every Akuri-OMA page has exactly one page container (kind=page) — the outer
  matryoshka that bounds the page canvas.
category: structure
scope: Angular page templates and integrators.
gate: deterministic/check-page-container-single.py
actions: create, audit, fix
---

# RULE — page-container-single (Angular / Akuri-OMA structural norm)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every page MUST have exactly one page container (the page-level primitive, `kind="page"`). — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. The norm is OMA-wide; this states its Angular implementation.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS (page = outer matryoshka).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the page declares exactly one `kind="page"` container across its `*.page.ts`
and `integrators/**`; zero or many is a violation. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-container-single.py`. `--action=audit`
fails when the count of `kind="page"` is not exactly one.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
