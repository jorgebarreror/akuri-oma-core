#!/usr/bin/env ts-node
/**
 * Tool: check-use-case-spec
 * en: Verifies a use case has its co-located spec (<use-case>.spec.ts) next to it
 *     (law of proximity, rule test-coverage).
 * es: Verifica que un use case tiene su spec co-localizado (<use-case>.spec.ts).
 * USAGE: ts-node check-use-case-spec.ts <use-case-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-use-case-spec.ts <use-case-file>'); process.exit(2); }

const spec = file.replace(/\.use-case\.ts$/, '.use-case.spec.ts');
const altSpec = file.replace(/\.use-case\.ts$/, '.spec.ts');
if (!fs.existsSync(spec) && !fs.existsSync(altSpec)) {
  console.log(`FAIL: no unit test for ${path.basename(file)} (rule test-coverage).`);
  process.exit(1);
}
console.log(`PASS: co-located spec present.`);