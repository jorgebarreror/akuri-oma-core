---
file: design-system-consumption.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: DESIGN_SYSTEM_CONSUMPTION
summary: Pages and showcase consume the akuri-front design system (`src/app/shared/design`); they never
category: design-system-consumption
scope: the design-system-consumption specification
---

# Rule — design-system-consumption

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Pages and showcase consume the akuri-front design system (`src/app/shared/design`); they never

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/rules/design-system-consumption/design-system-consumption.md
> Level: L4 (per-technology) · Gate: connection-checker (consumption audit) · Kind: rule (boundary)

Pages and showcase consume the akuri-front design system (`src/app/shared/design`); they never
re-implement its concerns ad-hoc. The showcase is the ONLY static example surface.

- Pages MUST render with design-system components (`shared/design/components`) and design tokens
  (`shared/design/tokens` + `theme.css`) — they MUST NOT hand-roll UI primitives that the design
  system already provides. — MUST
- Fonts MUST come from `shared/design/fonts`; pages MUST NOT declare their own `@font-face` ad-hoc. — MUST
- The showcase (`shared/design/showcase`) is the ONLY place where static/sample data is allowed.
  Functional pages under `src/app/modules/` MUST show real akuri-back data (no mock; see
  api-sdk-only-contact). — MUST
- Design-system components are standalone + OnPush and MUST be reusable (no page-specific logic
  inside a design component; a page-specific piece is a page/feature component under
  `src/app/modules/`, composed from design components). — MUST
- New UI primitives MUST be added to the design system (via how-to-ds-component), not
  inlined in a single page. — MUST

Exceptions are a methodology decision, not a per-page freedom. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
