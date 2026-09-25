import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';
import { loadBarrel } from '../src/barrel.mjs';
import { execute } from '../src/interpreter.mjs';
import { parsePseudocode } from '../src/parse.mjs';
import { loadVocab } from '../src/vocab.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOCAB = loadVocab(path.join(ROOT, '02-language', 'vocab.base.yaml'));
const BARREL = loadBarrel(path.join(ROOT, 'examples', 'angular-endpoints', 'barrel.yaml'));
const MECH = path.join(ROOT, 'examples', 'angular-endpoints', 'mechanism.pseudo');
const PAGE = 'examples/angular-endpoints/fixtures/modules/orders/pages/orders-list';

function run(pageRoot) {
  const program = parsePseudocode(readFileSync(MECH, 'utf8'), VOCAB, MECH);
  return execute(program, {
    barrel: BARREL,
    cwd: ROOT,
    entries: { 'page-root': pageRoot, 'api-base': 'https://api.example.test' },
  });
}

describe('engine end-to-end', () => {
  it('passes both gate areas for the example fixture', () => {
    const report = run(PAGE);
    assert.equal(report.verdict, 'PASS');
    const tools = report.steps.filter((s) => s.kind === 'invoke').map((s) => s.tool);
    assert.deepEqual(tools, [
      'check-locate-page',
      'check-endpoint-contract',
      'check-no-double-write',
      'run-endpoints',
      'run-endpoints-gate',
    ]);
    assert.equal(report.steps.find((s) => s.tool === 'run-endpoints-gate').verdict, 'PASS');
  });

  it('stops with FAIL when the page cannot be located', () => {
    const report = run('examples/angular-endpoints/fixtures/modules/orders/pages/nope');
    assert.equal(report.verdict, 'FAIL');
    assert.equal(report.steps.filter((s) => s.kind === 'invoke').length, 1);
    assert.equal(report.stoppedBy, 'FAIL');
  });
});
