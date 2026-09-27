---
file: README.md
doc-type: README
level: L2
area: A2
position: 1
title: README
summary: Let the user feed the product the **multimodal way**: **voice recording** (memo of what to buy/what
---

# Feature — AI Capture (multimodal input: voice, image, copy-paste)

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: Let the user feed the product the **multimodal way**: **voice recording** (memo of what to buy/what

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

WRITE INFO: > Folder: 05-features/ai-capture/ · Level: L2 · Product owner: `AkuriMarket` (manifest 2026-09-07)

## purpose

Let the user feed the product the **multimodal way**: **voice recording** (memo of what to buy/what
is missing), **image capture** (photo of receipts, products), and **copy & paste** of unstructured
text (list pasted from a WhatsApp/Telegram note or another AI agent). Capture stores a pending
artifact that `ai-assistant` analyzes into domain data (products, prices, pantry state). It is the
INPUT capability; `ai-assistant` is the ANALYSIS capability.

## capabilities (WHAT the feature is)

- **Voice recording** — record/stop a voice memo, store the audio artifact, request transcription
  (via `ai-assistant`), structured intent (shopping list / pantry state).
- **Image capture** — take a photo via camera or pick from gallery (receipt / product / shelf), store
  the image artifact, request OCR (via `ai-assistant`).
- **Copy & paste** — import text copied from any source (WhatsApp/Telegram/notes/another agent),
  request structure (via `ai-assistant`).
- **Capture repository** — a pending-captures store (audio/image/text artifacts with metadata, status
  pending→analyzed).
- **Mobile-native triggers** — Capacitor camera/voice/storage integrations on the mobile surface.

## boundaries (what covers / what it does NOT; anti-overlap)

- Covers: the capture ACQUISITION (record, shoot, paste) + repository of pending artifacts.
- Does NOT cover: transcription/OCR/intent-structuring (that is `ai-assistant`); does NOT decide
  business outcomes (prices/proposals). It hands artifacts to `ai-assistant` through a declared port.
- Uniquely owns: the capture UX + the artifact store.

## functionalities (the SAME set used across the folder — never mix)

| # | Functionality | What it delivers (vertical) | Status |
|---|---------------|------------------------------|--------|
| F1 | voice-record | Voice memo capture (record/stop) → audio artifact → request transcription | declared/planned |
| F2 | image-capture | Camera/gallery photo (receipt/product) → image artifact → request OCR | declared/planned |
| F3 | copy-paste | Paste unstructured text → text artifact → request structure | declared/planned |
| F4 | capture-repository | Pending-captures store (audio/image/text, status pending→analyzed) | declared/planned |

## iteration scope (this build)

Capture UX + artifact repository on `akuri-back` (in-memory/media store stub) + declared ports to
`ai-assistant`. Capacitor camera/voice bind when the mobile surface connects.

## references

- Construction guide: `vertical.md`.
- Media/upload exemplar: docs under `../03-project-specs/frontend/capacitor/` and the declared
  `persistence.filestorage` (Cloud Storage for media — instance-pool honest gap).
- Depends on: `identity-auth` (user scope) and `ai-assistant` (analysis).
- Manifest scope-include: `../00-manifest/00-project-manifest.md` §2.

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
