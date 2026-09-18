# Rule — One Module at a Time

> File: 04-rules/l1/transversal/one-module-at-a-time/one-module-at-a-time.md
> Produced by: `how-to-write-a-rule.template.md` (02-how-to/how-to-write-a-rule)
> Level: L1

## Fields

1. **level** — the level of authority that owns the rule
   - L1 (principles/methodology): transversal, governs EVERY instance and
     technology in the system (Nest, Data Connect, Angular, Flutter, …). It
     protects the invariant that module operations are sequenced, never
     interleaved.

2. **category** — transversal | specific + the instance/technology it governs
   - transversal — crosses all layers and technologies. It is an operational
     rule about HOW module operations (audit, create, fix) are executed, not a
     property of any single technology or instance.

3. **scope** — the set of cases it covers and what it does NOT cover
   - Covers: every module-scoped operation — module audit, module creation, and
     module fix (the audit/build/fix pipelines of one module) — regardless of
     technology or instance. A module is an instance core: its operation runs
     to completion (REPORT PASS/FAIL) before another module's operation starts.
   - Does NOT cover: intra-module parallelism that the module's own pipeline
     declares (steps within one module may run in the order the orchestrator
     declares); read-only queries or the operator's own inspection of many
     modules at once; planning that merely ENUMERATES modules without starting
     their operations.

4. **normative** — ONE MUST / MUST NOT / MAY / ONLY-FOR statement per line
   - Module operations (audit, create, fix) MUST run one module at a time: a
     second module's operation MUST NOT start while a first module's operation
     is in flight. — MUST NOT
   - A module MUST NOT be declared done (REPORT PASS) until its own operation
     has fully completed and reported; interleaving two modules and reporting
     them together is forbidden. — MUST NOT
   - When the work plan contains several modules, the operator MUST order them
     as a sequence and execute one operation per module, waiting for its
     completion before starting the next. — MUST
   - An orchestrator MAY schedule multiple modules in one plan, but it MUST
     invoke them serially, each on its own completion of the previous. — MAY

5. **deterministic** — co-located deterministic/check-one-module-at-a-time.py
   - Co-located `deterministic/check-one-module-at-a-time.py` reads the
     operation evidence (run manifests/logs with per-module `[start, end]`
     intervals) and exits 0 PASS only when no two DIFFERENT modules have
     overlapping intervals; same-module sequential steps do not overlap by
     construction and are ignored.

6. **probabilistic** — co-located probabilistic/propose-one-module-at-a-time.md
   - Co-located `probabilistic/propose-one-module-at-a-time.md` prompts the
     agent to sequence the work plan module by module, never to "drain"
     several modules by launching their operations in parallel.

7. **map** — canonical audit rule(s) that own this guarantee
   - Mapped to the module-operation sequencing invariant in the L1 principles
     battery (`01-principles/03-rules.md` §5 "Module Operation Boundaries").

## Deterministic gate
- run `deterministic/check-one-module-at-a-time.py <operations-log>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).