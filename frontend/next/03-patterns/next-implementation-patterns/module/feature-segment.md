---
file: feature-segment.md
doc-type: PATTERN
level: L3
area: A2
position: 1
title: PATTERN_FEATURE_SEGMENT
summary: The Next.js feature segment — a route segment folder that groups a feature's
  pages, its reserved App Router files and its shared exports.
category: architecture
---

# PATTERN — feature-segment (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the reusable shape of a feature: one segment under `app/`, its reserved
files, its pages and its shared exports.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FEATURE_FOLDERS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVENTIONS_OVER_CONFIG.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: the segment holds `layout.tsx` (optional shell), `page.tsx` per route,
`route.ts` for handlers, and the colocated per-page folders. Guaranteed by
`next-akuri-oma-module` (reserved names) and the naming rules.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `check-reserved-names` and the naming rules pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
