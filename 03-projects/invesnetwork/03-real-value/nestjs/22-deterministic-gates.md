# Deterministic Gates (Automated Quality Verification)

## What it is

A system of **automated checks that verify code quality, structure, and behavior** without human judgment. Every standard in the system has a corresponding "gate" — a script that runs and returns PASS or FAIL. If the gate fails, the code doesn't ship.

## What it does

Three types of gates coexist:

| Gate Type | What it checks | Example |
|-----------|---------------|---------|
| **Structure checker** | WHERE things live (file placement, naming) | "Does the controller file exist in the right folder?" |
| **Connection checker** | Wiring and dependencies (no dangling references) | "Does the module import the correct ports?" |
| **Behavior gate** | Expected outputs for given inputs | "Does the use case return the correct result?" |

### Gate examples

- `check-controller-split`: Are controllers split by concern (CRUD, lifecycle, operation)?
- `check-dual-status`: Do entities have both recordStatus and workflowStatus?
- `check-cross-module-imports`: Does the module only import through ports?
- `check-idempotency`: Is the idempotency engine properly wired?
- `check-entity-profiles`: Do entities with profiles follow the declared rules?

## How it's implemented

1. **Gate scripts** live in `tools/audit-pipeline/rules/` (TypeScript files)
2. **audit-oma.ts** orchestrator runs all relevant gates for a module
3. Each gate reads the module's source code and checks structural or behavioral rules
4. Gates return structured results: `{ pass: boolean, findings: Finding[] }`
5. **Severity levels**: ABORT (blocks deployment), CRITICAL (must fix), WARNING (should fix), INFO (awareness)
6. **Jest tests** serve as behavior gates — co-located with the code they verify

### How gate verification works

1. Developer runs `audit-oma.ts --module=properties`
2. Orchestrator identifies all rules that apply to the properties module
3. Each rule's gate script runs against the source code
4. Results are aggregated: 0 critical, 0 warnings → PASS
5. If any critical finding → FAIL, deployment blocked

## Why it matters

- **No subjective reviews**: "It works" is verified by a script, not an opinion
- **Consistency**: Every module is held to the same standards
- **Early detection**: Issues are caught during development, not in production
- **Documentation**: Gates serve as executable documentation of standards
- **CI/CD integration**: Gates run automatically in the build pipeline

## Technical reasons

- TypeScript gate scripts can analyze source code programmatically
- Structured findings (file:line, severity) make issues actionable
- The orchestrator pattern means gates are composable and extensible
- Co-located Jest tests verify behavior without external test infrastructure
- Exit codes (0=PASS, non-zero=FAIL) integrate with any CI system
