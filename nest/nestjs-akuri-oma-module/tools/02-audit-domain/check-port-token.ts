#!/usr/bin/env ts-node
/**
 * Tool: check-port-token
 * en: Verifies a port file exposes an IoC token (export const <MODULE>_REPOSITORY = Symbol(...))
 *     and a port interface with signatures only (no implementation bodies).
 * es: Verifica que un archivo de port expone un token IoC (export const <MODULE>_REPOSITORY =
 *     Symbol(...)) y una interfaz de port con solo firmas (sin cuerpos de implementación).
 * USAGE: ts-node check-port-token.ts <port-file>
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-port-token.ts <port-file>'); process.exit(2); }

const c = fs.readFileSync(file, 'utf8');
const fail = (msg: string) => { console.log(`FAIL: ${msg}`); process.exit(1); };

// IoC token may be declared directly (export const <MODULE>_REPOSITORY = Symbol(...)) OR
// re-exported from a shared SSOT contract (export { <MODULE>_REPOSITORY } from '@/shared/...').
// Both are canonical cross-module patterns (how-to-create-contracts: shared ports SSOT).
const DIRECT_TOKEN = /export\s+const\s+[A-Z][A-Z0-9_]*\s*=\s*Symbol\(/;
const REEXPORT_TOKEN = /export\s*\{\s*([A-Z][A-Z0-9_]*)\s*\}\s*from\s*['"]/;
if (!DIRECT_TOKEN.test(c) && !REEXPORT_TOKEN.test(c)) {
  fail('missing IoC token (export const <MODULE>_REPOSITORY = Symbol(...)) or SSOT re-export (export { <MODULE>_REPOSITORY } from \'@/shared/...\').');
}
if (!/interface\s+\w*(Port|Repository|Gateway)\b/.test(c)) fail('missing port interface (Port/Repository/Gateway).');
// interfaces must not have implementation bodies
if (/interface\s+\w+\s*\{[\s\S]*?\}(?:\s*\{)/.test(c)) fail('port interface embeds implementation bodies.');
if (/=>\s*\{/.test(c)) fail('port file contains arrow-function bodies — signatures only.');

console.log('PASS: IoC token + port interface (signatures + token only).');