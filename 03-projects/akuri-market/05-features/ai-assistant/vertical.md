# Feature — AI Assistant: Vertical Trace (the construction guide)

> Folder: 05-features/ai-assistant/ · Level: L2 · Companion of `README.md` (same functionalities).

## top-down (functionality → layer element)

| F | Functionality | Persistence | Backend (module/use-cases) | Endpoints | api-sdk | Frontend (page/section) |
|---|---------------|-------------|----------------------------|-----------|---------|--------------------------|
| F1 | ai-text-provider | (config: model/key — env, never DB) | `business-operation/ai-analysis`: provider config use-case, `AI_TEXT` port (probabilistic), `AI_CONFIG` store; diagnostic | `GET /ai/provider`, `PATCH /ai/provider` | pending | pending (`modules/settings*` AI config) |
| F2 | audio-transcription | (transient; result → `akuri_capture.artifact` ANALYZED) | `business-operation/ai-analysis`: transcript use-case via `AI_TRANSCRIBE` port (probabilistic) + deterministic validation | `POST /ai/transcribe` (from capture F1) | pending | pending (`modules/capture*` / `modules/settings*`) |
| F3 | optical-recognition | (OCR result → artifact ANALYZED) | `business-operation/ai-analysis`: OCR use-case via `AI_OCR` port (probabilistic) + structured-lines validation | `POST /ai/ocr` (from capture F2) | pending | pending (`modules/scanner*` receipt OCR UI) |
| F4 | intent-structure | (structured domain data → artifact ANALYZED) | `business-operation/ai-analysis`: structure use-case via `AI_TEXT` (probabilistic) → `structured intent` DTO; deterministic `check-<intent>` | `POST /ai/structure` (from capture F3/F2) | pending | pending (`modules/capture*` / ingested lists) |
| F5 | reconcile-update | `akuri_receipt.receipt_analysis` + matched items + stock update | `business-operation/ai-analysis`: reconcile use-case (probabilistic propose) + **deterministic** item-match/price-diff/stock-update gate + idempotence; consumes `smart-grocery` proposal + `product-catalog` stock via narrow ports | `POST /ai/reconcile`, `GET /ai/reconcile/latest` | pending | pending (`modules/scanner*` reconciliation result) |

## bottom-up (layers → functionality)

- Backend `src/modules/business-operation/ai-analysis/` → F1..F5 (for F5 reconciles via
  `RECONCILE_PROPOSAL` + `STOCK_UPDATE` narrow ports; no direct import into `smart-grocery`).
- Frontend `src/app/modules/scanner*` → F3/F5; `src/app/modules/capture*` → F2/F4; `src/app/modules/settings*` → F1.
- Cells F1..F5 are declared-not-built → "pending", not "absent".

## cross-module invariants

- AI ports (`AI_TEXT`, `AI_TRANSCRIBE`, `AI_OCR`) are **probabilistic** providers — the deterministic
  gate is the **test suite** (validation functions), never the model (L1 rule 9).
- Reconcile (F5) idempotence: a duplicate receipt number is rejected; an item match updates
  `currentStockQty` → `defaultTargetQty`.
- Structured domain data (F4) flows into `smart-grocery`/`price-intelligence` only through the
  artifact (repositories/ports), never as a direct module import — the cross-module wall.

## completeness check

- Backend "done": orchestrator `--verify` + `tsc --noEmit` + `nest build` exit 0 + unit/e2e suites pass
  (the deterministic gate explicitly asserts AI output validity).
- Frontend "done": api-sdk contact + page rows real.
- "pending" = declared partial state, not a gap.