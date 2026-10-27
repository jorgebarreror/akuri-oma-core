---
name: akuri-ficha
description: Turn exactly one selected backlog item into the Akuri-OMA en-curso ficha and verify its Definition of Ready. Use when the navigator has chosen one item and asks to detail it, when starting a story or task, or when .akuri/en-curso.md must be created or repaired. Creates the branch, writes the five-part ficha with 2-3 Given/When/Then acceptance criteria, the approved test list, ex-ante manual verification, scope, budget, the eight layers and justified_by, asks open questions instead of inventing, runs check.py start, and waits for human approval before any code. Writes no code and commits nothing. Triggers: ficha, en-curso, en curso, detallar historia, story ready, DoR, preparar historia, criterios de aceptación, acceptance criteria.
triggers:
  - ficha
  - en-curso
  - en curso
  - detallar historia
  - story ready
  - DoR
  - preparar historia
  - criterios de aceptación
  - acceptance criteria
license: MIT
metadata:
  origin: hola-ai + akuri-oma
  adapted-by: akuri-oma
  upstream: nschurmann/hola-ai@8601ef5
  opencode/autoinvoke: "false"
---

# akuri-ficha — one item, one branch, one ficha

The ficha is the temporary contract of **one** item. It is written before the
first test and dies when the branch drains. Start only when the navigator
invokes this skill. WIP = 1: if another ficha is `en-curso`, stop and close or
park it first.

## Preconditions

- Exactly one backlog item is selected by the navigator.
- The feature is `feature_ready`: six decisions, boundaries and cells declared.
  If it is not, stop and report the gap (R-W5).
- No other `.akuri/en-curso.md` is open.

## Steps

1. Create the branch `<id>-<slug>` from the declared `base`. The driver creates
   the branch; the agent still never commits.
2. Read the feature contract (`transversal` or `05-features`) and the current
   code. Fill the five parts from evidence, not from memory.
3. Write `.akuri/en-curso.md` with the frontmatter contract below and the five
   parts: **1** what exists today · **2** what must be said · **3** plan ·
   **4** layers · **5** evidence.
4. Anti-creativity rule: every consideration in part 2 ends in
   `→ previene: <failure>` or `→ capa: <layer>`. If it ends in neither, discard
   it: it is an idea, not a consideration.
5. If the item needs more than 3 acceptance criteria, do not bloat it: split it
   into new backlog items and continue with the first.
6. Run the Declaration of Ready gate:
   `python3 .akuri/tools/check.py --repo . start`.
   If it fails, fix the ficha, never the gate.
7. Present the ficha to the navigator for approval. The gate does **not**
   replace this approval: without it, do not write the first test.

## Frontmatter contract

```yaml
---
id: US-1
branch: us-1-x
base: main
status: ready
transversal: .akuri/docs/epics/<epic>/transversal-<feature>.md
advances: [03-PERSISTENCIA]
open_questions: []
acceptance:
  - {id: AC-1, given: <context>, when: <action>, then: <observable result>}
tests:
  - {name: <test name>, ac: AC-1, level: unit}
manual_verification:
  - {ac: AC-2, protocol: .akuri/work/manual/US-1.md}
scope: {paths: [app/], touches_shared: []}
budget: {max_files: 3, max_changed_lines: 50, max_attempts: 2}
dual_state: {record_status: mandatory, workflow_status: none}
audit_fields: full
layers:
  persistence: {na: true, reason: <why>}
  backend: {artifact: <what>, evidence: <how>, justified_by: [AC-1]}
  frontend: {artifact: <what>, evidence: <how>, justified_by: [AC-1]}
  ux: {na: true, reason: <why>}
  seed: {na: true, reason: <why>}
  tests-unit: {artifact: <test>, evidence: <red/green>, justified_by: [verification]}
  tests-integral: {na: true, reason: <why>}
  manual: {artifact: <protocol>, evidence: <signature>, justified_by: [verification]}
---

# US-1 — <title>

## 1. What exists today
<checked state, with file and line when it exists>

## 2. What must be said
- <consideration> → previene: <failure>
- <consideration> → capa: <layer>

## 3. Plan
1. <step without paths>
2. <step without paths>

## 4. Layers
<which layer and why; the detail lives in the frontmatter>

## 5. Evidence
<commands, results and signed manual verification>
```

## Hard limits

- Acceptance is a list of **2 to 3** items; each AC id is `AC-<n>`, and each
  `given`/`when`/`then` is at least 12 characters. `then` describes an observable
  result, never "works" or "ok".
- Every AC is covered by a `tests[].ac` or by `manual_verification` — declared
  now, not at the end.
- Plan is 1 to 5 steps, with no file paths and no code.
- `out_of_scope` is non-empty; `open_questions` is empty. Do not build with open
  ambiguity.
- `budget` ≤ 3 files, ≤ 50 changed lines, ≤ 2 attempts.
- Every non-`N/A` layer cites in `justified_by` the ACs that require it (or
  `verification` in the test layers). Omission is not `N/A`.
- Every added element after the foundation cites an AC (R-W18).

## Do not

- Write code, tests, or commit.
- Invent requirements or design what the feature contract does not declare.
- Start construction before human approval, even if `start` is PASS.

## Handoff

After approval, the construction skill (`akuri-tdd` or the harness pair flow)
executes the approved test list. The verification phase is `akuri-story-verify`;
the manual phase is `akuri-manual-protocol`.

## Report

```
FICHA: <id> on branch <branch>
AC: <n> | TESTS: <n> | MANUAL: <n>
START: PASS | FAIL (<codes>)
APPROVAL: waiting for the navigator
NEXT: akuri-tdd / pair on the approved list
```
