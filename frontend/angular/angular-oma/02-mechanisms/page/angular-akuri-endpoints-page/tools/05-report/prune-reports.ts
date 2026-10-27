#!/usr/bin/env ts-node
/** Tool: prune-reports — STEP 05. Keeps only the --max most recent dated run folders under
 *  <pageRoot>/docs/reports/report-<ts>/; older runs are ARCHIVED under _archive/legacy-reports-
 *  archive/ (never deleted), keeping docs/reports bounded. EXIT 0=PASS, 2=usage. */
import * as fs from 'fs';
import * as path from 'path';

const pageRoot = process.argv[2];
const maxArg = process.argv.find(a => a.startsWith('--max='));
if (!pageRoot) { console.error('USAGE: prune-reports.ts <pageRoot> [--max 3]'); process.exit(2); }
const max = maxArg ? Number(maxArg.slice('--max='.length)) : 3;

const rd = path.join(pageRoot, 'docs', 'reports');
if (!fs.existsSync(rd)) { console.log('PASS: no reports dir to prune.'); process.exit(0); }
const runs = fs.readdirSync(rd, { withFileTypes: true })
  .filter(e => e.isDirectory() && /^report-\d{8}-\d{6}$/.test(e.name))
  .map(e => e.name)
  .sort();
const archive = path.join(rd, '_archive', 'legacy-reports-archive');
let moved = 0;
for (const name of runs.slice(0, Math.max(0, runs.length - max))) {
  fs.mkdirSync(archive, { recursive: true });
  fs.renameSync(path.join(rd, name), path.join(archive, name));
  moved++;
}
console.log(`PASS: ${runs.length - moved}/${runs.length} runs kept; ${moved} archived under _archive/legacy-reports-archive/.`);
process.exit(0);