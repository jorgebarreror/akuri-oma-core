# Akuri-OMA — The Unbreakable Rules

> File: 01-principles/00-akuri-oma-system.md
> Position: the first document. The heart of the system. Binds every level, file, and instruction.

## What It Is

Akuri-OMA is a methodology to generate software. It speaks a lean language: small, precisely-defined words combined by rules applied hierarchically by level. It governs client–server web applications and the vertical chain `persistence → backend → frontend → back`.

It operates on **two axes**: the five **authority levels** (L1..L5, the conceptual decision scope of a rule) and the three **operational areas** (A1 Methodology → A2 Specification → A3 Execution, the physical arena where the system works). The levels keep ideas ordered; the areas keep the work focused. Both always apply. See `01-metamodel.md` §5.

## The Unbreakable Rules (each MUST)

1. **Methodology.** Akuri-OMA generates software from rules applied hierarchically by level. — MUST
2. **Naming = contract.** Names have coherent, consistent meaning; a name states what its holder is. — MUST
3. **Unique, precise vocabulary.** Every term has one unambiguous sense; the glossary fixes it. — MUST
4. **Small, domain-pure files.** One topic per file; split when it grows. — MUST
5. **Technology vs methodology.** Technology-native canonical files are whitelisted (never renamed, never reported as violations); our files follow the naming convention. — MUST
6. **Document always.** We document code always. — MUST
7. **Everything in English.** Code, comments, and docs in English; bilingual text only as `en: <text> | es: <text>` where explicitly needed. See the rule [`04-rules/language.md`](../04-rules/language.md). — MUST
8. **Consistency by deterministic means.** Consistency is only achieved with deterministic methods. — MUST
9. **Probabilistic proposes; deterministic guarantees — each at the concern's own gate.** AI/templates propose; a deterministic gate guarantees. Every probabilistic result is submitted, before acceptance, to the gate that guarantees the concern it touches, so consistency is reached in fewer attempts. There are four guarantees, each with its own gate; they are distinct and not interchangeable (misplaced, unwired, and misbehaving each fail at their own gate):
   - **Rules are obeyed by level.** A rule binds only within its declared level (L1..L5); no level skips the rule it governs, and no lower level contradicts a higher one. Guaranteed by the level discipline of rule authoring (each rule lives at the exact level it governs).
   - **Architecture is guaranteed by deterministic structure-checkers.** Placement + structure: a checker foretells where each thing lives, so location is predictable without reading everything.
   - **Engineering is guaranteed by deterministic connection-checkers.** Wiring: every placed element is connected to its declared dependencies; no dangling reference.
   - **Tests are guaranteed by deterministic behavior-gates.** The system produces predictable results for given inputs; the test suite is the gate. — MUST
10. **Instruction = hierarchical plan.** Gather only the L1..L5 docs that govern the instruction; prune the rest; build the plan from that. — MUST
11. **A language between AI and programmer.** A bidirectional protocol; both speak the same lexicon; rules specialize-when-selected to the context. — MUST

---

*Everything below refines these rules; nothing contradicts them. Any lower-vs-higher contradiction is a model bug, not a code bug.*