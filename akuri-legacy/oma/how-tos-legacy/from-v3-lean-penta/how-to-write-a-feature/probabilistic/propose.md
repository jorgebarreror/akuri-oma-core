# Proposer — Feature (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `05-features/<feature>.md` document. Load the how-to form
(`how-to-write-a-feature.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming feature document. Target artifact: `05-features/<feature>.md` (LL2).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `purpose` — the capability the user/system acquires, in one sentence
- `capabilities` — functional prose, no rules syntax, no technology
- `boundaries` — what it does NOT cover + owning feature for each
- `functionalities` — the full vertical decomposition table (mandatory)
- `full-cycle-foreshadow` — each functionality's persistence->backend->frontend->back in functional prose
- `references` — owning tech-stack elements, rules, other docs
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
