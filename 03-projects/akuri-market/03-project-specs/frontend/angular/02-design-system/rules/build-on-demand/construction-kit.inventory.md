---
file: construction-kit.inventory.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CONSTRUCTION_KIT.INVENTORY
summary: Scope note: the layout primitives (`ds-layout`, `ds-container`, `ds-row`, `ds-section`,
category: build-on-demand
scope: the build-on-demand specification
---

# Construction Kit Inventory — build-on-demand exemption (directed)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Scope note: the layout primitives (`ds-layout`, `ds-container`, `ds-row`, `ds-section`,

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

WRITE INFO: > File: 03-project-specs/frontend/angular/02-design-system/rules/build-on-demand/construction-kit.inventory.md
> Level: L4 (per-technology) · Kind: planning record · Governed by: `override-construction-kit.md`
> Status: ACTIVE · Author: Akuri-OMA audit 2026-09-05 · Review: 2026-12-05
>
> PURPOSE: this inventory is the DECLARED build list of the design-system construction kit. A
> component listed here may be built WITHOUT a real consumer: it is a construction/planning tool —
> the foundation required to architect and plan the 324+ screens of frontend-u-ui.md §4-5 and the
> component families of §13. The exemption is valid ONLY while the row is present AND its review
> date has not passed. A row reaching its review date without a real consumer is re-audited by the
> build-on-demand gate (base rule resumes).

Scope note: the layout primitives (`ds-layout`, `ds-container`, `ds-row`, `ds-section`,
`ds-subsection`) and `ds-fab` are the founding layer, already exempt by the base rule
(build-on-demand.md §infra); they are NOT listed here. This inventory covers UI/behavior
primitives only.

Justification types (the two cases this exemption exists for):

- **client-commit** — the CLIENT has decided the element WILL be used (approved roadmap, selected
  variant, frozen requirement): building it now is honoring a committed decision, NOT an author's
  speculative guess. The planned consumer names the committed future use.
- **standard-set** — a set that the standard (frontend-u-ui.md §12-13 / §13 component families)
  obliges to exist COMPLETE, even if only some members are initially used (e.g. heading levels
  H1–H6 must all exist even when only H1–H3 are used). The set is the unit of build: all members
  or none.

## Inventory

| Selector | Family (frontend-u-ui §13) | Justification | Planned consumer (block / feature) | Review | Status |
|---|---|---|---|---|---|
| `ds-table` | tables | client-commit | AkuriMarket master-list & shopping lists — Block 06/08 | 2026-12-05 | kit |
| `ds-modal` | modals | client-commit | all AkuriMarket surfaces — drawers/modals for confirmations — Block 01/02 shared | 2026-12-05 | kit |
| `ds-toast` | notifications | client-commit | global feedback surface (toast, shell) — Block 04 shared | 2026-12-05 | kit |
| `ds-kpi-card` | cards | client-commit | AkuriMarket dashboard KPI row — Block 03 | 2026-12-05 | kit |
| `ds-chart` | charts | client-commit | AkuriMarket analytics / dashboards — Block 10/11/03 | 2026-12-05 | kit |
| `ds-dropdown` | inputs / dropdowns | client-commit | forms across AkuriMarket surfaces — Block 02/06 | 2026-12-05 | kit |
| `ds-search` | search | client-commit | AkuriMarket master-list discovery + search — Block 08/01 | 2026-12-05 | kit |
| `ds-filter` | filters | client-commit | list views (listings, loans, tenants) — Block 08/12/19 | 2026-12-05 | kit |
| `ds-card` | cards | client-commit | AkuriMarket product/session cards — Block 01/08/09 | 2026-12-05 | kit |
| `ds-stepper` | steppers | client-commit | AkuriMarket inspection/shopping wizard steps — Block 06 | 2026-12-05 | kit |
| `ds-timeline` | timelines | client-commit | AkuriMarket activity & purchase audit — Block 06/07 | 2026-12-05 | kit |
| `ds-calendar` | calendars | client-commit | AkuriMarket habit/schedule calendar — Block 03 | 2026-12-05 | kit |
| `ds-uploader` | uploaders | client-commit | receipt images + inspection evidence — Block 04/17 | 2026-12-05 | kit |
| `ds-property-profile` | property profiles | client-commit | Product / MasterList record — Block 01/08 | 2026-12-05 | kit |
| `ds-drawer` | drawers | client-commit | contextual right panel / mobile drawers — Block 01 | 2026-12-05 | kit |
| `ds-heading` | typography headings | standard-set | page/section titles across every product — Block 01+ (levels 1–6 all built) | 2026-12-05 | kit / set |

## Rules of the inventory (— MUST)

- A row MUST name the exact `ds-` selector, its §13 family, its justification
  (`client-commit` or `standard-set`), its planned consumer, and a review date. — MUST
- A row MUST NOT exceed its review date without a re-audit: at review time the component either
  gains a REAL consumer (base rule satisfied) or is removed with its bundle. — MUST
- A `client-commit` row MUST trace back to a client decision (frontend-u-ui.md or an approved
  amendment); building it is executing that commitment, not predicting a need. — MUST
- A `standard-set` row MUST be built COMPLETE as a set — all members the standard requires
  (e.g. `ds-heading` supports levels 1–6 even if only 1–3 are initially used). Partial sets are
  REJECTED. — MUST
- Adding a row is a methodology decision (override scope), NOT a per-author freedom: it MUST be
  approved and dated by the level that owns the base rule (L4). — MUST
- The inventory MUST NOT be used to build WHOLESALE families — each row is a single deliberate
  component (a standard-set row is one component whose set of variants is complete, not a pile of
  speculative components). — MUST
- The inventory MUST NOT be used to build undesired states (error/danger/warning/loading/empty)
  as separate speculative components: those MUST be handled inside existing components
  (base rule) — inventory rows are surfaces, not state components. — MUST
- The inventory MUST NOT be used to build duplicate/shared-platform logic per product (Task
  Engine, calendar, documents) — the exemption is for the DS kit only, never for re-creating
  shared engines per product. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
