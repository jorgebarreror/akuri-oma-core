# Cybersecurity — Firebase + Google Cloud Stack (A2 Cross-Project Chapter)

> File: cybersecurity/README.md
> Produced by: how-to-write-a-document.md (INFORM/CONSTRUCT pattern)
> Level: L2 · Area: A2 (declares) · Scope: every Akuri-OMA project that runs on the
> Firebase + Google Cloud stack (currently cifraflow, invesnetwork; applies to any future one).
> Companion chapter: `../risk/README.md` (risk management).

This chapter fixes the KEY ELEMENTS of cybersecurity for applications built on the
Firebase + Google Cloud architecture. It is the security posture each project MUST
inherit; per-project specifics live in the project's own `01-tech-stack/` and
`03-project-specs/`, which MUST NOT contradict this chapter.

## 1. Purpose & Scope

### SECTION 01-PURPOSE

The purpose of this chapter is to declare the non-negotiable security baseline for any
Akuri-OMA application deployed on the Firebase + Google Cloud stack: Firebase Auth,
Firebase Data Connect (Cloud SQL / PostgreSQL), Firestore, Firebase Cloud Storage,
Cloud Functions, and the Google Cloud resources (IAM, secrets, logging) that back them.

### SECTION 02-USE-MODES

USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX

- USE_MODE=INFORM — read this chapter to learn the security baseline of the stack.
- USE_MODE=CONSTRUCT — apply SECTION 02 (Security Controls) when building a feature or instance.
- USE_MODE=AUDIT — verify a project/feature against SECTION 03 (Hard Rules) before release.
- USE_MODE=FIX — remediate a finding detected by AUDIT until it conforms.

## 2. The Security Model (key elements)

### SECTION 01-THREAT-MODEL

The stack's trust boundary is: **clients (browser/mobile) → Firebase managed backends
(Auth, Data Connect, Firestore, Storage, Functions) → Cloud SQL & Cloud Storage → our
NestJS API**. The threats we defend against, in priority order:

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

### SECTION 02-SECURITY-CONTROLS (the elements each project MUST implement)

1. **Identity & Authentication (Firebase Auth)**
   - ID tokens MUST be verified on the backend with the Firebase Admin SDK at every
     protected endpoint; never trust a client-asserted UID. — MUST
   - Custom claims MUST be re-fetched/validated server-side when roles matter; clients
     MUST NOT self-declare roles. — MUST
   - Refresh tokens MUST be rotated and stored server-side (or in the managed platform's
     secure store); they MUST NOT live in localStorage. — MUST
   - Anonymous/auth emulator flows MUST be restricted to non-production environments. — MUST

2. **Data Access Rules (Firestore / Storage / Data Connect)**
   - Every ruleset (`firestore.rules`, `storage.rules`, Data Connect authorization) MUST
     be **deny-by-default** and allow only the minimal declared paths. — MUST
   - Rules MUST be version-controlled with the code (canonical files whitelisted), and
     deployed only through the declared pipeline. — MUST
   - Data Connect operations MUST declare explicit `auth()`/custom-claim requirements per
     operation; no public-by-default mutation. — MUST

3. **Server-Side Validation & Authorization**
   - Authorization checks MUST run in the backend (NestJS), not only in Firebase rules;
     Firebase rules are the LAST line, not the only line. — MUST
   - All inputs (body, query, path, GQL variables) MUST be validated against the declared
     schema before touching persistence. — MUST
   - Idempotency keys (e.g. `transmission_id` in cifraflow score flows) MUST be enforced to
     prevent replay/duplicate mutations. — MUST

4. **Secrets Management**
   - Secrets (service-account JSON, private keys, API keys, Data Connect credentials) MUST
     come from environment/secret-manager at runtime; they MUST NEVER be committed, logged,
     or embedded in client artifacts. — MUST NOT
   - Service-account keys MUST be scoped to the minimal roles and rotated on a declared cadence. — MUST
   - Private key content in env MUST be cleaned of wrapping quotes/`\n` escapes at load. — MUST

5. **Transport & Data Protection**
   - All traffic MUST be TLS (HTTPS); managed Firebase endpoints are TLS by default and
     MUST NOT be downgraded. — MUST
   - Sensitive/PII fields MUST be identified per project (e.g. player identity, finance
     data) and MUST NOT be logged or stored in plaintext beyond the declared purpose. — MUST

