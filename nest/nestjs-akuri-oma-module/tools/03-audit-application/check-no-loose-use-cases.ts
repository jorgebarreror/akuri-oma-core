#!/usr/bin/env ts-node
/**
 * Tool: check-no-loose-use-cases
 * en: Verifies no loose *.use-case.ts exists in the application/use-cases/ root — every use case
 *     lives under core/ | lifecycle/ | operation/.
 * es: Verifica que no hay *.use-case.ts sueltos en la raíz de application/use-cases/.
 * USAGE: ts-node check-no-loose-use-cases.ts <use-cases-root>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-no-loose-use-cases.ts <use-cases-root>'); process.exit(2); }

const loose = fs.readdirSync(dir)
  .filter(f => /\.use-case\.ts$/.test(f) && !f.endsWith('.spec.ts'));
if (loose.length > 0) {
  console.log(`FAIL: loose use case(s) in the use-cases/ root: ${loose.join(', ')}.`);
  process.exit(1);
}
console.log('PASS: no loose use cases in the use-cases/ root.');