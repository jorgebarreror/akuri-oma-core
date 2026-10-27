---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: README
summary: Akuri-OMA has THREE kinds of documented decisions. They must NEVER be mixed in one
---

# AKURI-OMA Angular Implementation Patterns — Catalog

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Akuri-OMA has THREE kinds of documented decisions. They must NEVER be mixed in one

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: see the technology sections of this repository.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: NONE here.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > **Catalog of implementation patterns for the Angular stack** (L4, arena A3).
> Each pattern documents HOW a standard is implemented in Angular with real A3 paths,
> its deterministic gate and its status.
> Pages and modules do NOT re-document the pattern — they reference this catalog from
> their `docs/` folder (section `## Implementation Patterns`).

## What belongs here — the classification rule

Akuri-OMA has THREE kinds of documented decisions. They must NEVER be mixed in one
file, because they change at different rates and are guaranteed by different gates:

| Kind | Question it answers | Lives in | Example | Gate |
|------|---------------------|----------|---------|------|
| **Methodology** | *Why / with what invariant?* | `akuri-oma-system/` (A1) | Rule 9: probabilistic proposes, deterministic guarantees; the four gates | level discipline (rule authoring) |
| **Architecture pattern** | *What structure, framework-agnostic?* | `../nestjs-arcitecture-patterns/` (shared) | Hexagonal (P1), api-sdk as sole egress port | `00-audit/tools/05-audit-patterns/check-*.ts` |
| **Implementation pattern** | *How exactly in Angular?* | **THIS catalog** | page-as-orchestrator, ds-* component, semantic tokens, lazy module routes | design-system checks (`ds.contract.json`), `tools/check-colors.mjs`, A2 `deterministic/check.py` |

**Decision rule:** *"Would this change if we switched the framework (e.g. React,
Svelte, plain TS)?"*
- **No** → architecture pattern (or methodology if it is an invariant).
- **Yes** → implementation pattern: it belongs here, in Angular terms.

The design system (`design/design-system.md`), semantic tokens (`design/semantic-tokens.md`) and the
page-as-orchestrator construction (`page/page-model.md`, `page/page-structure.md`,
`page/logic-layer.md`, `page/nested-containers-and-siblings.md`) are implementation patterns: the *concept* (a component catalog, token-driven styling,
separation of state/presentation) is framework-agnostic; the *official mode*
(standalone + `OnPush`, `@Component` wiring, `--ds-*` CSS custom properties,
`loadComponent` lazy routes, universal integrator) is Angular mechanics.

## How to use this catalog

1. A page can combine several patterns. Every pattern it uses is declared in its
   `docs/` folder (section `## Implementation Patterns`), one row per pattern,
   linking to its doc here.
2. Each entry declares the **deterministic gate** that verifies it. If the gate does
   not exist yet or does not apply, the doc says so explicitly (verification is never
   assumed).
3. The source of truth for implementation is the A3 code
   (`invesnetwork-monorepo/invesnetwork-platform/`); this catalog is the
   specification (A2) that declares how the standards are implemented in Angular.

## Patterns

| # | Pattern | Doc | Solves | Deterministic gate | Status |
|---|---------|-----|--------|--------------------|--------|
| AI-01 | **Module Philosophy** | `module/module-philosophy.md` | What a module IS in the frontend: a group of feature pages + routes, zero business logic | `check-*` (module structure) | ✅ in use (`modules/inves*`) |
| AI-02 | **Routing System** | `module/routing-system.md` | Layouts eager + pages lazy; one `<module>.routes.ts` per module | `how-to-create-routes` tools | ✅ in use |
| AI-03 | **Page Structure** | `page/page-structure.md` | Page = orchestrator (state + data providers, renders no content) | page audit checks (`02-audit-architecture`) | ✅ in use |
| AI-04 | **api-sdk Only Contact** | `module/api-sdk-only-contact.md` | The ONLY backend contact: orval-generated client + `API_BASE_URL` token; pages never use raw `HttpClient` | `api-sdk-only-contact` (A2 rule), `api-sdk-freshness` | ✅ in use (`invesnetwork-shared/src/lib/api-sdk`) |
| AI-05 | **Design System** | `design/design-system.md` | `ds-*` component catalog, build-on-demand, DS over UX over modules | `check-component-usage`, `ds.contract.json` | ✅ in use (`shared/design`) |
| AI-06 | **Semantic Tokens** | `design/semantic-tokens.md` | Two-tier tokens (primitives → composites), `--ds-*`/`--color-*` only, dark mode hook | `check-semantic-tokens`, `tools/check-colors.mjs` | ✅ in use (`tokens/index.css`) |
| AI-07 | **Nested Containers & Siblings** | `page/nested-containers-and-siblings.md` | Construction by nested containers (`ds-container` role chain) + dumb sibling sections over shared state | `check-layout-contract` | ✅ in use |
| AI-08 | **UX Layer** | `design/ux-layer.md` | App components `ux-*` on top of the DS; build-on-demand with declared consumer | DS-UX-STD-001 checks | ✅ in use (`shared/ux`) |
| AI-09 | **Layouts (page shells)** | `page/layouts.md` | Shared eager layouts composing header + nav + `<router-outlet>`; pages reference no layout | layout audit checks | ✅ in use (`shared/layouts`) |

## Pattern document structure (mandatory)

Every `*.md` in this catalog uses this fixed structure (aligned with
`../nestjs-arcitecture-patterns/*.md`):

```
# <Pattern> — Implementation Pattern
> Level L4 · Arena A3 · Governs <paths/files it governs> · Type: implementation
## Problem (what it solves)
## When to use it (application criteria for a module)
## Solution / implementation in this stack (real A3 paths)
## Out of scope / limits
## Deterministic gate and status
```

## Structural rule — documentation language

**English is ALWAYS the language of documentation** (code comments, page docs,
`docs/*.md`, this catalog). Spanish (es) may only appear as a bilingual
companion translated after the English text — never as the primary language.
This is a structural rule: an English-only doc is the canonical artifact.

## Reference: canonical how-tos (A2/A3)

- Module/page/layout how-tos: `technologies/angular/angular-akuri-oma-module/how-to/*`
  (`how-to-create-module`, `how-to-create-routes`, `how-to-create-page`,
  `how-to-create-layout`, `how-to-create-shared`, `how-to-document-module`, `how-to-report-audit`).
- Design-system conformance: `technologies/angular/angular-akuri-oma-page/how-to/design/how-to-conform-design-system/how-to-conform-design-system.md`.
- A2 rules of reference: `projects/akuri-market/03-project-specs/frontend/angular/`
  (`01-bootstrap`, `02-design-system`, `03-app-elements`, `04-state-and-api-sdk`).
- A2 source layout (frontend rules): `projects/invesnetwork/00-manifest/source-layout.md`.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
