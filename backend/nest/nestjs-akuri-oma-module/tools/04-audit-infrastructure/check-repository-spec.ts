#!/usr/bin/env ts-node
/**
 * Tool: check-repository-spec
 * en: Verifies a repository adapter has its co-located spec (<repository>.spec.ts).
 * es: Verifica que un repository adapter tiene su spec co-localizado.
 * USAGE: ts-node check-repository-spec.ts <repository-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-repository-spec.ts <repository-file>'); process.exit(2); }

const spec = file.replace(/\.ts$/, '.spec.ts');
if (!fs.existsSync(spec)) {
  console.log(`FAIL: repository ${path.basename(file)} has no unit test (rule test-coverage).`);
  process.exit(1);
}
console.log('PASS: co-located repository spec present.');