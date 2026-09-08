# Rule — Explicit declaration beats context/heuristics

> File: 04-rules/l1/transversal/explicit-beats-heuristic/explicit-beats-heuristic.md
> Produced by: `how-to-write-a-rule.template.md` (02-how-to/how-to-write-a-rule)
> Level: L1

## Fields

1. **level** — the level of authority that owns the rule
   - L1 (principles/methodology): transversal, governs EVERY instance and
     technology in the system (Nest, Data Connect, Angular, Flutter, …). It
     protects the boundary between what is DECLARED and what is INFERRED.

2. **category** — transversal | specific + the instance/technology it governs
   - transversal — crosses all layers and technologies. It is a methodological
     rule about how the system declares reality, not a property of any single
     technology or instance.

3. **scope** — the set of cases it covers and what it does NOT cover
   - Covers: every semantic classification, contract marker, or normative
     attribute that a tool must enforce deterministically — e.g. entity
     classification (principal/maestro/detalle/maestro-detalle/secundaria),
     record-status membership, workflow-status sets. Wherever a gate must
     distinguish "what this thing IS", the classification must be DECLARED at
     the artifact.
   - Does NOT cover: the deterministic CHECKER's internal reasoning (a checker
     MAY use heuristics to SUGGEST or EXPLAIN, never to AUTHORIZE); does not
     forbid human-authored commentary, examples, or migration plans that
     propose classifications as suggestions.

4. **normative** — ONE MUST / MUST NOT / MAY / ONLY-FOR statement per line
   - Any semantic classification that a deterministic gate enforces MUST be
     declared explicitly ON the artifact it classifies (e.g. an `@akuri-class`
     marker above each `type X @table` in a Data Connect schema). — MUST
   - A deterministic gate MUST NOT treat context, naming, or structural
     inference (heuristics) as the source of truth for such a classification;
     heuristics may only propose or suggest, never authorize. — MUST NOT
   - If a gate finds an artifact that REQUIRES a declared classification and
     the declaration is absent, the gate MUST fail and report the artifact as
     undeclared — it must not silently classify it. — MUST
   - A proposer (probabilistic mode) MAY use heuristics to fill the declaration
     (e.g. propose `detalle` for an entity with a parent reference), but the
     proposal MUST be reviewed and written into the artifact before the gate
     can pass. — MAY

5. **deterministic** — co-located deterministic/check-explicit-beats-heuristic.py
   - Co-located `deterministic/check-explicit-beats-heuristic.py` verifies that
     any classification enforced by a gate is present as an explicit marker on
     the artifact (schema `.gql`), and that no gate output attributes authority
     to inference. Exit 0 PASS / 1 FAIL.

6. **probabilistic** — co-located probabilistic/propose-explicit-beats-heuristic.md
   - Co-located `probabilistic/propose-explicit-beats-heuristic.md` explains how
     to PROPOSE a classification via heuristics and write it into the artifact —
     the proposal is a suggestion, never the source of truth.

7. **map** — canonical audit rule(s) that own this guarantee
   - Mapped to the universal persistence contract rule in
     `akuri-projects/invesnetwork/03-specifications/persistence/dataconnect/`
     (`universal-persistence-contract`): every `@table` must carry an explicit
     `@akuri-class` marker; the schema audit gate uses ONLY the marker, never
     name/structure inference, as authority.

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).