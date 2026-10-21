---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: NAMING_CONVENTIONS
summary: General, technology-agnostic naming specifications. The principle is
  technology-neutral; the concrete value per technology lives in that technology's pack
  and is enforced by its rule's deterministic gate. Closed decisions are logged in
  `file-naming-agreements.md`.
---

# Naming Conventions

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: general naming specifications that hold for ANY system. The PRINCIPLE is
technology-agnostic; the concrete VALUE per technology lives in that technology's pack and
is enforced by that rule's deterministic gate. Here the technology-agnostic principle and
the closed decisions are registered.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY-AGNOSTIC at this level. Each technology owns its value in its own
pack (e.g. `akuri-oma-angular`, `akuri-oma-next`, `akuri-oma-flutter`).

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PER_TECHNOLOGY_CONVENTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_CONCERN_ONE_RULE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-DOCUMENTS

WRITE INFO: this domain holds:
  - `file-naming-agreements.md` — the closed decisions on file naming (one TOPIC
    at a time), with the PRINCIPLE and the per-technology VALUE by reference to the
    enforcing rule.

### SECTION 02-HOW-A-CONVENTION-IS-VALIDATED

WRITE INFO: each per-technology VALUE is stated as a RULE in that technology's pack,
with a deterministic gate; the principle here names the rule by id. A convention is
therefore validatable, never bare prose.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the domain is conformant when `tools/check-corpus.py` returns exit 0 over A2
and every referenced rule resolves in its pack's barrel.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
