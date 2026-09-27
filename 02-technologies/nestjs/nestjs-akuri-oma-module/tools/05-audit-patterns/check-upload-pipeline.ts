#!/usr/bin/env ts-node
/**
 * Tool: check-upload-pipeline
 * en: Verifies the upload pipeline conforms to upload-strategy.md (R1–R5, R7, R9):
 *     1) any controller that uses @UploadedFile AND references the file pipeline
 *        (FileUploadUseCase / FileServicePort / FILE_STORAGE_PORT / UploadFileAndRegisterUseCase)
 *        must route through UploadFileAndRegisterUseCase or uploadAndRegister() — never the
 *        storage adapter directly (R1/R3). Import controllers (calendar/crm/network CSV) that
 *        parse in-memory and never touch the file pipeline are EXEMPT (R9).
 *     2) FileUploadUseCase contains the R2 gate (size cap + contentType allowlist + firebaseUid check).
 *     3) purge use-cases under the file module (file + media) call fileStorage.delete (R5).
 *     4) the documents module does not import FileServicePort/storage adapter (R7).
 * USAGE: ts-node check-upload-pipeline.ts <backend-src-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-upload-pipeline.ts <backend-src-root>'); process.exit(2); }
if (!fs.existsSync(root)) { console.log('FAIL: src root not found.'); process.exit(1); }

const problems: string[] = [];

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else if (entry.name.endsWith('.ts') && !entry.name.endsWith('.spec.ts')) out.push(p);
  }
  return out;
}

const files = walk(root);

// ── 1) Upload endpoints route through the canonical wrapper ─────────────────
const controllers = files.filter(f => f.includes('/infrastructure/http/controllers/'));
for (const f of controllers) {
  const c = fs.readFileSync(f, 'utf8');
  const hasFileInterceptor = /FileInterceptor\(/.test(c);
  const hasUploadedFile = /@UploadedFile\(/.test(c);
  if (!hasFileInterceptor || !hasUploadedFile) continue;

  // Touches the file pipeline at all?
  const referencesFilePipeline =
    /FileUploadUseCase/.test(c) ||
    /FileServicePort/.test(c) ||
    /FILE_SERVICE\b/.test(c) ||
    /FILE_STORAGE_PORT/.test(c) ||
    /UploadFileAndRegisterUseCase/.test(c) ||
    /FileUploadResponse/.test(c);

  if (!referencesFilePipeline) continue; // R9: in-memory import controllers (calendar/crm/network) — exempt

  const usesWrapper =
    /UploadFileAndRegisterUseCase/.test(c) ||
    /uploadAndRegister\(/.test(c) ||
    /uploadFileAndRegisterUseCase\.execute\(/.test(c);

  const callsStorageDirect =
    /FileFirebaseStorageAdapter/.test(c) ||
    /fileStorage\.upload\(/.test(c);

  if (callsStorageDirect) {
    problems.push(`${f}: upload endpoint uses the storage adapter directly (R1 violation).`);
  }
  if (!usesWrapper) {
    problems.push(`${f}: @UploadedFile endpoint references the file pipeline but does not route through UploadFileAndRegisterUseCase (R1/R3).`);
  }
}

// ── 2) FileUploadUseCase contains the R2 gate ──────────────────────────────
const uploadUseCase = files.find(f => f.endsWith('/upload/file.upload.use-case.ts'));
if (uploadUseCase) {
  const c = fs.readFileSync(uploadUseCase, 'utf8');
  if (!/FILE_CATEGORY_MAX_BYTES/.test(c)) problems.push(`${uploadUseCase}: missing size-cap gate (R2).`);
  if (!/resolveCategoryFromMime\(/.test(c) || !/FileUploadValidationError/.test(c)) {
    problems.push(`${uploadUseCase}: missing contentType allowlist validation (R2).`);
  }
  if (!/context\.firebaseUid/.test(c)) problems.push(`${uploadUseCase}: missing ownership check on firebaseUid (R2).`);
}

// ── 3) Purge in the FILE module deletes bytes (R5) ─────────────────────────
const fileModule = path.join(root, 'modules', 'main', 'substrate', 'file');
if (fs.existsSync(fileModule)) {
  const filePurges = files.filter(f => f.startsWith(fileModule) && /\.purge\.use-case\.ts$/.test(f));
  for (const f of filePurges) {
    const c = fs.readFileSync(f, 'utf8');
    if (!/fileStorage\.delete/.test(c)) problems.push(`${f}: file-module purge does not delete Storage bytes (R5).`);
  }
}

// ── 4) Documents module does not import the file pipeline (R7) ─────────────
const docFiles = files.filter(f => f.includes('/operational/documents/'));
for (const f of docFiles) {
  const c = fs.readFileSync(f, 'utf8');
  if (/FileServicePort|FILE_SERVICE|file\.firebase-storage\.adapter|FILE_STORAGE_PORT/.test(c)) {
    problems.push(`${f}: documents module must NOT use the file upload pipeline (R7).`);
  }
}

if (problems.length > 0) {
  console.log('FAIL: upload pipeline does not conform to upload-strategy.md.');
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log('PASS: upload pipeline conforms to upload-strategy.md (R1–R5, R7, R9).');