---
file: propose.md
doc-type: HOW_TO
level: L2
area: A2
position: 1
title: PROPOSE
summary: Your job: PROPOSE the `ng new` invocation that bootstraps the `akuri-front` workspace. You are the
---

# Proposer — how-to-init-angular-workspace

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Your job: PROPOSE the `ng new` invocation that bootstraps the `akuri-front` workspace. You are the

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

WRITE INFO: Your job: PROPOSE the `ng new` invocation that bootstraps the `akuri-front` workspace. You are the
PROBABILISTIC proposer; the co-located `deterministic/build.py` GUARANTEES after you by running
the real CLI the same way every time.

## what to propose
- The canonical invocation: `ng new akuri-front --style=css --standalone --routing --skip-git --package-manager=npm`
- The skeleton it produces (angular.json, src/main.ts, src/styles.css, app routes).

## conditions of entry you must honor
- An Angular CLI resolves (global / repo-local / npx). If not → do NOT propose to run ng new;
  report CLI-MISSING.
- Monorepo root exists; `akuri-front/` is absent (idempotence).
- Instance name is kebab-case; style is `css` ONLY (the system uses CSS).

## gate you must satisfy
- `deterministic/check.py <how-to.md>` PASS (exit 0).
- `deterministic/build.py --root <monorepo> --instance <name>` exit 0 when executed.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
