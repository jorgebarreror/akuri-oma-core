---
file: build-on-demand.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: BUILD_ON_DEMAND
summary: Design-system elements are built ONLY when a real consumer exists; nothing is
category: build-on-demand
scope: the build-on-demand specification
---

# Rule — build-on-demand (no build "just in case")

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Design-system elements are built ONLY when a real consumer exists; nothing is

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/rules/build-on-demand/build-on-demand.md
> Level: L4 (per-technology) · Gate: connection-checker (usage audit) · Kind: rule (boundary)

Design-system elements are built ONLY when a real consumer exists; nothing is
built "just in case" ("por si acaso"). Anticipating an unneeded primitive is
speculative engineering and is rejected by this rule. The rule is instance-agnostic:
it describes the invariant, never a concrete instance; the deterministic check
resolves the target instance from the parameters it is given every time.

- A design-system component in `components/` MUST have at least one REAL consumer:
  a `<ds-<name>>` usage in the target instance's showcase pages and/or feature modules.
  A component exported in the components barrel without any usage of its selector is an
  error (build-on-demand). — MUST
- INFRASTRUCTURE components — the `components/layout/` primitives and the design-tools entry point
  (`ds-fab`) — are the founding layer, consumed by the layout itself, and are exempt from the
  usage audit. The audit applies to the UI/behavior primitives (button, badge, alert, field,
  empty-state, …). — MUST
- A component MUST NOT be built for a hypothetical future need (dashboard KPIs, generic tables,
  calendars, etc.) until a real page or module consumes it; the need is proven by the consumer,
  not predicted by the author. — MUST
- Undesirable-but-possible states (error / danger / warning / empty / loading) MUST be handled
  INSIDE the components that exist (e.g. a field's error state, an alert's danger tone), never
  as separate speculative components. — MUST
- Removing a consumer MUST remove the component too (no orphan primitives); a component whose
  last consumer disappears is a build-on-demand violation. — MUST
- New components follow the ds-component how-to; the how-to MUST NOT be invoked for a component
  that has no consumer yet. — MUST

Exceptions are a methodology decision, not a per-author freedom. — MUST

## Deterministic gate
- `deterministic/check-build-on-demand.py <rule.md> --root <repo> --instance <dir> --design-root <rel> --consumers <rel[,...]>`
  — exit 0 PASS / 1 FAIL. Proximity: the probabilistic/ and deterministic/ companions are co-located.
- The checker NEVER assumes an instance: it REQUIRES `--root` (monorepo root), `--instance`
  (instance directory under the root), `--design-root` (relative path from the instance to its
  design-system, e.g. where `components/index.ts` lives), and `--consumers` (relative paths to
  the showcase pages and feature modules). It resolves `<root>/<instance>` and audits only there.
WRITE INFO:   If any of these arguments is missing, the engineering audit does NOT run (format check only)
  and the absence is reported — the check never guesses where an instance lives.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
