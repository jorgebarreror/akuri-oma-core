---
file: doc-local-conformance.md
doc-type: RULE
level: L3
area: A2
position: 1
title: DOC_LOCAL_CONFORMANCE
summary: A transversal document MUST also pass the project's local rules (colocated
  `.akuri/rules/rules.yaml` + `check-*.py`), composed over the base norms. Local rules
  add requirements; they never remove base norms.
category: documentation
scope: any project corpus (colocated with the project, e.g. `.akuri/`).
gate: ../../tools/check-transversal.py
actions: create, audit, fix
---

# RULE — doc-local-conformance

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: the corpus and the local rules live colocated with each project (e.g.
`<repo>/.akuri/`). The gates discover them: `rules.yaml` may require extra sections
(`required-sections`), extra frontmatter fields (`required-frontmatter`) and local
`check-*.py` scripts that run against every transversal (norm N10). A local FAIL is a
real FAIL; local rules add, never remove, base norms. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - AUDIT: run `tools/check-transversal.py --path <doc>` (auto-discovers local rules).
  - FIX: remediate against the local requirements, then re-audit.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH=YAML (rules.yaml) · TECH=PYTHON (local check-*.py) · TECH=MARKDOWN
(doc bodies).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=LOCAL_RULES_DRIVE; ARCH_PATTERN=COLOCATED_CORPUS.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=STRATEGY (local checks run inside the base gates).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: THE RULE

### SECTION 01-ENFORCEMENT

WRITE INFO: the gate discovers `<corpus>/rules/rules.yaml` or `<corpus>/../rules/`,
loads `required-sections`, `required-frontmatter` and runs every `check-*.py` against
the document and the epic index.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a local FAIL is a real FAIL (norm N10). Local rules add requirements;
they never remove base norms.

### SECTION 02-CLOSING

WRITE INFO: a genuine divergence from a base norm is an OVERRIDE recorded in the
project manifest, never a silent relaxation in a document.