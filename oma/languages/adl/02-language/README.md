---
file: README.md
doc-type: LANGFORM-REFERENCE
level: A1
area: adl-engine
position: 1
title: ADL_LANGUAGE_AND_VOCABULARY
summary: How the engine loads and uses the ADL vocabulary. This repository owns
  the grammar (adl-language.md) and the vocabulary (vocab.base.yaml); akuri-studio
  and every technology adapter consume them.
---

# ADL — LANGUAGE REFERENCE & VOCABULARY

## CHAPTER 1: SOURCE OF TRUTH

### SECTION 01-NORMATIVE-SPEC

WRITE INFO: this repository owns the normative ADL — the grammar
(`adl-language.md`), the words (`vocab.base.yaml`) and the parser/checker.

WRITE RULE: the engine is the SINGLE SOURCE of the design language.
`akuri-studio` and every technology adapter INVOKE it; they do not restate the
grammar, nor keep a copy of the vocabulary, nor ship their own checker.

WRITE RULE: the engine loads the vocabulary from `--vocab`, defaulting to the
owned `vocab.base.yaml`. A project may pass a wider vocabulary, but the
structural parent rules never change.

### SECTION 02-CONTRACT

WRITE INFO: `adl check` emits the akuri-pseudocode tool contract
(`PASS:/FAIL:/WARN:/INFO:`), so `akuri-studio` and the engine can wire it as a
tool/mechanism without a parser of their own.

WRITE INFO: `adl plan` produces the renderer-agnostic **Design Plan**
(`schemaVersion: 1`); every technology adapter consumes the Plan, never ADL.
