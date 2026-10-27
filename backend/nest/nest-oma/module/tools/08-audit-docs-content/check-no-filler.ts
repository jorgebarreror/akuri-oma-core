#!/usr/bin/env ts-node
/**
 * Tool: check-no-filler
 * en: Verifies docs/info/ docs carry real substance — no placeholder/generic-filler markers:
 *     TODO, TBD, "describe", "lorem", unfulfilled <!-- --> comments, "to be determined",
 *     empty tables. STEP 05 checks the FILES exist; this checks the CONTENT is useful.
 * es: Verifica que los docs de docs/info/ tienen sustancia real, sin marcadores de relleno.
 * USAGE: ts-node check-no-filler.ts <info-dir>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = no docs/info (valid)
 */
import * as fs from 'fs';
import * as path from 'path';

const dir = process.argv[2];
if (!dir) { console.error('USAGE: check-no-filler.ts <info-dir>'); process.exit(2); }
if (!fs.existsSync(dir)) { console.log('PASS: no docs/info/ — valid.'); process.exit(0); }

// markers are checked case-sensitively (TODO/TBD/XXX/FIXME are conventionally UPPERCASE, and
// the Spanish word "todo" must not trip the TODO check)
const FILLER = /\b(?:TODO|TBD|XXX|FIXME|lorem|ipsum)\b|describe\s+(?:what|why|here)|to\s+be\s+determined|under\s+construction|placeholder|insert\s+your\s+text|<!--\s*(?:en|es)?\s*-->/;
// An empty table cell is `| |` (whitespace-only between pipes). Markdown table
// SEPARATOR rows (`|---|---|`) contain only dashes/colons and must NOT count.
const EMPTY_TABLE_CELL = /^\|\s*(?:<[^>]+>)?\s*\|\s*(?:<[^>]+>)?\s*\|/;
const TABLE_SEPARATOR_ROW = /^\|[\s\-\|:]+\|$/;

const failures: string[] = [];
const docs = fs.readdirSync(dir).filter(f => f.endsWith('.md'));
for (const f of docs) {
  const c = fs.readFileSync(path.join(dir, f), 'utf8');
  if (FILLER.test(c)) {
    failures.push(`${f}: placeholder/filler marker present`);
  }
  const hasEmptyCell = c.split('\n').some(line =>
    EMPTY_TABLE_CELL.test(line) && !TABLE_SEPARATOR_ROW.test(line)
  );
  if (hasEmptyCell) {
    failures.push(`${f}: empty table cell(s)`);
  }
  const codeBlocks = Array.from(c.matchAll(/```/g)).length;
  if (codeBlocks === 0 && c.trim().split('\n').length < 10) {
    failures.push(`${f}: too short to carry substance (<10 lines, no code block)`);
  }
}
if (failures.length > 0) {
  console.log(`FAIL: doc(s) are generic filler — ${failures.join('; ')} — replace with real module substance.`);
  process.exit(1);
}
console.log('PASS: docs/info/ carry real substance (no filler markers).');