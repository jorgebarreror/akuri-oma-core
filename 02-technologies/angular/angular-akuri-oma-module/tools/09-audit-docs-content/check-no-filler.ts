#!/usr/bin/env ts-node
/**
 * Tool: check-no-filler
 * en: STEP 09. Verifies docs/info/ docs have real substance: no placeholder
 *     words (TODO, lorem, xxx, template marker) and each doc is longer than a
 *     title-only stub.
 * es: STEP 09. Verifica que los docs de docs/info/ tienen sustancia real.
 * USAGE: ts-node check-no-filler.ts <docs-info-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-no-filler.ts <docs-info-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) {
  console.log('FAIL: docs/info/ does not exist.');
  process.exit(1);
}

const FILLER = /TODO|lorem|ipsum|XXX|\[placeholder\]|REPLACE_ME|template copy/i;
const bad: string[] = [];
for (const f of fs.readdirSync(dir)) {
  if (!/\.md$/.test(f)) continue;
  const p = path.join(dir, f);
  const c = fs.readFileSync(p, 'utf8');
  const body = c.replace(/^---[\s\S]*?---/m, '').trim();
  if (body.length < 80 || FILLER.test(body)) bad.push(f);
}

if (bad.length > 0) {
  console.log(`FAIL: doc(s) look like filler: ${bad.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: docs/info/ has real substance.');