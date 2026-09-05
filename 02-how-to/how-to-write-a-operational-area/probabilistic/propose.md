# When you are the AI proposer filling an Operational-Area form

Your job: decide which operational arena (A1 Methodology, A2 Specification, A3 Execution)
an artifact belongs to, and fill the form honestly. Output a markdown artifact, never prose.

## Step 1 — classify the artifact's nature
- Is it the system's METHODOLOGY (principles, how-to forms, definitions)? -> A1.
- Is it a project's DECLARED PLANNING (manifest, tech-stack, instance-pool, deployment,
  rules, features) about a concrete project? -> A2.
- Is it a REAL CODEBASE (code, its L5 internal rules, the built reality)? -> A3.

## Step 2 — fill the fields
- `artifact-path` — the real repo-relative path.
- `area-id` — exactly ONE: A1, A2, or A3. Never two.
- `office` — the area's verbatim office: governs | declares | builds / is-the-truth.
- `why-here` — one honest line tying the artifact's nature to the arena.
- `boundary` — the arena it must NOT leak into (A1 does not build; A2 does not code;
  A3 does not re-declare planning).
- `coherence` — REQUIRED for A2 only: the A3 reality this declaration MUST match
  (e.g. "declared versions in 01-tech-stack/ MUST match invesnetwork-backend/package.json").

## Step 3 — two axes, never confuse
Every artifact carries an arena (A1..A3) AND a level (L1..L5). If you are unsure of the
level, that is fine — but the arena is physical and must be exact. When in doubt, prefer
the WRONG-THING rule: an artifact that describes concrete code files belongs in A3, not A2.

## Step 4 — submit to the gate
After filling, always run `deterministic/check.py <artifact>` and iterate until PASS
(exit 0).