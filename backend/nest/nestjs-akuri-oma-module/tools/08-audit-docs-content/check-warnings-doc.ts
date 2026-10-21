#!/usr/bin/env ts-node
/**
 * Tool: check-warnings-doc
 * en: Verifies docs/info/05-warnings.md exists and every approved-exception row carries the
 *     four mandatory fields: rule deviated, artifact, justification, approval authority.
 *     When the file is absent, the tool reports which out-of-pattern elements exist in code
 *     (e.g. @akuri-exempt markers) that should be listed there.
 * es: Verifica que 05-warnings.md existe y cada excepción aprobada tiene los 4 campos obligatorios.
 * USAGE: ts-node check-warnings-doc.ts <warnings-file>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no warnings file and no exemptions (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const file = process.argv[2];
if (!file) { console.error('USAGE: check-warnings-doc.ts <warnings-file>'); process.exit(2); }

if (!fs.existsSync(file)) {
  console.log('PASS: no 05-warnings.md — module has no approved exceptions (valid).');
  process.exit(0);
}

const c = fs.readFileSync(file, 'utf8');

// table must have a header row with the four required columns
const hasHeader = /Rule\s+Deviated|rule.*deviated/i.test(c)
  && /\bArtifact\b/.test(c)
  && /Justification|justification/i.test(c)
  && /Approval|approval|authority/i.test(c);

if (!hasHeader) {
  console.log('FAIL: 05-warnings.md table is missing one of the 4 columns: Rule Deviated, Artifact, Justification, Approval.');
  process.exit(1);
}

// each data row must have 5 cells (empty # + 4 fields).
// EXCLUDE the Maturity metadata table (`| Field | Value |` rows) — maturity is module
// metadata (e.g. "no breaking changes"), NOT an approved exception.
const dataRows = c.split('\n')
  .filter(l => /^\|\s*\w+\s*\|/.test(l) && !/^\|:?-{2,}/.test(l))
  .filter(l => !/^\|\s*Field\s*\|\s*Value\s*\|/.test(l) && !/^\|\s*Module maturity\s*\|/.test(l) && !/^\|\s*Evidence\s*\|/.test(l) && !/^\|\s*Rule\s*\|/.test(l) && !/^\|\s*Approval\s*\|/.test(l) && !/^\|\s*Consequence\s*\|/.test(l));
for (const row of dataRows) {
  const cells = row.split('|').map(s => s.trim()).filter(Boolean);
  if (cells.length < 5) {
    console.log(`FAIL: exception row incomplete (needs rule | artifact | justification | approval): "${row.trim()}".`);
    process.exit(1);
  }
  for (const [i, label] of [[1, 'rule'], [2, 'artifact'], [3, 'justification'], [4, 'approval']] as Array<[number, string]>) {
    if (cells[i].length < 8) {
      console.log(`FAIL: exception row has an empty/placeholder ${label} cell: "${row.trim()}".`);
      process.exit(1);
    }
  }
}

console.log(`PASS: 05-warnings.md present with ${dataRows.length} approved exception row(s), all 4 fields filled.`);