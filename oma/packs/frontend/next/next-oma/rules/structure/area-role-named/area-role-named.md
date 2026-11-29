---
file: area-role-named.md
doc-type: RULE
level: L3
area: A2
position: 1
title: AREA_ROLE_NAMED
summary: In Next.js, containers of kind "area" use a canonical role name
  (header · aside · body · footer · nav · main).
category: structure
scope: Next.js pages and their JSX composition; it does NOT govern the data layer nor other technologies.
gate: deterministic/check-area-role-named.py
actions: create, audit, fix
---

# RULE — area-role-named (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: areas are named by their role, from a closed set. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CANONICAL_ROLE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a `kind="area"` container declares `name` from
`header · aside · body · footer · nav · main` — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-area-role-named.py`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
