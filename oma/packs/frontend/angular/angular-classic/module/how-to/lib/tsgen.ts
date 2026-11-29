#!/usr/bin/env ts-node
/**
 * lib: tsgen — shared deterministic builder helpers (angular-classic local how-to set).
 * en: Helpers for the classic module builder. `create` writes only absent files,
 *     `audit` verifies the canonical files exist, `fix` writes the missing ones.
 * es: Helpers del builder clásico. `create` escribe solo lo ausente, `audit` verifica
 *     que existan los ficheros canónicos, `fix` escribe los que faltan.
 * USAGE: imported by the local build-*.ts — never run directly.
 */
import * as fs from 'fs';
import * as path from 'path';

export type ToolAction = 'create' | 'audit' | 'fix';

export const arg = (argv: string[], key: string): string | undefined => {
  const prefix = `--${key}`;
  const eq = argv.find(v => v.startsWith(`${prefix}=`));
  if (eq) return eq.slice(prefix.length + 1);
  const i = argv.indexOf(prefix);
  if (i >= 0 && i + 1 < argv.length) return argv[i + 1];
  return undefined;
};

export const toolAction = (argv: string[]): ToolAction => {
  const a = arg(argv, 'action') ?? 'create';
  if (a !== 'create' && a !== 'audit' && a !== 'fix') {
    console.error(`USAGE: --action must be one of create|audit|fix (got '${a}')`);
    process.exit(2);
  }
  return a;
};

export const ucFirst = (s: string): string => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export const kebabToPascal = (name: string): string => name.split(/[-_]/).map(ucFirst).join('');
export const kebabToCamel = (name: string): string => {
  const p = kebabToPascal(name);
  return p.charAt(0).toLowerCase() + p.slice(1);
};
export const kebabToSnake = (name: string): string => name.replace(/-/g, '_');

/** Applies one flavor to one canonical file. Returns PASS (true) or FAIL (false). */
export const applyScaffold = (action: ToolAction, file: string, content: string): boolean => {
  if (action === 'create' || action === 'fix') {
    if (fs.existsSync(file)) {
      console.log(`SKIP (exists): ${file}`);
    } else {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, content, 'utf8');
      console.log(`${action === 'fix' ? 'FIXED (missing)' : 'WRITE'}: ${file}`);
    }
    return true;
  }
  if (!fs.existsSync(file)) {
    console.log(`FAIL: missing ${file}`);
    return false;
  }
  console.log(`PASS: ${file}`);
  return true;
};

export const finish = (ok: boolean): void => {
  process.exit(ok ? 0 : 1);
};
