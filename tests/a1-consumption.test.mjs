import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { checkSyntaxText } from '../src/checksyntax.mjs';
import { loadVocab } from '../src/vocab.mjs';

const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENGINE_VOCAB_FILE = path.join(ENGINE, '02-language', 'vocab.base.yaml');
const ENGINE_VOCAB = loadVocab(ENGINE_VOCAB_FILE);
const GRAMMAR = path.join(ENGINE, '02-language', 'pseudocode-language.md');

const A1 = process.env.AKURI_OMA_A1 ?? '/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-system';
const A1_PSEUDOCODE = path.join(A1, '05-pseudocode');
const SKIP = existsSync(A1) ? false : 'A1 not available (set AKURI_OMA_A1)';

describe('the engine owns the language', () => {
  it('the grammar doc validates against the owned vocabulary', () => {
    const res = checkSyntaxText(readFileSync(GRAMMAR, 'utf8'), ENGINE_VOCAB);
    assert.equal(res.ok, true, res.message);
  });
});

describe('A1 consumes the engine (no second source)', () => {
  it('A1 keeps no vocabulary of its own', { skip: SKIP }, () => {
    assert.equal(existsSync(path.join(A1_PSEUDOCODE, 'vocab.base.yaml')), false);
  });

  it('A1 ships no checker of its own', { skip: SKIP }, () => {
    assert.equal(existsSync(path.join(A1_PSEUDOCODE, 'tools', 'check-syntax.py')), false);
  });

  it('A1 declares akuri-pseudocode as the source', { skip: SKIP }, () => {
    const readme = path.join(A1_PSEUDOCODE, 'README.md');
    assert.equal(existsSync(readme), true);
    assert.match(readFileSync(readme, 'utf8'), /akuri-pseudocode/);
  });

  it('A1 barrel resolves check-syntax to this engine', { skip: SKIP }, () => {
    const barrel = path.join(A1_PSEUDOCODE, 'tools', 'barrel.yaml');
    assert.equal(existsSync(barrel), true);
    assert.match(readFileSync(barrel, 'utf8'), /akuri-pseudocode/);
  });
});
