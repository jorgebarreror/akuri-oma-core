---
file: README.md
doc-type: SPEC
level: L3
area: A2
position: 1
title: CYBERSECURITY
summary: >-
  Cybersecurity specification for applications on the Firebase + Google Cloud
  stack: the security baseline, controls and hard rules every project must inherit.
category: cybersecurity
scope: every Akuri-OMA project on the Firebase + Google Cloud stack.
---

# Cybersecurity — Firebase + Google Cloud Stack

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this specification declares the non-negotiable security baseline for any
Akuri-OMA application deployed on the Firebase + Google Cloud stack: Firebase Auth,
Firebase Data Connect (Cloud SQL / PostgreSQL), Firestore, Firebase Cloud Storage,
Cloud Functions, and the Google Cloud resources (IAM, secrets, logging) that back
them. It is the security posture each project MUST inherit; per-project specifics live
in the project's `01-tech-stack/` and `03-project-specs/`, which MUST NOT contradict
this specification.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.
  - USE_MODE=INFORM — read this specification to learn the security baseline of the stack.
  - USE_MODE=CONSTRUCT — apply SECTION 02 (Security Controls) when building a feature or instance.
  - USE_MODE=AUDIT — verify a project/feature against SECTION 03 (Hard Rules) before release.
  - USE_MODE=FIX — remediate a finding detected by AUDIT until it conforms.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: stack = Firebase Auth, Firebase Data Connect (Cloud SQL / PostgreSQL),
Firestore, Firebase Cloud Storage, Cloud Functions, and Google Cloud (IAM, secrets,
logging). Companion specification: `../risk/README.md`.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here; see `../architecture-patterns/`.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here; see `../design-patterns/`.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-SECURITY-MODEL

### SECTION 01-THREAT-MODEL

WRITE INFO: the stack's trust boundary is: clients (browser/mobile) → Firebase managed
backends (Auth, Data Connect, Firestore, Storage, Functions) → Cloud SQL & Cloud
Storage → our NestJS API. The threats we defend against, in priority order:
  | # | Threat | Primary defense |
  |---|--------|-----------------|
  | T1 | Credential / service-account leak (env, repo, client) | Secrets never in code or repo; IAM least-privilege; rotation |
  | T2 | Excessive or missing data access (rules misconfiguration) | Deny-by-default security rules on EVERY Firebase surface |
  | T3 | Unauthorized client writes / reads (direct-to-Firebase abuse) | Server-side validation; clients never trust client claims |
  | T4 | Token theft / replay / session fixation | Short-lived ID tokens, verify on backend, refresh rotation |
  | T5 | Injection & malformed input (GQL, SQL, REST) | Parameterized queries; generated Data Connect ops; input validation |
  | T6 | Dependency / supply-chain compromise | Locked SDK versions, audit, minimal surface |
  | T7 | Data exposure in transit or at rest | TLS everywhere; at-rest protection via managed platform defaults |
  | T8 | Insider / over-privileged accounts (human & service) | Least privilege, separation of duties, audit trail |

### SECTION 02-SECURITY-CONTROLS

