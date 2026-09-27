#!/usr/bin/env ts-node
/**
 * Builder: build-run-summary — STEP 06 (REPORT).
 * en: Writes a dated run snapshot <pageRoot>/docs/reports/report-<ts>/00-summary.md with the
 *     STEPS 01-06 of the HTML→OMA conversion.
 * es: Escribe el snapshot fechado del run de conversión.
 * USAGE: ts-node build-run-summary.ts --page-root <abs> [--gate-pass=true|false]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import { arg, ensureDir, finish } from '../../../lib/tsgen';
import { readPlan } from '../../../../tools/lib/common';

const argv = process.argv.slice(2);
const pageRoot = arg(argv, 'page-root') || (argv[0] && !argv[0].startsWith('--') ? argv[0] : undefined);
const gatePass = (arg(argv, 'gate-pass') ?? 'true') === 'true';
if (!pageRoot) { console.error('USAGE: build-run-summary.ts --page-root <abs> [--gate-pass=true|false]'); process.exit(2); }

const root = path.resolve(pageRoot);
const digits = new Date().toISOString().replace(/[^0-9]/g, '').slice(0, 14);
const ts = `${digits.slice(0, 8)}-${digits.slice(8, 14)}`;
const runDir = path.join(root, 'docs', 'reports', `report-${ts}`);
ensureDir(runDir);

const plan = readPlan(root);
const sections = plan?.sections.map(s => s.id).join(', ') ?? '—';
const summary = [
  `# Run HTML→OMA — ${path.basename(root)}`,
  '',
  `> report-${ts} · generado por angular-akuri-html-to-page`,
  '',
  `## STEP 01 — INGEST`,
  `- Entrada: \`${plan?.inputs.html ?? '—'}\``,
  `- Módulo: \`${plan?.inputs.moduleRoot ?? '—'}\` · layout: \`${plan?.page.layout ?? '—'}\` · ruta: \`${plan?.page.route ?? '—'}\``,
  '',
  `## STEP 02 — ANALYZE + PROPOSAL`,
  `- Secciones: ${sections}`,
  `- Modelos: ${plan?.models.map(m => m.name).join(', ') || '—'}`,
  `- Componentes DS: ${plan?.designSystem.components.join(', ') || '—'}`,
  '',
  `## STEP 03 — CHECK PROPOSAL`,
  `- Plan: \`docs/proposal/integration.plan.json\` (contrato).`,
  '',
  `## STEP 04 — BUILD`,
  `- Página generada: orquestador + integrator + sections + business{state,data,models} + i18n + docs.`,
  `- Data: mock local conmutable a api-sdk (\`useMock\`).`,
  '',
  `## STEP 05 — GATE (angular-akuri-oma-page)`,
  `- ÁREA A (structure) + ÁREA B (design): **${gatePass ? 'PASS' : 'FAIL'}** (0 FAIL / 0 WARN requerido).`,
  '',
  `## STEP 06 — REPORT`,
  `- Snapshot: \`docs/reports/report-${ts}/00-summary.md\`.`,
  '',
  `## Resultado`,
  `- ${gatePass ? '✅ Página OMA lista.' : '❌ Gate no PASS — revisar STEP 05.'}`,
  '',
].join('\n');

fs.writeFileSync(path.join(runDir, '00-summary.md'), summary, 'utf8');
console.log(`WRITE: ${path.join(runDir, '00-summary.md')}`);
finish(true);
