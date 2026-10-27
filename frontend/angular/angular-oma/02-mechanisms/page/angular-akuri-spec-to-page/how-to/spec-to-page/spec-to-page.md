---
file: spec-to-page.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: HOW_TO_SPEC_TO_PAGE
summary: >-
  en: Canonical recipe to build a COMPLETE, functional Angular page from the
  pages-plan artifacts (page-spec + ADL + data), pegged to the backend and gated.
---

# How-to: build a page from a spec

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: build a page from its specification (the pages-plan artifacts), not
from a name: `<page>.spec.md` gives identity, descriptor, endpoints and models;
`<page>.adl` gives the structure/design; `<page>.data.yaml` gives the data the binds
resolve into. The builder emits the canonical anatomy, wires routes and sets the
descriptor, so the page is complete and backend-connected.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOGIC_UI_DECOUPLING; ARCH_PATTERN=SINGLE_PAGE_DESCRIPTOR.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: en: the builder reads the ADL tree (PAGE → AREA → CONTAINER → SECTION →
CONTENT/COMPONENT), maps every `use=` to a real `ds-*` component (tools/use-map.json),
emits the orchestrator + business/{contracts,state,data,models} + sections + integrator +
i18n + docs/info, wires the module routes and sets `pageMetadata.set` + `@akuri-page`.

## How

### SECTION 02-STEPS

WRITE INFO: STEP S1 — provide the four artifacts and the app modules root.

WRITE INFO: STEP S2 — build:
`INVOKE --tool=build-page-from-spec --spec <page>.spec.md --adl <page>.adl --layout-adl <layout>.adl --data <page>.data.yaml --modules-root <app>/src/app/modules`.

WRITE INFO: STEP S3 — gate: `run-page-gate --modules-root <app>/src/app/modules --page <page> --domain=both`.

WRITE INFO: STEP S4 — build the app: `ng build` of the module.

## Definition of done

WRITE RULE: the page is complete when the builder emits the anatomy, the routes are
wired, and the gate reports 0 FAIL / 0 WARN in both areas (structure + design). — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
