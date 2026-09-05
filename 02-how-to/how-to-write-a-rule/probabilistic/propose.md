# Proposer — Rule (probabilistic)

> Probabilistic proposes; deterministic guarantees (L1 rule 9). This prompt
> tells the AI how to FILL the form. Its output is always submitted to
> `deterministic/check.py` before acceptance.

Use when you must author a `04-rules/<level>/<layer>/<tech>/<rule>/<rule>.md` document. Load the how-to form
(`how-to-write-a-rule.template.md`) and the L1..L5 docs that govern it (rule 10: only what governs).

> Author a conforming rule document. Target artifact: `04-rules/<level>/<layer>/<tech>/<rule>/<rule>.md` (LL1..L5).
> Fill every field; leave none empty; write in English, short, precise, non-contradictory;
> mark rules MUST / MAY / ONLY-FOR.
>
- `level` — the level of authority that owns the rule
- `category` — transversal (crosses layers) | specific + the instance/technology it governs
- `scope` — the set of cases it covers and what it does NOT cover
- `normative` — ONE MUST / MUST NOT / MAY / ONLY-FOR statement per line
- `deterministic` — co-located deterministic/check-<rule>.py (guarantees)
- `probabilistic` — co-located probabilistic/propose-<rule>.md (proposes)
- `map` — canonical audit rule(s) that own this guarantee (optional)
>
> After filling, run `deterministic/check.py <artifact.md>`; iterate until PASS; report the exit code.
