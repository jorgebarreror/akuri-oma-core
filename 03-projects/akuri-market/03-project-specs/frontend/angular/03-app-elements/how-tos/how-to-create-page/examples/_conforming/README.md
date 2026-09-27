---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: The page-architecture templates are DETERMINISTIC SOLUTIONS of this how-to. All templates
---

# Deterministic solutions — how-to-create-page

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: The page-architecture templates are DETERMINISTIC SOLUTIONS of this how-to. All templates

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

WRITE INFO: The page-architecture templates are DETERMINISTIC SOLUTIONS of this how-to. All templates
live here; `--template <page-type>.<device-suffix>` SELECTS a composite.

## Layout

```
primitives/
  <region>/
    <type>.<device-suffix>.snippet    # one primitive (header/aside/footer/body block)
<page-type>.<device-suffix>/          # a SELECTABLE composite (page architecture)
  README.md
  template.json                       # regions → primitive snippets (+ sections)
  integrator.scaffold.ts              # region placeholders {{region:<name>}}
```

## Naming

- `d` desktop (≥1024) · `t` tablet (768–1023) · `m` mobile (<768) · combos `dt`/`dm`/`dtm`.
- A composite name = `kebab-page-type` + `.` + non-empty suffix (subset of `d`/`t`/`m`).

## Composability

Primitives are building blocks for ONE region; composites are page architectures built FROM
primitives. To add a page architecture: add primitives if needed, create a composite folder
with its manifest + scaffold, register it in the how-to registry + checker.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
