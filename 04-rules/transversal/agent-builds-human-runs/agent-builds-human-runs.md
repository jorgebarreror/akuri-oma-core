# Rule — Agent Builds, the Human Runs

> File: 04-rules/l1/transversal/agent-builds-human-runs/agent-builds-human-runs.md
> Produced by: `how-to-write-a-rule.template.md` (02-how-to/how-to-write-a-rule)
> Level: L1

## Fields

1. **level** — the level of authority that owns the rule
   - L1 (principles/methodology): transversal, governs EVERY instance and
     technology in the system (Nest, Angular, Flutter, …). It protects the
     boundary between the AI agent and the human operator.

2. **category** — transversal | specific + the instance/technology it governs
   - transversal — crosses all layers and technologies. It is an operational
     rule for how an AI agent interacts with the machine, not a property of any
     single technology or instance.

3. **scope** — the set of cases it covers and what it does NOT cover
   - Covers: every change the agent makes that could be verified by compiling,
     building, or running — and every verification action the agent might take.
   - Does NOT cover: the operator's own behavior (the human runs and probes
     freely); does not forbid the agent from writing integration/e2e test code
     that the operator runs later.

4. **normative** — ONE MUST / MUST NOT / MAY / ONLY-FOR statement per line
   - The agent MUST verify any change via the declared compile/build gate of the
     technology (`tsc --noEmit`, `nest build`, `ng build`, `flutter analyze`,
     `flutter build`) and confirm exit 0 — and nothing else is required. — MUST
   - The agent MUST NOT start, run, or probe the application to verify behavior
     (no `npm run start`, no live HTTP/curl checks, no boot assertions). — MUST NOT
   - The agent MUST NOT attempt to bind or start any process on the predefined
     dev port of the instance (e.g. `3000` for the backend, `4200` for the
     frontend): the operator ALWAYS runs the app on that port, so any attempt
     either fails with `EADDRINUSE` or fights the operator's live process. — MUST NOT
   - The agent MUST clean up every temporary artifact it created for
     verification (sandbox modules, scaffolded files, wiring edits) before
     finishing, returning the workspace to its prior state except the intended
     change. — MUST
   - For a change with no compile/build gate (docs, specs), the agent MUST run
     that artifact's co-located deterministic checker instead — still without
     runtime probing. — MUST

5. **deterministic** — co-located deterministic/check-agent-builds-human-runs.py
   - Co-located `deterministic/check-agent-builds-human-runs.py` greps the
     agent's preceding command log for runtime probes / port binds (patterns:
     `nest start`, `curl localhost:`, `:3000`, `:4200`, `e2e:open`) and exits
     0 PASS only when the verification was compile/build/deterministic-check
     driven and the workspace is clean.

6. **probabilistic** — co-located probabilistic/propose-agent-builds-human-runs.md
   - Co-located `probabilistic/propose-agent-builds-human-runs.md` prompts the
     agent to pick verification via the compile/build gate, and warns it away
     from runtime probing and the predefined dev port.

7. **map** — canonical audit rule(s) that own this guarantee
   - Mapped to the agent-operating-boundaries invariants in the L1 principles
     battery (`01-principles/03-rules.md` §5 "Agent Operating Boundaries").

## Deterministic gate
- run `deterministic/check-agent-builds-human-runs.py <change-log>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).