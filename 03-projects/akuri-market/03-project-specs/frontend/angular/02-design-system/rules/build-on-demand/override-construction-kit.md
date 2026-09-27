---
file: override-construction-kit.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: OVERRIDE_CONSTRUCTION_KIT
summary: `rules/build-on-demand/build-on-demand.md` — the MUST lines: (1) "A design-system component in
category: build-on-demand
scope: the build-on-demand specification
---

# Override — construction-kit build-on-demand exemption

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: `rules/build-on-demand/build-on-demand.md` — the MUST lines: (1) "A design-system component in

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

WRITE INFO: > Level: L4 (per-technology) · Status: ACTIVE · Author: Akuri-OMA audit 2026-09-05 · Date: 2026-09-05 · Review: 2026-12-05

## Base rule
`rules/build-on-demand/build-on-demand.md` — the MUST lines: (1) "A design-system component in
`components/` MUST have at least one REAL consumer … A component exported in the components
barrel without any usage of its selector is an error (build-on-demand)."; (2) "A component MUST
NOT be built for a hypothetical future need … until a real page or module consumes it; the need
is proven by the consumer, not predicted by the author."

## Scope
Covers two justifications, both declared in the co-located `construction-kit.inventory.md`
(one row per component, with §13 family, justification, planned consumer and review date):

- **(A) client-commit** — elements the CLIENT has decided WILL be used (approved roadmap /
  frontend-u-ui.md §4-5, §13): they are built on a committed decision even before a first
  UI consumer exists.
- **(B) standard-set** — sets the standard obliges to exist COMPLETE (e.g. heading levels
  H1–H6 must all exist even when only H1–H3 are initially used); the whole set is built.

Does NOT cover: components absent from the inventory; layout primitives and `ds-fab` (already
exempt by the base rule); undesired-state components (error/danger/warning/loading/empty) as
speculative units — those MUST be handled inside existing components; or re-creating shared
engines (Task Engine, calendar, documents) separately per product.

## Reason
The base rule exists to prevent speculative, unreferenced UI. Two legitimate exceptions remove
that concern without weakening it:

- **(A)** A predicted need is speculative; a DECIDED need is a commitment. When the client has
  already decided an element WILL be used, building it now is executing an approved requirement,
  not guessing. Blocking it until an arbitrary first page consumes it forces rework for no
  governance gain — every component is already committed on paper.
- **(B)** Some standard-driven sets are all-or-nothing: the heading scale H1–H6 is one component
  whose variants the standard requires complete, even though pages surface only the levels they
  need. A partial set violates the standard and creates follow-up churn; the set is the correct
  unit of build.

In both cases each kit row still commits to a planned consumer and a review date, so the
anti-speculation intent of the base rule is preserved: nothing builds for free, nothing stays
exempt forever, and every exemption traces to a client decision or a standard obligation.

## Directed rule
- A design-system component listed in `construction-kit.inventory.md` MAY exist without a real
  page/module consumer while its row is present and its review date has not passed. — MUST
- A `client-commit` component MUST trace to a client decision recorded in frontend-u-ui.md or an
  approved amendment; a row without such trace is not exempt and the base rule stands. — MUST
- A `standard-set` component MUST be built complete as a set — all members the standard requires
  (e.g. `ds-heading` supports levels 1–6 even when only 1–3 are initially used); a partial set is
  rejected. — MUST
- A kit component MUST be built with the same discipline as a consumed one: standalone + OnPush,
  `ds-` selector, tokens only, exported in the barrel (how-to-ds-component). — MUST
- Outside this inventory, the base rule stands in full, including its gates. — MUST

## References
- Base rule: `rules/build-on-demand/build-on-demand.md` (same folder).
- Inventory: `rules/build-on-demand/construction-kit.inventory.md` (co-located, authoritative).
- Methodology: `01-principles/05-overrides.md` (granted at the level that owns the base rule, L4).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
