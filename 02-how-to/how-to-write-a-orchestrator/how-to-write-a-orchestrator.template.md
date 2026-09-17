# Orchestrator — Fillable Form (template for authoring an orchestrator)

> File: you fill in the path of the NEW per-technology orchestrator you are authoring
> Produced by: `how-to-write-a-orchestrator.template.md`
> Level: L1 (tech-neutral) — this form produces the orchestrator form-mechanism; the authored
> orchestrator itself lives at L4 (per-technology, in the instance's `orchestrators/`).

Use this form to author a NEW **orchestrator** for a selected technology (NestJS, Angular, Flutter, ...).
An orchestrator does NOT construct by itself: it is a plan/pipeline that **verifies preconditions**,
then **invokes the how-tos** in canonical order and **assembles the composite action** — while
**bundling the governing rules** per step. It is the L4 citizen with the "assemble" office, sibling of
the Rule (invariant) and the How-To (atomic construction). Both orchestrators and how-tos conform
to L1 rule 9 (probabilistic proposes, deterministic guarantees). The authored orchestrator is
registered as a row in the instance's `orchestrators/` barrel, not in the global `02-how-to/`.

**Two conforming variants** (both fill this same form):
- **BUILD orchestrator** — invokes the atomic construction how-tos in canonical order and assembles
  a composite artifact (e.g. a complete principal entity). Conforming example:
  `examples/_conforming/orchestrate-create-catalog-entity.md`.
- **AUDIT orchestrator** — invokes SINGLE-PURPOSE deterministic audit TOOLS per step (one tool per
  specific check, `USE TOOL <path> ARGS <…>`) and closes with a deterministic gate; it audits an
  existing module artifact-by-artifact, it does NOT construct code. Its steps speak the formal
  mini-language (`STEP <NN> <VERB> <TARGET>` / `DESCRIPCION` / `FOLDER` / `ARGS` / `LOCATE` /
  `CONFIRM` / `SET` / `EXECUTE` / `READ` / `USE TOOL` / `FOR EACH … DO … END` /
  `IF OK → CONTINUE` / `IF NOT → <SEVERITY>` / `FEEDBACK` / `REPORT STEP <NN>: PASS` / `END STEP`).
  Conforming example: `examples/_conforming/orchestrate-audit-module.md`.

## Fields

1. **topic-name** — the kebab-case topic slug, stated as `orchestrate-<topic>` or `create-<principal-entity>`.
   - _fill here_
2. **kind** — MUST be `orchestrator` (this form only authors orchestrators; atomic how-tos use `how-to-write-a-how-to`).
   - _fill here_
3. **target-technology** — which stack this orchestrator governs (L4, per-technology): nestjs, angular, flutter, ...
   - _fill here_
4. **composite-artifact** — the complete result this orchestrator assembles (e.g. a complete principal entity `user` in a NestJS module).
   - _fill here_
5. **preconditions** — the ORDERED conditions that MUST hold BEFORE the orchestrator runs, and that MUST hold before EACH invoked step ("no use case without a module"; "no controller without a use case").
   - _fill here_
6. **ordered-invocation** — the CANONICAL sequence of atomic how-tos this orchestrator calls, in strict order; each entry names the how-to step AND the artifact it constructs; the sequence gives uniformity.
   - _fill here_
7. **governing-rules-per-step** — the L4-rules that bundle with each invoked step (naming, imports, code-docs, dual-status, soft-delete, no-put, hexagonal, cross-module); the step RUNS WITHIN these invariants. This proves the orchestrator "bundles rules per step".
   - _fill here_
8. **deterministic-checker** — what the co-located `deterministic/check.py` must enforce (preconditions present and non-empty; ordered-invocation present; governing-rules present; header; no placeholders; exit 0 PASS / 1 FAIL).
   - _fill here_
9. **probabilistic-proposer** — the instruction `probabilistic/propose.md` gives (the AI prompt that derives the ordered invocation from the target entity's needs, then gates on the checker).
   - _fill here_
10. **barrel-entry** — the one-line entry this orchestrator adds to the instance's `orchestrators/README.md` (the topic table).
    - _fill here_
11. **socratic-negotiation** — EVERY orchestrator MUST be a **Socratic agent**: it solicits its
    required conditions of entry from the user, accepts ONLY valid options, and **ABORTS if any
    condition is not correctly given** (the golden rule). It never invents or assumes an input.
    Declare the exact questions asked (the valid answer sets) and the abort behavior.
    - _fill here_

## Socratic negotiation + golden rule (TRANSVERSAL — applies to EVERY orchestrator)

The orchestrator is a **Socratic agent**: before assembling anything it solicits the required
conditions of entry, then tests whether they are SUFFICIENT. **The golden rule: if the initial
conditions are not correctly given, simply ABORT** — no partial proceed, no invention, no assumption.

- ASK for each required condition of entry (instance, module name, entity, target, ...).
- Accept ONLY the valid options (the declared valid set); an invalid or missing answer → **ABORT (exit 1)**.
- After gathering, run the sufficiency test (the co-located `deterministic/check.py` with those
  gathered values). If it exits 0 the conditions were sufficient → proceed. Else → ABORT.
- A checker that is silent when conditions are missing, or that accepts invalid/made-up values,
  is NON-CONFORMANT and fails.

## Deterministic gate

- run `deterministic/check.py <authored-orchestrator>` — exit 0 PASS / 1 FAIL. Every authored orchestrator
  must carry: preconditions + ordered-invocation + governing-rules-per-step + the three co-located
  mechanism pieces (template + `deterministic/check.py` + `probabilistic/propose.md`); a missing piece
  is a **visible gap** and fails. **It must ALSO evidence Socratic negotiation + the abort-on-invalid
  golden rule** (the socratic-negotiation field above); a checker that does not abort on invalid/
  missing conditions fails the meta-check.

## Recipe (one line)

To add an orchestrator: name it `orchestrate-<topic>` (or `create-<principal-entity>`), declare its
target-technology + composite-artifact + preconditions + ordered-invocation + governing-rules-per-step,
make it a Socratic agent that aborts on invalid/missing conditions, co-locate the deterministic
checker and the probabilistic proposer, and register it in the instance's `orchestrators/README.md`.
For the AUDIT variant, add a `deterministic/check.py` for the orchestrator doc itself and declare in
`ordered-invocation` the tool folder per step (`tools/<NN>-<verb>-<target>/`), one SINGLE-PURPOSE
tool per action via `USE TOOL <path> ARGS <…>`, closing with the deterministic gate.