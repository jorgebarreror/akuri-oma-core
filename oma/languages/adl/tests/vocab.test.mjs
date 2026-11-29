import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DEFAULT_VOCAB, parseAdl } from '../src/adl.mjs';
import { loadVocabText } from '../src/vocab.mjs';

describe('vocabulary', () => {
  it('normalizes space-separated families', () => {
    const vocab = loadVocabText('roots: R\nblocks: A B C\ndirectives: X Y\nflow: END\nareas: header body\n');
    assert.deepEqual(vocab.roots, ['R']);
    assert.deepEqual(vocab.blocks, ['A', 'B', 'C']);
    assert.deepEqual(vocab.directives, ['X', 'Y']);
    assert.deepEqual(vocab.flow, ['END']);
    assert.deepEqual(vocab.areas, ['header', 'body']);
  });

  it('ships the base vocabulary', () => {
    assert.ok(DEFAULT_VOCAB.blocks.includes('PAGE'));
    assert.ok(DEFAULT_VOCAB.blocks.includes('LAYOUT'));
    assert.deepEqual(DEFAULT_VOCAB.flow, ['END']);
    assert.ok(DEFAULT_VOCAB.areas.includes('body'));
  });

  it('uses a supplied vocabulary to classify words', () => {
    const vocab = loadVocabText('roots: SHELL\nblocks: SHELL\nleaves: LEAF\ndirectives: USES\nflow: END\nareas: body\n');
    const parsed = parseAdl('SHELL app\n  USES | layout=x\nEND\n', 't.adl', vocab);
    assert.deepEqual(parsed.errors, []);
    assert.equal(parsed.docType, 'shell');
  });
});
