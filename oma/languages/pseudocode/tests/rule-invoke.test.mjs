import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, describe, it } from 'node:test';
import { loadBarrel } from '../src/barrel.mjs';
import { execute } from '../src/interpreter.mjs';
import { parsePseudocode } from '../src/parse.mjs';
import { loadVocab } from '../src/vocab.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VOCAB = loadVocab(path.join(ROOT, '02-language', 'vocab.base.yaml'));
const TMP = mkdtempSync(path.join(os.tmpdir(), 'oma-rule-'));

writeFileSync(
  path.join(TMP, 'gate.mjs'),
  "process.stdout.write('PASS: gate ' + process.argv.slice(2).join(' ') + '\\n');\n",
);
writeFileSync(
  path.join(TMP, 'barrel.yaml'),
  [
    'schemaVersion: 1',
    'barrel: test',
    'tools:',
    '  kebab-gate:',
    '    path: gate.mjs',
    '    runtime: node',
    'rules:',
    '  kebab-case-files:',
    '    gate: kebab-gate',
    '    actions: [create, audit, fix]',
  ].join('\n'),
);
const BARREL = loadBarrel(path.join(TMP, 'barrel.yaml'));

after(() => rmSync(TMP, { recursive: true, force: true }));

function run(text) {
  const program = parsePseudocode(text, VOCAB, '<test>');
  return { program, report: execute(program, { barrel: BARREL, cwd: TMP }) };
}

describe('INVOKE --rule', () => {
  it('parses a rule invocation', () => {
    const program = parsePseudocode('INVOKE --rule=kebab-case-files --action=audit', VOCAB);
    const stmt = program.body[0];
    assert.equal(stmt.kind, 'invoke');
    assert.equal(stmt.rule, 'kebab-case-files');
    assert.equal(stmt.tool, undefined);
  });

  it('resolves the rule to its gate and passes only the tool arguments', () => {
    const { report } = run('INVOKE --rule=kebab-case-files --action=audit');
    assert.equal(report.verdict, 'PASS');
    const step = report.steps[0];
    assert.equal(step.rule, 'kebab-case-files');
    assert.equal(step.tool, 'kebab-gate');
    assert.equal(step.gate, 'kebab-gate');
    assert.deepEqual(step.args, { action: 'audit' });
    assert.match(step.stdout, /--action=audit/);
    assert.doesNotMatch(step.stdout, /--rule=/);
  });

  it('still runs a plain tool invocation', () => {
    const { report } = run('INVOKE --tool=kebab-gate --action=create');
    assert.equal(report.verdict, 'PASS');
    assert.equal(report.steps[0].tool, 'kebab-gate');
    assert.equal(report.steps[0].rule, null);
  });

  it('fails the step when the rule is not declared in the barrel', () => {
    const { report } = run('INVOKE --rule=does-not-exist');
    assert.equal(report.verdict, 'FAIL');
    assert.equal(report.steps[0].verdict, 'FAIL');
  });
});
