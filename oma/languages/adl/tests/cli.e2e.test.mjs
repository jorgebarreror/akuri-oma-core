import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, it } from 'node:test';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN = path.join(ROOT, 'bin', 'adl.mjs');
const example = (name) => path.join(ROOT, 'examples', name);

function run(args) {
  try {
    return { code: 0, out: execFileSync(process.execPath, [BIN, ...args], { encoding: 'utf8' }) };
  } catch (error) {
    return { code: error.status, out: `${error.stdout ?? ''}${error.stderr ?? ''}` };
  }
}

describe('cli', () => {
  it('reports its version', () => {
    const r = run(['version']);
    assert.equal(r.code, 0);
    assert.match(r.out.trim(), /^\d+\.\d+\.\d+$/);
  });

  it('check passes the examples with data', () => {
    const r = run(['check', example('index.adl'), example('landing.adl'), '--data', path.join(ROOT, 'examples', 'data', 'index.data.yaml')]);
    assert.equal(r.code, 0, r.out);
    assert.match(r.out, /^PASS:/m);
    assert.match(r.out, /^INFO:/m);
  });

  it('check emits the tool contract and fails a bad sketch', () => {
    const r = run(['check', example('index.adl'), '--data', path.join(ROOT, 'examples', 'data', 'index.data.yaml')]);
    assert.equal(r.code, 0, r.out);
    const bad = run(['check', '/nonexistent.adl']);
    assert.notEqual(bad.code, 0);
  });

  it('plan emits a schemaVersion 1 Design Plan', () => {
    const r = run(['plan', example('index.adl'), '--layout', example('landing.adl'), '--data', path.join(ROOT, 'examples', 'data', 'index.data.yaml')]);
    assert.equal(r.code, 0, r.out);
    const plan = JSON.parse(r.out);
    assert.equal(plan.schemaVersion, 1);
    assert.equal(plan.meta.pageSlug, 'index');
  });

  it('check-self validates the examples', () => {
    const r = run(['check-self']);
    assert.equal(r.code, 0, r.out);
  });
});
