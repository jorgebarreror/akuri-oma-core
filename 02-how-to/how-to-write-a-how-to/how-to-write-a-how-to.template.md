# How-To — Fillable Form (template for authoring an atomic how-to)

> File: you fill in the path of the NEW how-to form you are authoring
> Produced by: `how-to-write-a-how-to.template.md`
> Level: L1 (tech-neutral) — this form produces the form-mechanism itself

Use this form to author a NEW **how-to** topic for the `02-how-to/` barrel, or for a per-technology
role in the instance's `how-tos/`. A how-to constructs ONE artifact (entity, use case, controller,
test, swagger, documentation...); it is itself an artifact with three mechanism pieces. It conforms
to L1 rule 9 (probabilistic proposes, deterministic guarantees). Whatever it constructs, the step
RUNS WITHIN the rules that govern it. A how-to form produced from here is conforming when its own
checker passes. (To author an ORCHESTRATOR — the L4 citizen that verifies preconditions, invokes
how-tos in order and bundles governing rules per step — use the sibling form
`how-to-write-a-orchestrator/`.)

## Fields

1. **topic-name** — the kebab-case topic slug, stated as `how-to-write-a-<topic>`.
   - _fill here_
2. **produced-artifact** — the canonical artifact path this how-to teaches producing (e.g. `05-features/<feature>/vertical.md`, or a module's use case).
   - _fill here_
3. **producing-level** — the level of authority that owns the artifact (L1..L5); a how-to for a technology lives at L4 (per-technology).
   - _fill here_
4. **pipeline-step** — the authoring pipeline step this produces (manifest / tech-stack / instances / deployment / rules / features / escape-hatch), or `construction` for a per-technology how-to.
   - _fill here_
5. **form-fields** — the ordered list of fields the new form must contain, each being what must be filled to produce a conforming artifact.
   - _fill here_
6. **deterministic-checker** — what the co-located `deterministic/check.py` must enforce (fields present and non-empty; header; no placeholders; exit 0 PASS / 1 FAIL).
   - _fill here_
7. **probabilistic-proposer** — the instruction `probabilistic/propose.md` gives (the AI prompt that fills the fields, then gates on the checker).
   - _fill here_
8. **barrel-entry** — the one-line entry this how-to adds to `02-how-to/README.md` (the topic table).
   - _fill here_

## Deterministic gate

- run `deterministic/check.py <new-howto-artifact>` — exit 0 PASS / 1 FAIL. Every produced how-to must carry its three pieces (template + `deterministic/check.py` + `probabilistic/propose.md`) or it is a **visible gap** and fails.

## Recipe (one line)

To add a topic: name it `how-to-write-a-<topic>`, list the fields that produce the conforming artifact, co-locate the deterministic checker and the probabilistic proposer, and register it in the barrel README.