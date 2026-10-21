---
file: how-to-write-functional-documentation.md
doc-type: HOW_TO
level: L3
area: A2
position: 1
title: WRITE_FUNCTIONAL_DOCUMENTATION
summary: Specifies how to author a functional documentation as epics and transversal
  documents with integral layer coverage, driven by the project's local rules and
  validated by this pack's deterministic gates (discover, check, plan, build, audit).
---

# WRITE_FUNCTIONAL_DOCUMENTATION

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: purpose = "to specify how a functionality is documented integrally:
user story / use case / UX-UI experience, governing rules, persistence, backend,
frontend logic, frontend visual (ADL sketch) and visual experiences — organized in
epics with transversal documents that drive both construction and audit."

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX
  - INFORM: read the vocabulary, norms and an example transversal.
  - CONSTRUCT: follow the mechanism `mechanism.pseudo` step by step, invoking the
    tools (doc-build-epic, doc-build-transversal, doc-check-*) and waiting for RESULTS.
  - AUDIT: run `doc-check-epic` / `doc-check-transversal` / `doc-audit` against any corpus.
  - FIX: run the same tool with `--action=fix` to remediate a transversal that drifted,
    then re-run `--action=audit`.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: the technologies are:
  - TECH=YAML (frontmatter, pack.yaml, barrel.yaml, rules.yaml)
  - TECH=PYTHON (deterministic tools/gates)
  - TECH=MARKDOWN (document bodies)
  - TECH=ADL (visual layer sketches, via akuri-adl)
  - TECH=PSEUDO (rules/flow mechanisms, via akuri-pseudocode)

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EPIC_TRANSVERSAL (epics group transversal documents)
  - ARCH_PATTERN=INTEGRAL_DOCUMENT (one document per transversal covering every layer)
  - ARCH_PATTERN=LOCAL_RULES_DRIVE (the project's .akuri/rules compose over base norms)
  - ARCH_PATTERN=DOC_AS_CONTRACT (the same document heads construction and audit)

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (doc-types.json resolves doc-types and checkers)
  - DESIGN_PATTERN=COMMAND (each section is a command with a stable id)
  - DESIGN_PATTERN=STRATEGY (--action selects create | audit | fix)

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH (frontmatter is the only header)
  - VISUAL_PATTERN=NUMBERED_SECTIONS (two-digit, from 01 to 08)
  - VISUAL_PATTERN=ADL_SKETCH (the visual layer is a validated ADL sketch)

## CHAPTER 3: STEPS

### SECTION 01-SCOPE-THE-EPIC

WRITE INFO: decide the epic (e.g. `gestion-autenticacion`) and its transversals
  (e.g. `registro`, `login`, `recuperacion`, `validacion`). Ensure the corpus root
  exists and the project's local rules are discoverable. Invoke `doc-build-epic`
  to scaffold the epic folder and index; invoke `doc-build-transversal` per transversal.

### SECTION 02-FILL-THE-LAYERS

WRITE INFO: fill each transversal in section order:
  - 01-DESCRIPCION: `user-story`, `use-case`, `ux-ui`.
  - 02-REGLAS: stable rule-ids; optional `mechanism:` pseudo validated by the engine.
  - 03-PERSISTENCIA: entities/fields/constraints matching `models`.
  - 04-BACKEND: module/use-cases/endpoints matching `routes`.
  - 05-FRONTEND-LOGICA: state, guards, data flow.
  - 06-FRONTEND-VISUAL: `sketch:` ADL validated by `adl check`.
  - 07-EXPERIENCIAS-VISUALES: flows, states, responsive.
  - 08-TRAZABILIDAD: top-down + bottom-up.

### SECTION 03-GATE

WRITE INFO: run `doc-check-transversal` per transversal and `doc-check-epic` on the
  epic. Resolve every FAIL before delivering. Then emit the panorama with `doc-plan`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-NORMS

WRITE INFO: the hard norms N01…N10 in `01-language/norms.md` must hold. Local rules
  add requirements, never remove them.

### SECTION 02-ENGINE-GATES

WRITE INFO: the how-to's own gates are the A1 document gates (frontmatter, CHAPTER/
  SECTION structure, grammar) applied by `check-corpus.py` of this pack, plus the
  pseudocode syntax gate over `mechanism.pseudo`.