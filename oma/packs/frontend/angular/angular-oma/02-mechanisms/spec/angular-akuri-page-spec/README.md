---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: >-
  en: Deterministic mechanism to SPECIFY a page BEFORE building it — the
  page-spec contract consumed by the page constructor and audited by the ruleset.
---

# angular-akuri-page-spec

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: en: Deterministic mechanism to SPECIFY an Angular page BEFORE it is built. A
page-spec is the machine-checkable contract that the page constructor
(`angular-akuri-oma-page`) consumes and the `angular-page` ruleset audits, so nothing
is inferred.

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

WRITE INFO: en: the page-spec is the artifact a project writes once per page and reuses
across tools. It carries every field the OMA page needs: identity, classification
(VL/FL), structure (`ui`), logic (`business/`), lifecycle (M1–M4),
requests/endpoints, models, error scenarios, the `pageMetadata` descriptor and the
`@akuri-page` architecture block.

| es: la page-spec es el artefacto que se escribe una vez por página y se reutiliza
entre herramientas: identidad, clasificación (VL/FL), estructura (`ui`), lógica
(`business/`), ciclo M1–M4, requests/endpoints, modelos, errores, descriptor y bloque
`@akuri-page`.

## Pieces

| Piece | Path | Role |
|---|---|---|
| Method (how-to) | `angular-akuri-page-spec.md` | the recipe (S1–S8) |
| Template | `templates/page-spec.template.yaml` | the full-spec skeleton |
| Checker | `tools/check-page-spec.py` | deterministic gate over a page-spec |
| Builder | `how-to/how-to-specify-page/tools/build-page-spec.py` | scaffold a page-spec |
| ADL converter | `../../../tools/adl-to-structure.mjs` | derive the design half (`structure`/`descriptor.ui`) from an ADL sketch via the Design Plan |
| Rule | `rules/spec/page-spec-declared` | the invariant + gate |
| Ruleset | `rulesets/angular-page-spec.ruleset.md` | selects the gate for kind `page-spec` |

## How to apply it to any project

WRITE RULE: the DESIGN half of a spec (`structure` and `descriptor.ui`) is derived from
an ADL sketch owned by `akuri-adl`: `node ../../../tools/adl-to-structure.mjs <page.adl>`
asks the engine for the Design Plan and maps it. Never hand-invent the structure; the
sketch is the source of design.

WRITE INFO: 1. copy the template; 2. fill it; 3. run `check-page-spec.py`; 4. run the rule
`page-spec-declared`; 5. hand the validated spec to the page constructor. The same tools
apply to every Angular project, because the spec only names ports (api-sdk, kernels) and
never a project-internal path.

## Verified by

WRITE INFO: `python3 tools/check-page-spec.py` PASS on the template and on a real
page-spec; the rule gate `page-spec-declared` PASS on the same fixture.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
