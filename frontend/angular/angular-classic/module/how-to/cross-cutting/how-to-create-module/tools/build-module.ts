#!/usr/bin/env ts-node
/**
 * Builder: build-module (angular-classic)
 * en: Deterministic builder. Scaffolds a classic Angular feature folder:
 *     <entity>.routes.ts, <entity>.component.ts and <entity>.service.ts.
 *     Standalone component, OnPush, inline template; the service owns HTTP.
 *     `create` writes only absent files, `audit` verifies they exist, `fix`
 *     writes the missing ones. Angular bundlers resolve extensionless imports.
 * es: Builder determinista. Scaffolding de una carpeta de feature Angular clásica:
 *     <entity>.routes.ts, <entity>.component.ts y <entity>.service.ts.
 * USAGE: ts-node build-module.ts --module-dir <abs> [--entity <kebab>]
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact exists), 1 = FAIL
 */
import * as path from 'path';
import { applyScaffold, arg, finish, kebabToCamel, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');

if (!moduleDir) {
  console.error('USAGE: build-module.ts --module-dir <abs> [--entity <kebab>] [--action create|audit|fix]');
  process.exit(1);
}

const entity = arg(process.argv.slice(2), 'entity') ?? path.basename(moduleDir);
const pascal = kebabToPascal(entity);
const camel = kebabToCamel(entity);
const snake = kebabToSnake(entity);

const routesFile = path.join(moduleDir, `${snake}.routes.ts`);
const componentFile = path.join(moduleDir, `${snake}.component.ts`);
const serviceFile = path.join(moduleDir, `${snake}.service.ts`);

const routesContent = `import { Routes } from '@angular/router';
import { ${pascal}Component } from './${snake}.component';

export const ${camel}Routes: Routes = [
  { path: '', component: ${pascal}Component },
];
`;

const componentContent = `import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ${pascal}Service } from './${snake}.service';

@Component({
  selector: 'app-${entity}',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<h1>${pascal}</h1>\`,
})
export class ${pascal}Component {
  private readonly service = inject(${pascal}Service);
}
`;

const serviceContent = `import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ${pascal}Service {
  // Classic Angular: HTTP lives here, never in the component.
}
`;

let ok = true;
ok = applyScaffold(action, serviceFile, serviceContent) && ok;
ok = applyScaffold(action, componentFile, componentContent) && ok;
ok = applyScaffold(action, routesFile, routesContent) && ok;

if (action !== 'audit') {
  console.log(`SCAFFOLD: ${moduleDir} (classic: routes + component + service, no OMA anatomy)`);
  console.log('Next: run classic-feature-layout, classic-service-owns-http and no-oma-anatomy on the app.');
}
finish(ok);