WRITE INFO: the controls each project MUST implement:
  1. Identity & Authentication (Firebase Auth)
     - ID tokens MUST be verified on the backend with the Firebase Admin SDK at every protected endpoint; never trust a client-asserted UID. — MUST
     - Custom claims MUST be re-fetched/validated server-side when roles matter; clients MUST NOT self-declare roles. — MUST
     - Refresh tokens MUST be rotated and stored server-side; they MUST NOT live in localStorage. — MUST
     - Anonymous/auth emulator flows MUST be restricted to non-production environments. — MUST
  2. Data Access Rules (Firestore / Storage / Data Connect)
     - Every ruleset MUST be deny-by-default and allow only the minimal declared paths. — MUST
     - Rules MUST be version-controlled with the code (canonical files whitelisted) and deployed only through the declared pipeline. — MUST
     - Data Connect operations MUST declare explicit auth()/custom-claim requirements per operation; no public-by-default mutation. — MUST
  3. Server-Side Validation & Authorization
     - Authorization checks MUST run in the backend (NestJS), not only in Firebase rules; rules are the LAST line, not the only line. — MUST
     - All inputs (body, query, path, GQL variables) MUST be validated against the declared schema before touching persistence. — MUST
     - Idempotency keys MUST be enforced to prevent replay/duplicate mutations. — MUST
  4. Secrets Management
     - Secrets MUST come from environment/secret-manager at runtime; they MUST NEVER be committed, logged, or embedded in client artifacts. — MUST NOT
     - Service-account keys MUST be scoped to the minimal roles and rotated on a declared cadence. — MUST
     - Private key content in env MUST be cleaned of wrapping quotes/escapes at load. — MUST
  5. Transport & Data Protection
     - All traffic MUST be TLS; managed Firebase endpoints MUST NOT be downgraded. — MUST
     - Sensitive/PII fields MUST be identified per project and MUST NOT be logged or stored in plaintext beyond the declared purpose. — MUST
  6. Dependencies & Supply Chain
     - SDKs MUST be pinned to declared major versions from `01-tech-stack/` and audited before release. — MUST
     - Only the declared technology surface MAY be used; no undocumented additions. — MUST
  7. Observability & Incident Response
     - Audit-log-worthy events (auth, role change, money/reward mutations, admin actions) MUST be recorded with actor + timestamp + outcome. — MUST
     - Errors MUST NOT leak internal details (stack traces, SQL/GQL, env names) to clients. — MUST
     - A response path MUST exist: detect (logs/alerts) → contain (revoke/rotate/disable) → remediate → re-audit. — MUST

### SECTION 03-HARD-RULES

WRITE INFO: the deterministic gates are:
  | Rule | Check |
  |------|-------|
  | `no-secrets-in-repo` | No service-account `.json`, `.env` with real keys, or private key in tracked files — audit FAIL if found. |
  | `deny-by-default-rules` | Every Firebase ruleset has an explicit deny/false fallback; no wildcard allow without declared scope. |
  | `backend-authorization` | Every protected endpoint/operation references a verified auth path; none bypass. |
  | `input-validation` | Every entry point validates against the declared schema before persistence. |
  | `no-secret-leak` | Client-visible logs/errors and public artifacts contain no secret values. |
  | `pinned-deps` | Dependency majors match `01-tech-stack/`; audit finds no critical unfixed advisory. |

WRITE INFO: each rule is a `check-<rule>.py` (deterministic gate) in the per-project
`03-project-specs/` (or the shared gate root); the rule reports in the audit pipeline
(exit 0 PASS / 1 FAIL). The `no-secrets-in-repo` rule is materialized as a RULE with
its gate at `rules/secrets/no-secrets-in-repo/` and selected by the ruleset
`rulesets/cybersecurity-baseline.ruleset.md`.

### SECTION 04-INVESTIGATIONS

WRITE INFO: the specification ships an investigation mechanism to assess BOTH classes
of risk it governs:
  - Existing risks — static, deterministic findings over a real repo.
  - Potential risks — the scored threat model T1–T8 over located assets, fed into the project risk register.

WRITE INFO: the mechanism's governing artifact is the orchestrator
`orchestrate-security-investigation/orchestrate-security-investigation.md` (STEPS
01–11, severities, entry conditions, snapshot contract), its deterministic gate
`deterministic/check.py`, its single-purpose tools under `tools/`, and its
probabilistic layer `probabilistic/propose.md`.

WRITE RULE: the form gate MUST pass before any runtime run; each runtime run MUST
produce an immutable snapshot `security-investigation-<ts>/`; a snapshot is
reproducible only if the same evidence is on disk. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: run the project's `check-*.py` security gates (SECTION 03) over the
audited artifact — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.

### SECTION 03-REFERENCES

WRITE INFO: per-project tech-stack `../../03-projects/cifraflow/01-tech-stack/`,
`../../03-projects/invesnetwork/01-tech-stack/` (persistence: dataconnect, firestore,
filestorage; backend: nestjs) · existing conventions how-to-configure-bootstrap-firebase
(env-only credentials), Firestore/Storage rules canonical files, Data Connect
authorization per operation · lexicon `akuri-oma-system/03-definitions` · methodology
`akuri-oma-system/01-principles/00-akuri-oma-system.md` rules 8–9 · investigation
mechanism `cybersecurity/orchestrate-security-investigation/`.
