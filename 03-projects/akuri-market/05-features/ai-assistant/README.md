---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: Be the **AI integration** of the product: it consumes artifacts produced by `ai-capture` (voice,
---

# Feature — AI Assistant (AI integration: transcribe, OCR, structure, reconcile)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Be the **AI integration** of the product: it consumes artifacts produced by `ai-capture` (voice,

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

WRITE INFO: > Folder: 05-features/ai-assistant/ · Level: L2 · Product owner: `AkuriMarket` (manifest 2026-09-07)

## purpose

Be the **AI integration** of the product: it consumes artifacts produced by `ai-capture` (voice,
image, pasted text) and turns them into **domain data** (transcribed text, OCR lines, structured
products/prices/pantry-state), and **reconciles** purchased receipts against the active proposal
(matched/unexpected, price differences, stock update). It is the ANALYSIS capability; `ai-capture`
is the INPUT capability. Per Akuri-OMA: the AI is a **probabilistic proposer** — the deterministic
gate is the test suite, never the model.

## capabilities (WHAT the feature is)

- **AI provider / text** — configure/abstract the LLM (provider, key, model) behind a declared
  `AI_TEXT` port (probabilistic). Never touches the DOM or the truth store directly.
- **Audio transcription** — voice memo → text (community/LLM ASR via `AI_TRANSCRIBE` port).
- **Optical recognition (OCR)** — receipt/image → structured lines (via `AI_OCR` port).
- **Intent structuring** — unstructured text/image/transcript → domain data: products, quantities,
  prices, pantry present/missing.
- **Reconcile & update** — match receipt lines vs proposal (matched/unexpected, price diff), update
  Master List stock (idempotence on duplicate). Deterministic-gated.

## boundaries (what covers / what it does NOT; anti-overlap)

- Covers: the AI processing pipeline + the deterministic gate that validates AI output.
- Does NOT cover: capture acquisition (that is `ai-capture`); pricing/taxes (that is
  `price-intelligence`); the Master List catalogue CRUD (that is `smart-grocery`). It is consumed by
  those features via declared ports, never as an import into their modules.
- Uniquely owns: the AI abstraction (`AI_*` ports), the probabilistic propose / deterministic check
  pairing, and reconciliation logic against a proposal.

## functionalities (the SAME set used across the folder — never mix)

| # | Functionality | What it delivers (vertical) | Status |
|---|---------------|------------------------------|--------|
| F1 | ai-text-provider | Abstract the LLM/language model behind `AI_TEXT` port; config/diagnostic | declared/planned |
| F2 | audio-transcription | Voice memo (ai-capture F1) → text via `AI_TRANSCRIBE` port | declared/planned |
| F3 | optical-recognition | Image (ai-capture F2) → receipt/product lines via `AI_OCR` port | declared/planned |
| F4 | intent-structure | Text/transcript (ai-capture F3/F2) → domain data (products, prices, pantry state) | declared/planned |
| F5 | reconcile-update | Match receipt vs proposal (matched/unexpected, price diff) + stock update; idempotence | declared/planned |

## iteration scope (this build)

AI pipeline + deterministic gates on the `akuri-back` sandbox; stub AI ports first (deterministic
fallbacks/heuristics), real LLM/OCR plugs in behind `AI_*` ports when the integrated backend wires
the provider. Reconciliation is deterministic-gated (test suite) regardless of model quality.

## references

- Construction guide: `vertical.md`.
- AI as proposer exemplar: the receipt/pantry AI in the prototype (`akuri-market-monorepo/prototype/compra-inteligente/`);
  deterministic-gate doctrine per L1 rule 9 / `../03-project-specs/backend/nestjs/rules/`.
- Consumes: `ai-capture` artifacts; supplies: `smart-grocery` (reconcile → stock), `price-intelligence` (structured prices).
- Manifest scope-include: `../00-manifest/00-project-manifest.md` §2.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
