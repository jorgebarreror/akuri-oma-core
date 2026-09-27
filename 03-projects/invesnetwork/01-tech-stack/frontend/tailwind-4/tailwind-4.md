---
file: tailwind-4.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: TAILWIND_4
summary: Fill this form to produce a conforming tech-stack artifact.
category: tailwind-4
scope: the tailwind-4 specification
---

# Tech-Stack — Tailwind CSS 4 (library, frontend)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Fill this form to produce a conforming tech-stack artifact.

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

WRITE INFO: > File: 01-tech-stack/frontend/tailwind-4/tailwind-4.md
> Produced by: how-to-write-a-tech-stack.template.md
> Level: L3

Fill this form to produce a conforming tech-stack artifact.

## Fields

1. **technology** — the implementation actually used
   - `library.tailwindcss` — Tailwind CSS, a utility framework (library; lives in the layer that uses it — frontend). Real version `tailwindcss ^4.2.1`, `@tailwindcss/postcss ^4.2.1` in `invesnetwork-platform/package.json`.

2. **major-version** — real version read from the repo
   - 4 — `tailwindcss ^4.2.1`, `@tailwindcss/postcss ^4.2.1`. File named `tailwind-4.md`.

3. **layer** — persistence | backend | frontend
   - frontend (library consumed by the Angular surfaces).

4. **scope-role** — what this technology is FOR
   - Utility-first styling for the OMA design-system and pages (v4, PostCSS-based).

5. **capabilities** — what features may rely on it providing
   - Atomic utility classes, tokens-driven theming, responsive layout, dark mode via design-system tokens.

6. **depends-on** — dependency registry
   - `@tailwindcss/postcss`; `library.primeng` / `frontend.angular.shared-lib` (composed styling).

7. **canonical-files** — the technology-native file inventory (whitelist)
   - `tailwind.config.*`, `postcss.config.*`, `@tailwindcss/postcss` entries in `package.json`.

8. **compliance** — the rule bricks that govern this tech, grouped per layer
   - frontend: tailwind-config (v4 PostCSS), tokens-driven-theming, design-system-consume.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
