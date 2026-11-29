---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: INSTANCE_BOILERPLATE
summary: The starting point for a new Next.js instance in Akuri-OMA — the App Router
  tree, the design system and the colocated page shape. Referenced, never copied blindly.
---

# instance-boilerplate

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the reference skeleton for a new Next.js instance: the App Router tree, the
design-system container and the colocated per-page shape (contract · data · sections).

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=next.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=APP_ROUTER_SEGMENTS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REFERENCED_NOT_COPIED.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: a new instance starts from this skeleton: `app/layout.tsx` (the shell), a
design-system container library, and one colocated page per route segment. The instance
is valid when `next-instance` and `next-page` pass.

WRITE RULE: reference the skeleton; do not copy it blindly — a new instance adapts the
shape to its product, it does not fork it. — MUST

## Pieces

| Piece | Path | Role |
|---|---|---|
| Skeleton | `files/` | `src/app/{layout.tsx, globals.css, core/, modules/, shared/}`, `tsconfig.json` |
| Builder | `build-instance.py` | copy the skeleton into a new project (non-destructive) |

WRITE INFO: scaffold with `python3 build-instance.py --out <dir>`; audit with
`--action=audit`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the instance is conformant when `tools/check-corpus.py` and the rulesets pass.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
