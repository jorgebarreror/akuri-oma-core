---
file: construction-detail.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CONSTRUCTION_DETAIL
summary: - `AI_PROVIDER`, `AI_MODEL`, `AI_KEY` (env; production keys live in the integrated backend env,
category: ai-assistant
scope: the ai-assistant specification
---

# Feature — AI Assistant: Construction Detail (persistence → backend → frontend)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - `AI_PROVIDER`, `AI_MODEL`, `AI_KEY` (env; production keys live in the integrated backend env,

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

WRITE INFO: > Folder: 05-features/ai-assistant/ · Level: L2 · Companion of `README.md` + `vertical.md`.
> Doctrine: the AI is a **probabilistic proposer**; the deterministic gate is the test suite (L1 rule 9).

---

## F1 — ai-text-provider (LLM abstraction)

### Persistence — none (config in env, never DB)
- `AI_PROVIDER`, `AI_MODEL`, `AI_KEY` (env; production keys live in the integrated backend env,
  never the sandbox, never committed).

### Backend (`src/modules/business-operation/ai-analysis/`)
- **Use-cases**: `getProviderConfig` (masked diagnostic), `updateProviderConfig`.
- **Ports**: `AI_TEXT` (outbound: the LLM call abstraction; sandbox = deterministic stub returning
  seeded JSON; prod = real provider).
- **Endpoints**: `GET /ai/provider`, `PATCH /ai/provider`.

### Frontend (`src/app/modules/settings*` AI config)
- **UI**: AI provider/model/key fields (or "sandbox stub" indicator); diagnostic ping.
- **api-sdk**: `aiApi.getProvider/patch`.
- **flow**: settings → view/configure provider; shows connection status.

---

## F2 — audio-transcription

### Persistence — reads artifact (kind=AUDIO) via its `mediaUrl`; writes back
- `ai-assistant` fetches the audio artifact from `ai-capture`, transcribes, and **backfills**
  `transcriptUrl`/`transcriptText` + flips `status=ANALYZED`.

### Backend (ai-analysis)
- **Use-case**: `transcribeAudio(captureId)` — outbound `AI_TRANSCRIBE` port (probabilistic) →
  **deterministic gate** (asserts transcription truth: non-empty, sane length) → update artifact.
- **Ports**: `AI_TRANSCRIBE` (stub/speech-recognition adapter), `CAPTURE_ARTIFACT` port (update).
- **Endpoints**: `POST /ai/transcribe` (body: captureId).

### Frontend (`src/app/modules/capture*`)
- **flow**: voice artifact ANALYZED → transcription appended to the memo card; user can edit the
  (proposed) text before it becomes a list.

---

## F3 — optical-recognition (OCR)

### Persistence — reads artifact (kind=IMAGE); writes back `ocrResult` + `ANALYZED`.
- e.g. receipt: raw lines → `ocrResult` structured (line items).

### Backend (ai-analysis)
- **Use-case**: `ocrImage(captureId)` — `AI_OCR` port (probabilistic) → **deterministic gate**
  (validates line schema: name/qty/price present, price is positive number) → update artifact.
- **Ports**: `AI_OCR` (stub/vision adapter), `CAPTURE_ARTIFACT` port.
- **Endpoints**: `POST /ai/ocr` (body: captureId).

### Frontend (`src/app/modules/scanner*`)
- **flow**: image artifact ANALYZED → OCR lines shown in the receipt screen (editable, then usable
  in reconciliation F5).

---

## F4 — intent-structure (text → domain data)

### Persistence — reads artifact (kind=TEXT or transcriptText); writes back `structuredResult` + `ANALYZED`.
- `structuredResult` = typed DTO: `{ items: [{name, qty, price?, present?}], tender: "SHOPPING_LIST"|"PANTRAY_STATE" }`.

### Backend (ai-analysis)
- **Use-case**: `structureIntent(captureId)` — `AI_TEXT` port (probabilistic) → **deterministic gate**
  (`check-intent`: valid JSON schema, known tender, non-empty items) → store result, update artifact.
- **Ports**: `AI_TEXT`, `CAPTURE_ARTIFACT` port.
- **Endpoints**: `POST /ai/structure` (body: captureId).

### Frontend (`src/app/modules/capture*` ingested lists)
- **flow**: pasted/transcribed text ANALYZED → structured list preview with mapping controls
  (confirm item/name/qty) → user confirms → sends to `smart-grocery` (pantry state / shopping list).

---

## F5 — reconcile-update (receipt ↔ proposal + stock)

### Persistence — `akuri_receipt.receipt_analysis` + `.matched_item` + stock update
- `receipt_analysis`: id, captureId, proposalId, cashTotal, diffTotal, `status`, audit-fields.
- `matched_item`: id, analysisId, productId, proposalItemId?, qty, priceUsd, `matchesProposal: bool`.

### Backend (ai-analysis)
- **Use-cases**:
  - `reconcile(captureId, proposalId)` — takes OCR lines (F3, `AI_OCR`, probabilistic propose) →
    **deterministic reconcile gate**: match each line to proposal item (name/qty/price) →
    produce `{matched, unexpected, priceDiffs}` → write `receipt_analysis` + `matched_item`.
  - `applyStockUpdate` — for matched purchases, refresh `product.currentStockQty` → `defaultTargetQty`
    via `product-catalog` narrow port. **Idempotence**: duplicate receipt number rejected.
- **Ports**: `CAPTURE_ARTIFACT` (read OCR), `RECONCILE_*` + `STOCK_UPDATE` narrow ports
  (to `smart-grocery`/`product-catalog` — cross-module wall, no direct import).
- **Endpoints**: `POST /ai/reconcile` (body: {captureId, proposalId}), `GET /ai/reconcile/latest`.

### Frontend (`src/app/modules/scanner*` reconciliation result)
- **flow**: scanned receipt ANALYZED → reconciliation screen: matched list (price diffs green/red),
  unexpected items (warning), total diff vs proposal → "Actualizar despensa" → stock refreshed → back
  to dashboard with updated stock health.

---

## Cross-layer ordering (build)
Scaffold `ai-analysis` module → config (F1) → deterministic validation helper (the gate, TDD first)
→ OCR/transcribe/structure use-cases with stub ports (F2/F3/F4) → reconcile engine + stock update (F5)
→ frontend settings/scanner/capture consumption via api-sdk. Real LLM/OCR plugs behind `AI_*` ports
later; quality never decides correctness (gates do).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
