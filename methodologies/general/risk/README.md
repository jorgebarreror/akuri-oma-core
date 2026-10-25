---
file: README.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: RISK_MANAGEMENT
summary: >-
  Risk-management specification for applications on the Firebase + Google
  Cloud stack: how risk is identified, assessed, owned, responded-to, and tracked.
category: risk
scope: every Akuri-OMA project on the Firebase + Google Cloud stack.
---

# Risk Management — Firebase + Google Cloud Stack

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this specification declares the risk-management process for any Akuri-OMA
application on the Firebase + Google Cloud stack, covering the risk classes that
managed-cloud architecture introduces (vendor dependency, billing, availability,
security, compliance, data) alongside general software risk. It is a cross-project
framework; each project MUST produce and maintain its own risk register (SECTION 04)
that conforms to this specification.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - USE_MODE=INFORM — read this specification to learn the risk process.
  - USE_MODE=CONSTRUCT — create/refresh the project risk register using SECTION 04.
  - USE_MODE=AUDIT — verify a project's register is complete, current, and each risk has an owner.
  - USE_MODE=FIX — remediate gaps found by AUDIT (missing register, stale scores, ownerless risks).

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: stack = Firebase Auth, Firebase Data Connect (Cloud SQL / PostgreSQL),
Firestore, Firebase Cloud Storage, Cloud Functions, and Google Cloud (IAM, secrets,
logging). Companion specification: `../cybersecurity/README.md`.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here; see `../architecture-patterns/`.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here; see `../design-patterns/`.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RISK-MODEL

### SECTION 01-RISK-IDENTIFICATION

WRITE INFO: a risk is any event that, if it occurs, would harm the project.
Identification MUST cover, at minimum, these classes:
  | Class | Example on this stack |
  |-------|-----------------------|
  | Security | Credential leak, rules misconfiguration, breach (see `../cybersecurity/`) |
  | Availability | Firebase/GCP regional outage, Cloud Functions cold-start spike, rate-limit/quotas |
  | Vendor / Lock-in | Firebase/GCP pricing change, service deprecation, contract/SLA change |
  | Compliance & Data | GDPR/PII obligations, data-residency, retention, right-to-erasure |
  | Financial | Cloud billing overrun, unauthorized spend, currency/rate impact (tokens, rewards) |
  | Delivery | Scope creep, dependency breaking change, SDK major upgrades, test-coverage gaps |
  | Operational | Emulator-vs-prod drift, environment misconfiguration, backup/restore gaps |

### SECTION 02-RISK-ASSESSMENT

WRITE INFO: each identified risk MUST be scored on two axes, 1–5:
  - Likelihood (L) — how probable the event is in the next cycle.
  - Impact (I) — how damaging it would be (data, money, reputation, availability).

WRITE INFO: Score = L × I (1–25). Severity bands:
  | Band | Score | Response expectation |
  |------|-------|----------------------|
  | Low | 1–4 | Accept (documented) or monitor |
  | Medium | 5–9 | Mitigate with controls; track |
  | High | 10–15 | Mitigate actively; owner MUST have a response plan |
  | Critical | 16–25 | Mitigate before release; escalate; re-assess weekly |

### SECTION 03-RISK-RESPONSE

WRITE INFO: every risk MUST have ONE declared response strategy:
  - Avoid — remove the exposure (e.g. do not store data we do not need).
  - Mitigate — reduce likelihood or impact with controls (the default; maps to the cybersecurity controls).
  - Transfer — move the loss (insurance, vendor SLA, platform guarantees).
  - Accept — documented residual risk, with a reason and a review date.

WRITE RULE: response MUST be recorded per risk; "no response" is not a valid entry. — MUST

### SECTION 04-RISK-REGISTER

WRITE INFO: each project MUST maintain `risk-register.md` (or a declared equivalent)
with ONE row per risk:
  | ID | Risk | Class | L | I | Score | Band | Response | Owner | Controls / Notes | Review |
  |----|------|-------|---|---|-------|------|----------|-------|------------------|--------|

WRITE RULE: every register row MUST have an owner (person or team) and a review date. — MUST

WRITE RULE: scores MUST be re-assessed at least each release cycle and after any material
change (new feature, new dependency, security finding). — MUST

WRITE RULE: a risk whose band is High/Critical MUST have a concrete control or plan
referenced. — MUST

WRITE RULE: the register MUST be reviewed in the same gate as the security audit. — MUST

### SECTION 05-HARD-RULES

WRITE INFO: the deterministic gates are:
  | Rule | Check |
  |------|-------|
  | `register-exists` | The project risk register exists and is non-empty. |
  | `every-risk-has-owner` | Each row has a non-empty owner and a review date. |
  | `every-risk-scored` | Each row has L, I, and Score within the declared ranges; Score = L×I. |
  | `every-risk-has-response` | Each row has one of Avoid/Mitigate/Transfer/Accept. |
  | `high-critical-acted` | No High/Critical row lacks a referenced control or plan. |
  | `register-current` | No review date is past due by more than one cycle. |

WRITE INFO: each rule is a `check-<rule>.py` (deterministic gate) in the project gate
root; the rule reports in the audit pipeline (exit 0 PASS / 1 FAIL).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: run the project's `check-*.py` risk-register gates over the register —
exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.

### SECTION 03-REFERENCES

WRITE INFO: cybersecurity counterpart `../cybersecurity/README.md` · per-project
surfaces to seed the register `../../03-projects/cifraflow/`, `../../03-projects/invesnetwork/`
· methodology `akuri-oma-system/01-principles/00-akuri-oma-system.md` rules 8–9.
