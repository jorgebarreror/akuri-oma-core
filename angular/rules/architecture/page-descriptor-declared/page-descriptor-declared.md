---
file: page-descriptor-declared.md
doc-type: RULE
level: L3
area: A2
position: 6
title: PAGE_DESCRIPTOR_DECLARED
summary: In Angular, every page declares its single descriptor via pageMetadata.set,
  the bridge between logic and visual layers and the source of truth for audit, SEO /
  AI-SEO and the in-app agent.
category: architecture
scope: Angular page orchestrators (`*.page.ts`).
gate: deterministic/check-page-descriptor-declared.py
actions: create, audit, fix
---

# RULE — page-descriptor-declared (Angular)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE RULE: every page MUST declare its single descriptor by calling `pageMetadata.set({...})`. — MUST

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: TECHNOLOGY=angular. This rule applies ONLY within Angular.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=SINGLE_PAGE_DESCRIPTOR.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: NONE here.

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: THE-RULE

### SECTION 01-THE-INVARIANT

WRITE RULE: the page orchestrator declares `pageMetadata.set({...})` (identity + structure
+ logic + seo/ai/lifecycle as applicable). — MUST

### SECTION 02-THE-GATE

WRITE INFO: the gate is `deterministic/check-page-descriptor-declared.py`. `--action=audit`
fails on any `*.page.ts` without a `pageMetadata.set(` declaration.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the rule holds when the gate returns exit 0 over the page directory.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
