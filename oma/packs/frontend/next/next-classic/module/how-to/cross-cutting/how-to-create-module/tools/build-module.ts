#!/usr/bin/env ts-node
/**
 * Builder: build-module (next-classic)
 * en: Deterministic builder. Scaffolds a classic Next.js App Router segment:
 *     page.tsx (server), layout.tsx (server), components/<Pascal>.tsx (client) and
 *     services/<kebab>.service.ts (server). `create` writes only absent files,
 *     `audit` verifies they exist, `fix` writes the missing ones.
 * es: Builder determinista. Scaffolding de un segmento App Router clásico:
 *     page, layout, un componente cliente y un servicio de datos.
 * USAGE: ts-node build-module.ts --module-dir <abs> [--entity <kebab>]
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact exists), 1 = FAIL
 */
import * as path from 'path';
import { applyScaffold, arg, finish, kebabToKebab, kebabToPascal, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');

if (!moduleDir) {
  console.error('USAGE: build-module.ts --module-dir <abs> [--entity <kebab>] [--action create|audit|fix]');
  process.exit(1);
}

const entity = arg(process.argv.slice(2), 'entity') ?? path.basename(moduleDir);
const pascal = kebabToPascal(entity);
const kebab = kebabToKebab(entity);

const pageFile = path.join(moduleDir, 'page.tsx');
const layoutFile = path.join(moduleDir, 'layout.tsx');
const componentFile = path.join(moduleDir, 'components', `${pascal}.tsx`);
const serviceFile = path.join(moduleDir, 'services', `${kebab}.service.ts`);

const pageContent = `import { ${pascal} } from './components/${pascal}';

export default function ${pascal}Page() {
  return (
    <main>
      <${pascal} />
    </main>
  );
}
`;

const layoutContent = `import type { ReactNode } from 'react';

export default function ${pascal}Layout({ children }: { children: ReactNode }) {
  return <section>{children}</section>;
}
`;

const componentContent = `'use client';

export function ${pascal}() {
  return <div>${pascal}</div>;
}
`;

const serviceContent = `export async function get${pascal}Data() {
  // Classic Next: server-side data access lives here or in the server component.
  return null;
}
`;

let ok = true;
ok = applyScaffold(action, serviceFile, serviceContent) && ok;
ok = applyScaffold(action, componentFile, componentContent) && ok;
ok = applyScaffold(action, layoutFile, layoutContent) && ok;
ok = applyScaffold(action, pageFile, pageContent) && ok;

if (action !== 'audit') {
  console.log(`SCAFFOLD: ${moduleDir} (classic: page + layout + client component + service, no OMA anatomy)`);
  console.log('Next: run classic-route-layout and no-oma-anatomy on the app.');
}
finish(ok);
