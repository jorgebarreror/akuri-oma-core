---
file: state-contract-required.md
doc-type: RULE
level: L3
area: A2
position: 4
title: STATE_CONTRACT_REQUIRED
summary: In Angular, a page with a state service must expose it through a typed state
  contract (the seam between logic and the visual layer).
category: architecture
scope: Angular page logic layer (`business/state`, `business/contracts`).
gate: deterministic/check-state-contract-required.py
actions: create, audit, fix
---

# RULE — state-contract-required (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: a page that has a state service MUST expose it through a typed state contract. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=PORTS_AND_ADAPTERS (the contract is the port; the service is the adapter).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: where `business/state/<page>.state.service.ts` exists, a sibling
`business/contracts/<page>.state.contract.ts` MUST exist. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-state-contract-required.py`. `--action=audit`
fails on any `*.state.service.ts` without its sibling `*.state.contract.ts`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
