# Proposer — skeleton-vs-population (two-phase construction)

Propose a rule:construction of every akuri-front element is ALWAYS two-phase — Phase A scaffolds
the architecture (skeleton), Phase B engineers the element (population/adjustment):
- The BASE how-tos (`how-to-<element>`) MUST scaffold ONLY — folders, placeholder files, wiring
  stubs, `.gitkeep` — and MUST NOT contain real engineering (no real tokens, no component logic,
  no generated SDK body, no page logic).
- The POPULATE/ADJUST how-tos (`how-to-populate-<element>`, `how-to-adjust-layout`) MUST run only
  when the element SKELETON exists (precondition chain: skeleton → population).
- Element-specific orchestrators (`orchestrate-create-<element>`) are the Phase-B entry points;
  they invoke the populate how-tos in canonical order with bundled rules per step.
- A skeleton placeholder MUST NOT be hand-completed ad-hoc; population goes through the
  element-specific how-to/orchestrator (deterministic builder).
- The Phase-A skeleton MUST compile (empty standalone component, empty barrels are valid; a
  skeleton that breaks the build is a failure).

The rule MUST contain a `> File:` header, a MUST statement, its canonical keyword
(skeleton-vs-population/skeleton/populate/Phase A/Phase B), its gate (architecture+engineering
audit), and NO placeholders. Gate: `deterministic/check-skeleton-vs-population.py <rule.md>`
exit 0 PASS / 1 FAIL.