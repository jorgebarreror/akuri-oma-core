---
file: taxonomy.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: TAXONOMY
summary: >-
  The DS components live grouped by functional block (`components/<block>/<name>`):
  layout · actions · display · feedback · form · navigation.
category: components
scope: the design-system components specification
---

# Design System — Component taxonomy

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the DS components are grouped by functional block
(`components/<block>/<name>/`), classified by complexity and domain of use — not by disk
position. Every component is `Ds*`, token-driven and imported from the DS barrel.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next, React.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EMBEDDED_DS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=TOKEN_DRIVEN.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: the blocks are:
  - `layout/` — `DsContainer` (the structural spine primitive).
  - `actions/` — `DsButton`, `DsFab` (the floating design-tools button + inspector panel).
  - `display/` — `DsCard`, `DsBadge`, `DsIcon`, `DsSurface`, `DsEmptyState`, `DsKpiCard`, `DsTable`.
  - `feedback/` — `DsBanner`, `DsAlert`, `DsNotification`, `DsToast`, `DsModal`.
  - `form/` — `DsField`, `DsInput`, `DsTextarea`, `DsSelect`, `DsCheckbox`, `DsRadio`, `DsSwitch`, `DsHint`.
  - `navigation/` — `DsNav`, `DsBreadcrumb`, `DsPagination`, `DsTabs`, `DsMenu`.

WRITE RULE: a component carries NO literal color or measure; it reads tokens only. — MUST NOT

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the taxonomy holds when every component exports and uses tokens only
(`check-design-system`).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
