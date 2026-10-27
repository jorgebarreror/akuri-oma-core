---
name: akuri-story-verify
description: Build and run the verification and validation mechanism for one Akuri-OMA story. Use when a story is built and must be proven, before closing the ficha or the branch, or when the navigator asks whether the acceptance criteria are met. Maps every acceptance criterion to an automated test or a signed manual protocol, checks test integrity (red-first, expected value from the AC), closes the durable history entry (on-course, report with every attempt, protocol and audited manual test), runs check.py scope, history and done, requires a security review for auth, iam, permissions, upload, payments or PII, and reports PASS or FAIL with command and exit code. Blocks done on any FAIL. Never commits. Triggers: verificar historia, story verify, validar cumplimiento, AC compliance, DoD, cerrar historia, check done, evidencia, definition of done.
triggers:
  - verificar historia
  - story verify
  - validar cumplimiento
  - AC compliance
  - DoD
  - cerrar historia
  - check done
  - evidencia
  - definition of done
license: MIT
metadata:
  origin: hola-ai + akuri-oma
  adapted-by: akuri-oma
  upstream: nschurmann/hola-ai@8601ef5
  opencode/autoinvoke: "false"
---

# akuri-story-verify — the evidence decides

A story is done only when its gates re-run green and the human approves (R-W14).
Start only when the navigator invokes this skill. The model does not grade its
own work: the checker runs and returns PASS or FAIL.

## 1. The AC → evidence matrix

Read `.akuri/on-course.md` and build one row per acceptance criterion:

| AC | Evidence | Kind | Command / protocol |
|---|---|---|---|
| AC-1 | <test name> | automated | <exact command> |
| AC-2 | <protocol> | manual | `.akuri/work/manual/<id>.md` |

Rules:

- Every AC has exactly one primary evidence; no AC may be uncovered.
- An AC that can be automated is a test, not a manual step.
- A manual AC points to a protocol created by `akuri-manual-protocol` and signed
  by the navigator. The signature is evidence, not a promise.
- The expected value in a test comes from the acceptance criterion, **never**
  computed with the same logic as the code (anti-tautological green).
- A new test must have recorded its red before the implementation (R-W8). A test
  is never modified, skipped or deleted to pass (R-W9); a wrong test is fixed in
  its own change.
- Tests exercise behavior through the public interface, not internal details.

## 2. Scope and integrity

Run the changeset gate:

```bash
python3 .akuri/tools/check.py --repo . scope
```

It checks C01 (touched files ⊆ `scope.paths` ∪ `touches_shared` ∪ the allowlist)
and C09 (current branch matches the ficha). A diff that mixes items or exceeds
the budget stops here (R-W11, R-W13, R-W19).

Before running it, stage the new files with `git add` (staging is not
committing): the gate reads untracked files individually, but an explicit index
keeps the changeset reviewable. The gate ignores `__pycache__` and `.pyc`; the
manual protocol under `.akuri/work/manual/` is an exempt work artifact, not
product scope.

## 3. Security

If the scope touches authentication, IAM, permissions, uploads, payments or PII,
invoke `akuri-security-review` and register the review in the evidence (R-W12).
A story in those areas without a registered review is not done.

## 4. Closing

Run the closing gate:

```bash
python3 .akuri/tools/check.py --repo . done
```

It re-executes the declared `gates[]`, re-runs `scope`, and checks D01-D10:
status done, AC coverage, test/manual evidence, branch and diff, reviewer
provider different from the builder (or a declared exception), signed approval,
every `Decided:` line backed by a rule or `no-rule`, handover when parked, slice
coverage with `justified_by` (R-W17, R-W18) and the complete history entry (R-W20).

If the project has its own build, typecheck, lint and tests, run them too and
record the exact command and exit code. Use `akuri-verify` for the generic
evidence format.

## 5. Close the history entry

`akuri-ficha` opened `.akuri/history/<epic>/<id>-<slug>/`. At close, complete it:

- copy the final `.akuri/on-course.md` into the entry as `on-course.md`;
- finish `report.md`: `outcome: done | parked | abandoned`, `closed`, **Built**
  (layer → artifact and files), **Gates** (every command → its exit code),
  **Attempts** (all of them, including failed attempts that changed no code),
  **Decisions** and **Open issues**;
- `protocol.md` and `manual-test.md` must exist when the ficha declares a manual
  AC; the manual test is the audited proof that the protocol was fulfilled.

Run:

```bash
python3 .akuri/tools/check.py --repo . history
```

`done` requires a valid entry (D10): no history, no done.

## 6. Independent review

The review of a story is done by another provider in a clean context; a model
that just wrote the code is the worst reviewer of that code. Do not self-review
and do not replace the review with a summary.

## 7. Report

```
VERDICT: PASS | FAIL
| AC | evidence | kind | result |
|---|---|---|---|
| AC-1 | <test> | automated | PASS (exit 0) |
| AC-2 | <protocol> | manual | signed <who> <when> |
SCOPE: PASS | FAIL (<codes>)
HISTORY: PASS | FAIL (<codes>)
DONE: PASS | FAIL (<codes>)
SECURITY: reviewed (id) | not applicable
NOT VERIFIED: <what and why>
```

A PASS without a command and an exit code is not evidence.

## Do not

- Weaken, skip or invert a gate to make it pass.
- Declare done from a diff review or a test name.
- Commit or push; propose the message and hand it to the navigator.
