# Project Manifest — ACME Notes

> File: examples/_conforming/acme-notes-manifest.md
> Produced by: `how-to-write-a-manifest.template.md`
> Level: L2

Fill this form to produce a conforming artifact. A filled manifest is the source of truth for everything built.

## Fields

1. **purpose** — one sentence: what the project IS
   - ACME Notes is a multi-user web application where people create, edit, and share short text notes in private or shared spaces.

2. **scope-includes** — what it covers
   - Account creation and authentication.
   - Creating, editing, deleting, and archiving notes.
   - Notes shared among users within a space.
   - Per-user and per-space history of changes.

3. **scope-excludes** — what it explicitly does NOT cover (boundaries with owner)
   - Realtime messaging / chat — owned by feature `FP-COMMUNICATION`.
   - File attachments and rich-media uploads — owned by feature `FP-MEDIA`.
   - Team billing and administration — owned by feature `FP-ADMIN`.

4. **features** — derived from purpose within scope
   - `FP-AUTH` — authentication CRUD.
   - `FP-NOTES` — note CRUD with archive and share.
   - `FP-SPACES` — shared spaces that group notes and members.

5. **references** — the docs/groups that govern this manifest
   - `01-principles/01-metamodel.md` (levels L1..L5).
   - `01-principles/02-methodology.md` (authoring pipeline).
   - `how-to-write-a-rule` (feature-owning rule authority).

## Deterministic gate
- run `deterministic/check.py <artifact>` — exit 0 PASS / 1 FAIL. Probabilistic proposes; this guarantees (L1 rule 9).