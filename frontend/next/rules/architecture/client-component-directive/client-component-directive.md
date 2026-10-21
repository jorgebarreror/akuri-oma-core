---
file: client-component-directive.md
doc-type: RULE
level: L3
area: A2
position: 3
title: CLIENT_COMPONENT_DIRECTIVE
summary: In Next.js, a .tsx file that uses a React hook declares "use client" as its
  first statement.
category: architecture
scope: Next.js .tsx components.
gate: deterministic/check-client-component-directive.py
actions: create, audit, fix
---

# RULE — client-component-directive (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Next.js, a `.tsx` component that uses React hooks MUST declare the `"use client"` directive first. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next. This rule applies ONLY within Next.js.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERVER_CLIENT_BOUNDARY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_BOUNDARY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: a `.tsx` file using `useState`/`useEffect`/`useRef`/... declares
`"use client"` as the first statement (before any import). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-client-component-directive.py`;
`--action=audit` fails on any hook-using `.tsx` without the directive, or with the
directive placed after an import.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
