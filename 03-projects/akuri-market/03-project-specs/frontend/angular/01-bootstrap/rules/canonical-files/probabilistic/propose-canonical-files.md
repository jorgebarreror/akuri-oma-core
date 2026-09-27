---
file: propose-canonical-files.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: PROPOSE_CANONICAL_FILES
summary: Propose a rule: the paths owned by the Angular CLI, Tailwind/PostCSS, or orval
category: probabilistic
scope: the probabilistic specification
---

# Proposer — canonical-files (whitelist)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Propose a rule: the paths owned by the Angular CLI, Tailwind/PostCSS, or orval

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

WRITE INFO: Propose a rule: the paths owned by the Angular CLI, Tailwind/PostCSS, or orval
are NEVER a violation; they are whitelisted by the architecture audits. Include:
- angular.json, tsconfig*.json, package.json, package-lock.json, eslint/prettier configs.
- dist/, node_modules/, .env*, postcss.config.js, orval.config.ts.
- orval generated output (`src/shared/api-sdk/generated/`) — whitelisted, NEVER hand-edited.

- `src/main.ts`, `src/index.html`, `src/styles.css` (CLI-produced entry files).

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(canonical-files/whitelist), its gate (structure-checker,audit), and NO placeholders.

Gate: `deterministic/check-canonical-files.py <rule.md>` exit 0 PASS / 1 FAIL.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
