---
file: orchestrate-security-investigation.md
doc-type: ORCHESTRATOR
level: L2
area: A2
position: 1
title: SECURITY_INVESTIGATION
summary: >-
  The security-investigation orchestrator: an artifact-by-artifact run
  that evaluates existing and potential cybersecurity risks for any project on
  the Firebase + Google Cloud stack.
scope: every project on the Firebase + Google Cloud stack.
---

# AKURI-OMA Security Investigation — Orchestrator (Formal Specification)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: > File: `cybersecurity/orchestrate-security-investigation/orchestrate-security-investigation.md`
> — the security-investigation ORCHESTRATOR: an artifact-by-artifact orchestrated run that
> evaluates EXISTING cybersecurity risks (static analysis of the real repo) and POTENTIAL
> cybersecurity risks (threat model T1–T8) for any project on the Firebase + Google Cloud
> stack. Steps run in order; never skip, never reverse. Each step is a named SET OF ACTIONS
> and maps to a deterministic tool folder under `tools/<NN>-<verb>-<target>/`.
> Tools are SINGLE-PURPOSE deterministic scripts: one tool per specific check
> (e.g. deny-by-default rules, secret scan, threat scoring). Each action references the
> tool it uses via `USE TOOL <path> ARGS <…>`.
>
> Source of the security baseline it enforces: `cybersecurity/README.md` (controls + hard rules).
> The risk output feeds `risk/README.md` (register) and closes the cycle: investigate → verify →
> score → register → re-audit.
>
> USE MODES: INFORM (read) · CONSTRUCT (run an investigation) · AUDIT (verify a repo or this doc
> against itself) · FIX (remediate findings, then re-run from STEP 01).

---

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: stack = Firebase + Google Cloud; security baseline in `../../README.md`.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-INVESTIGATION

### SECTION 01-KEYWORDS-SUMMARY

WRITE INFO: | Keyword | Meaning |
|---------|---------|
| `STEP <NN> <VERB> <TARGET>` | Declares an investigation step. Runs in order. |
| `DESCRIPCION <text>` | What the step does, in one sentence. |
| `FOLDER <path>` | Tool folder that implements this step. |
| `ARGS <a> <b> …` | Input arguments the step needs. |
| `LOCATE <glob>` | Enumerate matching artifacts (files/folders). |
| `CONFIRM EXISTENCE OF <path>` | Entry gate: the path exists. |
| `CONFIRM NOT EMPTY <path>` | Entry gate: the path is not empty. |
| `CONFIRM <condition>` | Assert a condition on the located artifacts. |
| `SET <var> = <value>` | Bind a context variable used by later steps. |
| `EXECUTE <command>` | Run an external deterministic command (gate, scanner). |
| `READ <path>` | Read a file so the investigator is grounded before checking. |
| `USE TOOL <path> ARGS <…>` | Run the single-purpose deterministic tool for this specific check. |
| `FOR EACH <item> IN <list> DO … END` | Loop over a located list. |
| `IF OK → CONTINUE` | Branch when the action passes. |
| `IF NOT → <SEVERITY>` | Branch when the action fails. |
| `FEEDBACK "<message>"` | Message surfaced to the user. |
| `REPORT <VERDICT>` | Close the step with its verdict. |
| `END STEP` | End of the step definition. |

Severity (inherited from `audit.module.orchestrator.md` / rule `audit-oma.ts`):
`ABORT` stops the run (gate FAIL) · `CRITICAL` is a finding (gate FAIL) ·
`WARNING` is a finding · `INFO` is advisory. The first ACTION of every step is a
`CONFIRM EXISTENCE` (entry gate): `IF OK → CONTINUE` / `IF NOT → ABORT`, always with
FEEDBACK to the user.

---

### SECTION 02-LANGUAGE-PSEUDOCODE-KEYWORDS

WRITE INFO: Every step is a sequence of ACTIONS. Each ACTION is one line: a VERB, its TARGET, and
optional ARGS. Every ACTION ends with exactly two branches and a FEEDBACK to the user.

