#!/usr/bin/env ts-node
/**
 * lib: tsgen — shared deterministic builder helpers (local how-to set).
 * en: Shared helpers for the deterministic builders of angular-akuri-html-to-page.
 *     Builders are TypeScript (same runtime as the tools/ checkers) and generate
 *     Angular .ts / .json artifacts from an integration plan.
 * es: Helpers compartidos de los builders deterministas del toolset.
 * USAGE: imported by each build-*.ts — never run directly.
 */
import * as fs from 'fs';
import * as path from 'path';

export const ucFirst = (s: string): string => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export const kebabToPascal = (name: string): string => name.split(/[-_]/).map(ucFirst).join('');
export const kebabToCamel = (name: string): string => {
  const p = kebabToPascal(name);
  return p.charAt(0).toLowerCase() + p.slice(1);
};
export const kebabToUpperSnake = (name: string): string => name.replace(/-/g, '_').toUpperCase();

export const arg = (argv: string[], key: string): string | undefined => {
  const prefix = `--${key}`;
  const eq = argv.find(v => v.startsWith(`${prefix}=`));
  if (eq) return eq.slice(prefix.length + 1);
  const i = argv.indexOf(prefix);
  if (i >= 0 && i + 1 < argv.length) return argv[i + 1];
  return undefined;
};
export const hasFlag = (argv: string[], key: string): boolean => argv.includes(`--${key}`);

export const ensureDir = (dir: string): void => { fs.mkdirSync(dir, { recursive: true }); };

/** Idempotent: refuses to overwrite an existing artifact. Returns 'written' | 'exists'. */
export const writeIfAbsent = (file: string, content: string): 'written' | 'exists' => {
  if (fs.existsSync(file)) {
    console.log(`SKIP (exists): ${file}`);
    return 'exists';
  }
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, content, 'utf8');
  console.log(`WRITE: ${file}`);
  return 'written';
};

/** JSDoc block from lines. */
export const jdoc = (lines: string[]): string => `/**\n${lines.map(l => ` * ${l}`).join('\n')}\n */`;

export const biling = (en: string, es: string): string => `${en} | ${es}`;

export type ToolAction = 'create' | 'audit' | 'fix';

export const toolAction = (argv: string[]): ToolAction => {
  const a = arg(argv, 'action') ?? 'create';
  if (a !== 'create' && a !== 'audit' && a !== 'fix') {
    console.error(`USAGE: --action must be one of create|audit|fix (got '${a}')`);
    process.exit(2);
  }
  return a;
};

export const finish = (ok: boolean): void => { process.exit(ok ? 0 : 1); };

/** Applies one flavor to one file artifact. Returns PASS (true) or FAIL (false). */
export const applyArtifact = (action: ToolAction, file: string, content: string): boolean => {
  switch (action) {
    case 'create':
      writeIfAbsent(file, content);
      return true;
    case 'fix':
      if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) {
        console.log(`OK: ${file}`);
        return true;
      }
      ensureDir(path.dirname(file));
      fs.writeFileSync(file, content, 'utf8');
      console.log(`FIXED: ${file}`);
      return true;
    case 'audit':
    default:
      if (!fs.existsSync(file)) {
        console.log(`FAIL: missing ${file}`);
        return false;
      }
      if (fs.readFileSync(file, 'utf8') !== content) {
        console.log(`FAIL: diverges from canonical content: ${file}`);
        return false;
      }
      console.log(`PASS: ${file}`);
      return true;
  }
};

/** Applies one flavor to a directory scaffold. */
export const applyDir = (action: ToolAction, dir: string): boolean => {
  if (action === 'audit') {
    if (fs.existsSync(dir)) {
      console.log(`PASS: ${dir}/`);
      return true;
    }
    console.log(`FAIL: missing ${dir}/`);
    return false;
  }
  ensureDir(dir);
  console.log(`${action === 'fix' ? 'FIXED' : 'SCAFFOLD'}: ${dir}/`);
  return true;
};

/** Serializes a value as stable pretty JSON with trailing newline. */
export const json = (value: unknown): string => JSON.stringify(value, null, 2) + '\n';
