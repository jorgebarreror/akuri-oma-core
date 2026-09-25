import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { loadBarrel } from '../src/barrel.mjs';
import { loadVocab } from '../src/vocab.mjs';
import { parseYaml } from '../src/yaml-lite.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

describe('yaml-lite', () => {
  it('parses mappings, nested blocks, inline lists and comments', () => {
    const doc = parseYaml(
      ['---', 'a: 1', '# a comment', 'b:', '  c: hello', '  list: [x, y]', 'd: true'].join('\n'),
    );
    assert.equal(doc.a, 1);
    assert.equal(doc.b.c, 'hello');
    assert.deepEqual(doc.b.list, ['x', 'y']);
    assert.equal(doc.d, true);
  });
});

describe('vocab', () => {
  it('normalizes the space-separated families', () => {
    const vocab = loadVocab(path.join(ROOT, '02-language', 'vocab.base.yaml'));
    assert.deepEqual(vocab.verbs, ['WRITE', 'INVOKE', 'READ', 'IF', 'ELSE', 'LOOP', 'STOP', 'CONTINUE']);
    assert.deepEqual(vocab.types, ['INFO', 'RULE', 'AGREEMENT', 'DEF', 'EXAMPLE']);
    assert.deepEqual(vocab.markers, ['CHAPTER', 'SECTION']);
    assert.deepEqual(vocab.flow, ['END']);
  });
});

describe('barrel', () => {
  it('resolves TOOL_IDs to runnable descriptors', () => {
    const barrel = loadBarrel(path.join(ROOT, 'examples', 'angular-endpoints', 'barrel.yaml'));
    assert.ok(barrel.tools['check-locate-page']);
    assert.equal(barrel.dir, path.join(ROOT, 'examples', 'angular-endpoints'));
  });
});
