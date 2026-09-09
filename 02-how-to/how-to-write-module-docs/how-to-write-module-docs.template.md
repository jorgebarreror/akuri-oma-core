# How-To — Write Module Documentation (L4)

> File: 02-how-to/how-to-write-module-docs/how-to-write-module-docs.template.md
> Constructs: module-level documentation set at `src/modules/<layer>/<domain>/docs/info/` and root `README.md`.
> This is a CONSTRUCTOR (probabilistic description + deterministic/check.py).

## Purpose

Write the **intent documentation** for a Level-4 module (business domain) that declares WHAT the module is for, HOW it approaches the problem, and WHAT capabilities it delivers — BEFORE construction. The root `README.md` then records what was actually built against that intent.

## Architecture (what to build)

```
src/modules/<layer>/<domain>/
├── docs/
│   └── info/
│       ├── 01-purpose.md       # WHY this module exists (problem, user, value)
│       ├── 02-strategies.md    # HOW we solve it (architectural decisions, trade-offs, boundaries)
│       └── 03-capabilities.md  # WHAT it delivers (capabilities, functionalities, business rules)
└── README.md                   # Construction record: what was achieved vs. intent
```

Each file has a **fixed structure** (see templates below). The triplet (01/02/03) is the **declaration of intent** (A2). The root `README.md` is the **construction record** (A3).

## Engineering (how it connects)

- **01-purpose.md** → answers: "What problem does this module solve for whom?" — links to manifest §4 (products) and feature vertical trace.
- **02-strategies.md** → answers: "How do we solve it?" — architectural style, cross-module ports, data ownership, lifecycle policies, non-goals.
- **03-capabilities.md** → answers: "What can a caller do?" — enumerates capabilities with input/output contracts, links to use-cases and ports.
- **README.md** → answers: "What was actually built?" — maps each capability to its A3 artifact (use-case, port, controller, test), notes gaps/deferrals.

**Governance:**
- The triplet (01/02/03) is authored **before** construction (A2 declaration).
- The root `README.md` is updated **during/after** construction (A3 record).
- A2 and A3 must stay in sync — drift is a finding in the audit pipeline.

## Preconditions (ALL must hold — else this does NOT run)

- Module directory exists at `src/modules/<layer>/<domain>/` — MUST
- Module has a declared feature in `akuri-projects/<project>/05-features/<feature>/vertical.md` — MUST
- No existing `docs/info/01-purpose.md` (or it is a placeholder) — MUST

## Steps

1. **Run the deterministic builder:**
   `python3 deterministic/check.py --module-dir <abs> --action scaffold`
   → creates `docs/info/01-purpose.md`, `02-strategies.md`, `03-capabilities.md` from templates, and `README.md` scaffold.

