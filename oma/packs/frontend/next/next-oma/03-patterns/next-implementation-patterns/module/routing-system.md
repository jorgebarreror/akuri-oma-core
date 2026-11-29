---
file: routing-system.md
doc-type: PATTERN
level: L3
area: A2
position: 3
title: PATTERN_ROUTING_SYSTEM
summary: The Next.js routing system — the file-system segment tree, route groups,
  dynamic segments and the reserved files, declared by convention.
category: architecture
---

# PATTERN — routing-system (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: routes are declared by files, not by a config table.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FILE_SYSTEM_ROUTING.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=CONVENTIONS_OVER_CONFIG.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: `app/<segment>/page.tsx` is a route; `(group)` organizes without a segment;
`[id]` captures a param; `_folder` opts out of routing.

```text
app/
  (app)/                 # group: no URL segment
    orders/
      page.tsx           # GET /orders
      [id]/page.tsx      # GET /orders/:id
      route.ts           # /orders (handlers)
      _components/       # private, not routed
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `check-reserved-names` and `route-file-suffix` pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
