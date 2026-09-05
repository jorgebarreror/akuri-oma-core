# How-To — Specification (per-technology construction spec)

> Form-mechanism for authoring a **construction specification** for ONE declared technology of a project (L4, A2).
> Produces: `03-specifications/<layer>/<tech>/` with its `README.md` barrel + `rules/ how-tos/ orchestrators/`.
> Build order: specs are written BEFORE deployment — **build first, then deploy** (deployment lands at a later index).

## Purpose

A specification is the **construction machine** of one technology: the rules that govern it,
the how-tos that construct one artifact, and the orchestrators that assemble composite actions.
They turn a declared tech-stack (L3, "which version") and an instance-pool (L4, "where it lives")
into "HOW each artifact is built". Each spec mirrors the tech-stack path: `layer/tech`.

## Rule vs Specification — do not misname (critical)

Calling something a "rule" that is really a specification misassigns the name. Keep the two apart:

- **REGLA (few, strict)** — an invariant. "What is FORBIDDEN / MANDATED *always*?" `MUST` absolute,
  zero exception. If it needs an exception, it is NOT a rule. Examples for nestjs: dual-status
  (two orthogonal axes), no-put (only PATCH), cross-module (no direct import), zero-entities
  (DTO-only in controllers), domain-pure (entities with zero dependencies).
- **ESPECIFICACIÓN (most)** — a construction convention. "How is X *built*?" shapes, structure,
  names, placement. Lives as a **how-to**, never as a rule. Examples: module-structure, naming,
  controllers-endpoints, use-cases, test-files, documentation, real-time, external-apis.

Corollary (the hard prefs): **few rules, very strict, beats many rules with exceptions.** When a
"rule" needs an exception or a "only-if-X", it is probably a specification — or should not exist.
In `03-specifications/<tech>/`, the `rules/` folder holds ONLY the few strict invariants; every
construction convention goes in `how-tos/`.

## When to fill this form

- Adding a new technology to `01-tech-stack/` → author its construction spec here (A2).
- Auditing an existing tech spec → verify it matches the real monorepo (A3) and the L1 rules.

## Fields

1. **layer** — `persistence | backend | frontend`.
2. **tech** — the technology (implementation actually used, e.g. `nestjs`, `dataconnect`, `angular`).
3. **element-id** — the declared element these specs belong to (from 01-tech-stack, e.g. `backend.nestjs.api`).
4. **spec-kind** — `full` (rules + how-tos + orchestrators) or `light` (canonical-files + key conventions only).
   - FULL: technologies that orchestrate construction (`nestjs`, `angular`, `dataconnect`, `capacitor`,
     `flutter`, `capacitor-storage`).
   - LIGHT: pure helpers/formats (`orval`, `filestorage`, `firestore`). Utility libraries (lucide,
     primeng, tailwind) are NOT separate specs — folded into the frontend tech that uses them.
5. **rules** — list of co-located rule folders `rules/<rule>/` : `<rule>.md` + `probabilistic/propose-<rule>.md`
   + `deterministic/check-<rule>.py`. **ONLY the few STRICT invariants** (see "Rule vs Specification"):
   a MUST with no exception. First is always `canonical-files` (whitelist — a boundary, not a convention).
   One invariant per file. Everything that is a construction convention goes in `how-tos`, NOT here.
6. **how-tos** — list of atomic construction procedures `how-tos/how-to-<artifact>/` :
   `<how-to>.template.md` + `deterministic/check.py` + `probabilistic/propose.md` (+ tests where they apply).
7. **orchestrators** — list of composite assemblies `orchestrators/orchestrate-<topic>.md` :
   preconditions → ordered how-to invocation → bundled governing rules per step. Each registers in
   `orchestrators/README.md` (the barrel).
8. **coherence** — the A3 reality this spec MUST match (real versions, instance location in 02-instance-pool).

## Conformance

A conforming specification: declares `> File:` header; has all eight fields present and non-empty;
`spec-kind` is one of `full|light`; a `full` spec declares at least one rule, one how-to, one orchestrator;
a `light` spec declares only `canonical-files` + key conventions (no rules/how-tos/orchestrators folders);
leaves no placeholder. Run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL.

## Examples

- Conforming: `examples/_conforming/specification-backend-nestjs.md`
- Gap (non-conforming): `examples/_gaps/specification-backend-nestjs-gap.md`