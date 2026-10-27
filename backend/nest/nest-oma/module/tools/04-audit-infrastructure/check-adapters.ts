#!/usr/bin/env ts-node
/**
 * Tool: check-adapters
 * en: Verifies infrastructure/adapters/ contains NestJS wiring (<name>-repository.module.ts)
 *     and external integrations (*.adapter.ts). No adapters/ is valid when port implementations
 *     live in repositories/ (INFO).
 * es: Verifica que infrastructure/adapters/ contiene wiring NestJS e integraciones externas.
 * USAGE: ts-node check-adapters.ts <adapters-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no adapters (valid)
 */
import * as fs from 'fs';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-adapters.ts <adapters-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no adapters/ — valid when port implementations live in repositories/.'); process.exit(0); }

const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts') && !f.endsWith('.spec.ts'));
const hasWiring = files.some(f => /-repository\.module\.ts$/.test(f));
const hasAdapter = files.some(f => /\.adapter\.ts$/.test(f));

if (files.length > 0 && !hasWiring && !hasAdapter) {
  console.log(`FAIL: adapters/ exists but has no <name>-repository.module.ts wiring nor *.adapter.ts: ${files.join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: adapters/ OK${hasWiring ? ' (NestJS wiring)' : ''}${hasAdapter ? ' (external adapters)' : ''}.`);