#!/usr/bin/env ts-node
/**
 * Builder: build-audit-summary (local how-to-report-audit)
 * en: Deterministic builder. Renders the immutable 00-summary.md of a page audit run from the
 *     collected results JSON. Assumes HOOKS-BASED collection: each CHECK tool printed
 *     machine lines `{"tool":..,"domain":..,"status":"PASS|FAIL|WARN","message":..}` and the
 *     orchestrator grouped them by domain (structure=ÁREA A, design=ÁREA B); the gate verdict
 *     per area is 0 critical / 0 warning.
 * es: Builder determinista. Genera el 00-summary.md del run de auditoría de página.
 * USAGE: ts-node build-audit-summary.ts --run <runDir> --page <name> [--areaA PASS|FAIL] [--areaB PASS|FAIL]
 * EXIT:  0 = PASS (both areas PASS), 1 = FAIL, 2 = usage
 */
import * as fs from 'fs';
import * as path from 'path';

function arg(argv: string[], key: string): string | undefined {
  const prefix = `--${key}`;
  const eq = argv.find(v => v.startsWith(`${prefix}=`));
  if (eq) return eq.slice(prefix.length + 1);
  const i = argv.indexOf(prefix);
  if (i >= 0 && i + 1 < argv.length) return argv[i + 1];
  return undefined;
}

const runDir = arg(process.argv.slice(2), 'run');
const page = arg(process.argv.slice(2), 'page');
if (!runDir || !page) {
  console.error('USAGE: build-audit-summary.ts --run <runDir> --page <name> [--areaA PASS|FAIL] [--areaB PASS|FAIL]');
  process.exit(2);
}
if (!fs.existsSync(runDir)) {
  console.log(`FAIL: run dir not found: ${runDir}`);
  process.exit(1);
}

const resultsFile = path.join(runDir, 'results.json');
const results = fs.existsSync(resultsFile)
  ? (JSON.parse(fs.readFileSync(resultsFile, 'utf8')) as { tool: string; domain?: string; status: string; message?: string }[])
  : [];

const summaryFile = path.join(runDir, '00-summary.md');
const areaA = arg(process.argv.slice(2), 'areaA') ?? (results.some(r => r.domain === 'structure' && (r.status === 'FAIL' || r.status === 'WARN')) ? 'FAIL' : 'PASS');
const areaB = arg(process.argv.slice(2), 'areaB') ?? (results.some(r => r.domain === 'design' && (r.status === 'FAIL' || r.status === 'WARN')) ? 'FAIL' : 'PASS');

const lines: string[] = [];
lines.push(`# Auditoría de página — ${page}`);
lines.push(``);
lines.push(`- Run: ${path.basename(runDir)}`);
lines.push(`- ÁREA A (funcionamiento y arquitectura): **${areaA}**`);
lines.push(`- ÁREA B (design system): **${areaB}**`);
lines.push(`- Herramientas: ${results.length}`);
lines.push(``);
lines.push(`## Resultados por área`);
lines.push(``);
for (const r of results) {
  const dom = r.domain ?? 'structure';
  lines.push(`- [${r.status}] \`${r.tool}\` (${dom})${r.message ? ` — ${r.message}` : ''}`);
}
lines.push(``);
lines.push(`## Gate`);
lines.push(``);
lines.push(`- ÁREA A: ${areaA} — 0 critical · 0 warning requerido.`);
lines.push(`- ÁREA B: ${areaB} — 0 critical · 0 warning requerido.`);
lines.push(``);
lines.push(`## Steps`);
lines.push(``);
for (let i = 1; i <= 9; i++) lines.push(`- STEP 0${i}`);
lines.push(``);

fs.writeFileSync(summaryFile, lines.join('\n'), 'utf8');
console.log(`WRITE: ${summaryFile}`);

const ok = areaA === 'PASS' && areaB === 'PASS';
if (!ok) {
  console.log('SUMMARY: al menos un área FAIL — la página NO está producción-ready.');
  process.exit(1);
}
console.log('SUMMARY: both areas PASS — página producción-ready.');
process.exit(0);