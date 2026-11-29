// reporter.mjs — the tool-output contract.
//
// Every check emits lines prefixed with PASS:/FAIL:/WARN:/INFO: so the result can
// be wired as an akuri-pseudocode engine tool and consumed by akuri-studio, the
// technology adapters and the MCP adapter without a parser of its own.

export const VERDICTS = ['PASS', 'FAIL', 'WARN', 'INFO'];

export function finding(verdict, scope, message) {
  return `${verdict}: [${scope}] ${message}`;
}

export function summarize(report, scope, file) {
  const lines = [finding(report.ok ? 'PASS' : 'FAIL', scope, `(${file}) ${report.docType}`)];
  for (const error of report.errors) lines.push(finding('FAIL', scope, `(${file}) ${error}`));
  for (const warning of report.warnings) lines.push(finding('WARN', scope, `(${file}) ${warning}`));
  return lines;
}

export function countFindings(text) {
  const counts = { PASS: 0, FAIL: 0, WARN: 0, INFO: 0 };
  for (const raw of String(text).split(/\r?\n/)) {
    const m = /^(PASS|FAIL|WARN|INFO):/.exec(raw.trim());
    if (m) counts[m[1]] += 1;
  }
  return counts;
}
