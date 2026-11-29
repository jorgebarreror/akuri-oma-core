#!/usr/bin/env ts-node
/**
 * Tool: check-entry-args
 * en: ENTRY GATE. Verifies that every REQUIRED ENTRY ARGUMENT of an akuri-oma
 *     document was provided and is not empty. Deterministic: a missing argument
 *     never invents a default — the process cannot advance.
 * es: ENTRY GATE. Verifica que cada ENTRY ARGUMENT requerido del documento se
 *     entregó y no está vacío. Determinista: nunca inventa un valor por defecto.
 * USAGE: ts-node check-entry-args.ts --required=<name> [--required=<name> ...]
 *                                     [--value=<name>=<value> ...]
 * EXIT:  0 = PASS, 1 = FAIL (missing or empty required arg), 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

interface Ctx { name: string; value: string; }

function parseArgs(argv: string[]): { required: string[]; values: Ctx[] } {
  const required: string[] = [];
  const values: Ctx[] = [];
  for (const a of argv) {
    if (a.startsWith('--required=')) required.push(a.slice('--required='.length));
    else if (a.startsWith('--value=')) {
      const raw = a.slice('--value='.length);
      const eq = raw.indexOf('=');
      if (eq < 0) { console.error('USAGE: --value=<name>=<value>'); process.exit(2); }
      values.push({ name: raw.slice(0, eq), value: raw.slice(eq + 1) });
    }
  }
  return { required, values };
}

const { required, values } = parseArgs(process.argv.slice(2));
if (required.length === 0) {
  console.error('USAGE: check-entry-args.ts --required=<name> [--value=<name>=<value> ...]');
  process.exit(2);
}

const valueMap = new Map(values.map(v => [v.name, v.value]));
const missing = required.filter(n => !valueMap.has(n) || valueMap.get(n)!.trim() === '');

if (missing.length > 0) {
  console.log(`FAIL: missing required ENTRY ARGUMENT(s): ${missing.join(', ')}.`);
  process.exit(1);
}
console.log(`PASS: required ENTRY ARGUMENT(s) provided: ${required.join(', ')}.`);