---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: REFERENCES
summary: Starting points for creating a new Angular instance — the RULE (what is
  referenced vs what is copied), an index of the Angular-specific artifacts, and the
  bridge to the technology-agnostic design inputs.
---

# 99 — References (starting points)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: the starting points a new Angular instance (and its pages) is built from.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. Other technologies have their own `99-references/`.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=REFERENCE_VS_COPY.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=SINGLE_SOURCE_OF_TRUTH.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > The rule: separate by NATURE, not by technology

**Referenced (agnostic — lives ONCE, centrally):** tokens, design systems, look & feel,
archetypes. They live in the design library (`design-systems/*`, `design-templates/*`) and the
methodologies pack (patterns, solution templates). **Every technology references the same
source** — nothing is duplicated per technology. See `design-inputs.md`.

**Copied (specific to Angular — lives HERE):** the boilerplate, the `ds-*` components, the
Angular page templates and example pages. These are Angular implementations; Next/Flutter
have their own.

```
DESIGN INPUT (agnostic)                 IMPLEMENTATION (Angular)
tokens · DS · look&feel · archetypes ──► core/modules/shared · ds-* · Tailwind
        lives once (akuri-design + A2)          lives here (99-references/)
                    └────────── bridged by the TOKEN CONTRACT ──────────┘
```

## What is here

| Artifact | Kind | Use |
|---|---|---|
| `design-inputs.md` | reference | where the agnostic design inputs are and the token contract that bridges them |
| `instance-boilerplate/` | **copy** | a minimal, real Angular skeleton to start a new instance |
| `components/` *(to grow)* | reference | the `ds-*` catalogue + usage snippets (⇄ `02-mechanisms/design/design-system`) |
| `page-templates/` *(to grow)* | reference | Angular page archetypes per VL (single / listing / dashboard / form) |
| `examples/pages/` *(to grow)* | reference | canonical example pages (read-only) |

## The rule in one line

> If it changes when the *framework* changes → it is **copied here**. If it changes only
> when the *brand/design* changes → it is **referenced** (agnostic), never duplicated.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the references hold when no agnostic design input is duplicated in the pack and
every Angular starting point is copy-on-create and current.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
