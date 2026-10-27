---
name: akuri-verify
description: Gate-first verification for Akuri-OMA work. Use before declaring any change done, after edits, before a commit or pull request, or whenever the work must be proven: run the declared deterministic gate (astudio framework verify for an A3 target, oma_check for A2/A1 artifacts, adl_check or adl_plan for sketches, doc_check for functional documents, or the repository's own build, typecheck, lint and test commands), report PASS or FAIL with the exact command and exit code as evidence, and block "done" on any FAIL. Triggers: verificar, verificacion, gate, quality gate, comprobar que funciona, correr pruebas, run tests, before commit, is it done, no esta listo.
triggers:
  - verificar
  - verificacion
  - gate
  - quality gate
  - comprobar que funciona
  - correr pruebas
  - run tests
  - before commit
  - is it done
  - no esta listo
license: MIT
metadata:
  origin: ECC
  adapted-by: akuri-oma
  upstream: affaan-m/ECC@90606c8
  opencode/autoinvoke: "true"
---

# akuri-verify — the gate decides

Nothing is declared done until a deterministic gate passes (law of the gate,
`akuri-studio/00-philosophy/MANIFESTO.md`). The model does not grade its own
work: the engine runs the gate and reports PASS or FAIL.

## What I do

1. Identify the gates that apply to the artifact you touched.
2. Run each gate yourself, capture its exit code and output.
3. On FAIL, fix only what the gate reported and run the *same* gate again.
4. Report a verdict table with command evidence, and state what was **not**
   verified.

## When to use me

- After any edit, before saying "done", "listo" or "finished".
- Before a commit or a pull request.
- When a previous claim of success has no command output behind it.
- When a project ships a `check`/`verify`/`test` script and you have not run it.

## Gate selection (use the declared gate first)

| Artifact | Gate |
|---|---|
| A3 target (existing project/repo) | `astudio framework verify` for the declared target |
| A2 or A1 artifact (rule, page, module) | `oma_check` with the real checker, artifact and the checker's own arguments |
| ADL sketch (layout/page) | `adl_check`, and `adl_plan` when the plan itself is the artifact |
| Functional document (epic/transversal) | `doc_check` (`kind=transversal` or `kind=epic`) |
| Pseudocode/mechanism document | `pseudocode` syntax check |
| Code without an Akuri gate | the repository's own commands: build, typecheck, lint, tests |

If two gates apply, run both. Do not replace a failing gate with a passing
one. If no gate exists, say so explicitly and run the closest repository
command; "there is no gate" is a finding, not a pass.

## Procedure

1. **Locate the gate.** Read the project's `package.json` scripts, the A2
   ruleset, or the studio target config. Declare which gate you will run and
   why (explicit beats heuristic).
2. **Run it.** One module at a time: finish a module's operation and report
   before starting another.
3. **Capture evidence.** Keep the command, exit code, and the first failing
   lines. Truncate noisy output; never paste an entire log.
4. **Fix narrowly.** Change only what the failure names. Re-run the same gate.
5. **Repeat** until PASS or until the failure is outside your scope; in that
   case report FAIL and the blocker.
6. **Report.**

## Evidence report

```
VERDICT: PASS | FAIL
| gate | command | exit | result |
|---|---|---|---|
| ... | ... | 0/1 | PASS/FAIL |

Evidence: <first failing lines, or the PASS line>
Not verified: <what you could not run and why>
```

A PASS line without a command and an exit code is not evidence.

## Boundaries

- **Agent builds, human runs.** Verify at compile/build/test level. Never start
  or bind the application, never probe a running server; hand the operator the
  command to run.
- Do not weaken, skip or invert a gate to make it pass.
- Do not commit, push or deploy as part of verification unless explicitly asked.

## Anti-patterns

- "Tests pass" with no command output.
- Running lint because the tests failed.
- Declaring done after a code review or after reading the diff.
- Re-running only the fixed test instead of the declared gate.
- Hiding a FAIL behind a summary.

## Provenance

Adapted from ECC `skills/verification-loop` and `skills/eval-harness`
(MIT, affaan-m/ECC@90606c8), rewritten to be gate-first and deterministic for
Akuri-OMA. See `PROVENANCE.md`.
