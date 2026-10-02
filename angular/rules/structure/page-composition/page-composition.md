---
file: page-composition.md
doc-type: RULE
level: L3
area: A2
position: 6
title: PAGE_COMPOSITION
summary: A page composes as page → area(header|body) → row|section, its root the
  single kind=page container, never a nested page, with the section title a direct
  heading child.
category: structure
scope: Angular page templates and integrators.
gate: deterministic/check-page-composition.py
actions: create, audit, fix
---

# RULE — page-composition (Angular / Akuri-OMA page composition norm)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the descriptive norm lives in
`03-patterns/angular-implementation-patterns/page/page-composition.md`; THIS rule is
its ENFORCEABLE gate (root, nesting, role areas).

WRITE RULE: a page composes as `page → area(header|body) → row|section`; the page
root is the single `kind="page"` container and its direct children are ROLE areas. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. The norm is OMA-wide; this states its Angular implementation.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS (page = outer matryoshka).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the page root is `kind="page"`; a `kind="page"` is NEVER nested inside
another `kind="page"` (one page canvas per page). — MUST
WRITE RULE: the page carries its chrome as ROLE `area` containers: `header`
(optional) and/or `body`; the header holds a `row` of sections (title · action); the
body holds `section`s, optionally grouped in `row`s. — MUST
WRITE RULE: a section's TITLE is a direct `heading` child of the section (its label),
never part of the section's "content" (so `content` can be hidden without losing it). — SHOULD
WRITE RULE: the layout plane and the page plane are distinct — the layout uses
`shell-*` areas and the page uses the page areas; the two never share a container. — MUST
WRITE RULE: a page region that SHARES the page surface MUST NOT paint its own opaque
background — it stays transparent, so the page container's surface (and the design-mode
`page` preview) is not covered; a region that needs its own color declares its own
container/level instead of an opaque override. — MUST
WRITE RULE: the page HEADER and BODY handle HORIZONTAL space INDEPENDENTLY: the header
spans the full available width, limited only by its LATERAL padding (which aligns its
content); the body carries the max-width when needed. — MUST
WRITE RULE: a `row` NEVER carries horizontal padding — only a small VERTICAL padding to
separate one row from the next; the lateral padding belongs to the region (header/body
container). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-composition.py`. `--action=audit`
fails when the page root is not `kind="page"`, when a `page` is nested, or when no role
`area` (header|body) is present.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