| Keyword | Meaning |
|---------|---------|
| `STEP <NN> <VERB> <TARGET>` | Declares an investigation step. Runs in order. |
| `DESCRIPCION <text>` | What the step does, in one sentence. |
| `FOLDER <path>` | The tool folder that implements this step (`tools/NN-<verb>-<target>/`). |
| `ARGS <a> <b> …` | Input arguments the step needs. |
| `LOCATE <glob>` | Enumerate the artifacts that match (files/folders). |
| `CONFIRM EXISTENCE OF <path>` | Atomic entry condition: the path exists. |
| `CONFIRM NOT EMPTY <path>` | Atomic entry condition: the path is not empty. |
| `CONFIRM <condition>` | Assert a condition on the located artifacts. |
| `SET <var> = <value>` | Bind a context variable used by later steps. |
| `EXECUTE <command>` | Run an external deterministic command (gate, scanner). |
| `READ <path>` | Read a documentation/config file so the investigator is grounded in the project's declared surface. |
| `USE TOOL <path> ARGS <…>` | Run the single-purpose deterministic tool for this specific check. |
| `FOR EACH <item> IN <list> DO … END` | Loop over a located list. |
| `IF OK → CONTINUE` | Branch taken when the action passes. |
| `IF NOT → <SEVERITY>` | Branch taken when the action fails. |
| `FEEDBACK "<message>"` | Message surfaced to the user for the failing branch. |
| `REPORT <VERDICT>` | Close the step with its verdict. |
| `END STEP` | End of the step definition. |

Severity: `ABORT` stops the run (gate FAIL) · `CRITICAL` is a finding (gate FAIL) ·
`WARNING` is a finding · `INFO` is advisory. The first ACTION of every step is a
`CONFIRM EXISTENCE` (entry gate): its branch is `IF OK → CONTINUE` / `IF NOT → ABORT`,
always with a FEEDBACK to the user.

---

### SECTION 03-STEPS

WRITE INFO: ### STEP 01 — LOCATE FIREBASE SURFACES
```
DESCRIPCION Locates the Firebase/Google-Cloud surfaces of the repository under investigation:
             firestore.rules, storage.rules, dataconnect (spec + authorization), firebase.json,
             cloud-functions, service-account references.
FOLDER  tools/01-locate-assets/
ARGS    <repo>

ACTIONS:
  1. CONFIRM EXISTENCE OF <repo>
     → IF OK:   CONTINUE
     → IF NOT:  ABORT
     → FEEDBACK "Repository '<repo>' not found. Aborting the investigation."
  2. CONFIRM NOT EMPTY <repo>
     → IF OK:   CONTINUE
     → IF NOT:  ABORT
     → FEEDBACK "Repository '<repo>' is empty. Nothing to investigate. Aborting."
  3. READ the declared stack so the investigator is grounded:
     READ <repo>/01-tech-stack/README.md (if present)
     READ <repo>/00-manifest/00-project-manifest.md (if present)
     → IF OK:   CONTINUE (investigator is grounded in the declared surface)
     → IF NOT:  INFO "No A2 declaration found in-repo — scanning the raw Firebase surface only."
  4. LOCATE firebase config + rules surfaces
     LOCATE <repo>/**/firebase.json
     LOCATE <repo>/**/firestore.rules
     LOCATE <repo>/**/storage.rules
     LOCATE <repo>/**/dataconnect.yaml
     LOCATE <repo>/**/firestore.indexes.json
     LOCATE <repo>/**/firebase.json
  5. USE TOOL tools/01-locate-assets/scan-firebase-surfaces.py ARGS <repo>
     → IF NOT: WARNING "Firebase surface scan produced no inventory — verify the repo path."
  6. SET surfaceInventory = <tool output> (per-surface paths + presence flags)
  7. REPORT STEP 01: PASS
END STEP
```

