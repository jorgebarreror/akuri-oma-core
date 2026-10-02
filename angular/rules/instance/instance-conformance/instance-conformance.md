---
file: instance-conformance.md
doc-type: RULE
level: L3
area: A2
position: 1
title: INSTANCE_CONFORMANCE
summary: An Angular instance MUST carry every mechanism Akuri-OMA requires — the same set the
  boilerplate contemplates (interceptors, guards, error handling, notifications, auth token
  cycle, api-sdk, themes, design system, layouts, modules/pages, i18n). The required layout is
  declared in `instance-manifest.json` and verified by a deterministic gate.
category: instance
scope: A whole Angular instance (the workspace root).
gate: deterministic/check-instance-conformance.py
actions: create, audit, fix
---

# RULE — instance-conformance (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: an Angular instance MUST carry EVERY mechanism Akuri-OMA requires, i.e. the same set
the boilerplate contemplates: the core (guards · interceptors base-url/language/auth/network/error ·
i18n · error · notification · observability · auth · data), the design system (tokens + `ds-*`
components + UX layer), the api-sdk (the only backend contact), the themes mechanism, the shell
layout with the page `<router-outlet/>`, at least one module with a canonical page, the shared
pages and the i18n assets. The required set is DECLARED in `instance-manifest.json`; the gate
reads it (extend the manifest, never the code). — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CANONICAL_LAYOUT; ARCH_PATTERN=CLI_FIRST_THEN_COMPLETE.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DECLARED_EQUALS_BUILT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the instance root satisfies `instance-manifest.json` — every required file/dir/pattern
exists, every content check holds, no forbidden path exists (`app.html`, `*.module.ts`, …) and the
declared package dependencies are present. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-instance-conformance.py`; `--action=audit
--path <instance>` FAILs on the first (well, on every) missing/forbidden/dependency item and
prints the list. The counterpart builder `build-instance.py` (in
`99-references/instance-boilerplate/`) scaffolds an instance that passes it.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the instance root.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
