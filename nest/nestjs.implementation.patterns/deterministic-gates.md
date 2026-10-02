---
file: deterministic-gates.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: DETERMINISTIC_GATES
summary: A gate concept without a concrete executable is wishful thinking. Every standard
category: nestjs.implementation.patterns
---

# Deterministic Gate Wiring — Implementation Pattern

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A gate concept without a concrete executable is wishful thinking. Every standard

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

WRITE INFO: > Level L4 · Arena A3 · Governs how gates are declared and executed in this stack ·
> Type: implementation · Base: A1 rule 9 — *probabilistic proposes; deterministic
> guarantees*. The CONCEPT of gates is methodology; this doc is the NestJS/A2 wiring.

## Problem

A gate concept without a concrete executable is wishful thinking. Every standard
needs a deterministic, runnable check — exit 0 PASS / non-zero FAIL — so "it works"
is never a human opinion.

## When to use it

- **Every** rule, pattern, and artifact of this stack declares its gate.
- A doc that claims a gate that does not exist yet MUST say so explicitly
  (verification is never assumed).

## Solution / implementation in this stack

Three kinds of gates coexist; they are distinct and NOT interchangeable (A1 rule 9):

| Gate | What it guarantees | Executable in this stack | Used by |
|------|--------------------|--------------------------|---------|
| **Structure-checker** | WHERE each thing lives (placement) | `deterministic/check.py <artifact>` (A2); `check-*.ts` audits | instances, instance docs (`## Deterministic gate`), rules |
| **Connection-checker** | wiring, no dangling references | `check-cross-module-imports`, `check-cross-module.py`, `check-repository-adapters`, `audit-oma.ts` | modules, cross-module rule |
| **Behavior-gate** | system produces the expected result for given inputs | the test suite: `npx jest` + `npm run test:e2e` (co-located specs) | every use case / controller / repository |

### How a gate is declared and run

1. **A2 artifacts** (instance docs, rule docs): each ends with a
   `## Deterministic gate` section stating the exact command, e.g.
   `run deterministic/check.py <artifact> — exit 0 PASS / 1 FAIL`
   (see `invesback.md` §Deterministic gate).
2. **Module audits**: the orchestrator `AUDIT_NESTJS_AKURI_OMA_MODULE` runs
   STEP 06 `run-final-gate` (`audit-oma.ts --module=<name>`) requiring 0 critical /
   0 warning / 0 INFO, then STEP 07 `run-jest` requiring 0 failures. Approval =
   STEP 06 PASS **and** STEP 07 PASS.
3. **Whole-repo invariants**: `00-audit/tools/05-audit-patterns/check-*.ts`
   (idempotency, outbox, saga, media pipeline, storage rules, upload pipeline) run
   only when the backend implements the pattern; they take the backend src root.
4. **How-to gates (Socratic gate)**: each how-to closes with a deterministic gate;
   an orchestrator run reports "Socratic gate PASS" per how-to.

### Rules of thumb

- The gate is **probabilistic-neutral**: it never decides, it verifies.
- A finding is actionable evidence `file:line`; verdict is PASS/FAIL, severity
  ABORT · CRITICAL · WARNING · INFO.
- Gates are co-located with what they verify (proximity: `deterministic/` +
  `probabilistic/` companions next to the rule doc).

## Out of scope / limits

- The four-guarantee taxonomy and rule 9 belong to A1 (`00-akuri-oma-system.md`),
  not here.
- Tests assert behavior, not style; style/structure is the structure-checker's job.

## Deterministic gate and status

This doc's own gate: every implementation pattern in this catalog declares its gate
(check the "Deterministic gate and status" section of each). **Status: ✅ in use** —
`deterministic/check.py` gates on A2; `audit-oma.ts` + jest gate on A3.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
