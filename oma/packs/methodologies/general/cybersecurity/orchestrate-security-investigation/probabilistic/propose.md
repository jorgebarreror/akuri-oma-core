---
file: propose.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: SECURITY_INVESTIGATION_PROPOSE
summary: >-
  The probabilistic proposal layer of the security-investigation orchestrator:
  records what was proposed, by which evidence, and at which residual uncertainty.
category: cybersecurity
scope: the security-investigation orchestrator.
---

# PROPOSE — orchestrator: security investigation

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this file exists to keep the AI agent honest: it records what was proposed,
by which evidence, and at which residual uncertainty, every time the orchestrator is
invoked. A proposal here ships with the snapshot; a proposal that hides its evidence is
a failed gate.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: deterministic gate `../deterministic/check.py` (form gate + runtime driver);
snapshot output `.security-investigations/security-investigation-<ts>/`; contract
`../orchestrate-security-investigation.md`.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-PROPOSAL

### SECTION 01-LAYOUT

WRITE INFO: when investigating a target repo (Firebase / Google Cloud stack), fill and
persist `security-investigation-<ts>/00-propose.md`:
  1. Scope — repo path and commit/branch checked out; declared stack (which A2 tech-stack
     cards apply); what was CONFIRMED to exist vs ASSUMED to exist.
  2. Model proposed — which threats T1–T8 were kept, which were downgraded, and why.
  3. Evidence — per STEP: the deterministic tool + exit code + finding lines replayed
     verbatim; inventories (assets/deps/secrets) the deterministic pass produced; gaps
     marked `UNVERIFIED:` explicitly (network state, deployed config, GCP console); every
     human/AI judgement that is NOT a deterministic tool output tagged `PROPOSAL:`.
  4. Residual uncertainty — a short list of what would change the verdict if it were true.
  5. Existing risks — rows already in the risk register that this investigation confirmed.
  6. Potential risks — rows the threat map produced (T1–T8 scored L×I, band).
  7. Open questions / next actions — mitigation tickets or new deterministic checks proposed.

### SECTION 02-RULES

WRITE RULE: a proposal MUST NOT contradict a deterministic tool output; if one does, the
proposal is wrong, not the tool. — MUST

WRITE INFO: `PROPOSAL:` tags are reviewable by humans; they carry no gate weight.

WRITE RULE: when evidence is missing, say `UNVERIFIED:` and lower the confidence tiers
accordingly — never silent-claim. — MUST

WRITE INFO: risk scoring follows `../risk/README.md` L×I (1–25) bands
Low/Medium/High/Critical.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the proposal is gated by `../deterministic/check.py`; a hidden-evidence
proposal fails the gate.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
