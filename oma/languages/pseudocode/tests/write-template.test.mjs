import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, describe, it } from 'node:test';
import { execute } from '../src/interpreter.mjs';
import { parsePseudocode } from '../src/parse.mjs';
import { loadVocab } from '../src/vocab.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOCAB = loadVocab(path.join(ROOT, '02-language', 'vocab.base.yaml'));
const TMP = mkdtempSync(path.join(os.tmpdir(), 'oma-write-'));

after(() => rmSync(TMP, { recursive: true, force: true }));

function run(text) {
  const program = parsePseudocode(text, VOCAB, '<test>');
  return execute(program, { barrel: { tools: {} }, cwd: TMP, entries: {} });
}

describe('WRITE --target templates', () => {
  it('parses --target with an optional --template', () => {
    const program = parsePseudocode(
      ['WRITE --target=out/x.md --template=tpl/x.md'].join('\n'),
      VOCAB,
    );
    const stmt = program.body[0];
    assert.equal(stmt.kind, 'write');
    assert.equal(stmt.target, 'out/x.md');
    assert.equal(stmt.template, 'tpl/x.md');
  });

  it('interpolates variables in an inline body, once per loop element', () => {
    const report = run(
      ['LOOP over estado-a,estado-b', '  WRITE --target=out/${item}.md', '    # ${item}', 'END'].join('\n'),
    );
    assert.equal(report.verdict, 'PASS');
    assert.equal(readFileSync(path.join(TMP, 'out/estado-a.md'), 'utf8'), '# estado-a\n');
    assert.equal(readFileSync(path.join(TMP, 'out/estado-b.md'), 'utf8'), '# estado-b\n');
  });

  it('renders an external --template file into the target', () => {
    mkdirSync(path.join(TMP, 'tpl'), { recursive: true });
    writeFileSync(path.join(TMP, 'tpl/estado.md'), 'Estado: ${item}\n');
    const report = run(
      ['LOOP over estado-a', '  WRITE --target=out/ext/${item}.md --template=tpl/estado.md', 'END'].join('\n'),
    );
    assert.equal(report.verdict, 'PASS');
    assert.equal(readFileSync(path.join(TMP, 'out/ext/estado-a.md'), 'utf8'), 'Estado: estado-a\n');
  });

  it('fails the step when a referenced variable is undefined', () => {
    const report = run(
      ['WRITE --target=out/bad.md', '    ${missing}'].join('\n'),
    );
    assert.equal(report.verdict, 'FAIL');
    assert.equal(report.steps[0].kind, 'write');
    assert.equal(report.steps[0].verdict, 'FAIL');
  });
});
