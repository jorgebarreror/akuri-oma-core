#!/usr/bin/env ts-node
/**
 * Tool: check-module-authorized
 * en: ENTRY GATE — a module is AUTHORIZED to be created iff:
 *     1. its name is ENGLISH (kebab-case, ASCII a-z0-9- only);
 *     2. its name is NOT on the reserved-words catalog (module-reserved-words.json);
 *     3. NO existing module uses the same name (scan src/app/modules/* + app.routes.ts + main.routes.ts).
 *    Deterministic: never invents a name, never allows a duplicate.
 * es: ENTRY GATE — un módulo está AUTORIZADO solo si su nombre es inglés, no está
 *     reservado y no existe otro con el mismo nombre.
 * USAGE: ts-node check-module-authorized.ts <frontend-root> --module=<name>
 * EXIT:  0 = PASS, 1 = FAIL, 2 = usage error
 */
import * as fs from 'fs';
import * as path from 'path';

const root = process.argv[2];
const moduleArg = (process.argv.find(a => a.startsWith('--module=')) || '').slice('--module='.length);
if (!root || !moduleArg) { console.error('USAGE: check-module-authorized.ts <frontend-root> --module=<name>'); process.exit(2); }

const name = moduleArg;
let failed = false;
const fail = (msg: string) => { console.log(`FAIL: ${msg}`); failed = true; };

if (!/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name)) {
  fail(`name '${name}' is not English kebab-case (ASCII a-z0-9-, lowercase, dash-separated).`);
} else {
  console.log(`PASS: name '${name}' is English kebab-case.`);
}

const reservedPath = path.join(__dirname, '..', '..', 'module-reserved-words.json');
let reserved: string[] = [];
try {
  reserved = JSON.parse(fs.readFileSync(reservedPath, 'utf8')).modules || [];
} catch { reserved = []; }
if (reserved.includes(name)) {
  fail(`name '${name}' is RESERVED (module-reserved-words.json).`);
} else {
  console.log(`PASS: name '${name}' is not reserved.`);
}

const appRoot = path.join(root, 'src', 'app');
const existing: string[] = [];

// 1) A module is any folder whose own <name>.routes.ts exists — NO restriction
//    to modules/: it may live in sandbox/, shared/, core/, features/, anywhere.
if (fs.existsSync(appRoot)) {
  const walk = (dir: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name === `${name}.routes.ts`) {
        existing.push(`${path.relative(appRoot, p)} (module folder: ${path.basename(path.dirname(p))})`);
      }
    }
  };
  walk(appRoot);
}

// 2) A <name>.routes.ts imported from any OTHER .routes.ts under src/app.
if (fs.existsSync(appRoot)) {
  const walk = (dir: string) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) walk(p);
      else if (e.name !== `${name}.routes.ts` && e.name.endsWith('.routes.ts')) {
        const content = fs.readFileSync(p, 'utf8');
        if (content.includes(`/${name}/${name}.routes`)) existing.push(path.relative(appRoot, p));
      }
    }
  };
  walk(appRoot);
}

// 3) route registration in app.routes.ts/main.routes.ts as a path segment.
for (const f of ['app.routes.ts', 'main.routes.ts']) {
  const rf = path.join(appRoot, f);
  if (fs.existsSync(rf)) {
    const content = fs.readFileSync(rf, 'utf8');
    if (content.includes(`path: '${name}'`) || content.includes(`path: "${name}"`) ||
        content.includes(`path: '/${name}'`)) existing.push(f);
  }
}
if (existing.length > 0) {
  fail(`name '${name}' already used by: ${existing.join(', ')}.`);
} else {
  console.log(`PASS: name '${name}' is unique.`);
}

process.exit(failed ? 1 : 0);