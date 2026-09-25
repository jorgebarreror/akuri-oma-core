import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkSyntaxText } from './checksyntax.mjs';
import { loadVocab } from './vocab.mjs';

const BUNDLED_VOCAB = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..',
  '02-language',
  'vocab.base.yaml',
);

function readArgv(argv, name) {
  const prefix = `--${name}=`;
  const hit = argv.find((a) => a.startsWith(prefix));
  return hit ? hit.slice(prefix.length) : undefined;
}

/**
 * Built-in tools let a mechanism invoke engine capabilities without spawning a
 * process. A barrel may override any builtin by declaring the same TOOL_ID.
 */
export const builtins = {
  'check-syntax'(argv) {
    const vocabPath = readArgv(argv, 'vocab') ?? BUNDLED_VOCAB;
    const docPath = readArgv(argv, 'path');
    if (!docPath) {
      return { exitCode: 2, stdout: '', stderr: 'usage: check-syntax --path=<file> [--vocab=<file>]' };
    }
    try {
      const vocab = loadVocab(vocabPath);
      const res = checkSyntaxText(readFileSync(docPath, 'utf8'), vocab);
      if (res.ok) {
        return { exitCode: 0, stdout: `PASS: ${res.message.replace(/^PASS:\s*/, '')}\n`, stderr: '' };
      }
      const detail = res.failures.map((f) => `  ${f}`).join('\n');
      return { exitCode: 1, stdout: `FAIL: invalid pseudocode lines\n${detail}\n`, stderr: '' };
    } catch (error) {
      return { exitCode: 1, stdout: `FAIL: ${error.message}\n`, stderr: '' };
    }
  },
};
