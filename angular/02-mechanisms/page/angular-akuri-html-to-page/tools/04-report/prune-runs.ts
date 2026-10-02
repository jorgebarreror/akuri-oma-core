#!/usr/bin/env ts-node
/**
 * Tool: prune-runs — keeps docs/reports/ bounded: at most 3 dated run folders; older runs
 * are archived into <pageRoot>/_archive/legacy-report-archive/ (never delete evidence).
 * USAGE: ts-node prune-runs.ts <pageRoot> [--max=3] [--dry-run]
 * EXIT:  0 = OK, 1 = error, 2 = usage
 */
import * as fs from 'fs';
import * as path from 'path';

const pageRoot = process.argv[2];
const max = parseInt((process.argv.find(a => a.startsWith('--max=')) || '--max=3').slice('--max='.length), 10) || 3;
const dryRun = process.argv.slice(2).includes('--dry-run');
if (!pageRoot) { console.error('USAGE: prune-runs.ts <pageRoot> [--max=3] [--dry-run]'); process.exit(2); }

const reports = path.join(pageRoot, 'docs', 'reports');
if (!fs.existsSync(reports)) { console.log('PASS: no docs/reports/ — nothing to prune.'); process.exit(0); }

const RUN_RE = /^report-\d{8}-\d{6}$/;
const runs = fs.readdirSync(reports, { withFileTypes: true })
  .filter(e => e.isDirectory() && RUN_RE.test(e.name)).map(e => e.name).sort();
const toArchive = runs.slice(0, Math.max(0, runs.length - max));
if (toArchive.length === 0) { console.log(`PASS: ${runs.length} run folder(s) — dentro del límite (${max}).`); process.exit(0); }

const archiveRoot = path.join(pageRoot, '_archive', 'legacy-report-archive');
if (!dryRun) fs.mkdirSync(archiveRoot, { recursive: true });
for (const r of toArchive) {
  if (dryRun) { console.log(`DRY-RUN: archive ${r} → _archive/legacy-report-archive/`); continue; }
  fs.renameSync(path.join(reports, r), path.join(archiveRoot, r));
  console.log(`ARCHIVED: ${r} → _archive/legacy-report-archive/`);
}
console.log(`PASS: ${toArchive.length} old run(s) archived, ${max} kept.`);
