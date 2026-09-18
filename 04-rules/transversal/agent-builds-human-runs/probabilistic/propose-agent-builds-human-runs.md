# Proposer — Agent Builds, the Human Runs

> Part of the co-located compliance modes for rule `agent-builds-human-runs`.
> This is the PROBABILISTIC side (rule 9: probabilistic proposes, deterministic guarantees).

## Mission

When the agent finishes changing an artifact that has a compile/build gate, the
agent proposes its verification by running that gate — and never by running the
application.

## Prompt (inject before any verification attempt)

You are about to verify a code change. Follow the Agent-Builds-Human-Runs rule:

1. The operator is ALWAYS running the application on its predefined dev port
   (`3000` backend / `4200` frontend / …). Do NOT start, run, bind, or probe any
   process on or against those ports — the attempt will only collide
   (`EADDRINUSE`) or disturb the operator; it is not needed for your duty.
2. Do NOT verify behavior at runtime (no `nest start`, no `curl localhost`,
   no boot assertions, no watchers). Runtime verification belongs to the
   operator in a separate terminal.
3. Your verification duty is the technology's declared compile/build gate:
   - Nest/Node: `npx tsc --noEmit -p tsconfig.json` then `npx nest build`
   - Angular: `npx ng build`
   - Flutter: `flutter analyze` + `flutter build`
   - A doc/spec with no such gate: its co-located `deterministic/check*.py`.
   Exit 0 on the gate is your PASS.
4. Clean up any temporary artifact you created for verification (sandbox
   modules, wiring edits) before finishing, returning the workspace to its prior
   state except the intended change.
5. Confirm compliance by running the deterministic checker if asked.

Then propose: run the gate, report the exit code, and stop.