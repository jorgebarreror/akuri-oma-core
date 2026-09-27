# Risk Management — Firebase + Google Cloud Stack (A2 Cross-Project Chapter)

> File: risk/README.md
> Produced by: how-to-write-a-document.md (INFORM/CONSTRUCT pattern)
> Level: L2 · Area: A2 (declares) · Scope: every Akuri-OMA project that runs on the
> Firebase + Google Cloud stack (currently cifraflow, invesnetwork; applies to any future one).
> Companion chapter: `../cybersecurity/README.md` (cybersecurity).

This chapter fixes the KEY ELEMENTS of risk management for applications built on the
Firebase + Google Cloud architecture: how risk is identified, assessed, owned,
responded-to, and tracked. It is a cross-project framework; each project MUST produce
and maintain its own risk register (SECTION 04) that conforms to this chapter.

## 1. Purpose & Scope

### SECTION 01-PURPOSE

The purpose of this chapter is to declare the risk-management process for any Akuri-OMA
application on the Firebase + Google Cloud stack, covering the specific risk classes that
managed-cloud architecture introduces (vendor dependency, billing, availability, security,
compliance, data) alongside general software risk.

### SECTION 02-USE-MODES

USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX

- USE_MODE=INFORM — read this chapter to learn the risk process.
- USE_MODE=CONSTRUCT — create/refresh the project risk register using SECTION 04 template.
- USE_MODE=AUDIT — verify a project's register is complete, current, and each risk has an owner.
- USE_MODE=FIX — remediate gaps found by AUDIT (missing register, stale scores, ownerless risks).

## 2. The Risk Model (key elements)

### SECTION 01-RISK-IDENTIFICATION

A risk is any event that, if it occurs, would harm the project. Identification MUST
cover, at minimum, these classes:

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

Each identified risk MUST be scored on two axes, 1–5:

- **Likelihood (L)** — how probable the event is in the next cycle.
- **Impact (I)** — how damaging it would be (data, money, reputation, availability).

**Score = L × I** (1–25). Severity bands:

| Band | Score | Response expectation |
|------|-------|----------------------|
| Low | 1–4 | Accept (documented) or monitor |
| Medium | 5–9 | Mitigate with controls; track |
| High | 10–15 | Mitigate actively; owner MUST have a response plan |
| Critical | 16–25 | Mitigate before release; escalate; re-assess weekly |

### SECTION 03-RISK-RESPONSE

Every risk MUST have ONE declared response strategy:

- **Avoid** — remove the exposure (e.g. do not store data we do not need).
- **Mitigate** — reduce likelihood or impact with controls (the default; maps to the
  cybersecurity chapter's controls).
- **Transfer** — move the loss (insurance, vendor SLA, platform guarantees).
- **Accept** — documented residual risk, with a reason and a review date.

Response MUST be recorded per risk; "no response" is not a valid entry.

### SECTION 04-RISK-REGISTER (the artifact)

Each project MUST maintain `risk-register.md` (or a declared equivalent) with ONE row
per risk:

| ID | Risk | Class | L | I | Score | Band | Response | Owner | Controls / Notes | Review |
|----|------|-------|---|---|-------|------|----------|-------|------------------|--------|

Register rules:
- Every register row MUST have an owner (person or team) and a review date. — MUST
- Scores MUST be re-assessed at least each release cycle and after any material change
  (new feature, new dependency, security finding). — MUST
- A risk whose band is High/Critical MUST have a concrete control or plan referenced. — MUST
- The register MUST be reviewed in the same gate as the security audit. — MUST

## 3. Hard Rules (the deterministic gates)

| Rule | Check |
|------|-------|
| `register-exists` | The project risk register exists and is non-empty. |
| `every-risk-has-owner` | Each row has a non-empty owner and a review date. |
| `every-risk-scored` | Each row has L, I, and Score within the declared ranges; Score = L×I. |
| `every-risk-has-response` | Each row has one of Avoid/Mitigate/Transfer/Accept. |
| `high-critical-acted` | No High/Critical row lacks a referenced control or plan. |
| `register-current` | No review date is past due by more than one cycle. |

Each rule is a `check-<rule>.py` (deterministic gate) in the project gate root; the rule
reports in the audit pipeline (exit 0 PASS / 1 FAIL), per `03-definitions` "audit-pipeline".

## 4. References

- Cybersecurity counterpart: `../cybersecurity/README.md` (security risks & controls).
- Per-project surfaces to seed the register: `projects/cifraflow/` (score transmission,
  anti-fraud, AIK tokens, rewards), `projects/invesnetwork/` (commerce, capital/finance,
  identity/SSO across apps).
- Methodology: `akuri-oma-system/01-principles/00-akuri-oma-system.md` rules 8–9
  (consistency by deterministic means; probabilistic proposes, deterministic guarantees).

## Deterministic gate
- run the project's `check-*.py` risk-register gates (SECTION 03) over the register —
  exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).