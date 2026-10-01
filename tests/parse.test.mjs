import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { collectBinds, parseAdl, treeLines } from '../src/adl.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');

describe('parser', () => {
  it('parses a PAGE and detects the doc type', () => {
    const parsed = parseAdl(read('examples/index.adl'), 'index.adl');
    assert.equal(parsed.docType, 'page');
    assert.deepEqual(parsed.errors, []);
  });

  it('parses a LAYOUT and detects the doc type', () => {
    const parsed = parseAdl(read('examples/landing.adl'), 'landing.adl');
    assert.equal(parsed.docType, 'layout');
    assert.deepEqual(parsed.errors, []);
  });

  it('assigns addresses and closes blocks with END', () => {
    const parsed = parseAdl('PAGE index\n  USES | layout=x\n  AREA body\n    SECTION hero\n    END\n  END\nEND\n');
    assert.deepEqual(parsed.errors, []);
    const lines = treeLines(parsed.root);
    assert.ok(lines.some((l) => l.includes('SECTION hero')));
    assert.ok(lines.some((l) => l.includes('[section:hero]')));
  });

  it('flags an unknown directive', () => {
    const parsed = parseAdl('PAGE x\n  FOO bar\nEND\n');
    assert.ok(parsed.errors.some((e) => e.includes("unknown directive 'FOO'")));
  });

  it('flags a missing END', () => {
    const parsed = parseAdl('PAGE x\n  AREA body\n');
    assert.ok(parsed.errors.some((e) => e.includes('missing END')));
  });

  it('flags a leaf outside a section', () => {
    const parsed = parseAdl('PAGE x\n  CONTENT loose | bind=data.a\nEND\n');
    assert.ok(parsed.errors.some((e) => e.includes('cannot live inside PAGE')));
  });

  it('collects binds', () => {
    const parsed = parseAdl(read('examples/index.adl'), 'index.adl');
    assert.ok(collectBinds(parsed.root).includes('data.hero.title'));
  });

  it('parses BLOCK > ROW > SECTION', () => {
    const parsed = parseAdl(
      'PAGE x\n  AREA body\n    BLOCK general\n      ROW r1\n        SECTION hero\n        END\n      END\n    END\n  END\nEND\n',
    );
    assert.deepEqual(parsed.errors, []);
  });

  it('flags a SECTION outside a row/area/section', () => {
    const parsed = parseAdl('PAGE x\n  SECTION loose\n  END\nEND\n');
    assert.ok(parsed.errors.some((e) => e.includes('cannot live inside PAGE')));
  });
});
