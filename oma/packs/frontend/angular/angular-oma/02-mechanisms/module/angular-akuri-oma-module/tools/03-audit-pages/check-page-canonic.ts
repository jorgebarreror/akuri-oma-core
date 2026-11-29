#!/usr/bin/env ts-node
/**
 * Tool: check-page-canonic
 * en: STEP 03. Verifies a page folder is canonical: it has the orchestrator
 *     <page>.page.ts and the canonical subfolders business/, sections/,
 *     integrators/, i18n/, docs/. docs holds the canonical info/ (01-04, spec source)
 *     and originals/ (design mockups). The page is the fundamental element of the
 *     module. DEEP content is delegated to angular-akuri-oma-page.
 * es: STEP 03. Verifica que una carpeta de página es canónica: orquestador
 *     <page>.page.ts y subcarpetas business/, sections/, integrators/, i18n/,
 *     docs/ (con info/ y originals/).
 * USAGE: ts-node check-page-canonic.ts <page-folder> --page=<name>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const pageFolder = process.argv[2];
const page = (process.argv.find(a => a.startsWith('--page=')) || '').slice('--page='.length);
if (!pageFolder || !page) { console.error('USAGE: check-page-canonic.ts <page-folder> --page=<name>'); process.exit(2); }

const pageTs = path.join(pageFolder, `${page}.page.ts`);
if (!fs.existsSync(pageTs)) {
  console.log(`FAIL: page orchestrator missing: ${pageTs}`);
  process.exit(1);
}

const required = ['business', 'sections', 'integrators', 'i18n', 'docs'];
const missing = required.filter(sub => !fs.existsSync(path.join(pageFolder, sub)));
if (missing.length > 0) {
  console.log(`FAIL: page '<page>' missing canonical subfolder(s): ${missing.join(', ')}.`);
  process.exit(1);
}

// docs/info (spec source) + docs/originals (mockups) mandatory
const docsInfo = path.join(pageFolder, 'docs', 'info');
const docsOriginals = path.join(pageFolder, 'docs', 'originals');
if (!fs.existsSync(docsInfo)) {
  console.log(`FAIL: page '<page>' missing docs/info/ (fuente del spec-drift: estructura, origen de datos, secciones, api-sdk, design system).`);
  process.exit(1);
}
if (!fs.existsSync(docsOriginals)) {
  console.log(`FAIL: page '<page>' missing docs/originals/ (diseños/mockups originales).`);
  process.exit(1);
}
const infoNeed = ['01-purpose.md', '02-strategies.md', '03-capabilities.md', '04-coherence.md'];
const infoMissing = infoNeed.filter(f => !fs.existsSync(path.join(docsInfo, f)));
if (infoMissing.length > 0) {
  console.log(`FAIL: page '<page>' docs/info incompleto — faltan ${infoMissing.join(', ')}.`);
  process.exit(1);
}
const originalsFiles = fs.existsSync(docsOriginals) ? fs.readdirSync(docsOriginals).filter(f => f !== '.gitkeep') : [];
if (originalsFiles.length === 0) {
  console.log(`FAIL: page '<page>' docs/originals vacío (se espera al menos el diseño/mockup original).`);
  process.exit(1);
}

console.log(`PASS: page '<page>' is canonical (orchestrator + business/sections/integrators/i18n/docs + info/ + originals/).`);