---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: METHODOLOGIES_POINTER
summary: A2 declares WHERE the general methodologies live; the content and its gates
  live in the methodologies pack (`akuri-packs/methodologies/`), discovered by the
  engine as a data plugin. A2 keeps only this pointer, like 02-technologies and
  03-projects.
---

# 01 Methodologies — Pointer

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this section is a POINTER. The general, technology-agnostic methodologies,
pattern catalogs (architecture, design, ux-ui), strategies and conventions live in the
methodologies pack: `path: /mnt/PROJECTS/00-AKURI-OMA/akuri-packs/methodologies`
(declared in `pack.yaml` here). The engine resolves them via `pack_dir("methodologies")`
and discovers their gates/rulesets local-first through `search_dirs()`.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: read in USE_MODE=INFORM to resolve where a methodology lives; the pack is
AUDIT/CONSTRUCT/FIX targets, not this pointer.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=POINTER (registry resolves the pack path).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=REGISTRY.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH.

## CHAPTER 3: STEPS

### SECTION 01-THE-POINTER

WRITE INFO: A2 declares, the pack holds:

| A2 `01-methodologies/` | Holds |
|---|---|
| `pack.yaml` | the declaration: pack, kind, path |
| `README.md` | this pointer |

WRITE INFO: the pack at `akuri-packs/methodologies/` holds the real content:
architecture-patterns, design-patterns, ux-ui-patterns, naming-conventions, risk,
construction-intake, cybersecurity (orchestrator + rules/rulesets).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: verify with: `python3 <specs>/tools/resolve-context.py --instance
invesnetwork/...` (composes the general rulesets from the pack) and
`oma_discover(root="methodologies")`.

### SECTION 02-CLOSING

WRITE INFO: A2 fragmentada by design: it declares WHERE things live; the packs are the
data plugins the engine composes.