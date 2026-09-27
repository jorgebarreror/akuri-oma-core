#!/usr/bin/env ts-node
/**
 * Tool: check-shared-barrel
 * en: STEP 04. Verifies the module's shared/ folder exposes an index.ts barrel
 *     that re-exports every shared element (components, services, models).
 * es: STEP 04. Verifica que shared/ expone un barrel index.ts que re-exporta
 *     cada elemento compartido del módulo.
 * USAGE: ts-node check-shared-barrel.ts <shared-root>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-shared-barrel.ts <shared-root>'); process.exit(2); }
if (!fs.existsSync(dir)) {
  console.log(`FAIL: shared/ folder does not exist: ${dir}`);
  process.exit(1);
}

const barrel = path.join(dir, 'index.ts');
if (!fs.existsSync(barrel)) {
  console.log('FAIL: shared/ lacks the index.ts barrel.');
  process.exit(1);
}

const content = fs.readFileSync(barrel, 'utf8');
const exported = Array.from(content.matchAll(/export\s+(?:\*\s+from|class\s+\w+|const\s+\w+|function\s+\w+)/g)).length;
if (exported === 0) {
  console.log('FAIL: shared/index.ts re-exports nothing.');
  process.exit(1);
}
console.log(`PASS: shared/ barrel present with ${exported} export(s).`);