### STEP 02 — ENUMERATE DEPENDENCIES
```
DESCRIPCION Enumerates the Firebase/Google-Cloud dependency surface (firebase-admin, firebase,
             Data Connect clients, google-cloud SDKs) from the real lockfiles, and compares
             against the declared tech-stack majors.
FOLDER  tools/02-enumerate-deps/
ARGS    <repo> <surfaceInventory>

ACTIONS:
  1. CONFIRM EXISTENCE OF <repo>/package.json OR <repo>/**/package.json
     → IF OK:   CONTINUE
     → IF NOT:  ABORT
     → FEEDBACK "No package.json found in '<repo>'. Cannot enumerate dependencies. Aborting."
  2. LOCATE lockfiles: pnpm-lock.yaml · package-lock.json · yarn.lock · requirements.txt
  3. USE TOOL tools/02-enumerate-deps/scan-dependencies.py ARGS <repo>
     → IF NOT: WARNING "Dependency scan found no Firebase/GCP packages — unusual for this stack."
  4. SET dependencyInventory = <tool output> (package → declared major → installed version)
  5. REPORT STEP 02: PASS
END STEP
```

### STEP 03 — INVENTORY SECRETS
```
DESCRIPCION Scans the tracked repository for secret material: service-account JSON, private keys,
             real-looking .env values, google-services.json — the raw evidence of T1.
FOLDER  tools/03-inventory-secrets/
ARGS    <repo>

ACTIONS:
  1. CONFIRM EXISTENCE OF <repo>/.git (the scan targets TRACKED files only)
     → IF OK:   CONTINUE
     → IF NOT:  WARNING "No .git in '<repo>' — scanning the working tree (includes untracked)."
  2. USE TOOL tools/03-inventory-secrets/scan-secrets.py ARGS <repo>
     → IF NOT: CRITICAL "Secret material found in tracked files (T1) — see tool output."
  3. SET secretInventory = <tool output> (file → hit-type)
  4. IF secretInventory is not empty:
     → IF NOT: CRITICAL "Tracked secrets MUST be removed, rotated, and moved to env/secret-manager."
  5. REPORT STEP 03: PASS
END STEP
```

### STEP 04 — AUDIT DENY-BY-DEFAULT RULES
```
DESCRIPCION Audits every Firebase ruleset (firestore.rules, storage.rules, Data Connect
             authorization) for the deny-by-default posture and explicit allow scopes.
FOLDER  tools/04-audit-rules/
ARGS    <repo> <surfaceInventory>

ACTIONS:
  1. CONFIRM EXISTENCE OF <surfaceInventory> (non-empty surface list)
     → IF OK:   CONTINUE
     → IF NOT:  INFO "No Firebase rules surfaces located — nothing to audit in this step."
  2. FOR EACH <ruleset> IN <surfaceInventory> DO
       CONFIRM the ruleset has an explicit deny/`false` fallback (deny-by-default)
         USE TOOL tools/04-audit-rules/audit-deny-by-default.py ARGS <ruleset>
         → IF NOT: CRITICAL "Ruleset <r> lacks a deny-by-default fallback (T2)."
       CONFIRM no wildcard `allow`/`read`/`write` without a declared scope
         USE TOOL tools/04-audit-rules/audit-wildcard-allow.py ARGS <ruleset>
         → IF NOT: CRITICAL "Ruleset <r> has a wildcard allow (T2)."
       CONFIRM Data Connect authorization declared per operation (auth()/claims)
         USE TOOL tools/04-audit-rules/audit-dataconnect-authz.py ARGS <ruleset>
         → IF NOT: CRITICAL "Data Connect operation <op> has no declared authorization (T2)."
     END FOR EACH
  3. REPORT STEP 04: PASS
END STEP
```

