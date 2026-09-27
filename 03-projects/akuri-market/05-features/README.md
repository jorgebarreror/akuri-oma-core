---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: Each feature derives from the AkuriMarket product (see `00-manifest/00-project-manifest.md` §4).
---

# Features — AkuriMarket

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Each feature derives from the AkuriMarket product (see `00-manifest/00-project-manifest.md` §4).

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

WRITE INFO: > File: 05-features/README.md
> Level: L2 · Area: A2 declares · Home of the WHAT (conceptual, zero technology)

Each feature derives from the AkuriMarket product (see `00-manifest/00-project-manifest.md` §4).
Each feature folder holds:
- `README.md` — the WHAT: purpose, capabilities (what the feature is), boundaries(anti-overlap),
  functionalities(F number, the SAME set used across the folder), iteration scope, references.
- `vertical.md` — the construction guide: bidirectional trace persistence→backend→api-sdk→frontend
  per functionality (top-down and bottom-up;never a gap while documented).
- `construction-detail.md` — the **function-by-function description across the three layers**:
  persistence (tables/fields) → backend (module/use-cases/ports/endpoints/DTOs) → frontend
  (page/state/api-sdk/flow). This is the SOC-ready functional spec for each capability.

The build/audit machinery is the per-technology orchestrator (not a doc).

## The features (capability map)

| Feature folder | What it covers | Core capabilities | Core functionalities |
|----------------|----------------|-------------------|----------------------|
| `identity-auth` | Authentication & household identity | Firebase Auth, household profile, session/guards | F1 authentication · F2 household-profile · F3 secure-session |
| `smart-grocery` | The shopping-habit core | Master List, inspection, proposal, session, analytics | F1 catalog-management · F2 home-inspection · F3 shopping-proposal · F4 purchase-session · F5 analytic-habit |
| `price-intelligence` | Pricing reality + web price search | Exchange rates, store rules, web price search, comparison/spread | F1 exchange-rates · F2 store-pricing-rules · F3 price-search · F4 price-comparison |
| `ai-capture` | Multimodal INPUT (voice/image/paste) | Voice recording, image capture, copy-paste, capture repository | F1 voice-record · F2 image-capture · F3 copy-paste · F4 capture-repository |
| `ai-assistant` | AI INTEGRATION (analysis) | AI provider, transcription, OCR, intent structuring, reconciliation | F1 ai-text-provider · F2 audio-transcription · F3 optical-recognition · F4 intent-structure · F5 reconcile-update |

## Capability → feature map (how the requested capabilities land)

| Requested capability | Primary feature (OWNER) | Consumed/reinforced by |
|----------------------|-------------------------|-------------------------|
| Autenticación | `identity-auth` | every feature (auth scope) |
| Búsqueda de precios (web) | `price-intelligence` (F3) | `smart-grocery` pricing, `price-intelligence` F4 |
| Integración con IA | `ai-assistant` | `ai-capture` (input), `smart-grocery`/`price-intelligence` (results) |
| Copiar y pegar información | `ai-capture` (F3) | `ai-assistant` F4 (structure) |
| Sistema de grabado de voz | `ai-capture` (F1) | `ai-assistant` F2 (transcription) |
| Toma de imágenes | `ai-capture` (F2) | `ai-assistant` F3 (OCR) |

## Coherence / cross-feature boundaries
- `ai-capture` = ACQUISITION only; `ai-assistant` = ANALYSIS only; no AI logic in `ai-capture`.
- `price-intelligence` = pricing/taxes only (no catalogue CRUD); `smart-grocery` = catalogue + flows.
- AI is a probabilistic proposer; the deterministic gate is the test suite, never the model (L1 rule 9).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
