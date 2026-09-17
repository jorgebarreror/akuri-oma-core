# Orchestrator — Audit module (NestJS backend, audit-pipeline)

> File: examples/_conforming/orchestrate-audit-module.md
> Produced by: `how-to-write-a-orchestrator.template.md`
> Level: L4 (per-technology, nestjs) — a filled, gate-passing example of an authored ORCHESTRATOR
> in its AUDIT variant: it invokes SINGLE-PURPOSE deterministic audit TOOLS per step and closes
> with a deterministic gate — it does not construct code, it AUDITS an existing module.
> Reference implementation: `src/modules/00-audit/audit.module.orchestrator.md` (invesnetwork-backend).

## Fields

1. **topic-name** — `orchestrate-audit-module`.
   - The orchestrator that audits a module artifact-by-artifact in canonical order (L1 rule 10: gather only the docs that govern).
2. **kind** — `orchestrator`.
   - This form authors an orchestrator (composite audit action), not an atomic how-to.
3. **target-technology** — `nestjs`.
   - Governs the `invesnetwork-backend` NestJS instance (L4).
4. **composite-artifact** — a full module audit verdict: `PASS` when every step passes and the
   final gate is 0 critical / 0 warning / 0 mechanical INFO.
   - STEP 01 locate+read → STEP 02 domain → STEP 03 application → STEP 04 infrastructure →
     STEP 05 docs-existence → STEP 06 final gate → STEP 07 unit tests → STEP 08 docs-content.
5. **preconditions** — the ordered conditions that MUST hold before each step.
   - The module exists and is not empty under `src/modules/<supradomain>/<module-name>/` (STEP 01 entry gate).
   - The auditor has READ the module documentation (purpose/strategies/capabilities/warnings) so it
     knows WHAT it is auditing before it audits (STEP 01 action 4).
   - Each step's folder under `tools/<NN>-<verb>-<target>/` implements that step; the step's FIRST
     action is a `CONFIRM EXISTENCE` entry gate — `IF OK → CONTINUE` / `IF NOT → ABORT`.
   - The final gate `tools/audit-pipeline/audit-oma.ts` is available before STEP 06.
6. **ordered-invocation** — the canonical sequence of steps called, each mapping to a tool folder.
   - STEP 01 `tools/01-locate-the-module/` → STEP 02 `tools/02-audit-domain/` →
     STEP 03 `tools/03-audit-application/` → STEP 04 `tools/04-audit-infrastructure/` →
     STEP 05 `tools/05-audit-docs/` → STEP 06 `tools/06-final-gate/` →
     STEP 07 `tools/07-run-unit-tests/` → STEP 08 `tools/08-audit-docs-content/`.
   - Every action inside a step is one line: a VERB, its TARGET, optional ARGS; each action
     references its deterministic tool via `USE TOOL <path> ARGS <…>`.
7. **governing-rules-per-step** — the L4-rules bundled with each step.
   - naming, imports, code-docs, dual-status, soft-delete, no-put (PATCH), hexagonal
     (domain/application/infrastructure), cross-module (ports/tokens), pagination, swagger,
     zero-entities-in-infrastructure, test-coverage, audit-immutability, docs content —
     each step runs WITHIN these invariants (the invoked tools verify them; the orchestrator
     never re-states a rule as its author).
8. **deterministic-checker** — what the co-located `deterministic/check.py` enforces.
   - The orchestrator doc itself: header self-declaration, steps in order with `STEP <NN>`,
     `FOLDER`, `ARGS`, every action with `USE TOOL` + severity branches (`→ IF NOT: <SEVERITY>`),
     `REPORT STEP <NN>: PASS`, `END STEP`, and the execution flow; no placeholders;
     exit 0 PASS / 1 FAIL.
9. **probabilistic-proposer** — the instruction `probabilistic/propose.md` gives.
   - Derive, for each step, the SINGLE-PURPOSE tool per action from the target artifact type,
     then gate on the orchestrator checker.