### STEP 05 — AUDIT BACKEND AUTHORIZATION
```
DESCRIPCION Audits that every protected backend endpoint references a verified auth path and
             that authorization is enforced server-side (not only in Firebase rules).
FOLDER  tools/05-audit-authz/
ARGS    <repo> <surfaceInventory>

ACTIONS:
  1. CONFIRM EXISTENCE OF <repo> backend sources (src/ or backend/ folder)
     → IF OK:   CONTINUE
     → IF NOT:  INFO "No backend source tree located — server-side authz audit skipped."
  2. LOCATE controllers/endpoints: <repo>/**/*.controller.ts · <repo>/**/routes/** 
  3. FOR EACH <endpoint> DO
       CONFIRM the endpoint references an auth guard/decorator or an explicit public marker
         USE TOOL tools/05-audit-authz/audit-backend-authz.py ARGS <endpoint>
         → IF NOT: CRITICAL "Endpoint <e> has no auth reference (T3)."
       CONFIRM role decisions read server-side claims, not client-passed values
         USE TOOL tools/05-audit-authz/audit-server-side-claims.py ARGS <endpoint>
         → IF NOT: CRITICAL "Endpoint <e> trusts a client-passed role (T3)."
     END FOR EACH
  4. REPORT STEP 05: PASS
END STEP
```

### STEP 06 — AUDIT INPUT VALIDATION
```
DESCRIPCION Audits that entry points validate input against the declared schema before touching
             persistence (mitigates T5: injection/malformed input).
FOLDER  tools/06-audit-input/
ARGS    <repo> <surfaceInventory>

ACTIONS:
  1. CONFIRM EXISTENCE OF <repo> backend entry points (controllers or use-cases)
     → IF OK:   CONTINUE
     → IF NOT:  INFO "No backend entry points located — input-validation audit skipped."
  2. FOR EACH <entry-point> DO
       CONFIRM body/query/path validated (DTO/schema/validation call before persistence)
         USE TOOL tools/06-audit-input/audit-input-validation.py ARGS <entry-point>
         → IF NOT: WARNING "Entry point <e> does not validate input before persistence (T5)."
       CONFIRM idempotency keys enforced where declared (replay protection)
         USE TOOL tools/06-audit-input/audit-idempotency.py ARGS <entry-point>
         → IF NOT: WARNING "Entry point <e> lacks declared idempotency (T4)."
     END FOR EACH
  3. REPORT STEP 06: PASS
END STEP
```

### STEP 07 — AUDIT SECRET LEAK (runtime/artifacts)
```
DESCRIPCION Audits that client-visible artifacts and logs contain no secret values and no
             internal detail leakage (stack traces, env names, GQL/SQL fragments).
FOLDER  tools/07-audit-leak/
ARGS    <repo>

ACTIONS:
  1. CONFIRM EXISTENCE OF <repo> (leak scan runs over the same repo as STEP 03)
     → IF OK:   CONTINUE
     → IF NOT:  ABORT
     → FEEDBACK "Repository not found. Aborting the leak audit."
  2. USE TOOL tools/07-audit-leak/audit-secret-leak.py ARGS <repo>
     → IF NOT: CRITICAL "Client-visible artifact or log leaks secret/internal detail (T7)."
  3. LOCATE logs/error-handlers: <repo>/**/*.log · <repo>/**/*filter*.ts · <repo>/**/error*
     FOR EACH <artifact> DO
       CONFIRM no secret pattern in the artifact
         USE TOOL tools/07-audit-leak/audit-secret-leak.py ARGS <artifact>
         → IF NOT: CRITICAL "Artifact <a> contains secret material (T7)."
     END FOR EACH
  4. REPORT STEP 07: PASS
END STEP
```

### STEP 08 — AUDIT PINNED DEPENDENCIES
```
DESCRIPCION Audits that dependency majors match the declared tech-stack and that no critical
             unfixed advisory is present (mitigates T6: supply chain).
FOLDER  tools/08-audit-deps/
ARGS    <repo> <dependencyInventory>

ACTIONS:
  1. CONFIRM EXISTENCE OF <dependencyInventory> (non-empty)
     → IF OK:   CONTINUE
     → IF NOT:  INFO "No dependencies enumerated — supply-chain audit skipped."
  2. FOR EACH <dependency> IN <dependencyInventory> DO
       CONFIRM installed major equals declared major (from 01-tech-stack/ or stack manifest)
         USE TOOL tools/08-audit-deps/audit-pinned-deps.py ARGS <dependency>
         → IF NOT: WARNING "Dependency <d> major drifted from declared stack (T6)."
     END FOR EACH
  3. EXECUTE npm audit (or equivalent) in the backend root
  4. CONFIRM no critical-severity unfixed advisory
     → IF OK:   CONTINUE
     → IF NOT:  CRITICAL "Critical unfixed advisory in the dependency tree (T6)."
  5. REPORT STEP 08: PASS
END STEP
```

