# Metamodel — Levels of Authority and Core Concepts

> File: 01-principles/01-metamodel.md
> Position: the second document. Fixes the five levels and the concepts that belong to each.

## 1. The Five Levels of Authority (L1..L5)

Every rule, document, and decision belongs to exactly one level — its decision scope. Levels never compete; a lower level **refines**, never contradicts, a higher one. A contradiction between levels is a **model bug**. Precedence: L1 > L2 > L3 > L4 > L5.

> Levels (L1..L5) are the **conceptual axis**: the *decision scope* of a rule. They are
> distinct from the **operational areas** (A1..A3), the *physical arena* where the system
> operates — see §5. Never conflate the two axes.

| Level | Name | Owns | Does NOT touch |
|-------|------|------|----------------|
| L1 | Principles | universal, tech-neutral rules; the lexicon | any project / technology / instance decision |
| L2 | Project | what THIS project builds; manifest; rules by layer | concrete technology / instance specifics |
| L3 | Tech-stack | how to write with a technology; version; canonical inventory | a concrete instance's specifics |
| L4 | Instance | how ONE declared instance does things | universal / transverse concerns |
| L5 | Internal environment | one inner folder of an instance | everything outside that folder |

## 2. The Rules (each MUST)

- Strict by default; a genuine exception needs a first-class **override** within a declared scope.
- A rule that is not `MUST` is not a rule. Mark every rule `MUST / MUST NOT / MAY / ONLY-FOR`.
- The more specific rule prevails within its declared scope; it never rescinds a more general rule globally (that is an override).
- Every rule lives at exactly the level it governs — never hoisted up or buried down, so a rule is obeyed by level.
- **Every rule declares its gate** (rule 9): architecture (structure-checker), engineering (connection-checker), test (behavior-gate), or a combination. The gate is the deterministic guarantee of that rule.

## 3. The Five No-Competition Rules (A–E)

- **A** Unique owner — every topic has exactly one owning level.
- **B** No vertical contradiction — lower specializes, never contradicts higher.
- **C** No down-delegation — higher does NOT touch topics better handled at lower.
- **D** No leakage from above — level N writes level-N decisions, not how they are implemented.
- **E** Traceability — each rule declares its level.

## 4. The Core Concepts (each at its level)

| Concept | Definition | Level |
|---------|-----------|-------|
| feature | WHAT the system must do; realized by workflows, decomposed into functionalities | L2 |
| functionality | totally vertical unit of a feature: persistence → backend → frontend → back | L2 |
| architecture | WHERE + HOW: placement per layer + structure | L2 |
| engineering | does-it-work: concrete logic and wiring that connects placed elements; the connections gate | L2 |
| test | deterministic behavior-gate: the suite that verifies the system produces predictable results for given inputs | L2 |
| build | ordered ladder of rule-bricks that ASSEMBLE a feature | L2 |
| audit | ordered ladder of deterministic rules that VERIFY a feature | L2 |
| workflow | the state of data and every transformation of it over time (a dimension, not a layer) | L2 |
| rule | normative statement (prose or tool-reference) at exactly one level | level-specific |
| how-to | atomic, predictable procedure that constructs ONE artifact (proposer + deterministic checkpoint) | level-specific |
| orchestrator | verifies preconditions, invokes how-tos in canonical order, assembles the composite action, bundles governing rules per step; a ROLE in L4, not a level | L4 |
| override | first-class artifact that directs a strict rule within a declared scope | any level |
| stack | declared engineering elements (element-ids) + their technologies/versions | L3 |
| instance | one concrete deployment of a technology in a project | L4 |

## 5. The Three Operational Areas (A1..A3) — the physical axis

While levels L1..L5 fix the **decision scope** of every rule, the operational areas fix the
**physical arena** where the system operates — a second, orthogonal axis. Everything in the
system lives in exactly one arena. Keeping the arenas distinct is what keeps the work focused:

| Area | Name | Office | May Contain | Example (real) |
|------|------|--------|-------------|----------------|
| **A1** | Methodology | governs | the immutable L1 principles + support (how-tos, definitions) | `akuri-oma-system/` |
| **A2** | Specification | declares | the planning artifacts per project (manifest, tech-stack, instance-pool, deployment, rules, features) | `akuri-projects/invesnetwork/` |
| **A3** | Execution | builds / is-the-truth | the real code, its L5 internal rules, and the built reality | `invesnetwork-monorepo/` |

- **A1 Methodology** = the system itself: how we do things. It holds the principles and the
  support corpus. It **governs**; it never declares a concrete project or builds code.
- **A2 Specification** = one area **per project**: the declared model of what that project is.
  It **declares** (manifest, tech-stack, instance-pool, deployment, rules, features); it never
  builds code and never invents methodology.
- **A3 Execution** = one area **per real codebase**: the built reality. It **builds and is the
  source of truth** for what actually exists. It hosts the instance's L5 rules and the code;
  it never re-declares planning (that belongs to A2).

**The focus rule (the point of the axis).** Every artifact belongs to exactly one arena and is
authored/verified there:

- A1 ends at the methodology — it does not decide a project's concrete facts (A2's office) nor
  write the code (A3's office).
- A2 declares, it does not build. If a declared artifact starts describing concrete code files,
  it is leaking into A3.
- A3 is the real code; it does not re-declare the planning that A2 owns.

**Coherence A2 ↔ A3.** The concise expression of "declared = built" (rule 9 and methodology §4) is
an **Arena-2 ↔ Arena-3 coherence**: A2's declarations MUST match A3's reality — versions, instance
locations, module organization. The real application (A3) is the source of truth; a stale A2
declaration is corrected to match it, never "adjusted" by bending A3. A persistent mismatch is a
model bug (fixed in A2) or, only if genuinely exceptional, a scoped override.

> The three arenas are NOT three "L2/L3/L4" — they are the physical homes of those levels. A1
> hosts L1 (and the tech-neutral support); A2 hosts the L2..L4 planning artifacts of a specific
> project; A3 hosts L5 and the code. The arena is the folder boundary; the level is the authority
> of what lives inside it. Both axes always apply: every artifact belongs to one arena AND carries
> exactly one level.

## References

- Heart: `00-akuri-oma-system.md` · Rules authoring: `03-rules.md` · Methodology: `02-methodology.md`
- Glossary: `../03-definitions/level-of-authority.md`, `../03-definitions/strict-by-default.md`, `../03-definitions/override.md`