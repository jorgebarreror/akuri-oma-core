---
file: 24-file-upload-media.md
doc-type: SPEC
level: L2
area: A2
position: 1
title: 24_FILE_UPLOAD_MEDIA
summary: A system for **uploading, storing, optimizing, and serving files** — images, documents, and other media. It handles the complete lifecycle from the moment a 
category: nestjs
scope: the nestjs specification
---

# File Upload & Media Processing

## CHAPTER 1: PURPOSE & USE MODES

### SECTION 01-PURPOSE

WRITE INFO: A system for **uploading, storing, optimizing, and serving files** — images, documents, and other media. It handles the complete lifecycle from the moment a user selects a file to when it's displayed on screen, including automatic image optimization.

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

WRITE INFO: ## What it is

A system for **uploading, storing, optimizing, and serving files** — images, documents, and other media. It handles the complete lifecycle from the moment a user selects a file to when it's displayed on screen, including automatic image optimization.

## What it does

- **File Upload**: Accept files from users via REST API
- **Image Optimization**: Automatically resize and compress images using Sharp
- **Media Processing Pipeline**: Multi-step processing (upload → optimize → store → return URL)
- **File Type Validation**: Accept only allowed file types (images, documents, etc.)
- **Size Limits**: Enforce maximum file sizes
- **Media Assets**: Track uploaded files as first-class entities with metadata
- **Multiple Storage Backends**: Store in Firebase Storage (production) or local filesystem (dev)

### Media processing pipeline

```
Upload → Validate type/size → Resize/optimize (Sharp) → Store (Firebase/Local) → Return URL
```

## How it's implemented

1. **FileController** and **MediaController** handle upload endpoints
2. **FileStorageAdapter** stores files using the storage driver (Firebase or Local)
3. **SharpImageOptimizerAdapter** processes images: resize, compress, convert formats
4. **MediaProcessingPipelineService** orchestrates the full pipeline
5. **FileUploadedEntity** and **MediaAssetEntity** track file metadata in the database
6. **FileTypeEntity** defines allowed file types and their constraints

### How an image upload works

1. User selects a property image (3000x2000 JPEG, 5MB)
2. Controller receives the file and validates type/size
3. Sharp optimizer resizes to max 1200px width, compresses to 85% quality
4. Optimized image (~200KB) is stored in Firebase Storage
5. File URL and metadata are saved to the database
6. Return URL to the frontend for display

## Why it matters

- **User experience**: Images load fast thanks to automatic optimization
- **Storage efficiency**: Optimization reduces storage costs by 60-80%
- **Consistency**: All images follow the same size/quality standards
- **Security**: File type validation prevents malicious uploads
- **Flexibility**: Storage backend is swappable without code changes

## Technical reasons

- Sharp is the fastest Node.js image processing library (libvips-based)
- Pipeline pattern allows adding new processing steps (watermark, EXIF strip) without changing existing code
- Storage abstraction means dev uses local files, production uses Firebase — same code
- Entity tracking enables file management (list, delete, replace) beyond just upload
- The adapter pattern keeps image processing decoupled from business logic

## CHAPTER 4: EVALUATION & CLOSING

### SECTION 01-EVALUATION

WRITE INFO: the document closes when its gate passes.

### SECTION 02-REPORT

WRITE INFO: REPORT verdict = PASS | FAIL.
