# Proposer — Functionality (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `05-features/<feature>/functionalities/<func>.md` document. Load the how-to form
(`how-to-write-a-functionality.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming functionality document. Target artifact: `05-features/<feature>/functionalities/<func>.md` (LL2).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `belongs-to` — exactly one feature-id; never spans features
- `full-cycle` — step-by-step bullets: persisted, backend, frontend, result returns
- `mechanic` — artifact per layer: store/record, module, use-case, endpoint, api-sdk contact
- `frontend` — layout, design system, sections, integrator (universal or per use-case)
- `round-trip` — data from empty to filled + every side effect (storage keys)
- `vertical-chain` — bidirectional element chain: top-down + bottom-up
- `rules` — the RULES that govern it, grouped per layer (ingredients)
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
