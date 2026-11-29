---
file: README.md
doc-type: README
level: L3
area: A2
position: 1
title: PRINCIPLES
summary: The Akuri-OMA Angular philosophy explained to a normal user, from the most
  general (what Akuri-OMA is and why) to the most specific (how pages are built). Read the
  numbered documents in order.
---

# 01 — Principles (read me first)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this folder explains, for a normal user, the philosophy behind the Akuri-OMA
Angular pack — what each thing is, why it exists, and how it is built. It goes from the
most general to the most specific.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. Each technology states its own principles; they never mix.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=GENERAL_TO_SPECIFIC.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=ONE_IDEA_PER_DOCUMENT.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: CONTENT

### SECTION 01-CONTENT

WRITE INFO: > Reading order — from general to specific

**Akuri-OMA in one sentence.** A deterministic construction methodology: the *form* of
every artifact is fixed and guaranteed by gates; the model only fills the *content*. The
guarantee lives next to the thing it guarantees (proximity), and what a thing IS is
**declared**, never inferred.

Read the documents in this order:

| # | Document | Answers |
|---|---|---|
| **01** | `01-creating-an-instance.md` | How a brand-new Angular workspace is created and what our methodology adds on top of the Angular CLI. |
| **02** | `02-project-structure.md` | What goes in `core/`, `modules/` and `shared/`, and why. |
| **03** | `03-environment-and-styling.md` | How environments work and how the CSS/design tokens are wired. |
| **04** | `04-routing.md` | How routing works: layouts, lazy modules, guards, the URL contract. |
| **05** | `05-modules.md` | How a feature module is built. |
| **06** | `06-pages.md` | How a page is built — the view, its lifecycle, its logic, and its complexity. |
| **07** | `07-naming.md` | How every file and folder is named — the TYPE in the file, the FEATURE in the folder. |

Each document ends by pointing to the **rules** and **patterns** that make the idea
enforceable (a rule has a deterministic gate; a pattern explains *how*).

### SECTION 02-HOW-TO-READ-THE-RULES

WRITE INFO: this folder explains the WHY. The WHAT-with-a-gate lives in `rules/` (each rule
has a `check-*.py`), the HOW lives in `03-patterns/angular-implementation-patterns/`, and the selectable
sets are the rulesets `angular-page` (a page) and `angular-naming` (file/folder names). The
explanation here and the gate there say the same thing.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the principles hold when every idea here has a matching rule or pattern in this
pack.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
