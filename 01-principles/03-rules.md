# Rules — The Bricks of the System

> File: 01-principles/03-rules.md
> Position: the fourth document. HOW things are done, by rule. Rules are one of the three
> L4 citizens (Rule · How-To · Orchestrator) — see methodology §3bis.

## 1. What a Rule Is

A rule is a single, atomic **invariant** — a normative statement of what must (or must not)
happen. It is `MUST` wherever it applies; a rule that is not MUST is not a rule. It can be
prose or a reference to a deterministic tool.

- A rule **governs** (constrains), it does NOT construct. Construction is the office of the
  **how-to**; assembling complex construction is the office of the **orchestrator**. A rule,
  a how-to, and an orchestrator live at the SAME level (L4 per-technology) as citizens with
  distinct offices.
- **The frontier of offices**: a rule is NEVER used directly by an orchestrator. The flow is
  strictly `orchestrator → invokes → how-to → runs-within → rule`. An orchestrator bundles
  the governing rules per step (the step RUNS WITHIN them); it never calls a rule's gate as
  a step of its own. The only checker an orchestrator owns is its own `deterministic/check.py`.
  See `02-methodology.md` §3bis and the glossary terms `how-to` / `orchestrator`.
- Each rule declares its **level of authority** (L1..L5) and its **scope**.
- State it as **one line**; mark it `MUST / MUST NOT / MAY / ONLY-FOR`.
- **Prefer the tool-reference for standard work**: a template/script guarantees and spares words; use prose only for the exceptional.
- **Every rule declares its gate** (rule 9): architecture (structure-checker), engineering (connection-checker), test (behavior-gate), or a combination. The gate is the deterministic guarantee of that rule.
- Rules **may coexist and contradict** each other (e.g. `UPPER_SNAKE` vs `snake_case`) — the user/context selects ONE per situation; that is NOT a model bug. What never competes is the **level of authority**.
- **When invoked within a how-to/orchestrator, the governing rules are BUNDLED with the step**
  (rule 9 / methodology §3bis): a construction step runs inside the module/instance invariants.

## 2. Storage — one rule per folder, with its compliance modes co-located

A rule lives in its own folder `04-rules/<level>/<layer>/<tech>/<rule>/`, grouped by level (technology → instance → module), mirroring the tech-stack. Each folder carries the rule and BOTH compliance modes together:

```md
<rule>/
├── <rule>.md              the rule: one normative statement
├── probabilistic/         how the AI PROPOSES compliance
│   └── propose-<rule>.md    (the proposer prompt)
└── deterministic/         how the script GUARANTEES compliance
    └── check-<rule>.py       (validator: exit 0 PASS / 1 FAIL)
```

- **Proximity**: the guarantee sits next to what it guarantees. A rule folder missing either mode is a **visible gap**. — MUST
- The `## Deterministic Guarantee` / `## Probabilistic Proposer` prose sections are optional elaboration; the mechanical guarantee is the co-located checker.

## 3. Rules Compose Into Two Pipelines (the same bricks)

- **Build pipeline**: the ordered ladder that ASSEMBLES a slice — `analyze → scaffold → generate → connect → test`. Each step is gated by its `check-*.py`.
- **Audit pipeline**: the same bricks, now as auditors, VERIFYING the built result across the whole tree.
- **Fix pipeline**: build-then-reverify over the same bricks, applied when an audit step fails.

A single rule proposes during build and guarantees during audit — the materialization of L1 rule 9.

### Two moments of guarantee (the rule's report happens in the audit, not in the orchestrator)

A rule is NEVER executed by an orchestrator or by a how-to. During the build, the how-to
CONSTRUCTS the artifact within the rule's invariant, and the how-to's OWN gate verifies the
individual artifact. The rule's own `check-<rule>.py` runs later, in the audit pipeline, as
an auditor over the whole built tree, and reports exit 0/1 per rule. The orchestrator
reports steps; the audit reports rules. A step that only verifies without constructing is
not a how-to — it is the orchestrator's own gate or an audit-pipeline step (auditing IS
verifying rules; a verification with no rule has no criterion). See `02-methodology.md` §3bis.

## 4. The First Rule of a Technology

Its `canonical-files.md` whitelist — the files/folders the tech owns, never renamed, never reported as naming violations. Renaming a technology-native or corpus file is a violation of the whitelist, not a naming rule.

## 5. Agent Operating Boundaries — the agent builds, the human runs

> Formal rule artifact (co-located proposer + deterministic gate):
> [`../04-rules/l1/transversal/agent-builds-human-runs/`](../04-rules/l1/transversal/agent-builds-human-runs/).

Rules governing how an AI agent interacts with the machine it changes. They are transversal (L1): they apply to every technology and every instance (Nest, Angular, Flutter, …) because they protect the boundary between the agent and the operator.

- The agent MUST NOT attempt to run or start the application on the predefined dev port (e.g. `3000`, `4200`, `8080`) — the operator is ALWAYS running the app on that port, so the attempt fails with `EADDRINUSE` or, worse, fights the operator's process. — MUST (do not bind/start on the predefined port)
- The agent MUST NOT verify behavior at runtime by booting or live-probing the application (start, HTTP `curl`, watchers). Runtime verification is the operator's job, in a separate terminal; even on a free port it is not needed for the agent's duty. — MUST NOT
- The agent's verification duty ends at **compile + build**: run the tech's declared gate (`tsc --noEmit`, `nest build`, `ng build`, `flutter analyze`/`flutter build`) and confirm exit 0. — MUST
- If a change's gate is not a compile/build-able artifact (docs, specs), the agent's duty is the co-located deterministic checker of that artifact; still no runtime probing. — MUST
- The agent MUST clean up any temporary module/artifact it used for verification (sandbox modules, wiring edits) before finishing, leaving the workspace as found except the intended change. — MUST

## References

- Heart: `00-akuri-oma-system.md` (rules 8, 9) · Metamodel: `01-metamodel.md` §2–3
- Guideline (form-template): `../02-how-to/how-to-write-a-rule/`
- Glossary: `../03-definitions/rule.md`, `../03-definitions/override.md`