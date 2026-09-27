import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, describe, it } from 'node:test';
import { checkSyntaxText } from '../src/checksyntax.mjs';
import { loadVocab } from '../src/vocab.mjs';

const ENGINE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENGINE_VOCAB_FILE = path.join(ENGINE, '02-language', 'vocab.base.yaml');
const ENGINE_VOCAB = loadVocab(ENGINE_VOCAB_FILE);

const A1 = process.env.AKURI_OMA_A1 ?? '/mnt/PROJECTS/00-AKURI-OMA/akuri-oma-system';
const A1_VOCAB = path.join(A1, '05-pseudocode', 'vocab.base.yaml');
const A1_CHECK = path.join(A1, '05-pseudocode', 'tools', 'check-syntax.py');
const SKIP = existsSync(A1_CHECK) && existsSync(A1_VOCAB) ? false : 'A1 not available (set AKURI_OMA_A1)';

const SELF_DOCS = [
  '01-philosophy/README.md',
  '02-language/README.md',
  '03-contracts/README.md',
  '04-how-to/README.md',
  '04-how-to/create-a-mechanism.md',
  '04-how-to/add-a-tool.md',
  '04-how-to/run-and-validate.md',
  '05-engine/README.md',
];

const TMP = mkdtempSync(path.join(os.tmpdir(), 'oma-conformance-'));
after(() => rmSync(TMP, { recursive: true, force: true }));

function families(text) {
  const out = {};
  for (const line of String(text).split(/\r?\n/)) {
    const m = /^(verbs|types|markers|flow):\s*(.*)$/.exec(line.trim());
    if (m) out[m[1]] = m[2].trim();
  }
  return out;
}

function pyVerdict(doc) {
  try {
    execFileSync('python3', [A1_CHECK, '--vocab', A1_VOCAB, '--path', doc], { stdio: 'pipe' });
    return 'PASS';
  } catch {
    return 'FAIL';
  }
}

function engineVerdict(doc) {
  return checkSyntaxText(readFileSync(doc, 'utf8'), ENGINE_VOCAB).ok ? 'PASS' : 'FAIL';
}

describe('A1 conformance (pinned copy + validator port)', () => {
  it('the bundled vocabulary matches the normative A1 families', { skip: SKIP }, () => {
    const engine = families(readFileSync(ENGINE_VOCAB_FILE, 'utf8'));
    const a1 = families(readFileSync(A1_VOCAB, 'utf8'));
    assert.deepEqual(engine, a1);
  });

  it('the JS check-syntax port agrees with the normative Python checker', { skip: SKIP }, () => {
    const bad = path.join(TMP, 'bad.md');
    writeFileSync(bad, '## CHAPTER 1: X\nloose prose outside any WRITE block\n');
    const docs = [...SELF_DOCS.map((d) => path.join(ENGINE, d)), bad];
    for (const doc of docs) {
      assert.equal(engineVerdict(doc), pyVerdict(doc), doc);
    }
  });
});
