# Akuri-OMA — The System

The **lean base** of the Akuri-OMA methodology: generate software from rules applied
hierarchically by level. It is technology-neutral and immutable at L1.

## The two axes (keep the focus)

Akuri-OMA works on two axes that always apply together:

- **5 authority levels (L1..L5)** — the *conceptual axis*: the decision scope of every rule
  (Principles → Project → Tech-stack → Instance → Internal-environment). Keeps ideas ordered.
- **3 operational areas (A1..A3)** — the *physical axis*: the arena where the system operates.
  Keeps the work focused. Defined in `01-principles/01-metamodel.md` §5:

| Area | Office | Is | Example |
|------|--------|-----|---------|
| **A1 Methodology** | governs | the system itself (this repo): principles + support corpus | `akuri-oma-system/` |
| **A2 Specification** | declares | one model area **per project**: manifest, tech-stack, instance-pool, deployment, rules, features | `akuri-projects/invesnetwork/` |
| **A3 Execution** | builds / is-the-truth | one area **per real codebase**: the code + its L5 rules | `invesnetwork-monorepo/` |

Chain and coherence: **A1 governs → A2 declares → A3 builds/verifies**. A2 MUST match A3's reality
("declared = built"); a mismatch is fixed by correcting A2 to match A3, never by bending A3.

## Structure

```
akuri-oma-system/
├── 01-principles/     L1 — the immutable core (the 11 rules, metamodel, methodology, rules, features, overrides)
├── 02-how-to/         support — form-mechanisms to produce each artifact (template + deterministic + probabilistic)
├── 03-definitions/    support — the reduced lexicon (one term per file)
├── 04-rules/          L1 — the conceptual rules, one compact document per rule
└── 05-pseudocode/     support — the pseudocode mini-language
```

## The Idea in One Paragraph

A project is born top-down: **manifest → tech-stack → instances → deployment →
rules → features**. **Rules** are the most important construct — the bricks that
determine, probabilistically and deterministically, how things are done
(probabilistic proposes, deterministic guarantees). **Features** are the mechanism
that describes what is built; every feature carries five documents (conceptual,
architecture, engineering, build, audit), all using the same functionalities.

## Reading Order

1. `01-principles/00-akuri-oma-system.md` — the heart (11 unbreakable rules).
2. `01-principles/01-metamodel.md` — the 5 levels and 3 operational areas (the two axes).
3. The rest on demand (rule 10: gather only what governs the task).

## Support vs Legacy

- **Support** (`02-how-to/`, `03-definitions/`) lives here, evolves, and never contradicts L1.
- The prior (verbose) guides, the expanded glossary, and superseded principles were moved to
  `../akuri-legacy/oma/` — preserved as reference, no longer part of the system.