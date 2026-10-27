---
file: no-classic-client-page.md
doc-type: RULE
level: L3
area: A2
position: 1
title: NO_CLASSIC_CLIENT_PAGE
summary: >-
  Drift from next-oma: an OMA page is not a bare client route. A page.tsx that declares
  "use client" without the @akuri-page declaration and without a colocated data/contract
  layer is the classic shape.
category: drift
scope: Next.js App Router pages under app/ or src/app/.
gate: deterministic/check-no-classic-client-page.py
actions: create, audit, fix
---

# RULE — no-classic-client-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a `page.tsx` under `app/` or `src/app/` that declares `"use client"` MUST
either declare `@akuri-page` or sit beside a `<page>.data.ts` / `<page>.contract.ts`
layer; a bare client route is the classic shape and belongs to `next-classic` — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next; variant=oma.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=OMA_PAGE_ANATOMY. Drift against `classic`.

## CHAPTER 3: THE GATE

WRITE INFO: `deterministic/check-no-classic-client-page.py` reads the path and returns
PASS/FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate exits 0.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
