# Proposer — Architecture (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `05-features/<feature>.architecture.md` document. Load the how-to form
(`how-to-write-a-architecture.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming architecture document. Target artifact: `05-features/<feature>.architecture.md` (LL2).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `what-points` — restate the WHAT in one line, pointing to the conceptual doc
- `placement` — placement per layer table with element-ids
- `structure` — folder/module layout following the tech-spec
- `vertical-trace` — every functionality placed per layer (top-down); none unplaced
- `data-model` — the data model
- `tests-placement` — tests-to-be-written (placement only)
- `markers` — uses MUST / MAY / ONLY-FOR; never judges 'works'
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
