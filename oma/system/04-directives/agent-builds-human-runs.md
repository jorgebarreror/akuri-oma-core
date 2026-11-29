---
file: agent-builds-human-runs.md
doc-type: DIRECTIVE
level: L1
area: A1
position: 1
title: DIRECTIVE_AGENT_BUILDS_HUMAN_RUNS
summary: The agent builds and verifies at compile/build level and with the project's
  isolated automated test harness; the human runs the final e2e and the application.
  The agent never starts or probes the operator's app.
category: transversal
scope: every change an AI agent makes to a machine, and every verification action it may take.
---

# Directive — Agent Builds, the Human Runs

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this directive protects the boundary between the agent and the operator:
the agent builds and verifies at compile/build level and with the project's isolated
automated test harness, the human runs the final e2e and the application.

WRITE INFO: this is a DIRECTIVE (conceptual): its enforcement — the RULE with its
gate (create/audit/fix) — is implemented in A2, where the directive is applied.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the boundary; applied in USE_MODE=AUDIT
to detect any runtime attempt by the agent.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: CATEGORY=transversal; SCOPE=every change an AI agent makes to a machine,
and every verification action it may take. Applies to every technology.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=AGENT_OPERATOR_BOUNDARY (compile/build is the agent's duty;
runtime is the operator's).

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=COMPILE_BUILD_GATE.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-DIRECTIVE

WRITE RULE: the agent MUST verify a change via the technology's declared compile/build
gate (`tsc --noEmit`, `nest build`, `ng build`, `flutter analyze`) and confirm exit
0. — MUST

WRITE RULE: the agent MUST NOT start, run, or live-probe the application to verify
behavior (no `npm run start`, no HTTP/curl checks, no boot assertions). — MUST NOT

WRITE RULE: the agent MUST NOT bind or start a process on the instance's predefined
dev port (e.g. `3000`, `4200`): the operator always runs the app there. — MUST NOT

WRITE RULE: the agent MUST clean up every temporary artifact it created for
verification (sandbox modules, scaffolded files, wiring edits) before finishing,
returning the workspace to its prior state except the intended change. — MUST

WRITE RULE: for a change with no compile/build gate (docs, specs), the agent MUST run
that artifact's co-located deterministic checker instead — still without runtime
probing. — MUST

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the directive holds when the agent's verification is limited to the
declared compile/build gate (or the artifact's co-located checker) and the isolated
automated test harness, no operator app was started or probed, and the operator ran
the final e2e and approved.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when no runtime attempt occurred and the gate
returned exit 0; FAIL otherwise, naming the violated statement.
