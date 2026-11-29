---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: NEXT_IMPLEMENTATION_PATTERNS
summary: The Next.js implementation patterns catalog — the reusable shapes a page, a
  module and the design layer follow, each pointing at the rule that guarantees it.
---

# next-implementation-patterns

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the catalog of implementation patterns for Next.js. Each pattern is a shape
(composition, data flow, styling) that the pack rules guarantee; it is documentation and
reference, never a procedure.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SERVER_CLIENT_BOUNDARY; ARCH_PATTERN=NESTED_CONTAINERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-PATTERNS

### SECTION 01-THE-LIST

WRITE INFO: the patterns are:
  - `page/page-composition` — orchestrator + dumb sections + data layer.
  - `page/layout-and-shell` — the shell is the only chrome renderer.
  - `page/logic-layer` — contract + data + isolated mock.
  - `page/page-view-levels` — VL1…VL4 declared.
  - `page/page-function-levels` — FL0…FL4 declared.
  - `page/nested-containers-and-siblings` — the container spine.
  - `module/feature-segment` — a bounded route segment.
  - `module/data-layer-api-sdk` — the sole backend contact.
  - `module/routing-system` — the file-system routing conventions.
  - `module/module-philosophy` — colocation, no cross-module imports.
  - `design/opt-in-design-system` — non-invasive spine, opt-in styling.
  - `design/semantic-tokens` — meaning over literals.
  - `design/token-contract` — the look is a group of files.
  - `design/ds-incorporation` — the DS enters after the structure.

WRITE RULE: a pattern never introduces a new vocabulary word; it composes the existing
rules and the container spine. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a pattern is valid when the rules it points at pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
