# How-To — Operational Area (A1..A3)

> Form-mechanism: producing an Operational-Area declaration.
> One shared form per arena; it fixes the arena an artifact belongs to.

## Purpose

Every artifact in Knows-Jones-OMA belongs to exactly one **operational area** (A1 Methodology,
A2 Specification, A3 Execution). This form declares that arena explicitly so the work never
loses focus: an artifact is authored/verified in its own arena and never leaks into another.

## When to fill this form

- When you (re)place an artifact into the tree — tell which arena it lives in.
- When you add a new project spec area (A2) or a new real codebase (A3).
- When you audit whether an artifact is in the right arena.

## Fields

1. **artifact-path** — the repo-relative path of the artifact.
2. **area-id** — ONE of `A1` (Methodology) | `A2` (Specification) | `A3` (Execution).
3. **office** — repeating the area's office verbatim:
   - A1 = `governs` · A2 = `declares` · A3 = `builds / is-the-truth`.
4. **why-here** — one line: why this artifact belongs in that arena, not another.
5. **boundary** — what this artifact must NOT do here (the arena it must not leak into).
6. **coherence** — A2 artifacts only: the A3 reality this declaration MUST match.

> The example real arenas: A1 = `akuri-oma-system/`, A2 = `akuri-projects/<project>/`,
> A3 = the real monorepo (e.g. `invesnetwork-monorepo/`). Every artifact carries the arena
> it lives in AND the level (L1..L5) it belongs to — the two axes always apply together.

## Conformance

A conforming Operational-Area declaration: has the `> File:` header, declares all six fields
present and non-empty, states exactly ONE valid `area-id`, and leaves no placeholder.
Run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL.

## Examples

- Conforming: `examples/_conforming/area-A2-invesnetwork.md`
- Gap (non-conforming): `examples/_gaps/area-A2-invesnetwork-gap.md`