---
file: canonical-files.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CANONICAL_FILES
summary: The paths owned by the technology or its libraries are NEVER treated as a violation and are
category: canonical-files
scope: the canonical-files specification
---

# Rule — canonical-files (whitelist)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The paths owned by the technology or its libraries are NEVER treated as a violation and are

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

WRITE INFO: > File: 03-project-specs/frontend/angular/01-bootstrap/rules/canonical-files/canonical-files.md
> Level: L4 (per-technology) · Gate: structure-checker (audit ignores these) · Kind: rule (boundary)

The paths owned by the technology or its libraries are NEVER treated as a violation and are
ignored by architecture audits. They are the **whitelist** — fixed names produced by the Angular
CLI, Tailwind/PostCSS, or orval, never renamed, never reported as naming/placement violations.

- package.json, package-lock.json | angular.json | tsconfig*.json | eslint*.js, prettier*.js
- dist/ (build output) | node_modules/ | .env* | postcss.config.js | orval.config.ts
- generated clients output (e.g. `src/shared/api-sdk/generated/` — orval SDK output, never hand-edited)
- `src/main.ts`, `src/index.html`, `src/styles.css` (CLI-produced entry files)

Adding/removing from this list is a methodology decision, not a per-page freedom. — MUST
The generated orval client (`shared/api-sdk/generated/`) MUST NOT be hand-edited; regenerate it
instead. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
