---
file: page-operations.md
doc-type: PATTERN
level: L3
area: A2
position: 10
title: PAGE_OPERATIONS
summary: The three operations over a page — CREATE, AUDIT, FIX — all driven by the page's
  own declaration; the declared levels decide which artifacts are required, and the audit
  checks the built page against the declaration.
category: page
---

# PAGE_OPERATIONS — create, audit, fix (by level)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: how create, audit and fix operate on a page, always driven by its declaration.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular (the norm is OMA-wide).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DECLARATION_DRIVEN_OPERATIONS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > One declaration, three operations

Every Akuri-OMA rule is a single rule with **three flavors** (`--action=create|audit|fix`).
A page is handled the same way: the three operations read the **same declaration**
(`@akuri-page` + descriptor) and never infer.

## CREATE

```
ORIGIN (O1..O4) → CONVERT (faithful baseline) → DECLARE (VL/FL, spine, sections) → BUILD
```

- The declared `viewLevel` decides the **structure**: `VL1` = one file (no sections/integrators);
  `VL2` = `sections/`; `VL3` = `integrators/`; `VL4` = config-driven.
- The declared `functionLevel` decides the **logic**: `FL0` = no `business/`; `FL1..FL4` =
  `business/{contracts,state,data,models}`.
- **Convert first, modify after**; the design system enters after the structure exists.

## AUDIT

```
READ declaration → run the level-appropriate rules → CONFORMANCE (built = declared)
```

- The selected rules are the ruleset `angular-page` (structure + logic + design + conformance).
- `page-conformance-declared` reads the declaration and checks the built page **against it**:
  a `VL1` page must NOT have `sections/`; a `VL2` page MUST; a `VL3` page MUST have
  `integrators/`; `FL0` has no state service; `FL1..FL4` have one; declared sections resolve.
- Because the audit is declaration-driven, a simple page (`VL1/FL0`) is audited simply —
  **no requirement is imposed that the page did not declare**.

## FIX

```
AUDIT → for each failing rule, restore the declared shape → RE-AUDIT
```

- Each rule's `--action=fix` reports/repairs; fixes restore **declared = built** (add the
  missing `sections/`, add the `page` container, replace a literal with a token, remove a
  listener leak, etc.).
- A fix never changes the declaration unless the *intent* changed: changing the level is a
  **new declaration**, not a fix.

## The declaration is the contract

```
declared (VL/FL, spine, sections, origin)  ==  built (files)  →  PASS
```

If they differ, it is a **finding**: either the build is wrong (fix) or the declaration was
wrong (re-declare). Either way, **nothing is inferred**.

## Enforced by

Ruleset `angular-page` (14 rules) · `page-conformance-declared` · `page-architecture-declared`.

## Out of scope / limits

- The construction cycle (origins, convert-first) is `page-construction-cycle.md`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the operations hold when create declares before building, audit checks
declared = built, and fix restores it without changing the declaration.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
