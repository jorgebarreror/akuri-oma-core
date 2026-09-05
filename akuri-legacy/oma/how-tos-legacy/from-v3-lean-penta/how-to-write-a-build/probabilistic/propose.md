# Proposer — Build (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `05-features/<feature>.build.md` document. Load the how-to form
(`how-to-write-a-build.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming build document. Target artifact: `05-features/<feature>.build.md` (LL2).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `ladder` — ordered steps analyze->scaffold->generate->connect->test, mapped to the tech build battery
- `rule-bricks` — each step names its rule bricks and their deterministic checkers
- `gated` — each step runs the co-located check-*.py on what it produced
- `functionalities` — the ladder builds every functionality's vertical chain top-down
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
