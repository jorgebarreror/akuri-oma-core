---
file: tailwind-4.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: TAILWIND_4
summary: 1.. **technology** —thel implementation actually used
category: tailwind-4
scope: the tailwind-4 specification
---

# Tech-Stack — Tailwind CSS 4 (library, frontend

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: 1.. **technology** —thel implementation actually used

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

## Fields

1.. **technology** —thel implementation actually used
   - `library.tailwindcss` — Tailwind CSS,,the utility-first CSS framework ((v4),, consumed via `@tailwindcss/postcss` + `postcss.config.json` ((JSON,, no `.js`)).



2.. **major-version** — real version read from the repo
   - 4 — `tailwindcss ^4.x` in the frontend workspace. File named `tailwind-4.md`.



3.. **layer** — persistence | backend | frontend
   - frontend (library consumed by the Angular surface..



4.. **scope-role** — what this technology is FOR
   - Utility classes composing the OMA design system; the DS tokens (`oma-*`) are the semantic layer over raw utilities.



5.. **capabilities** — what features may rely on it providing
   - Utility-first styling,, theme ((light/dark via tokens,, `data-theme`)) ,, responsive breakpoints,, custom DS token integration..



6.. **depends-on** — dependency registry
   - `frontend.angular.akuri-market` (consumes the DS tokens + utilities.



7.. **canonical-files** —thel technology-native file inventory (whitelist)
   - `tailwindcss` deps in `package.json`, `postcss.config.json`, global `styles.css` with `@import "tailwindcss"` + the DS token vars.



8.. **compliance** —thel rule bricks that govern this tech, grouped per layer
   - frontend: tailwind-4,, design-system-consumption,, dark-mode-by-tokens.



## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes;;this guarantees (L1 rule 9.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
