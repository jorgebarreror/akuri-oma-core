---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: ANGULAR_OMA
summary: >-
  The Akuri-OMA Angular variant — page anatomy, page descriptor, spec-first pages,
  design-system tokens and their mechanisms/patterns. Never mixed with
  angular-classic.
---

# Angular OMA

Neutral conventions come from [`angular-base`](../angular-base/README.md) by
`includes`; the variant rejects `classic` shapes (`drift`). A project declares
exactly one variant of the family `angular`.


## CHAPTER 1: PURPOSE & USE MODES


### SECTION 01-PURPOSE

WRITE INFO: how we use Angular: its specific lineamientos and rules. Technology-scoped;
never mixed with another technology.


### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.


## CHAPTER 2: CONTEXT — TECH & PATTERNS


### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular.


### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=MODULE_FOLDERS (one mechanism/pattern per folder).


### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=NEVER_MIX_TECHNOLOGIES.


### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.


## CHAPTER 3: STEPS


### SECTION 01-MODULES

WRITE INFO: the modules are:
  - `01-principles/` — the philosophy explained to a normal user (read first, general → specific)
  - `02-mechanisms/` — the mechanisms, organized BY DOMAIN:
    - `page/` — `angular-akuri-oma-page` (canonical page mechanism), `angular-akuri-endpoints-page`, `angular-akuri-ux-ui-page`, `angular-akuri-html-to-page`
    - `module/` — `angular-akuri-oma-module` (module mechanism)
    - `design/` — `design-system` (tokens, components, layout primitives, showcase)
  - `03-patterns/` — the implementation patterns catalog (`angular-implementation-patterns/`: design/ module/ page/)
  - `99-references/` — starting points for a new instance (`instance-boilerplate/` + `design-inputs.md`); referenced-vs-copied rule
  - `rules/` + `rulesets/` — the deterministic rules and their named selection
  - `mcp/` + `tools/` — the pack provider and the corpus gate


### SECTION 02-DESIGN-LANGUAGE

WRITE INFO: the page DESIGN — its structure (layout · page · area · section ·
content) — is described in ADL, the Akuri Design Language owned by
`akuri-adl`, and compiled to the renderer-agnostic Design Plan
(`schemaVersion: 1`).

WRITE RULE: this pack CONSUMES ADL and its Design Plan; it never restates the
grammar, keeps no vocabulary copy and ships no checker. The Angular realization
of a sketch is the technology-scoped page-spec (`<page>.spec.yaml`), which adds
logic, lifecycle and endpoints on top of the design.

WRITE INFO: `tools/adl-bridge.mjs` resolves the engine (`AKURI_ADL_ROOT`,
default sibling `$AKURI_ROOT/oma/languages/adl`) and exposes `check` and `plan`.
`tools/adl-to-structure.mjs` derives the page-spec design half (`structure`,
`descriptor.ui`) from a sketch via the Design Plan.


## CHAPTER 4: EVALUATION & CLOSING


### SECTION 01-EVALUATION

WRITE INFO: each module declares its deterministic gate; verification is never assumed.


### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.

