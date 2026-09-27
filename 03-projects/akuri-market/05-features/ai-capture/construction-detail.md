---
file: construction-detail.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: CONSTRUCTION_DETAIL
summary: - Artifact row: `id`, `kind=AUDIO`, `householdId`, `status=PENDING`, `mediaUrl` (pointer), `mimeType`,
category: ai-capture
scope: the ai-capture specification
---

# Feature — AI Capture: Construction Detail (persistence → backend → frontend)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: - Artifact row: `id`, `kind=AUDIO`, `householdId`, `status=PENDING`, `mediaUrl` (pointer), `mimeType`,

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

WRITE INFO: > Folder: 05-features/ai-capture/ · Level: L2 · Companion of `README.md` + `vertical.md`.

---

## F1 — voice-record (voice memo capture)

### Persistence — `akuri_capture.artifact` (kind=AUDIO) + `persistence.filestorage`
- Artifact row: `id`, `kind=AUDIO`, `householdId`, `status=PENDING`, `mediaUrl` (pointer), `mimeType`,
  `durationMs`, `transcriptUrl?` (backfilled by `ai-assistant`), audit-fields.
- Media blob → `persistence.filestorage` (Cloud Storage, **honest gap** → sandbox stub writes to disk).

### Backend (`src/modules/business-operation/capture/`)
- **Use-case**: `createVoiceArtifact` (store blob from client → artifact row PENDING).
- **Ports**: `CAPTURE_REPOSITORY`, `MEDIA_STORE` (filestorage adapter / disk stub).
- **Endpoints**: `POST /captures/voice` (multipart: audio blob → `{id, mediaUrl}`).
- **Chain-out**: `createVoiceArtifact` hands a pointer to `ai-assistant` (`AI_TRANSCRIBE` port) which
  backfills `transcriptUrl` + flips status `ANALYZED`.

### Frontend (`src/app/modules/capture*` voice + Capacitor)
- **UI**: record/stop button (Capacitor `Media`/`Filesystem` capture); waveform placeholder.
- **State**: `CaptureState` (recording, capturing, status).
- **api-sdk**: `captureApi.postVoice(blob)`.
- **flow**: hold to record → stop → upload blob → artifact PENDING → "analizando…" → transcription
  returns via `ai-assistant` → shown/editable.

---

## F2 — image-capture (camera / gallery)

### Persistence — `akuri_capture.artifact` (kind=IMAGE) + filestorage
- Artifact row: `kind=IMAGE`, `status=PENDING`, `mediaUrl`, `ocrResult?` (backfilled), audit-fields.
- Image blob → filestorage / disk stub.

### Backend (`src/modules/business-operation/capture/`)
- **Use-case**: `createImageArtifact`.
- **Ports**: `CAPTURE_REPOSITORY`, `MEDIA_STORE`.
- **Endpoints**: `POST /captures/image` (multipart image → `{id, mediaUrl}`).
- **Chain-out**: → `ai-assistant` (`AI_OCR` port) backfills `ocrResult` + status `ANALYZED`.

### Frontend (`src/app/modules/scanner*` camera + Capacitor)
- **UI**: camera/gallery trigger (Capacitor `Camera` plugin); receipt/product preview box.
- **api-sdk**: `captureApi.postImage(blob)`.
- **flow**: tap camera → take/pick photo → upload → OCR analysis state → structured receipt.

---

## F3 — copy-paste (import unstructured text)

### Persistence — `akuri_capture.artifact` (kind=TEXT)
- Artifact row: `kind=TEXT`, `status=PENDING`, `textBody` (the pasted content), audit-fields.
- No media blob (text stored inline).

### Backend (`src/modules/business-operation/capture/`)
- **Use-case**: `createTextArtifact`.
- **Ports**: `CAPTURE_REPOSITORY`.
- **Endpoints**: `POST /captures/paste` (body: text → `{id}`).
- **Chain-out**: → `ai-assistant` (`AI_TEXT`/structure) backfills `structuredResult` + `ANALYZED`.

### Frontend (`src/app/modules/capture*` paste)
- **UI**: paste textarea / share-sheet handler (receive pasted list from WhatsApp/Telegram/another
  agent); "Estructurar" action.
- **api-sdk**: `captureApi.postPaste(text)`.
- **flow**: paste → submit → "estructurando…" → structured list preview → user confirms/accedes.

---

## F4 — capture-repository (pending→analyzed inbox)

### Persistence — `akuri_capture.artifact` (all kinds, single store)
- Shared `artifact` table keyed by `id`/`householdId`; `status` is the lifecycle
  (`PENDING → ANALYZED`; `FAILED` on invalid AI output).

### Backend (`src/modules/business-operation/capture/`)
- **Use-cases**: `listArtifacts` (by household + status, paginated), `getArtifact`,
  `updateStatus` (called by `ai-assistant` on analysis completion/failure).
- **Ports**: `CAPTURE_REPOSITORY`.
- **Endpoints**: `GET /captures?status=`, `GET /captures/:id`, `PATCH /captures/:id`.

### Frontend (`src/app/modules/capture*` inbox)
- **UI**: capture inbox (list of voice/image/text with status badges; tap an ANALYZED artifact to open
  its structured result).
- **State**: `CaptureState.artifacts` (list, status filters).
- **api-sdk**: `captureApi.list/get/patchStatus`.

---

## Cross-feature contract
Capture NEVER analyzes (status stays PENDING); `ai-assistant` flips to ANALYZED. Every artifact is
scoped by authenticated `householdId` (`identity-auth`). Media in `persistence.filestorage`
(declared-but-not-yet-deployed → sandbox disk stub).

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
