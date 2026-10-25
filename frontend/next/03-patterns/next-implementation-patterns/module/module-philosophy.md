---
file: module-philosophy.md
doc-type: PATTERN
level: L3
area: A2
position: 4
title: PATTERN_MODULE_PHILOSOPHY
summary: >-
  The module philosophy — a segment is a bounded feature: everything it needs
  colocated, nothing imported across modules, shared code behind a alias.
category: architecture
---

# PATTERN — module-philosophy (Next.js)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: a module is a bounded feature with a clear edge; the edge is the module root.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=BOUNDED_FEATURE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COLLOCATION.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-THE-SHAPE

WRITE INFO: colocate what the feature needs (pages, sections, data, types); reach shared
code through the alias, never through a relative climb; no type folders.

```ts
import { Button } from "@/shared/ui";   // shared via alias
// NOT: import { Button } from "../../../other-module/button"
```

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the pattern holds when `check-no-escape-imports` and `folder-feature-not-type`
pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
