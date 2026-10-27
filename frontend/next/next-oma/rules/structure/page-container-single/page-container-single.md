---
file: page-container-single.md
doc-type: RULE
level: L3
area: A2
position: 1
title: PAGE_CONTAINER_SINGLE
summary: In Next.js, a page has exactly one container of kind "page" — the page canvas;
  areas and sections nest inside it.
category: structure
scope: Next.js pages and their JSX composition; it does NOT govern the data layer nor other technologies.
gate: deterministic/check-page-container-single.py
actions: create, audit, fix
---

# RULE — page-container-single (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: exactly one page canvas per page. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_CANVAS.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: exactly one `DsContainer` with `kind="page"` — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-container-single.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
