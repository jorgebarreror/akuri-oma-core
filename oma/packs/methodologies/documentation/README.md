---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: AKURI_OMA_DOCUMENTATION
summary: >-
  Documentation pack that OWNS the functional-documentation language (epics and
  transversal docs with integral coverage of description, rules, persistence, backend,
  frontend logic/visual and visual experiences), its hard norms, deterministic gates and
  MCP. Corpus-agnostic and local-rules-driven: the epic corpus and each project's local
  rules/guides/patterns live colocated in the project; the gates discover and compose them.
---

# AKURI OMA DOCUMENTATION

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: `akuri-oma-documentation` is the pack that OWNS how a functionality is
documented across its whole transversal: what the user can do (user story / use case /
UX-UI experience), the rules that govern it, the persistence layer, the backend
management, the frontend logic layer, the frontend visual layer and the visual
experiences. It does three things: OWNS the language (doc-types, vocabulary, hard
norms), GUARANTEES with deterministic gates, and EXPOSES an MCP server.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: the technologies are: TECH=YAML (frontmatter, pack.yaml, barrel.yaml,
rules.yaml) · TECH=PYTHON (deterministic gates) · TECH=MARKDOWN (document bodies) ·
TECH=ADL (visual layer, via akuri-adl) · TECH=PSEUDO (rules/flow, via akuri-pseudocode).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=EPIC_TRANSVERSAL; ARCH_PATTERN=INTEGRAL_DOCUMENT;
  ARCH_PATTERN=LOCAL_RULES_DRIVE; ARCH_PATTERN=DOC_AS_CONTRACT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY (doc-types.json); DESIGN_PATTERN=COMMAND;
  DESIGN_PATTERN=STRATEGY (--action create|audit|fix).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=NUMBERED_SECTIONS;
  VISUAL_PATTERN=ADL_SKETCH.

## CHAPTER 3: THE PACK

### SECTION 01-OWN-THE-LANGUAGE

WRITE INFO: the language lives in `01-language/`: doc-types.json (EPIC, TRANSVERSAL,
LOCAL_RULES), vocabulary.md and norms.md (N01…N10). A project may extend the language
locally via its `.akuri/rules/rules.yaml`; the base is never redefined.

### SECTION 02-GUARANTEE

WRITE INFO: the deterministic gates in `tools/` validate (check-epic,
check-transversal), discover (discover-corpus), plan (plan-transversal), scaffold
(build-epic, build-transversal) and audit (audit-doc) the corpus. Local rules compose
over the base norms inside the gates.

### SECTION 03-EXPOSE

WRITE INFO: `mcp/server.py` exposes doc_version, doc_roots, doc_discover, doc_check,
doc_plan, doc_build, doc_audit over stdio to any harness.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-NORMS

WRITE INFO: the pack's own documents conform to the A1 document gates (frontmatter,
CHAPTER/SECTION structure, grammar). Its corpus documents conform to N01…N10.

### SECTION 02-CLOSING

WRITE INFO: the seed epic `gestion-autenticacion` (examples/example-app/.akuri/) is the
reference: 4 transversals (registro, login, recuperacion, validacion) with integral
coverage, ADL sketches and local rules.

## Quick start

```bash
# Discover epics and local rules under a corpus root
python3 tools/discover-corpus.py --root examples/example-app/.akuri/docs

# Gate an epic (index + all transversals + local rules)
python3 tools/check-epic.py --root examples/example-app/.akuri/docs --epic gestion-autenticacion

# Gate a single transversal
python3 tools/check-transversal.py --path examples/example-app/.akuri/docs/epics/gestion-autenticacion/transversal-login.md

# Build the construction panorama from a transversal
python3 tools/plan-transversal.py --path examples/example-app/.akuri/docs/epics/gestion-autenticacion/transversal-login.md

# Audit doc<->code against the A3 repo
python3 tools/audit-doc.py --path examples/example-app/.akuri/docs/epics/gestion-autenticacion/transversal-login.md \
  --repo /path/to/example-app --src apps/api/src

# MCP (stdio) — mount in any harness
python3 mcp/server.py
```

## Map

| Path | What it holds |
|---|---|
| `01-language/` | doc-types registry, vocabulary, hard norms |
| `02-how-to/` | the mechanism that writes a functional documentation |
| `02-mechanisms/` | constructors (epic, transversal) with templates + tools |
| `03-patterns/` | transversal layer templates and reference patterns |
| `rules/` `rulesets/` | the pack's own RULES + RULESETs (conformed as A2) |
| `tools/` | deterministic gates and builders |
| `mcp/` | stdio MCP server |
| `examples/` | the seed epic `gestion-autenticacion` with local rules (example-app-style) |

## Core principle

Each project is unique: its own stack, organization, coding style, design patterns and
local decisions. **Nothing here is imposed on a project.** The corpus and the local
rules live **colocated with each project** (typically `.akuri/` inside its repo), and the
pack's gates **discover** them at check time and **compose** them over the base norms.
A2 `03-projects` keeps declaring each repo and its corpus location (instance pool);
it does not duplicate the documentation. The `OVERRIDES` seam is honored: a project may
refine a norm locally without touching this pack.