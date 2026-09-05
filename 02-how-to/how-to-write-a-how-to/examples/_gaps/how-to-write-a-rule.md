# How-To — Authoring Topic: Tech-Stack (deliberately NON-conforming)

> File: examples/_gaps/how-to-write-a-rule.md

Deliberately non-conforming how-to form. It is rejected by the meta-form's
checker: the pipeline-step field is left empty and a placeholder remains —
the failures the gate rejects.

1. **topic-name** — `how-to-write-a-tech-stack`.
   - The folder must be `how-to-write-a-tech-stack`.
2. **produced-artifact** — produces `01-tech-stack/<layer>/<tech>/<tech>-<major>.md`.
   - Its form-fields make that artifact conforming.
3. **producing-level** — L3.
   - The tech-stack declares how to write with a technology.
4. **pipeline-step** —
   - _fill here_
5. **form-fields** — `technology`, `major-version`, `layer`, `scope-role`, `capabilities`, `depends-on`, `canonical-files`, `compliance`.
6. **deterministic-checker** — `deterministic/check.py` enforces field presence, File header, no placeholders; exit 0 PASS / 1 FAIL.
7. **probabilistic-proposer** — `probabilistic/propose.md` instructs the AI to fill each field, then gate on the checker.
8. **barrel-entry** — register the row in `02-how-to/README.md`.

## Deterministic gate
- run `deterministic/check.py <artifact>` — expected FAIL (empty pipeline-step + leftover fill slot).