#!/usr/bin/env ts-node
/**
 * Builder: build-layout (local how-to-create-layout)
 * en: Deterministic builder. Scaffolds a LAYOUT — the only artifact allowed to
 *     render <router-outlet>. Lives under shared/layouts/<layout>/ and is wired
 *     as `component:` in app.routes.ts wrapping a module loadChildren.
 *     Deep layout audit is delegated to angular-akuri-oma-page (kind=layout).
 * es: Builder determinista. Scaffolding de un LAYOUT — el único artefacto
 *     autorizado a renderizar <router-outlet>.
 * USAGE: ts-node build-layout.ts --layout-dir <abs> --layout <name>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS, 1 = FAIL
 */
import * as path from 'path';
import {
  applyArtifact, applyDir, arg, finish, jdoc, kebabToPascal, toolAction,
} from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const layoutDir = arg(process.argv.slice(2), 'layout-dir');
const layoutName = arg(process.argv.slice(2), 'layout');

if (!layoutDir || !layoutName) {
  console.error('USAGE: build-layout.ts --layout-dir <abs> --layout <name> [--action create|audit|fix]');
  process.exit(1);
}

let ok = applyDir(action, path.join(layoutDir, 'sections')) && true;

const pascal = kebabToPascal(layoutName);
const content = [
  jdoc([
    'Layout: <layout>.layout.ts (shared/layouts)',
    'en: Page-with-layout. The ONLY artifact allowed to render <router-outlet>.',
    '    Modules lazy-loaded under this layout appear inside the outlet.',
    'es: Página-con-layout. Único artefacto autorizado a renderizar el outlet.',
  ]),
  `import { ChangeDetectionStrategy, Component } from '@angular/core';`,
  ``,
  `@Component({`,
  `  selector: 'app-${layoutName}',`,
  `  template: \`<router-outlet />\`,`,
  `  changeDetection: ChangeDetectionStrategy.OnPush,`,
  `})`,
  `export class ${pascal}Layout {}`,
  ``,
].join('\n');

ok = applyArtifact(action, path.join(layoutDir, `${layoutName}.layout.ts`), content) && ok;
console.log('Layout scaffold: WRITE only create/fix; wire in app.routes.ts and verify with 05-audit-layouts + angular-akuri-oma-page kind=layout.');
finish(ok);