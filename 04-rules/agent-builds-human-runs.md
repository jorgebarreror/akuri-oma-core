# Rule — Agent Builds, the Human Runs

> Level: L1 · Category: transversal · Scope: every change an AI agent makes to a machine, and every verification action it may take.

The agent builds and verifies at compile/build level; the human runs and probes
the running application. The agent never starts or binds the app.

- The agent MUST verify a change via the technology's declared compile/build gate
  (`tsc --noEmit`, `nest build`, `ng build`, `flutter analyze`) and confirm exit 0. — MUST
- The agent MUST NOT start, run, or live-probe the application to verify behavior
  (no `npm run start`, no HTTP/curl checks, no boot assertions). — MUST NOT
- The agent MUST NOT bind or start a process on the instance's predefined dev port
  (e.g. `3000`, `4200`): the operator always runs the app there. — MUST NOT
- The agent MUST clean up every temporary artifact it created for verification
  (sandbox modules, scaffolded files, wiring edits) before finishing, returning
  the workspace to its prior state except the intended change. — MUST
- For a change with no compile/build gate (docs, specs), the agent MUST run that
  artifact's co-located deterministic checker instead — still without runtime
  probing. — MUST