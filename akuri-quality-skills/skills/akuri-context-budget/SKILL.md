---
name: akuri-context-budget
description: Context economy for long Akuri-OMA sessions. Use when a session grows long, crosses task phases, repeats itself, slows down, or approaches the context window, and whenever durable knowledge must survive compaction. Keeps always-loaded instructions lean, loads skills and files on demand, prefers graph and targeted reads over dumping trees, persists decisions and open issues to akuri-brain instead of chat, and compacts at logical boundaries. Triggers: contexto, context window, compactar, compaction, sesion larga, se esta olvidando, resume, handover, memoria, token budget.
triggers:
  - contexto
  - context window
  - compactar
  - compaction
  - sesion larga
  - se esta olvidando
  - resume
  - handover
  - memoria
  - token budget
license: MIT
metadata:
  origin: ECC
  adapted-by: akuri-oma
  upstream: affaan-m/ECC@90606c8
  opencode/autoinvoke: "true"
---

# akuri-context-budget — spend context like a budget

Context is the scarcest resource of a session. Instructions, skill catalogs,
tool schemas and raw outputs all compete for it; what is not persisted is lost.

## What I do

1. Reduce the always-loaded surface (instructions, duplicated rules, catalogs).
2. Load knowledge on demand instead of up front.
3. Persist durable facts to `akuri-brain` at phase boundaries.
4. Compact only at a boundary where the next phase does not need the old detail.
5. Delegate broad exploration and return a summary, not a transcript.

## When to use me

- The session is long or has already crossed a phase (research, plan, build,
  verify).
- Answers repeat, drift or forget earlier decisions.
- A large instruction file, skill catalog or MCP tool set is always loaded.
- You are about to compact, hand over, or switch to an unrelated task.
- A tool returns a large payload (log, tree, query result, diff).

## Budget rules

| Payload | Rule |
|---|---|
| Always-loaded instructions | One source per rule; no duplicated AGENTS.md blocks |
| Skills | Load by name on demand; never enable the whole catalog for one task |
| Code | Graph first (`search_graph`, `trace_path`, `get_code_snippet`); read ranges, not trees |
| Commands | Cap output (`sed -n`, `head`, `--quiet`); capture the exit code and the first failure |
| Diffs | Review the diff, then the touched callers, not every caller |
| Tool schemas | Keep only the MCP servers the task needs enabled |
| Chat history | Not a store: decisions go to memory, not to "remember this" |

## Procedure

1. **Measure by symptom.** Repetition, contradiction, lost decisions and slower
   answers are the signals; do not guess token counts.
2. **Prune.** Remove duplicated instructions, unused skills, and MCP servers that
   are irrelevant to the task. Declare what you disabled.
3. **Persist before you compact.**
   - Durable decision or fact: `memory_write` (or `raw_capture` for speed).
   - End of a phase or session: `handover_generate` with Context, Done,
     Decisions, Open Issues, Next Steps.
   - Stable agent-level guidance: `update_agent_context`.
   - Reusable workflow discovered in the session: `skill_extract`.
4. **Compact at the boundary.** After exploration and before execution, or after
   a verified milestone. Never mid-implementation.
5. **Reload narrowly.** On resume, `handover_latest` / `get_context_snapshot`
   plus `memory_search` for the specific topic; do not replay the session.
6. **Delegate breadth.** Send tree-wide exploration to a scout/verify subagent
   and require a bounded summary with file paths; keep the raw search out of the
   main context.

## What must survive

- The goal and the acceptance gate.
- Decisions already made, with the reason.
- Open issues, blockers and who owns them.
- Exact commands and paths needed to continue.
- Anything that cost more than a few tool calls to discover.

## What must not survive

- Raw logs, full diffs, directory dumps and repeated tool output.
- Superseded plans and abandoned approaches, unless the reason matters.
- Secrets, tokens and personal data (never persist these).

## Report

```
CONTEXT ACTION: prune | persist | compact | delegate
DROPPED: <what and why>
PERSISTED: <memory / handover / agent context>
RELOAD: <handover_latest | memory_search "topic">
NEXT PHASE: <phase and its gate>
```

## Anti-patterns

- Loading every skill "just in case".
- Re-reading the repository instead of querying the graph.
- Pasting a whole log to prove a one-line failure.
- Keeping decisions only in the conversation.
- Compacting in the middle of a change and losing the diff rationale.
- Duplicating the same rule in AGENTS.md, a skill and an MCP instruction.

## Provenance

Adapted from ECC `skills/strategic-compact` and `docs/token-optimization.md`
(MIT, affaan-m/ECC@90606c8), rewritten for Akuri-OMA: compaction is paired with
`akuri-brain` persistence, graph-first reads and subagent delegation; the
hook-based threshold script was not adopted. See `PROVENANCE.md`.
