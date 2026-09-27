---
file: vertical.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: VERTICAL
summary: - Backend `src/modules/business-operation/capture/` → F1..F4; `src/modules/support-services/media/` → storage.
category: ai-capture
scope: the ai-capture specification
---

# Feature — AI Capture: Vertical Trace (the construction guide)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - Backend `src/modules/business-operation/capture/` → F1..F4; `src/modules/support-services/media/` → storage.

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

WRITE INFO: > Folder: 05-features/ai-capture/ · Level: L2 · Companion of `README.md` (same functionalities).

## top-down (functionality → layer element)

| F | Functionality | Persistence | Backend (module/use-cases) | Endpoints | api-sdk | Frontend (page/section) |
|---|---------------|-------------|----------------------------|-----------|---------|--------------------------|
| F1 | voice-record | `akuri_capture.artifact` (audio) + `persistence.filestorage` (declared) | `support-services/media` + `business-operation/capture`: voice artifact use-case, `CAPTURE_REPOSITORY` port, `AUDIO_STORE` port; requests transcription via `ai-assistant` port | `POST /captures/voice` | pending | pending (`modules/capture*` voice UI) + Capacitor voice |
| F2 | image-capture | `akuri_capture.artifact` (image) + filestorage | `business-operation/capture`: image artifact use-case, `IMAGE_STORE` port; requests OCR via `ai-assistant` port | `POST /captures/image` | pending | pending (`modules/capture*` camera UI) + Capacitor camera |
| F3 | copy-paste | `akuri_capture.artifact` (text) | `business-operation/capture`: text artifact use-case; requests structure via `ai-assistant` port | `POST /captures/paste` | pending | pending (`modules/capture*` paste UI / share-sheet) |
| F4 | capture-repository | `akuri_capture.artifact` (all kinds) | `business-operation/capture`: list/get/status use-cases (pending→analyzed), `CAPTURE_REPOSITORY` port | `GET /captures`, `PATCH /captures/:id` (status) | pending | pending (`modules/capture*` inbox) |

## bottom-up (layers → functionality)

- Backend `src/modules/business-operation/capture/` → F1..F4; `src/modules/support-services/media/` → storage.
- Frontend `src/app/modules/capture*` → F1..F4 pages/sections; Capacitor camera/voice in `akuri-market-capacitor`.
- Cells F1..F4 are declared-not-built → "pending", not "absent".

## cross-module invariants

- Every artifact is bound to the authenticated household (`identity-auth` scope) — FO1.
- Capture does NOT analyze: it writes the artifact with status `PENDING` and hands a pointer to
  `ai-assistant` via a declared port (no AI logic here, per anti-overlap).
- `ai-assistant` updates the artifact to `ANALYZED` + attaches the structured result.
- Media is stored in `persistence.filestorage` (Cloud Storage) — declared-but-not-yet-deployed
  (honest gap) → stub store in sandbox.

## completeness check

- Backend "done" per slice: orchestrator `--verify` + `tsc --noEmit` + `nest build` exit 0 + unit/e2e suites pass.
- Frontend "done": api-sdk contact + page rows real.
- "pending" = declared partial state, not a gap.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
