#!/usr/bin/env ts-node
/**
 * Tool: check-media-pipeline
 * en: Verifies the media pipeline (upload-strategy.md Fase 2 / G5) is wired:
 *     1) MediaAsset.workflowStatus machine exists (UPLOADED|PROCESSING|READY|FAILED),
 *     2) UploadFileAndRegisterUseCase runs a pipeline after registration that derives
 *        READY/FAILED (mediaRepo.updateStatus + mediaPipeline.process),
 *     3) the integrity validator (magic bytes) exists.
 * USAGE: ts-node check-media-pipeline.ts <backend-src-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
if (!root) { console.error('USAGE: check-media-pipeline.ts <backend-src-root>'); process.exit(2); }
if (!fs.existsSync(root)) { console.log('FAIL: src root not found.'); process.exit(1); }

const problems: string[] = [];

// 1) workflowStatus machine in the MediaAsset schema
const schema = path.join(root, '..', 'dataconnect', 'schema', 'platform.gql');
if (fs.existsSync(schema)) {
  const c = fs.readFileSync(schema, 'utf8');
  if (!/workflowStatus/.test(c) || !/UPLOADED \| PROCESSING \| READY \| FAILED/.test(c)) {
    problems.push(`${schema}: MediaAsset workflowStatus machine (UPLOADED|PROCESSING|READY|FAILED) not documented.`);
  }
}

// 2) wrapper runs pipeline → updateStatus
const wrapper = path.join(root, 'modules', 'main', 'substrate', 'file', 'application', 'use-cases', 'upload', 'upload-file-and-register.use-case.ts');
if (fs.existsSync(wrapper)) {
  const c = fs.readFileSync(wrapper, 'utf8');
  if (!/mediaPipeline\.process/.test(c)) problems.push(`${wrapper}: pipeline process() not invoked after registration.`);
  if (!/mediaRepo\.updateStatus/.test(c)) problems.push(`${wrapper}: mediaRepo.updateStatus not called to persist READY/FAILED.`);
}

// 3) integrity validator exists
const validator = path.join(root, 'modules', 'main', 'substrate', 'file', 'domain', 'types', 'media.integrity.ts');
if (!fs.existsSync(validator)) problems.push(`${validator}: magic-bytes integrity validator missing.`);

if (problems.length > 0) {
  console.log('FAIL: media pipeline (Fase 2) is not wired.');
  for (const p of problems) console.log(`  - ${p}`);
  process.exit(1);
}
console.log('PASS: media pipeline (Fase 2 / G5) is wired (integrity → READY/FAILED).');