10. **barrel-entry** — the one-line row this adds to the instance's `orchestrators/README.md`.
    - `| orchestrate-audit-module | audit an existing module artifact-by-artifact (STEP 01..08) against the AKURI-OMA rules, with a deterministic final gate | audit |`
11. **socratic-negotiation** — Socratic agent; aborts on invalid/missing conditions (golden rule).
    - ASK which module to audit (`<supradomain>/<module-name>`); accept ONLY valid options
      (module exists under `src/modules/`); any invalid or missing answer → ABORT (exit 1).
      Never invent/assume a module or an artifact.

## The orchestrator LANGUAGE (how our orchestrators speak)

Every step is a sequence of ACTIONS. Each ACTION is one line: a VERB, its TARGET, and optional
ARGS. Every ACTION ends with exactly two branches and a FEEDBACK to the user.

| Keyword | Meaning |
|---------|---------|
| `STEP <NN> <VERB> <TARGET>` | Declares an audit step. Runs in order. |
| `DESCRIPCION <text>` | What the step does, in one sentence. |
| `FOLDER <path>` | Tool folder that implements this step (`tools/NN-<verb>-<target>/`). |
| `ARGS <a> <b> …` | Input arguments the step needs. |
| `LOCATE <glob>` | Enumerate the matching artifacts. |
| `CONFIRM EXISTENCE OF <path>` | Entry gate: the path exists. |
| `CONFIRM NOT EMPTY <path>` | Entry gate: the path is not empty. |
| `CONFIRM <condition>` | Assert a condition on the artifacts. |
| `SET <var> = <value>` | Bind a context variable used by later steps. |
| `EXECUTE <command>` | Run an external deterministic command (gate, test runner). |
| `READ <path>` | Read a documentation file so the auditor is grounded in the module's declared intent. |
| `USE TOOL <path> ARGS <…>` | Run the SINGLE-PURPOSE deterministic tool for this specific check. |
| `FOR EACH <item> IN <list> DO … END` | Loop over a located list. |
| `IF OK → CONTINUE` | Branch taken when the action passes. |
| `IF NOT → <SEVERITY>` | Branch taken when the action fails. |
| `FEEDBACK "<message>"` | Message surfaced to the user for the failing branch. |
| `REPORT <VERDICT>` | Close the step with its verdict. |
| `END STEP` | End of the step definition. |

Severity levels (rule `audit-oma.ts`): `ABORT` stops the run (gate FAIL) · `CRITICAL` is a
finding (gate FAIL) · `WARNING` is a finding · `INFO` is advisory. The FIRST ACTION of every
step is a `CONFIRM EXISTENCE` entry gate: `IF OK → CONTINUE` / `IF NOT → ABORT`, always with a
FEEDBACK to the user.

## How we USE it (the form)

1. **STEP 01 LOCATE THE MODULE** — confirm the module exists and is not empty, `SET moduleRoot`,
   then `READ` its documentation so the auditor knows what it is auditing before STEP 02.
2. **STEP 02..05 / 08** — audit the module layer by layer (domain → application → infrastructure →
   docs-existence → docs-content). Each punctual action calls its SINGLE-PURPOSE tool:
   `USE TOOL tools/NN-…/check-<one-check>.ts ARGS <artifact>`; the tool returns PASS (0) / FAIL (1).
3. **STEP 06 RUN FINAL GATE** — `EXECUTE audit-oma.ts --module=<module-name>`; require
   0 critical / 0 warning / 0 mechanical INFO.
4. **STEP 07 RUN UNIT TESTS** — `EXECUTE jest <module-root> --silent`; require 0 failures.
5. **REPORT STEP <NN>: PASS** per step; any `ABORT` stops the run and reports the step + FEEDBACK.

## Deterministic gate
- run `deterministic/check.py <authored-orchestrator>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
- The authored orchestrator carries its own co-located tools under `src/modules/00-audit/tools/`
  (one SINGLE-PURPOSE tool per check) — a missing tool for a `USE TOOL` action is a visible gap.