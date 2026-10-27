---
name: akuri-tdd
description: Test-first implementation against the repository's own runner. Use when implementing a feature or a fix that has a deterministic test runner (Jest, Vitest, Bun test, pytest, go test, PHPUnit, JUnit, cargo test), when the user asks for TDD or test-first, or when a bug needs a reproducing test before the fix. Detects the runner instead of inventing one, writes a red test that fails for the right reason, implements the minimal change, reruns the gate, and reports evidence. Triggers: TDD, test first, test-first, prueba que falla, reproducing test, write tests, agregar pruebas.
triggers:
  - TDD
  - test first
  - test-first
  - prueba que falla
  - reproducing test
  - write tests
  - agregar pruebas
license: MIT
metadata:
  origin: ECC
  adapted-by: akuri-oma
  upstream: affaan-m/ECC@90606c8
  opencode/autoinvoke: "true"
---

# akuri-tdd — red, green, gate

Test-first is a tool, not a ritual. It applies when the repository already has a
runner; otherwise this skill stops and reports instead of inventing one
(explicit beats heuristic).

## What I do

1. Detect the test runner and the test layout that already exist.
2. Write one test that expresses the missing behavior and run it: it must FAIL
   for the expected reason.
3. Implement the minimal change, run the test until it PASSES.
4. Refactor with the suite green.
5. Run the declared verification gate and report evidence.

## When to use me

- A feature or fix is small enough to express as a behavior.
- A bug report needs a reproducing test before any fix.
- The user asks for TDD, test-first, or asks you to prove the behavior.
- The repository has tests and a command that runs them.

Do **not** use me when:

- There is no runner and the user did not ask to introduce one. Stop and report.
- The work is a refactor with no behavior change: use the existing tests as the
  gate and keep them green.
- The change is configuration, documentation or an artifact with its own
  deterministic gate.

## Step 0 — detect, do not invent

Read the repository, do not assume:

```bash
# what the project declares
cat package.json 2>/dev/null | sed -n '/"scripts"/,/}/p'
ls pytest.ini pyproject.toml go.mod Cargo.toml composer.json pom.xml build.gradle 2>/dev/null
```

Use the repository's own command (`npm test`, `pnpm test`, `bun test`, `pytest`,
`go test ./...`, `cargo test`, `phpunit`, `mvn test`). If two runners disagree,
ask which one is authoritative; do not add a third.

## Procedure

1. **Pick one module.** One module and one behavior at a time; finish and report
   before starting the next.
2. **Write the test.** Name it by behavior, not by implementation. Keep it
   deterministic: no network, no clock dependence, no shared state.
3. **Run it and read the failure.** A test that fails for the wrong reason is not
   red; fix the test first.
4. **Implement the minimum.** No speculative abstractions, no unrelated edits.
5. **Run it again.** The new test passes and the existing suite stays green.
6. **Refactor.** Improve names and structure with the suite green.
7. **Run the gate.** Build, typecheck, lint and tests, or the Akuri gate that
   applies to the artifact. Use `akuri-verify` for the evidence format.
8. **Report** test names, commands and exit codes.

## Evidence report

```
MODULE: <name>
RED:   <test name> — <command> — exit 1 — expected failure: <reason>
GREEN: <test name> — <command> — exit 0
SUITE: <n passed> / <n failed>
GATE:  <command or Akuri gate> — PASS
NOT RUN: <what and why>
```

A test count without the command and exit code is not evidence.

## Boundaries

- Do not add a test framework, coverage tool or CI step unless explicitly asked.
- Do not lower coverage thresholds, skip tests or tag them `only`/`skip` to pass.
- Do not start the application or probe a running server (agent builds, human
  runs). Use unit, integration at build level, or the project's headless runner.
- Do not rewrite unrelated tests to accommodate the change; if an existing test
  is wrong, report it and fix it as its own change.

## Provenance

Adapted from ECC `skills/tdd-workflow` (MIT, affaan-m/ECC@90606c8), rewritten
for Akuri-OMA: runner detection is mandatory, gates replace the fixed coverage
target, and runtime execution is left to the operator. See `PROVENANCE.md`.
