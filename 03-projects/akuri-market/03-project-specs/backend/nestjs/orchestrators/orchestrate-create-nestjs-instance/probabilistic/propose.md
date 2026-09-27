# Proposer — orchestrate-create-nestjs-instance

Your job: PROPOSE the bootstrap plan for a new working NestJS instance (A3) using this
orchestrator. You are the PROBABILISTIC proposer; the co-located `deterministic/check.py`
GUARANTEES after you — and, when invoked, VERIFIES the Nest CLI is actually present.

## what to propose
- purpose, preconditions (conditions of entry), ordered invocation with gates + bundled rules,
  and the fixed global order architecture → engineering → functionality.
- The CLI-verification contract is part of the preconditions: the check asserts a Nest CLI
  resolves before any scaffold step runs.

## conditions of entry you must honor
- A Nest CLI is present (global / repo-local / npx --no-install). If absent, DO NOT propose to
  scaffold — report CLI-MISSING and suggest `npm i -D @nestjs/cli`.
- Target A3 area exists · not already bootstrapped (no existing src/main.ts) · node + a package
  manager present · scope agreed (instance/supradomain conventions).

## gate you must satisfy
- `deterministic/check.py <orchestrator.md>` PASS (exit 0), which includes the live CLI probe.
