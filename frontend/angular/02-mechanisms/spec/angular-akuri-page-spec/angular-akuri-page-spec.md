---
file: angular-akuri-page-spec.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_SPECIFY_PAGE
summary: >-
  en: Canonical method to write a COMPLETE PAGE SPECIFICATION (a page-spec) for
  an Angular page BEFORE it is built — the machine-checkable contract that the page
  constructor (angular-akuri-oma-page) consumes and the angular-page ruleset audits.
---

# How-to: specify a page (page-spec)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every Angular page MUST be specified BEFORE it is built, by a single
page-spec document that declares identity, classification (view level / function level),
structure (`ui`), logic (`business/`), lifecycle (M1–M4), requests/endpoints, models,
error scenarios, the `pageMetadata` descriptor and the `@akuri-page` block. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. A page-spec is technology-scoped; it is never mixed with another technology.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING; ARCH_PATTERN=SINGLE_PAGE_DESCRIPTOR.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: a page-spec is the SEAM between the product analysis and the page
constructor. It is the only artifact that declares what the page IS, so the build
(`build-page.ts`) and the audit (`angular-page` ruleset) never infer. The
machine-readable form is YAML (`<page>.spec.yaml`) validated by
`tools/check-page-spec.py`; the human form is the same content as Markdown.

WRITE RULE: a page-spec declares EXACTLY the fields the page descriptor needs:
identity (`page`, `route`, `layout`, `module`), `ui` (containers/rows/sections/fields),
`logic` (dataModels/services/components/formValidation), `seo`, `ai`, `lifecycle`
(load/snapshot/onExit) — plus the `@akuri-page` architecture block and the gate list. — MUST

WRITE INFO: the two axes VL/FL are DECLARED, never inferred: `viewLevel` decides the
file structure (VL1 single file, VL2 sections, VL3 per-size integrators, VL4
config-driven) and `functionLevel` decides the `business/` files (FL0 none … FL4
processes).

WRITE RULE: a page-spec is COMPLETE only when it declares, at minimum: identity,
classification (VL/FL), access (roles/guard/entitlement), structure (`ui`), logic
(`business/`), lifecycle M1–M4, requests and their endpoints, data models, error
scenarios, the descriptor and the `@akuri-page` block, and the acceptance criteria. — MUST

WRITE INFO: the method is project-independent: write the same page-spec for any
Angular project, then run the same tools — `tools/check-page-spec.py` (validate),
`rules/spec/page-spec-declared` (gate) and the pack's `page-spec` constructor
(`how-to-specify-page`).

## How

### SECTION 02-STEPS

WRITE INFO: STEP S1 — anchor the page: its `id`, `name`, `route`, `module`, `layout`
and source reference.

WRITE INFO: STEP S2 — classify: declare `viewLevel` and `functionLevel` (declare, don't infer).

WRITE INFO: STEP S3 — declare structure (`ui`): the spine `page → area → section*`, the
sections, the fields.

WRITE INFO: STEP S4 — declare logic (`business/`): the state contract, the data port
(api-sdk only; mock switch isolated), the models and the form validation.

WRITE INFO: STEP S5 — declare the lifecycle (M1 OPEN with the primary load, M2 INTERACT,
M3 CLOSE, M4 RESUME with the snapshot) and the behaviour timeline (on load, on
operation, on success, on cancel, on error).

WRITE INFO: STEP S6 — declare requests/endpoints, data models and the error scenarios
(enumerate unauthenticated, forbidden, not-found, validation, conflict, offline,
dependency failure, entitlement exceeded).

WRITE INFO: STEP S7 — write the descriptor (`pageMetadata.set`) and the `@akuri-page`
block with the exact values from the previous steps.

WRITE INFO: STEP S8 — validate: run `INVOKE --tool python3 tools/check-page-spec.py --path <page>.spec.yaml`;
the spec is valid only when the gate reports PASS.

## Definition of done

WRITE RULE: the page-spec passes `tools/check-page-spec.py` (0 FAIL) and the rule
`page-spec-declared` gate, and it feeds the constructor without a single inferred field. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
