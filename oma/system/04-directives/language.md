---
file: language.md
doc-type: DIRECTIVE
level: L1
area: A1
position: 3
title: DIRECTIVE_EVERYTHING_IN_ENGLISH
summary: The system is written in English. Code, identifiers, strings, comments,
  and documentation are English by default; bilingual text only where explicitly
  needed, in the declared en: | es: form.
category: transversal
scope: every artifact and every line the system produces.
---

# Directive — Everything in English

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: this directive states that the system is written in English; bilingual
text is allowed only where explicitly needed, and only in the declared `en: | es:`
form.

WRITE INFO: this is a DIRECTIVE (conceptual): its enforcement — the RULE with its
gate (create/audit/fix) — is implemented in A2, where the directive is applied.

### SECTION 02-USE-MODES

WRITE INFO: USE_MODE is one of: INFORM | CONSTRUCT | AUDIT | FIX.

WRITE INFO: Read in USE_MODE=INFORM to know the language of the system; applied in
USE_MODE=AUDIT to detect a language other than English outside an `en: | es:` slot.

## CHAPTER 2: CONTEXT — TECH & PATTERNS

### SECTION 01-TECHNOLOGIES

WRITE INFO: CATEGORY=transversal; SCOPE=every artifact and every line the system
produces.

### SECTION 02-ARCHITECTURE-PATTERNS

WRITE INFO: ARCH_PATTERN=ENGLISH_BY_DEFAULT.

### SECTION 03-DESIGN-PATTERNS

WRITE INFO: DESIGN_PATTERN=BILINGUAL_SLOT (rare, explicit).

### SECTION 04-VISUAL-DESIGN-PATTERNS

WRITE INFO: VISUAL_PATTERN=SINGLE_SOURCE_OF_TRUTH; VISUAL_PATTERN=SNAKE_CASE.

## CHAPTER 3: STEPS

### SECTION 01-THE-DIRECTIVE

WRITE RULE: code (identifiers, names, strings): English. — MUST

WRITE RULE: comments: English. — MUST

WRITE RULE: documentation: English by default. — MUST

WRITE RULE: a bilingual note is written `en: <text> | es: <text>` on a single line,
the Spanish part after the ` | ` separator. — MUST

WRITE RULE: a language other than English MUST NOT appear outside an `en: | es:`
slot. — MUST NOT

WRITE INFO: example of a bilingual note:
  ```
  en: The manifest is the source of truth. | es: El manifest es la fuente de verdad.
  ```

WRITE INFO: bilingual slots are reserved for the rare places a dual text is required
(a key definition, a client-facing note). Programmers read English; do not translate
what does not need translating.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the directive holds when every artifact is in English except explicit
`en: | es:` slots on a single line.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS when no non-English text appears outside an
`en: | es:` slot; FAIL otherwise, naming the offending line.
