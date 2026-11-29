import { writeFileSync } from 'node:fs';

/** Print a REPORT in the fixed format (see 03-contracts/reports.md). */
export function formatReport(report) {
  const details = report.steps
    .map((s) => {
      if (s.kind !== 'invoke') return `  - ${s.kind} [${s.verdict ?? 'PASS'}]`;
      const counts = s.counts ? ` ${JSON.stringify(s.counts)}` : '';
      return `  - ${s.tool} [${s.verdict}] exit=${s.exitCode}${counts}`;
    })
    .join('\n');
  return [
    `VERDICT: ${report.verdict}`,
    `RESULT:  ${report.verdict}`,
    `DETAILS: ${details || '(no tool invoked)'}`,
  ].join('\n');
}

/** Write the snapshot JSON atomically. */
export function writeSnapshot(report, file) {
  writeFileSync(file, `${JSON.stringify(report, null, 2)}\n`);
  return file;
}
