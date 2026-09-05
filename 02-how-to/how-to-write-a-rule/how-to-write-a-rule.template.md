# Rule — Fillable Form (template)

> File: you fill in the real target path (canonical: `04-rules/<level>/<layer>/<tech>/<rule>/<rule>.md`)
> Produced by: `how-to-write-a-rule.template.md`
> Level: L1..L5

Fill this form to produce a conforming artifact. Do not delete sections;
leave none empty. A filled form becomes an artifact when its deterministic
checker passes.

## Fields

1. **level** — the level of authority that owns the rule
   - _fill here_

2. **category** — transversal (crosses layers) | specific + the instance/technology it governs
   - _fill here_

3. **scope** — the set of cases it covers and what it does NOT cover
   - _fill here_

4. **normative** — ONE MUST / MUST NOT / MAY / ONLY-FOR statement per line
   - _fill here_

5. **deterministic** — co-located deterministic/check-<rule>.py (guarantees)
   - _fill here_

6. **probabilistic** — co-located probabilistic/propose-<rule>.md (proposes)
   - _fill here_

7. **map** — canonical audit rule(s) that own this guarantee (optional)
   - _fill here_

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).
