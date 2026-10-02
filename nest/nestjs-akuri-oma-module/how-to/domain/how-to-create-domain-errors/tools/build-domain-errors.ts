#!/usr/bin/env ts-node
/**
 * Builder: build-domain-errors (local how-to-create-domain-errors)
 * en: Deterministic builder. Constructs `domain/errors/<entity>.errors.ts` with
 *     <Module>NotFoundError / ValidationError / ConflictError / ForbiddenError extending the
 *     shared base, plus the barrel `domain/errors/index.ts`. Idempotent, non-destructive.
 * es: Builder determinista. Construye `domain/errors/<entity>.errors.ts` con errores
 *     <Module>...Error extendiendo la base compartida, más el barrel index.ts.
 * USAGE: ts-node build-domain-errors.ts --module-dir <abs> --entity <kebab>
 *        [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');

if (!moduleDir || !entity) {
  console.error('USAGE: build-domain-errors.ts --module-dir <abs> --entity <kebab>');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const baseImport = "@/core/utility/domain/errors";

const errors = [
  [`${pascal}NotFoundError`, 'NotFoundError', 'Super(pascalName, id)', `constructor(id?: string) { super('${pascal}', id); }`],
  [`${pascal}ValidationError`, 'ValidationError', 'super(message)', 'constructor(message: string) { super(message); }'],
  [`${pascal}ConflictError`, 'ConflictError', 'super(pascalName, id, message)', 'constructor(id?: string, message?: string) { super(\'' + pascal + '\', id, message); }'],
  [`${pascal}ForbiddenError`, 'ForbiddenError', 'super(pascalName)', 'constructor(message?: string) { super(message); }'],
].map(([cls, base, _docs, body]) => `
export class ${cls} extends ${base} {
  ${body}
}
`).join('\n');

const content = `${jdoc([
  biling(`${pascal} domain errors`, `Errores de dominio de ${pascal}`),
])}
import { NotFoundError, ValidationError, ConflictError, ForbiddenError } from '${baseImport}';
${errors}
`;

const errorsFile = path.join(moduleDir, 'domain', 'errors', `${snake}.errors.ts`);
const barrel = path.join(moduleDir, 'domain', 'errors', 'index.ts');

let ok = applyArtifact(action, errorsFile, content);
ok = applyArtifact(action, barrel, `// @akuri-exempt: non-class export (symbol/decorator/barrel)\n${jdoc([
  biling(`${pascal} domain errors`, `Errores de dominio de ${pascal}`),
])}\nexport * from './${snake}.errors';\n`) && ok;

console.log('Verify with check-error-extends-domain / check-error-naming / check-errors-barrel');
finish(ok);