### STEP 09 — SCORE THREAT MAP (potential risks)
```
DESCRIPCION Maps the located assets to the threat model T1–T8 and scores each as L×I (1–25),
             producing the potential-risk surface that feeds the register.
FOLDER  tools/09-threat-map/
ARGS    <repo> <surfaceInventory> <dependencyInventory> <secretInventory>

ACTIONS:
  1. CONFIRM EXISTENCE OF <surfaceInventory> (assets mapped in STEP 01)
     → IF OK:   CONTINUE
     → IF NOT:  ABORT
     → FEEDBACK "No asset inventory to score. Re-run from STEP 01."
  2. USE TOOL tools/09-threat-map/score-threats.py ARGS <surfaceInventory> <secretInventory> <dependencyInventory>
     → IF NOT: WARNING "Threat scoring produced no rows — verify the inventories."
  3. SET threatScore = <tool output> (asset → T# → L → I → score 1–25 → band)
  4. CONFIRM every asset maps to ≥1 threat with a score
     → IF NOT: WARNING "Asset <a> has no threat score — threat map incomplete (potential risk unassessed)."
  5. REPORT STEP 09: PASS
END STEP
```

### STEP 10 — SYNC RISK REGISTER
```
DESCRIPCION Synchronizes the scored High/Critical findings into the project risk register
             (risk/README.md §2 template): every High/Critical row gets owner + control/plan.
FOLDER  tools/10-register-sync/
ARGS    <repo> <threatScore>

ACTIONS:
  1. CONFIRM EXISTENCE OF <threatScore> (non-empty)
     → IF OK:   CONTINUE
     → IF NOT:  ABORT
     → FEEDBACK "No threat scores to register. Re-run STEP 09."
  2. LOCATE the project risk register: <repo>/risk/README.md OR <repo>/risk-register.md
     → IF OK:   CONTINUE
     → IF NOT:  WARNING "No risk register found — create one per risk/README.md §2 template."
  3. FOR EACH <row> IN High/Critical DO
       CONFIRM the row has an owner
         USE TOOL tools/10-register-sync/sync-risk-register.py ARGS <row>
         → IF NOT: CRITICAL "Risk <r> is High/Critical without an owner (register rule)."
       CONFIRM the row has a referenced control/plan
         USE TOOL tools/10-register-sync/sync-risk-register.py ARGS <row>
         → IF NOT: CRITICAL "Risk <r> is High/Critical without a control/plan (register rule)."
     END FOR EACH
  4. WRITE the synced rows (new High/Critical risks appended; existing ones updated by ID)
  5. REPORT STEP 10: PASS
END STEP
```

### STEP 11 — REPORT (snapshot + findings)
```
DESCRIPCION Materializes the investigation as immutable evidence: the dated snapshot folder
             security-investigation-YYYYMMDD-HHMMSS/ with 00-summary.md (written in the
             orchestrator language) and the findings table.
FOLDER  tools/11-report/
ARGS    <repo> <surfaceInventory> <threatScore>

ACTIONS:
  1. CONFIRM EXISTENCE OF <repo>/.security-investigations/ (evidence root)
     → IF OK:   CONTINUE
     → IF NOT:  WARNING "Evidence root missing — creating .security-investigations/ (gitignored or archived)."
  2. SET snapshotName = security-investigation-<YYYYMMDD-HHMMSS>  (UTC)
  3. CREATE DIRECTORY <repo>/.security-investigations/<snapshotName>/
  4. WRITE <snapshotName>/00-summary.md — the immutable evidence of THIS run:
     - Header: snapshot path, date, method (`orchestrate-security-investigation.md`, STEPS 01-11).
     - Result: gate verdict (exit, critical/warning/INFO counts, compliant 0/1).
     - Step-by-step verdict: ONE block per step IN THE ORCHESTRATOR LANGUAGE
       (`FOLDER` · `ACTIONS` · `USE TOOL <path> ARGS <…>` · `→ IF NOT: <SEVERITY>` ·
       `REPORT STEP <NN>: <VERDICT>` · `END STEP`).
     - Findings table: every CRITICAL/WARNING/INFO collected per step (step, severity, detail).
     - Threat map: assets → T# → L → I → score → band (from STEP 09).
  5. CONFIRM the snapshot 00-summary.md follows the report language (deterministic gate — L1 rule 9)
       USE TOOL tools/11-report/check-investigation-summary.py ARGS <snapshotName>/00-summary.md
       → IF NOT: WARNING "Snapshot 00-summary.md does not follow the orchestrator report language."
  6. REPORT STEP 11: PASS
END STEP
```

