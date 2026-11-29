import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { parsePseudocode, ParseError } from '../src/parse.mjs';
import { loadVocab } from '../src/vocab.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOCAB = loadVocab(path.join(ROOT, '02-language', 'vocab.base.yaml'));

describe('parsePseudocode', () => {
  it('parses the example mechanism with inline IF/ELSE', () => {
    const text = readFileSync(path.join(ROOT, 'examples', 'angular-endpoints', 'mechanism.pseudo'), 'utf8');
    const program = parsePseudocode(text, VOCAB, 'mechanism.pseudo');

    assert.equal(program.schemaVersion, 1);
    assert.equal(program.markers.length, 5);

    const [first, second] = program.body;
    assert.equal(first.kind, 'invoke');
    assert.equal(first.tool, 'check-locate-page');

    assert.equal(second.kind, 'if');
    assert.equal(second.condition, 'result != PASS');
    assert.equal(second.then[0].kind, 'stop');
    assert.equal(second.then[0].verdict, 'FAIL');
    assert.equal(second.else[0].kind, 'continue');
  });

  it('builds nested block form closed by END', () => {
    const program = parsePseudocode(
      ['LOOP over items', '  INVOKE --tool=t --x=${item}', 'END'].join('\n'),
      VOCAB,
    );
    assert.equal(program.body[0].kind, 'loop');
    assert.equal(program.body[0].body[0].kind, 'invoke');
  });

  it('rejects an unclosed block', () => {
    assert.throws(
      () => parsePseudocode(['IF a == b THEN', '  INVOKE --tool=t'].join('\n'), VOCAB),
      ParseError,
    );
  });

  it('rejects content outside a WRITE block', () => {
    assert.throws(
      () => parsePseudocode(['## CHAPTER 1: X', 'loose prose'].join('\n'), VOCAB),
      ParseError,
    );
  });
});
