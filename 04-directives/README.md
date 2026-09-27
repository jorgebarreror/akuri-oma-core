---
file: README.md
doc-type: README
level: L1
area: A1
position: 5
title: AKURI_OMA_DIRECTIVES_INDEX
summary: Index of the conceptual directives — one compact document per directive.
  A1 defines directives (conceptual, no gate); A2 implements the RULE (with its gate)
  where the directive is applied.
---

# Directives — The Conceptual Directives

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this folder holds the conceptual directives of the methodology: one
compact document per directive. Each directive states its scope and its normative
statements (MUST / MUST NOT / MAY), as a descriptive document that obliges — but it
is conceptual.

WRITE INFO: a DIRECTIVE has NO gate of its own. Its enforcement — the RULE with its
deterministic gate (create/audit/fix) — is implemented in A2, per project, where the
directive is applied. A1 defines directives; A2 builds and runs the rules that
enforce them.

WRITE INFO: en: A directive is conceptual; its enforcing rule lives in A2. | es: Una
directiva es conceptual; su regla que la hace cumplir vive en A2.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to locate a directive; applied in USE_MODE=AUDIT
to verify a directive's statements.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECH-NEUTRAL (L1). No technology is owned at this level.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ONE_DIRECTIVE_ONE_DOCUMENT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=DEFINE_IN_A1_ENFORCE_IN_A2.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-DIRECTIVES

WRITE INFO: the conceptual directives are:
  | Directive | File | Summary |
  |-----------|------|---------|
  | Everything in English | `language.md` | code, comments, and docs in English; bilingual text only as `en: | es:` |
  | One Module at a Time | `one-module-at-a-time.md` | module operations run serially, never interleaved |
  | Agent Builds, the Human Runs | `agent-builds-human-runs.md` | the agent verifies at compile/build; the human runs the app |
  | Explicit Declaration Beats Heuristics | `explicit-beats-heuristic.md` | classifications are declared, never inferred |

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the index is consistent when every listed directive document exists,
carries its frontmatter, and its statements are MUST.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when every listed directive resolves; FAIL
otherwise, naming the missing directive.
