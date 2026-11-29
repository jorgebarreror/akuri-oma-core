#!/usr/bin/env ts-node
/**
 * Builder: build-module (nest-classic)
 * en: Deterministic builder. Scaffolds a classic NestJS feature module: one folder
 *     with <entity>.module.ts, <entity>.controller.ts and <entity>.service.ts.
 *     The service owns data access and logic; no layer folders. `create` writes only
 *     absent files, `audit` verifies they exist, `fix` writes the missing ones.
 *     Relative imports carry the `.js` extension when the nearest package.json is
 *     `"type": "module"` (nodenext ESM), and no extension otherwise.
 * es: Builder determinista. Scaffolding de un módulo clásico de NestJS: una carpeta
 *     con <entity>.module.ts, <entity>.controller.ts y <entity>.service.ts. El
 *     servicio posee el acceso a datos y la lógica; sin carpetas de capas.
 * USAGE: ts-node build-module.ts --module-dir <abs> [--entity <kebab>]
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact exists), 1 = FAIL
 */
import * as fs from 'fs';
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

const findPackageType = (dir: string): string | undefined => {
  let current = path.resolve(dir);
  for (;;) {
    const pkg = path.join(current, 'package.json');
    if (fs.existsSync(pkg)) {
      try {
        return JSON.parse(fs.readFileSync(pkg, 'utf8')).type;
      } catch {
        return undefined;
      }
    }
    const parent = path.dirname(current);
    if (parent === current) return undefined;
    current = parent;
  }
};
const ext = findPackageType(moduleDir) === 'module' ? '.js' : '';

const moduleFile = path.join(moduleDir, `${snake}.module.ts`);
const controllerFile = path.join(moduleDir, `${snake}.controller.ts`);
const serviceFile = path.join(moduleDir, `${snake}.service.ts`);

const moduleContent = `import { Module } from '@nestjs/common';
import { ${pascal}Controller } from './${snake}.controller${ext}';
import { ${pascal}Service } from './${snake}.service${ext}';

@Module({
  controllers: [${pascal}Controller],
  providers: [${pascal}Service],
  exports: [${pascal}Service],
})
export class ${pascal}Module {}
`;

const controllerContent = `import { Controller } from '@nestjs/common';
import { ${pascal}Service } from './${snake}.service${ext}';

@Controller('${entity}')
export class ${pascal}Controller {
  constructor(private readonly ${camel}: ${pascal}Service) {}
}
`;

const serviceContent = `import { Injectable } from '@nestjs/common';

@Injectable()
export class ${pascal}Service {}
`;

let ok = true;
ok = applyScaffold(action, serviceFile, serviceContent) && ok;
ok = applyScaffold(action, controllerFile, controllerContent) && ok;
ok = applyScaffold(action, moduleFile, moduleContent) && ok;

if (action !== 'audit') {
  console.log(`SCAFFOLD: ${moduleDir} (classic: module + controller + service, no layer folders)`);
  console.log('Next: run check-classic-module-layout and check-classic-service-owns-data on the module folder.');
}
finish(ok);
