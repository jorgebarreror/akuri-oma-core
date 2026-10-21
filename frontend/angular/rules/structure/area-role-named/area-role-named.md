---
file: area-role-named.md
doc-type: RULE
level: L3
area: A2
position: 3
title: AREA_ROLE_NAMED
summary: An area container positions a complete region and is named by its shell role
  (header, aside, body or footer), optionally prefixed by its plane (shell- for the layout).
category: structure
scope: Angular page templates and integrators.
gate: deterministic/check-area-role-named.py
actions: create, audit, fix
---

# RULE — area-role-named (Angular / Akuri-OMA structural norm)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: an `area` MUST be named by its shell role (`header`|`aside`|`body`|`footer`). — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. The norm is OMA-wide.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=NESTED_CONTAINERS (areas position complete regions).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every `kind="area"` carries a `name` whose ROLE (the suffix) is
`header|aside|body|footer`; the LAYOUT plane prefixes it with `shell-` (e.g. `shell-body`) so it
is not confused with the PAGE area of the same role; `*-body` is the only area that scrolls. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-area-role-named.py`. `--action=audit` fails on
any `area` without a name or with a non-canonical role name.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
