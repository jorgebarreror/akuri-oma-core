#!/usr/bin/env ts-node
/**
 * Builder: build-audit-summary (local how-to-report-audit)
 * en: Deterministic builder. Renders an audit report for the module from the
 *     JSON tool-results collected during the audit (STEP 10 REPORT). Mirrors
 *     the NestJS build-audit-summary: returns PASS if every COLLECTED check
 *     passed, and prints the report to the console.
 * es: Builder determinista. Genera el reporte de auditoría del módulo a partir
 *     del JSON de resultados recolectados.
 * USAGE: ts-node build-audit-summary.ts --json-not-tracked --results <file>
 * EXIT:  0 = PASS (no FAIL findings), 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';

function arg(argv: string[], key: string): string | undefined {
  const prefix = `--${key}`;
  const eq = argv.find(v => v.startsWith(`${prefix}=`));
  if (eq) return eq.slice(prefix.length + 1);
  const i = argv.indexOf(prefix);
  if (i >= 0 && i + 1 < argv.length) return argv[i + 1];
  return undefined;
}

const resultsFile = arg(process.argv.slice(2), 'results');
if (!resultsFile) {
  console.error('USAGE: build-audit-summary.ts --results <file>');
  process.exit(2);
}
if (!fs.existsSync(resultsFile)) {
  console.log(`FAIL: results file not found: ${resultsFile}`);
  process.exit(1);
}

const results = JSON.parse(fs.readFileSync(resultsFile, 'utf8')) as { tool: string; status: 'PASS' | 'FAIL'; message?: string }[];

const passing = results.filter(r => r.status === 'PASS').length;
const failing = results.filter(r => r.status === 'FAIL').length;

// Assume all PASS by default; tool-level FAIL (non-PASS) pushes the summary to FAIL.
const ok = failing === 0;

const lines: string[] = [];
lines.push(`# Reporte de auditoría — módulo Angular Akuri-OMA`);
lines.push(``);
lines.push(`- Herramientas ejecutadas: ${results.length}`);
lines.push(`- PASS: ${passing}`);
lines.push(`- FAIL: ${failing}`);
lines.push(``);
lines.push(`## Resultados`);
lines.push(``);
for (const r of results) {
  lines.push(`- [${r.status}] \`${r.tool}\`${r.message ? ` — ${r.message}` : ''}`);
}
lines.push(``);
lines.push(`## Detalle de fallos`);
lines.push(``);
const fails = results.filter(r => r.status !== 'PASS');
if (fails.length === 0) {
  lines.push('_Ninguno._');
} else {
  fails.forEach(r => lines.push(`- **${r.tool}**: ${r.message || 'fallo desconocido'}`));
}
lines.push('');

console.log(lines.join('\n'));
if (!ok) {
  console.log(`SUMMARY: ${failing} FAIL tool check(s) — module does NOT pass audit.`);
  process.exit(1);
}
console.log('SUMMARY: all checks PASS.');
process.exit(0);