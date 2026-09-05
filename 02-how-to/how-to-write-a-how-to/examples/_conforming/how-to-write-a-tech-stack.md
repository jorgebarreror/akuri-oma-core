# How-To — Authoring Topic: Tech-Stack (a filled example of the meta-form)

> File: examples/_conforming/how-to-write-a-tech-stack.md
> Produced by: `how-to-write-a-how-to.template.md`
> Level: L1 (tech-neutral)

This is a REFERENCE example of a fully-filled how-to form — the meta-form
(`how-to-write-a-how-to.template.md`) filled for the topic `how-to-write-a-tech-stack`.
A conforming how-to like this is what the meta-form's checker approves.

1. **topic-name** — `how-to-write-a-tech-stack`.
   - The kebab-case slug is `tech-stack`, so the folder must be `how-to-write-a-tech-stack`.
2. **produced-artifact** — the how-to teaches producing `01-tech-stack/<layer>/<tech>/<tech>-<major>.md`.
   - Its form-fields are the values that make that artifact conforming.
3. **producing-level** — L3.
   - The tech-stack declares how to write with a technology; L3 owns it.
4. **pipeline-step** — 2. Tech-stack.
   - In the authoring pipeline `manifest → tech-stack → instances → deployment → rules → features`.
5. **form-fields** — the tech-stack form must carry: `technology`, `major-version`, `layer`, `scope-role`, `capabilities`, `depends-on`, `canonical-files`, `compliance`.
   - Each is filled to produce a conforming tech-stack artifact.
6. **deterministic-checker** — `deterministic/check.py` enforces: every form-field present and non-empty, a `> File:` header, no `_fill here_` placeholders; exit 0 PASS / 1 FAIL.
   - This guarantees the produced tech-stack is conforming, not just intended to be.
7. **probabilistic-proposer** — `probabilistic/propose.md` instructs the AI to fill each field (naming the implementation actually used, real version read from the repo), then gate on the checker.
   - Probabilistic proposes; deterministic guarantees (L1 rule 9).
8. **barrel-entry** — add the row `| how-to-write-a-tech-stack/ | 01-tech-stack/<layer>/<tech>/<tech>-<major>.md | 2. Tech-stack |` to `02-how-to/README.md`.
   - Every new topic must register in the barrel so the name resolves.