6. **Dependencies & Supply Chain**
   - SDKs (`firebase-admin`, `firebase`, Data Connect clients) MUST be pinned to declared
     major versions from `01-tech-stack/` and audited (`npm audit`/equivalent) before release. — MUST
   - Only the declared technology surface (see each project's tech-stack) MAY be used; no
     undocumented additions. — MUST

7. **Observability & Incident Response**
   - Audit-log-worthy events (auth, role change, money/reward mutations, admin actions)
     MUST be recorded with actor + timestamp + outcome. — MUST
   - Errors MUST NOT leak internal details (stack traces, SQL/GQL, env names) to clients. — MUST
   - A response path MUST exist: detect (logs/alerts) → contain (revoke/rotate/disable) →
     remediate → re-audit. — MUST

## 3. Hard Rules (the deterministic gates)

| Rule | Check |
|------|-------|
| `no-secrets-in-repo` | No `.json` service-account, `.env` with real keys, or `-----BEGIN PRIVATE KEY-----` in tracked files — audit FAIL if found. |
| `deny-by-default-rules` | Every Firebase ruleset has an explicit deny/`false` fallback; no wildcard `allow` without declared scope. |
| `backend-authorization` | Every protected endpoint/operation references a verified auth path; none bypass. |
| `input-validation` | Every entry point validates against the declared schema before persistence. |
| `no-secret-leak` | Client-visible logs/errors and public artifacts contain no secret values. |
| `pinned-deps` | Dependency majors match `01-tech-stack/`; audit finds no critical unfixed advisory. |

Each rule is a `check-<rule>.py` (deterministic gate) in the per-project
`03-project-specs/` (or the shared gate root); the rule reports in the audit pipeline
(exit 0 PASS / 1 FAIL), per `03-definitions` "audit-pipeline".

## 4. Investigations (how existing & potential risks are assessed)

The chapter ships an **investigation mechanism** (a validator / evidence-driven construct)
to assess BOTH classes of risk this chapter governs:

- **Existing risks** — static, deterministic findings over a real repo (unit of inspection:
  the repository checkout).
- **Potential risks** — the scored threat model T1–T8 over located assets (likelihood ×
  impact), fed into the project risk register.

Mechanism (single orchestrator, this chapter's governing artifact):

- **Orchestrator spec:** `cybersecurity/orchestrate-security-investigation/orchestrate-security-investigation.md`
  — STEPS 01–11, severities, entry conditions, snapshot contract.
- **Deterministic gate + driver:** `.../deterministic/check.py`
  - form gate: `python3 check.py <orchestrate-security-investigation.md>`
  - runtime: `python3 check.py --repo <path> [--ts YYYYMMDD-HHMMSS] [--evidence <dir>]`
- **Deterministic tools:** `.../tools/<NN>-<verb>-<target>/` single-purpose scripts
  (surfaces, deps, secrets, rules, authz, input, leak, pinned-deps, threat map, register).
- **Probabilistic layer:** `.../probabilistic/propose.md` — records what was proposed,
  by which evidence, and the residual uncertainty (`PROPOSAL:`/`UNVERIFIED:` tags).

**Gate semantics:** form gate must pass before any runtime run; runtime run must produce an
immutable snapshot `security-investigation-<ts>/` (`00-summary.md` + `findings.json` +
`00-propose.md`); a snapshot is reproducible only if the same evidence is on disk — treat
every snapshot as tied to its exact repo state.

## 5. References

- Per-project tech-stack: `projects/cifraflow/01-tech-stack/`, `projects/invesnetwork/01-tech-stack/`
  (persistence: dataconnect, firestore, filestorage; backend: nestjs).
- Existing conventions: how-to-configure-bootstrap-firebase (env-only credentials),
  Firestore/Storage rules canonical files, Data Connect authorization per operation.
- Lexicon: `03-definitions` (`rule`, `audit-pipeline`, `architecture`, `engineering`).
- Methodology: `akuri-oma-system/01-principles/00-akuri-oma-system.md` rules 8–9.
- Investigation mechanism: `cybersecurity/orchestrate-security-investigation/` (see §4).

## Deterministic gate
- run the project's `check-*.py` security gates (SECTION 03) over the audited artifact —
  exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).