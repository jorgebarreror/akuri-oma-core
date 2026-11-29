import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { checkSyntaxText } from '../src/checksyntax.mjs';
import { evaluateCondition } from '../src/condition.mjs';
import { loadVocab } from '../src/vocab.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOCAB = loadVocab(path.join(ROOT, '02-language', 'vocab.base.yaml'));

describe('condition', () => {
  it('compares RESULT against a literal', () => {
    assert.equal(evaluateCondition('result != PASS', { RESULT: 'FAIL' }), true);
    assert.equal(evaluateCondition('RESULT == PASS', { RESULT: 'PASS' }), true);
    assert.equal(evaluateCondition('result != PASS', { RESULT: 'PASS' }), false);
  });

  it('supports EXISTS and quoted/typed operands', () => {
    assert.equal(evaluateCondition('EXISTS page-root', { 'page-root': '/x' }), true);
    assert.equal(evaluateCondition('EXISTS missing', {}), false);
    assert.equal(evaluateCondition("env == 'prod'", { env: 'prod' }), true);
    assert.equal(evaluateCondition('count == 3', { count: 3 }), true);
  });

  it('throws on an unparsable condition', () => {
    assert.throws(() => evaluateCondition('nonsense', {}));
  });
});

describe('check-syntax port', () => {
  it('accepts a valid pseudocode region', () => {
    const text = [
      '---',
      'file: x.md',
      '---',
      '# Title',
      '## CHAPTER 1: X',
      '### SECTION 01-A',
      'WRITE RULE: do it.',
      'INVOKE --tool=t',
      'IF result != PASS THEN STOP with REPORT=FAIL',
      'ELSE CONTINUE',
    ].join('\n');
    const res = checkSyntaxText(text, VOCAB);
    assert.equal(res.ok, true, res.failures.join('; '));
  });

  it('rejects content outside a WRITE block', () => {
    const text = ['## CHAPTER 1: X', 'loose prose'].join('\n');
    const res = checkSyntaxText(text, VOCAB);
    assert.equal(res.ok, false);
    assert.match(res.failures[0], /content outside any WRITE block/);
  });

  it('rejects WRITE without a TYPE', () => {
    const text = ['## CHAPTER 1: X', 'WRITE bogus'].join('\n');
    const res = checkSyntaxText(text, VOCAB);
    assert.equal(res.ok, false);
    assert.match(res.failures[0], /WRITE without a valid TYPE/);
  });
});
