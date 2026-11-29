---
file: no-oma-anatomy.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_OMA_ANATOMY
summary: >-
  Drift from next-classic: a classic Next.js app carries no OMA page anatomy — no
  business/ folder, no <page>.data.ts / .contract.ts / .mock.ts layer and no
  @akuri-page marker.
category: drift
scope: Classic Next.js apps.
gate: deterministic/check-no-oma-anatomy.py
actions: create, audit, fix
---

# RULE — no-oma-anatomy

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a classic Next.js app MUST NOT contain a `business/` folder, a
`*.data.ts` / `*.contract.ts` / `*.mock.ts` page layer, or the `@akuri-page` marker —
those shapes belong to `next-oma` — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next; variant=classic.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CLASSIC_APP_ROUTE. Drift against `oma`.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-no-oma-anatomy.py` reads the path and returns
PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
