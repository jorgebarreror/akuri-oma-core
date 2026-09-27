---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: METHODOLOGIES
summary: General, technology-agnostic specifications — best practices divided by
  domain (cybersecurity, risk, architecture-patterns, design-patterns, ...), each
  conformed as a validatable RULESET/RULE, never bare prose.
---

# 01 Methodologies

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: general best-practice specifications that hold for ANY system and ANY
technology. They are not mentioned prose: each is conformed as a validatable
RULESET/RULE with its deterministic gate.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY-AGNOSTIC. No technology is owned here.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=DOMAIN_FOLDERS (one domain per folder).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_SPEC_ONE_RULESET_OR_RULE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-DOMAINS

WRITE INFO: domains live as folders by domain:
  - `cybersecurity/` — e.g. no API key, code or information that compromises security is exposed publicly
  - `risk/` — risk-management specifications
  - `architecture-patterns/` — e.g. master-detail, hexagonal, api-sdk as sole egress
  - `design-patterns/` — general design specifications
  - `ux-ui-patterns/` — recurring UX/UI solutions (ui-patterns) and behavior patterns (ux-patterns)
  - `naming-conventions/` — the technology-agnostic naming principle; the per-technology value is owned by that technology's pack (see `file-naming-agreements.md`)

### SECTION 02-WHAT-A-SPEC-IS

WRITE INFO: a domain holds specs; a spec is a RULESET naming the RULEs that apply, or
a single RULE. Example: `cybersecurity/no-secrets-exposed` is a RULE valid for any
technology, with its own gate.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: a methodology spec is valid when it is a RULE/RULESET with a gate.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every spec is validatable; FAIL otherwise.