---

### SECTION 04-EXECUTION-FLOW

WRITE INFO: 3. EXECUTION FLOW
```
STEP 01 LOCATE FIREBASE SURFACES ──► STEP 02 ENUMERATE DEPENDENCIES ──► STEP 03 INVENTORY SECRETS
   ──► STEP 04 AUDIT DENY-BY-DEFAULT RULES ──► STEP 05 AUDIT BACKEND AUTHORIZATION
   ──► STEP 06 AUDIT INPUT VALIDATION ──► STEP 07 AUDIT SECRET LEAK
   ──► STEP 08 AUDIT PINNED DEPENDENCIES ──► STEP 09 SCORE THREAT MAP
   ──► STEP 10 SYNC RISK REGISTER ──► STEP 11 REPORT (snapshot + findings)
```

- Any `ABORT` stops the run immediately and reports the step + FEEDBACK.
- Any `CRITICAL`/`WARNING` finding is collected per step and reported; the run continues
  to the next step only to collect the full picture.
- The investigation is APPROVED only when the gate (STEP 11 gate + STEP 10 register rules)
  returns PASS for the project under investigation.
- STEP 11 RUNS REGARDLESS of the gate verdict: it materializes the immutable evidence
  (snapshot) of every run — compliant or not. The snapshot is written in the SAME formal
  language as this document (STEP blocks, USE TOOL, REPORT STEP NN).
- Remediation cycle: fix findings, then re-run from STEP 01 (never skip). A re-run MUST NOT
  be worse than the previous run (anti-regression), per `03-definitions` "audit cycle".

### SECTION 05-ENTRY-CONDITIONS-SOCRATIC-THE-GOLDEN-RULE

WRITE INFO: The orchestrator ABORTS if any condition is not correctly given:

- `--repo <path>` is a real directory. — MUST
- The repo is a project on the Firebase + Google Cloud stack (has at least one Firebase
  surface or a declared `01-tech-stack/` with dataconnect/firestore/filestorage). — MUST
- No other investigation run with the same `--ts` exists (idempotence). — MUST
- The register rules (risk/README.md §3) are readable before STEP 10 runs. — MUST

### SECTION 06-DETERMINISTIC-GATE-THIS-ORCHESTRATOR-S-OWN-CHECK

WRITE INFO: - Form gate: `deterministic/check.py <orchestrate-security-investigation.md>` validates that
  this document declares File header, purpose, Socratic flags, preconditions, the 11-step
  ordered invocation, per-step tools, severities, entry conditions, the snapshot report, and
  the register sync — no placeholders.
- Runtime driver: `deterministic/check.py --repo <path> [--ts YYYYMMDD-HHMMSS]` runs the
  investigation end-to-end, invoking the single-purpose tools per step, collecting findings,
  scoring threats, syncing the register, and materializing the snapshot.
- Exit 0 PASS / 1 FAIL. Probabilistic proposes (the threat model, the scoring weights);
  this deterministic gate guarantees (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: run the orchestrator's deterministic gate `deterministic/check.py` — exit 0 PASS / 1 FAIL.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
