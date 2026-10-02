---
file: connector-declares-manifest.md
doc-type: RULE
level: L3
area: A2
position: 3
title: CONNECTOR_DECLARES_MANIFEST
summary: In Data Connect, every connector directory declares a connector.yaml with its
  connectorId.
category: connector
scope: Data Connect connectors (`connectors/*/connector.yaml`).
gate: deterministic/check-connector-declares-manifest.py
actions: create, audit, fix
---

# RULE — connector-declares-manifest (Data Connect)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Data Connect, every connector directory MUST declare a `connector.yaml` with its `connectorId`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=dataconnect. This rule applies ONLY within Data Connect.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONNECTOR_AS_UNIT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=EXPLICIT_MANIFEST.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every directory under `connectors/` contains a `connector.yaml` declaring
a non-empty `connectorId`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-connector-declares-manifest.py`;
`--action=audit` fails listing every connector directory without a manifest or without
`connectorId`. The connector-level `authMode` is optional in the spec and is NOT
required by this rule.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the connectors.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
