#!/usr/bin/env ts-node
/**
 * Builder: build-uxui-summary (how-to-report, ux-ui).
 * en: Deterministic builder. Renders the immutable 00-summary.md of a Stage-2 UX/UI-evaluation
 *     run from stages.json and the Stage-1 gate marker. A run is PASS only when both stages PASS.
 *     `--dry-run` prints to stdout instead of writing.
 * EXIT 0=written, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';

const pageRoot = process.argv[2];
const dry = process.argv.includes('--dry-run');
if (!pageRoot) { console.error('USAGE: build-uxui-summary.ts <pageRoot> [--dry-run]'); process.exit(2); }

const rd = path.join(pageRoot, 'docs', 'reports');

function readJson(p: string): any {
  try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return null; }
}
const stages = readJson(path.join(rd, 'stages.json')) ?? readJson(path.join(rd, 'latest-stage2.json')) ?? {};
const gate1 = readJson(path.join(rd, 'gate-stage1.json'))?.verdict;
const gate2 = readJson(path.join(rd, 'gate-stage2.json'))?.verdict;
const stage1Ok = stages.stage1_verdict === 'PASS' || gate1 === 'PASS';
const stage2Ok = stages.verdict === 'PASS' || gate2 === 'PASS';
const verdict = stage1Ok && stage2Ok ? 'PASS' : 'FAIL';

const lines = [
  '# 00 — Ux/Ui Evaluation Summary',
  '',
  `- Page: \`${path.basename(pageRoot)}\``,
  `- Stage: 2 (UX/UI, página real — gated on Stage-1 endpoints)`,
  `- Stage-1 gate (endpoints): \`${gate1 ?? 'n/a'}\``,
  `- Stage-2 gate (UX/UI): \`${gate2 ?? 'n/a'}\``,
  `- Verdict: **${verdict}**`,
  '',
  '## Stages',
  '',
  '| Stage | Domain | Verdict | Result |',
  '|---|---|---|---|',
  `| Stage-1 | endpoints | \`${stage1Ok ? 'PASS' : 'FAIL'}\` | gate-stage1 |`,
  `| Stage-2 | funcional-ui | \`${stage2Ok ? 'PASS' : 'FAIL'}\` | gate-stage2 + 00-summary |`,
  '',
  '## Collected results',
  '',
];
const results = stages.results ?? stages.stages ?? [];
if (Array.isArray(results) && results.length) {
  for (const r of results) {
    const ok = r.status === 'PASS' ? '✅' : '❌';
    lines.push(`- ${ok} \`${r.tool}\` — ${r.message ?? ''}`);
  }
} else {
  lines.push('- (no collected result entries in stages.json)');
}

const summary = lines.join('\n') + '\n---\n';
if (dry) { process.stdout.write(summary); process.exit(0); }
const out = path.join(rd, '00-summary.md');
fs.mkdirSync(rd, { recursive: true });
fs.writeFileSync(out, summary, 'utf8');
console.log(`WRITE: ${out} (verdict=${verdict})`);
process.exit(0);