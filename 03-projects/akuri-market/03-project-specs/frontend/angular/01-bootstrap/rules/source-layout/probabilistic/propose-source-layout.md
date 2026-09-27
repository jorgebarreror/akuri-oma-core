---
file: propose-source-layout.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_SOURCE_LAYOUT
summary: Propose a rule: the canonical folder layout of `akuri-front` is fixed; every source artifact MUST
category: probabilistic
scope: the probabilistic specification
---

# Proposer — source-layout (canonical folders)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: the canonical folder layout of `akuri-front` is fixed; every source artifact MUST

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

WRITE INFO: Propose a rule: the canonical folder layout of `akuri-front` is fixed; every source artifact MUST
live in exactly one canonical folder. Angular CLI standalone workspaces nest source under
`src/app/`, so the canonical prefixes are:
- `src/app/core/` (app-level singletons: config, http interceptor, auth/guard, api base URL).
- `src/app/modules/` (feature pages, one folder per feature, lazy routes).
- `src/app/shared/api-sdk/` (the ONLY backend contact; orval config + generated/ + index.ts).
- `src/app/shared/design/` with `tokens/` (one file per domain + index.css barrel), `theme.css`
  (Tailwind-4 @theme), `system/` (runtime mechanisms), `fonts/`, `components/` (standalone OnPush
  design components + layout primitives), and `showcase/` (example gallery, inside design).
- `src/app/shared/layouts/` (app shells consumed by the application layout).
- Empty architecture folders carry `.gitkeep`; adjustments go through `how-to-adjust-layout`.
- tsconfig aliases (`@core/*` → `src/app/core/*`, `@modules/*` → `src/app/modules/*`,
  `@shared/*` → `src/app/shared/*`) match the real folders.

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(source-layout/canonical), its gate (structure-checker, audit), and NO placeholders.

Gate: `deterministic/check-source-layout.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
