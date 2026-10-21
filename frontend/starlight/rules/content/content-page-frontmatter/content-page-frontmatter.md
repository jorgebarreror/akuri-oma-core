---
file: content-page-frontmatter.md
doc-type: RULE
level: L3
area: A2
position: 1
title: CONTENT_PAGE_FRONTMATTER
summary: In Starlight, every content page declares frontmatter with a non-empty title.
category: content
scope: Starlight content pages (`content/**/*.md`, `*.mdx`).
gate: deterministic/check-content-page-frontmatter.py
actions: create, audit, fix
---

# RULE — content-page-frontmatter (Starlight)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: in Starlight, every content page MUST declare frontmatter with a non-empty `title`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=starlight. This rule applies ONLY within the Starlight docs site.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=CONTENT_COLLECTION.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=TYPED_FRONTMATTER.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: every page under a `content/` tree declares frontmatter with a non-empty
`title`. — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-content-page-frontmatter.py`; `--action=audit`
fails listing every content page without a frontmatter title.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the target.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
