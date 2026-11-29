---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: UX_INDEX
summary: The UX layer — higher-level React components composed from the DS primitives,
  grouped by role (layout · actions · display · feedback · forms).
---

# ux — UX layer

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the UX layer holds the reusable, higher-level components a page composes;
each is built from the DS primitives and is token-driven.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next, React.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LAYERED_DS (ux over primitives).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPOSE_PRIMITIVES.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the groups are `layout/` (`PageTitle`), `actions/` (`PageActions`),
`display/` (`KpiGrid`, `DataTableCard`), `feedback/` (`ErrorBanner`) and `forms/`
(`FilterBar`). Each imports the primitives from `design/components`, never a literal.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the layer holds when every UX component exports and uses tokens only
(`check-design-system`).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
