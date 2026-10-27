---
file: classic-route-layout.md
doc-type: RULE
level: L3
area: A2
position: 1
title: CLASSIC_ROUTE_LAYOUT
summary: >-
  A classic Next.js App Router route folder exposes page.tsx (and, when present,
  layout.tsx) with a default-exported component. Root and non-route folders are exempt.
category: structure
scope: Classic Next.js App Router route folders.
gate: deterministic/check-classic-route-layout.py
actions: create, audit, fix
---

# RULE — classic-route-layout

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a route folder with `page.tsx` MUST default-export a component, and a
sibling `layout.tsx` MUST also default-export a component — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next; variant=classic.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_APP_ROUTE.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-classic-route-layout.py` reads the path and returns
PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
