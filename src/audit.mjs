import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { checkSyntaxText } from './checksyntax.mjs';
import { loadVocab } from './vocab.mjs';

/**
 * Validate a document against a vocabulary.
 * When `checker` is given (e.g. the normative A1 `check-syntax.py`), that tool is
 * authoritative; otherwise the built-in JS port runs.
 *
 * @returns {{ ok:boolean, checker:string, exitCode:number, stdout:string, stderr:string }}
 */
export function auditSyntax({ path: docPath, vocab: vocabPath, checker }) {
  if (checker) {
    const isPy = checker.endsWith('.py');
    const bin = isPy ? 'python3' : 'node';
    const res = spawnSync(bin, [checker, '--vocab', vocabPath, '--path', docPath], { encoding: 'utf8' });
    return {
      ok: res.status === 0,
      checker,
      exitCode: res.status ?? 1,
      stdout: res.stdout ?? '',
      stderr: res.stderr ?? '',
    };
  }

  try {
    const vocab = loadVocab(vocabPath);
    const res = checkSyntaxText(readFileSync(docPath, 'utf8'), vocab);
    const stdout = res.ok
      ? `PASS: ${res.message.replace(/^PASS:\s*/, '')}\n`
      : `FAIL: invalid pseudocode lines\n${res.failures.map((f) => `  ${f}`).join('\n')}\n`;
    return { ok: res.ok, checker: 'builtin', exitCode: res.ok ? 0 : 1, stdout, stderr: '' };
  } catch (error) {
    return { ok: false, checker: 'builtin', exitCode: 1, stdout: `FAIL: ${error.message}\n`, stderr: '' };
  }
}
