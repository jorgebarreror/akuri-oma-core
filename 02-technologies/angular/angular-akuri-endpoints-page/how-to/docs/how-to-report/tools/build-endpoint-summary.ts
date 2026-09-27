#!/usr/bin/env ts-node
/**
 * Builder: build-endpoint-summary (how-to-report, endpoints).
 * en: Deterministic builder. Renders the immutable 00-summary.md of a Stage-1 endpoint-evaluation
 *     run from stages.json. Area verdict: contract (a) and functional (b) — PASS only with
 *     0 FAIL + 0 WARN.
 * es: Builder determinista. Genera el 00-summary.md del run de evaluación de endpoints (Stage 1).
 * USAGE: ts-node build-endpoint-summary.ts --run <runDir> --page <name> [--areaA PASS|FAIL] [--areaB PASS|FAIL]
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

const args = process.argv.slice(2);
const runDir = arg(args, 'run') ?? arg(args, 'dir');
const page = arg(args, 'page');
if (!runDir || !page) {
  console.error('USAGE: build-endpoint-summary.ts --run <runDir> --page <name> [--areaA PASS|FAIL] [--areaB PASS|FAIL]');
  process.exit(2);
}
if (!fs.existsSync(runDir)) {
  console.log(`FAIL: run dir not found: ${runDir}`);
  process.exit(1);
}

const stagesFile = path.join(runDir, 'stages.json');
const stages = fs.existsSync(stagesFile)
  ? (JSON.parse(fs.readFileSync(stagesFile, 'utf8')) as { tool: string; domain?: string; status: string; message?: string }[])
  : [];

const areaA = arg(args, 'areaA') ?? (stages.some(r => r.domain === 'contract' && (r.status === 'FAIL' || r.status === 'WARN')) ? 'FAIL' : 'PASS');
const areaB = arg(args, 'areaB') ?? (stages.some(r => r.domain === 'functional' && (r.status === 'FAIL' || r.status === 'WARN')) ? 'FAIL' : 'PASS');

const lines: string[] = [];
lines.push(`# Evaluación de endpoints (Stage 1) — ${page}`);
lines.push(``);
lines.push(`- Run: ${path.basename(runDir)}`);
lines.push(`- ÁREA A (contrato): **${areaA}**`);
lines.push(`- ÁREA B (funcional Stage 1): **${areaB}**`);
lines.push(`- Herramientas: ${stages.length}`);
lines.push(``);
lines.push(`## Resultados por área`);
lines.push(``);
for (const r of stages) {
  const dom = r.domain ?? 'contract';
  lines.push(`- [${r.status}] \`${r.tool}\` (${dom})${r.message ? ` — ${r.message}` : ''}`);
}
lines.push(``);
lines.push(`## Gate de endpoints`);
lines.push(``);
lines.push(`- ÁREA A: ${areaA} — 0 critical · 0 warning requerido.`);
lines.push(`- ÁREA B: ${areaB} — 0 FAIL requerido.`);
lines.push(``);
lines.push(`## Next`);
lines.push(``);
if (areaA === 'PASS' && areaB === 'PASS') {
  lines.push(`- Stage 2 (UX/UI, página real) AUTORIZADO — gate de endpoints PASS.`);
} else {
  lines.push(`- Stage 2 (UX/UI) BLOQUEADO — gate de endpoints NO PASS. Abrir la página real SOLO tras remediar.`);
}
lines.push(``);
lines.push(`## Steps`);
lines.push(``);
for (let i = 1; i <= 6; i++) lines.push(`- STEP 0${i}`);
lines.push(``);

fs.writeFileSync(path.join(runDir, '00-summary.md'), lines.join('\n'), 'utf8');
console.log(`WRITE: ${path.join(runDir, '00-summary.md')}`);

const ok = areaA === 'PASS' && areaB === 'PASS';
if (!ok) {
  console.log('SUMMARY: al menos un área FAIL — Stage 2 NO autorizado.');
  process.exit(1);
}
console.log('SUMMARY: both areas PASS — Stage 2 autorizado.');
process.exit(0);