2. **Fill the triplet (01/02/03)** with domain knowledge:
   - 01-purpose: problem statement, user persona, value proposition, success metrics.
   - 02-strategies: architectural pattern, port contracts, data ownership, lifecycle, cross-module walls, non-goals.
   - 03-capabilities: numbered capabilities (C1..Cn), each with input contract, output contract, business rules, link to vertical trace (F#).

3. **Build the module** (use-cases, ports, controllers, tests) following the vertical trace.

4. **Update root `README.md`** with construction record:
   - For each capability in 03-capabilities: status (Done / Partial / Deferred), A3 artifact paths, test coverage, known gaps.

5. **Run the deterministic gate:**
   `python3 deterministic/check.py --module-dir <abs> --action verify`
   → PASS (0) / FAIL (1). Checks: all 4 files exist, required sections present, capability-to-artifact mapping complete, no orphan artifacts.

## Gate — Deterministic Check (functionality)

`python3 deterministic/check.py --module-dir <abs> --action verify`

**Checks:**
1. `docs/info/01-purpose.md` exists with sections: Problem, User, Value, SuccessMetrics
2. `docs/info/02-strategies.md` exists with sections: Architecture, Ports, DataOwnership, Lifecycle, NonGoals
3. `docs/info/03-capabilities.md` exists with sections: Capabilities (table C1..Cn), each with InputContract, OutputContract, BusinessRules, VerticalRef
4. `README.md` exists with sections: ConstructionRecord (table Capability → Status → Artifacts → Tests → Gaps)
5. Every capability in 03-capabilities has a row in README ConstructionRecord
6. No A3 artifact (use-case, port, controller) without a capability reference (orphan check)
7. Cross-module port references in 02-strategies match actual port symbols in code

---

# TEMPLATES (used by scaffold action)

## 01-purpose.md Template

```markdown
# Module Purpose — <Layer>/<Domain>

> Module: `src/modules/<layer>/<domain>/` · Level: L4
> Feature vertical: `akuri-projects/<project>/05-features/<feature>/vertical.md` (F# refs)

## Problem

[Concise: what business problem does this module solve? What pain does the user feel without it?]

## User

[Primary user persona: who directly uses this module's capabilities? Internal (other modules) or external (API consumer)?]

## Value Proposition

[One sentence: what outcome does the user get when this module works?]

## Success Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| [e.g. campaign creation latency] | [e.g. < 500ms p95] | [e.g. trace span] |
| [e.g. sync success rate] | [e.g. 99.9%] | [e.g. webhook ack] |
```

## 02-strategies.md Template

```markdown
# Module Strategies — <Layer>/<Domain>

> Module: `src/modules/<layer>/<domain>/` · Level: L4

## Architecture

[High-level pattern: e.g. "Clean Architecture with port/adapter. Domain entities + repository ports + use-cases. No framework leakage into domain."]

## Port Contracts

| Port Symbol | Direction | Consumer | Description |
|-------------|-----------|----------|-------------|
| `XXX_REPOSITORY` | outbound | this module | Persistence for X entities |
| `YYY_PORT` | inbound | other modules | Narrow read-only query for Y |

## Data Ownership

[What data does this module own exclusively? What is shared/read-only from other modules?]

## Lifecycle Policies

| Entity | RecordStatus Flow | Soft-Delete | Archive | Purge Rules |
|--------|-------------------|-------------|---------|-------------|
| X | ACTIVE → INACTIVE → DELETED → ARCHIVED | yes | yes | only after DELETED + 90d |

## Cross-Module Walls

[What this module does NOT do; what it delegates to other modules via ports.]

## Non-Goals

[Explicitly out of scope for this module.]
```

## 03-capabilities.md Template

```markdown
# Module Capabilities — <Layer>/<Domain>

> Module: `src/modules/<layer>/<domain>/` · Level: L4

## Capabilities

| ID | Capability | Input Contract | Output Contract | Business Rules | Vertical Ref |
|----|------------|----------------|-----------------|----------------|--------------|
| C1 | [Name] | [Type/fields] | [Type/fields] | [Rules] | F# |
| C2 | [Name] | [Type/fields] | [Type/fields] | [Rules] | F# |

## Capability Details

### C1 — [Name]

**Input:** [fields with types, required/optional]
**Output:** [fields with types]
**Rules:** [numbered business rules]
**Errors:** [domain error types thrown]
**Port:** [which port is exercised]
**Use-Case:** [qualified name of use-case class]
**Vertical:** F#
```

## README.md Template (Construction Record)

```markdown
# <Layer>/<Domain> — Construction Record

> Module: `src/modules/<layer>/<domain>/` · Level: L4
> Intent: `docs/info/01-purpose.md`, `02-strategies.md`, `03-capabilities.md`
> Audit: `python3 <A1>/02-how-to/how-to-write-module-docs/deterministic/check.py --module-dir <this> --action verify`

## Construction Record

| Capability | Status | Use-Case(s) | Port(s) | Controller(s) | Tests | Gaps / Deferred |
|------------|--------|-------------|---------|---------------|-------|-----------------|
| C1 — [Name] | Done | `XxxUseCase` | `XXX_REPOSITORY` | `XxxController` | 5 unit + 2 e2e | — |
| C2 — [Name] | Partial | `YyyUseCase` | `YYY_PORT` | — | 3 unit | Controller not built |

## Deviations from Intent

[Any capability descoped, changed, or added vs. 03-capabilities.md with rationale.]

## Test Coverage Summary

| Type | Count | Pass Rate |
|------|-------|-----------|
| Unit | N | 100% |
| E2E | M | 100% |

## Open Items

- [ ] Item 1
- [ ] Item 2
```