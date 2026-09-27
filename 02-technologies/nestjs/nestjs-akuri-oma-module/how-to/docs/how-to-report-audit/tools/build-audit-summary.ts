#!/usr/bin/env ts-node
/**
 * Builder: build-audit-summary (local how-to-report-audit)
 * en: Deterministic builder. Renders the canonical audit.summary.md of one
 *     audit run inside a dated snapshot folder docs/audits/audit-<ts>/.
 *     The summary is derived ONLY from the --results JSON (the run evidence):
 *     header (module, snapshot, date, method, verdict), the gate counts, one
 *     row per audited CHAPTER/SECTION with its PASS/FAIL result, the FIXES
 *     applied in this run (if any) and the recommended points for the NEXT
 *     audit. Idempotent, non-destructive, single source of truth = results.
 * es: Builder determinista. Renderiza el audit.summary.md canónico de una
 *     corrida dentro de docs/audits/audit-<ts>/. Derivado SOLO del JSON
 *     de resultados: cabecera, conteos del gate, una fila por CAPÍTULO/SECCIÓN
 *     auditada con su PASS/FAIL, los FIXES aplicados y las recomendaciones.
 * USAGE: ts-node build-audit-summary.ts --snapshot <audits-dir/audit-<ts>> --results <results.json>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if the summary conforms), 1 = FAIL
 */
import * as fs from 'fs';
import * as path from 'path';
import { applyArtifact, arg, finish, toolAction } from '../../../lib/tsgen';

interface GateCounts { exit: number; critical: number; warning: number; info: number }
interface SectionVerdict { chapter: string; section: string; result: string }
interface Results {
  module: string;
  snapshot: string;
  date: string;
  method: string;
  verdict: string;
  gate: GateCounts;
  sections: SectionVerdict[];
  fixes: string[];
  recommendations: string[];
}

const action = toolAction(process.argv.slice(2));
const snapshotDir = arg(process.argv.slice(2), 'snapshot');
const resultsFile = arg(process.argv.slice(2), 'results');

if (!snapshotDir || !resultsFile) {
  console.error('USAGE: build-audit-summary.ts --snapshot <audit-<ts>> --results <results.json>');
  process.exit(1);
}
if (!fs.existsSync(resultsFile)) {
  console.error(`FAIL: results file not found: ${resultsFile}`);
  process.exit(1);
}

const results: Results = JSON.parse(fs.readFileSync(resultsFile, 'utf8'));

const render = (r: Results): string => {
  const L: string[] = [];
  L.push(`# Audit Summary — ${r.module}`);
  L.push('');
  L.push(`- Snapshot: ${r.snapshot}`);
  L.push(`- Date: ${r.date}`);
  L.push(`- Method: ${r.method}`);
  L.push(`- VERDICT: ${r.verdict}`);
  L.push('');
  L.push('## Result');
  L.push('');
  L.push(`| Gate | Critical | Warning | Info |`);
  L.push(`|---|---|---|---|`);
  L.push(`| ${r.gate.exit} | ${r.gate.critical} | ${r.gate.warning} | ${r.gate.info} |`);
  L.push('');
  L.push('## Chapters & Sections Audited');
  L.push('');
  L.push(`| # | Chapter | Section | Result |`);
  L.push(`|---|---|---|---|`);
  r.sections.forEach((s, i) => {
    L.push(`| ${i + 1} | ${s.chapter} | ${s.section} | ${s.result} |`);
  });
  L.push('');
  L.push('## Fixes Applied');
  L.push('');
  if (!r.fixes || r.fixes.length === 0) {
    L.push('- none');
  } else {
    r.fixes.forEach(f => L.push(`- ${f}`));
  }
  L.push('');
  L.push('## Recommendations for Next Audit');
  L.push('');
  if (!r.recommendations || r.recommendations.length === 0) {
    L.push('- none');
  } else {
    r.recommendations.forEach(rec => L.push(`- ${rec}`));
  }
  return L.join('\n') + '\n';
};

const content = render(results);
const ok = applyArtifact(action, path.join(snapshotDir, 'audit.summary.md'), content);
console.log(`Rendered from: ${resultsFile}`);
console.log('Verify with build-audit-summary --action=audit / check-audits-dated / check-audits-max');
finish(ok);