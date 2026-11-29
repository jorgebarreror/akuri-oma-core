import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { parseAdl } from '../src/adl.mjs';
import { checkNorms } from '../src/check.mjs';
import { loadData } from '../src/datalite.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');
const DATA = { a: 1 };

const check = (text, data) => checkNorms(parseAdl(text, 't.adl'), { data });
const section = (body) => `PAGE x\n  USES | layout=l\n  AREA body\n    SECTION s\n${body}\n    END\n  END\nEND\n`;

describe('norm gates', () => {
  it('passes the example page with its data', () => {
    const parsed = parseAdl(read('examples/index.adl'), 'index.adl');
    const data = loadData(read('examples/data/index.data.yaml'));
    const report = checkNorms(parsed, { data });
    assert.equal(report.ok, true, report.errors.join('\n'));
  });

  it('N02: a PAGE without USES fails', () => {
    const report = check('PAGE x\n  AREA body\n    SECTION s\n      CONTENT c | bind=data.a\n    END\n  END\nEND\n', DATA);
    assert.ok(report.errors.some((e) => e.startsWith('N02')));
  });

  it('N07: a leaf without bind=/use= fails', () => {
    const report = check(section('      CONTENT c | tag=h1'), DATA);
    assert.ok(report.errors.some((e) => e.startsWith('N07')));
  });

  it('N06: a hardcoded literal fails', () => {
    const report = check(section('      CONTENT c | bind=data.a | style=#fff'), DATA);
    assert.ok(report.errors.some((e) => e.startsWith('N06')));
  });

  it('N06: a px literal fails', () => {
    const report = check(section('      CONTENT c | bind=data.a | gap=16px'), DATA);
    assert.ok(report.errors.some((e) => e.startsWith('N06')));
  });

  it('N08: THEME without ds= fails', () => {
    const report = check('PAGE x\n  USES | layout=l\n  THEME | mode=dark\nEND\n', DATA);
    assert.ok(report.errors.some((e) => e.startsWith('N08')));
  });

  it('N09: DATA without schema=/source= fails', () => {
    const report = check('PAGE x\n  USES | layout=l\n  DATA | mode=x\nEND\n', DATA);
    assert.ok(report.errors.some((e) => e.startsWith('N09')));
  });

  it('N10: a non-canonical AREA fails', () => {
    const report = check('PAGE x\n  USES | layout=l\n  AREA strange\n  END\nEND\n', DATA);
    assert.ok(report.errors.some((e) => e.startsWith('N10')));
  });

  it('N11: an unresolved bind fails when data is supplied', () => {
    const report = check(section('      CONTENT c | bind=data.missing.thing'), DATA);
    assert.ok(report.errors.some((e) => e.startsWith('N11')));
  });

  it('does not run N11 when no data is supplied', () => {
    const report = check(section('      CONTENT c | bind=data.missing.thing'));
    assert.equal(report.ok, true, report.errors.join('\n'));
  });
});
