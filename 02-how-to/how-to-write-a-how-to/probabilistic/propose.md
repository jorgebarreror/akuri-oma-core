# Proposer — How-To (probabilistic) — meta-mechanism

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt tells
> the AI how to FILL the meta-form that produces a new how-to. Its output is always
> submitted to `deterministic/check.py` before acceptance.

Use when a new how-to topic must be added to `02-how-to/`. Load the meta-form
(`how-to-write-a-how-to.template.md`), the barrel README (`02-how-to/README.md`),
and the L1..L5 docs that govern producing the artifact the new how-to teaches.

Prompt to the agent:

> Author a new how-to form `how-to-write-a-<topic>`. The target artifact it must
> teach producing is `produced-artifact` (level `producing-level`, pipeline step
> `pipeline-step`).
>
> Fill every field; leave none empty; write in English, short, precise,
> non-contradictory.
>
> - `topic-name` — the kebab-case slug.
> - `produced-artifact` — the canonical artifact path.
> - `producing-level` — the owning level of authority (L1..L5).
> - `pipeline-step` — which authoring-pipeline step it feeds.
> - `form-fields` — the ordered, unambiguous list of fields the new form must carry.
> - `deterministic-checker` — the rule `deterministic/check.py` enforces.
> - `probabilistic-proposer` — the instruction `probabilistic/propose.md` gives.
> - `barrel-entry` — the one-line entry to add to `02-how-to/README.md`.
>
> Then build the three co-located pieces in `how-to-write-a-<topic>/`:
> `how-to-write-a-<topic>.template.md`, `deterministic/check.py`,
> `probabilistic/propose.md`. A how-to missing any piece is a visible gap.
> After writing, run `deterministic/check.py what-you-produced`; iterate until PASS;
> report the exit code.