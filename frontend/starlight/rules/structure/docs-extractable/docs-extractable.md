---
file: docs-extractable.md
doc-type: RULE
level: L3
area: A2
position: 3
title: DOCS_EXTRACTABLE
summary: Documentation under a `docs/` folder starts with a top-level heading, so the
  docs site can extract it.
category: structure
scope: Markdown under any `docs/` folder (module or page documentation source).
gate: deterministic/check-docs-extractable.py
actions: create, audit, fix
---

# RULE — docs-extractable (Starlight)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: documentation meant for the docs site MUST be extractable: it lives in a `docs/` folder and starts with a top-level `# ` heading. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=starlight. This rule applies ONLY to documentation sourced for the docs site.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DOCS_AS_SOURCE_OF_TRUTH (per module / per page).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXTRACTABLE_DOCUMENT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every markdown file under a `docs/` folder has a top-level `# ` heading
(after optional frontmatter). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-docs-extractable.py`; `--action=audit` fails
listing every `docs/` markdown without a top-level heading. It is inert when the target
has no `docs/` folder.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
