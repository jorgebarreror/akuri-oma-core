---
file: 04-features.md
doc-type: FEATURES
level: L1
area: A1
position: 4
title: AKURI_OMA_FEATURES
summary: How to describe a feature and the functionalities that compose it — the
  two-document feature folder, the bidirectional vertical chain, refactoring a
  non-conforming artifact, and boundary discipline.
---

# Features — The Mechanism to Describe WHAT Is Built

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: This document states HOW to describe a feature and the functionalities
that compose it. It refines the methodology (`02-methodology.md`) and the rules
(`03-rules.md`).

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the shape of a feature; applied in
USE_MODE=CONSTRUCT to author one and in USE_MODE=AUDIT to check its vertical trace.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL at the conceptual level. The vertical.md trace names the
project's own layers (persistence → backend → frontend → back).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=FOLDER_WITH_TWO_DOCUMENTS (README.md = requirement,
vertical.md = trace); ARCH_PATTERN=VERTICAL_CHAIN (bidirectional).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=FEATURE_FUNCTIONALITY (one feature, many totally vertical
functionalities); DESIGN_PATTERN=BOUNDARY_FENCE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-FEATURE-VS-FUNCTIONALITY

WRITE INFO: Feature — the WHAT: a capability the system must do. Realized by
workflows, decomposed into functionalities. Not a page, service, table or workflow.

WRITE INFO: Functionality — a totally vertical unit of a feature: it traverses the
ENTIRE cycle `persistence → backend → frontend → back`, in both directions. Never a
single-layer piece; belongs to exactly one feature.

### SECTION 02-THE-FEATURE-FOLDER

WRITE INFO: a feature is a folder — not five prose documents. The folder captures the
ONE thing the construction machinery (how-tos + orchestrator) cannot derive: the
requirement and its vertical trace. It does NOT describe HOW to build — that is the
per-technology orchestrator's job (see `02-methodology.md` SECTION 04). It describes
WHAT and WHERE.

WRITE INFO: the folder holds two files:
  | Folder file | Domain | Content |
  |-------------|--------|---------|
  | `<feature>/README.md` | Conceptual (the WHAT, "we are at zero") | purpose, capabilities, boundaries, functionalities table. No technology. |
  | `<feature>/vertical.md` | Trace (the construction guide) | per functionality, the bidirectional vertical chain: top-down `table(s) → use-case(s) → endpoint(s) → api-sdk → page(s)` and bottom-up `element → functionality`; plus the completeness check. |

WRITE RULE: both files MUST use the SAME set of functionalities. A functionality
missing from either file is a model bug; one crossing into another feature's
placement is a boundary violation. — MUST

WRITE RULE: top-down — at least one element per layer: `table(s) → use-case(s) →
endpoint(s) → api-sdk contact(s) → page + section(s)`. — MUST

WRITE RULE: bottom-up — every placed element traces back to its owning functionality;
an element owned by no functionality is an orphan (model bug). — MUST

WRITE INFO: a cell still pending while declared in `vertical.md` is the documented
partial state (e.g. frontend not built yet); a cell missing WITHOUT declaration is a
vertical gap.

WRITE INFO: completeness of a feature = every non-pending cell has its real artifact
in A3 (the orchestrator's gates verify it). The build/audit ladders are NOT documents:
they are the per-technology orchestrator and its deterministic checkers.

### SECTION 03-REFACTORING-A-NON-CONFORMING-ARTIFACT

WRITE INFO: when an audited artifact does not comply (especially an externally-built
prototype): do NOT patch it piecemeal. Build a NEW version that takes the legacy as a
guide of intent, applies the correct build ladder and correct audit, and is inspired
by (but not bound to) the legacy structure. Preserve the legacy as reference.

### SECTION 04-BOUNDARIES

WRITE RULE: each feature MUST declare what it covers and what it does NOT cover,
citing the owning feature for each related-but-out-of-scope domain. If a feature does
not fence off related domains, multiple features would claim them → contradiction. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a feature is valid when both documents share the same functionalities,
the vertical chain is bidirectional and complete, and the boundaries fence off every
related-but-out-of-scope domain.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when the two documents agree and the chain is
complete; FAIL otherwise, naming the missing functionality or the orphan element.

### SECTION 03-REFERENCES

WRITE INFO: Methodology `02-methodology.md` SECTION 01 · Rules `03-rules.md` ·
Overrides `05-overrides.md` · Authoring — a feature enters as a folder under the
project's `05-features/`; the per-technology how-tos and orchestrators execute it
(there is no global feature how-to) · Glossary `../03-definitions/feature.md`,
`../03-definitions/functionality.md`.
