#!/usr/bin/env ts-node
/**
 * Builder: build-endpoint (local how-to-create-endpoint)
 * en: Deterministic builder. Constructs the HTTP endpoint set for an entity:
 *     - `infrastructure/http/controllers/<entity>.crud.controller.ts` (POST/GET/GET:id/PATCH/DELETE,
 *       Swagger + AuthGuard, delegating to the 5 core use-cases).
 *     - `infrastructure/http/dtos/request/<entity>.request.dto.ts` (Create<Entity>Dto / Update<Entity>Dto).
 *     - `infrastructure/http/dtos/response/<entity>.response.dto.ts` (response + static from() mapper).
 *     With --extends-base flag, generates controller extending BaseCrudController (standard
 *     CRUD endpoints inherited; only custom endpoints are generated).
 *     Idempotent, non-destructive.
 * es: Builder determinista. Construye el set de endpoints HTTP. Con --extends-base, genera
 *     controller que extiende BaseCrudController.
 * USAGE: ts-node build-endpoint.ts --module-dir <abs> --entity <kebab> --route <http-route>
 *        [--extends-base] [--action create|audit|fix]
 * EXIT:  0 = PASS (create/fix always pass; audit only if every artifact conforms), 1 = FAIL
 */
import * as path from 'path';
import { applyArtifact, arg, biling, finish, jdoc, kebabToPascal, kebabToSnake, toolAction } from '../../../lib/tsgen';

const action = toolAction(process.argv.slice(2));
const moduleDir = arg(process.argv.slice(2), 'module-dir');
const entity = arg(process.argv.slice(2), 'entity');
const route = arg(process.argv.slice(2), 'route');
const extendsBase = process.argv.includes('--extends-base');

if (!moduleDir || !entity || !route) {
  console.error('USAGE: build-endpoint.ts --module-dir <abs> --entity <kebab> --route <http-route> [--extends-base]');
  process.exit(1);
}

const pascal = kebabToPascal(entity);
const snake = kebabToSnake(entity);
const ctlrDir = path.join(moduleDir, 'infrastructure/http/controllers');
const ucRel = path.relative(ctlrDir, path.join(moduleDir, 'application/use-cases/core', snake)).replace(/\\/g, '/');
const dtoRel = (sub: string) =>
  path.relative(ctlrDir, path.join(moduleDir, `infrastructure/http/dtos/${sub}`, `${snake}.${sub}.dto`)).replace(/\\/g, '/');

const verbs = ['Create', 'FindAll', 'FindById', 'Update', 'Delete'];

const imports = verbs.map(v =>
  `import { ${pascal}${v}UseCase } from '${ucRel}/${snake}.${v.toLowerCase().replace(/findall/, 'find-all').replace(/findbyid/, 'find-by-id')}.use-case';`).join('\n');

const endpoints = [
  ['Post()', 'create', 'Create<Entity>Dto', '201', 'created'],
  ['Get()', 'findAll', 'Query', '200', 'listed'],
  ['Get(\':id\')', 'findById', 'Param', '200', 'found'],
  ['Patch(\':id\')', 'update', 'Update<Entity>Dto', '200', 'updated'],
  ['Delete(\':id\')', 'delete', 'Param', '200', 'deleted'],
];

// ── Base-class controller: extends BaseCrudController ──
const baseClassController = extendsBase ? `${jdoc([
  biling(`${pascal} CRUD controller — extends BaseCrudController for standard CRUD.`,
    `Controlador CRUD de ${pascal} — extiende BaseCrudController para CRUD estándar.`),
])}
import { Controller, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { BaseCrudController } from '@/core/shared/infrastructure/http/base-crud.controller';
import { ${pascal}CreateUseCase } from '${ucRel}/${snake}.create.use-case';
import { ${pascal}FindAllUseCase } from '${ucRel}/${snake}.find-all.use-case';
import { ${pascal}FindByIdUseCase } from '${ucRel}/${snake}.find-by-id.use-case';
import { ${pascal}UpdateUseCase } from '${ucRel}/${snake}.update.use-case';
import { ${pascal}DeleteUseCase } from '${ucRel}/${snake}.delete.use-case';
import { Create${pascal}Dto, Update${pascal}Dto } from '${dtoRel('request')}';
import { ${pascal}Response } from '${dtoRel('response')}';

@ApiTags('${pascal}')
@Controller('${route}')
@UseGuards(AuthGuard('firebase'))
@ApiBearerAuth()
export class ${pascal}CrudController extends BaseCrudController<Create${pascal}Dto, Update${pascal}Dto, ${pascal}Response> {
  constructor(
    createUseCase: ${pascal}CreateUseCase,
    findAllUseCase: ${pascal}FindAllUseCase,
    findByIdUseCase: ${pascal}FindByIdUseCase,
    updateUseCase: ${pascal}UpdateUseCase,
    deleteUseCase: ${pascal}DeleteUseCase,
  ) {
    super(createUseCase, findAllUseCase, findByIdUseCase, updateUseCase, deleteUseCase);
  }

  // Add custom endpoints below (beyond standard CRUD)
}
` : '';

// ── Standalone controller (original) ──
const standaloneController = !extendsBase ? `${jdoc([
  biling(`${pascal} CRUD controller — HTTP layer for the ${pascal} CRUD endpoints.`,
    `Controlador CRUD de ${pascal} — capa HTTP para los endpoints CRUD de ${pascal}.`),
])}
import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiTags, ApiResponse, ApiParam, ApiBearerAuth, ApiBody, ApiQuery } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { AuthenticatedRequest } from '@/shared/contracts/types/authenticated-request.type';
${imports}
import { Create${pascal}Dto, Update${pascal}Dto } from '${dtoRel('request')}';
import { ${pascal}Response } from '${dtoRel('response')}';

@ApiTags('${pascal}')
@Controller('${route}')
export class ${pascal}CrudController {
  constructor(
    private readonly createUseCase: ${pascal}CreateUseCase,
    private readonly findAllUseCase: ${pascal}FindAllUseCase,
    private readonly findByIdUseCase: ${pascal}FindByIdUseCase,
    private readonly updateUseCase: ${pascal}UpdateUseCase,
    private readonly deleteUseCase: ${pascal}DeleteUseCase,
  ) {}

${endpoints.map(([dec, verb, argKind, status, kw]) => {
  const p = verb === 'create' ? `@Body() body: Create${pascal}Dto`
    : verb === 'findAll' ? `@Query('page') page?: number, @Query('pageSize') pageSize?: number`
    : verb === 'findById' || verb === 'delete' ? `@Param('id') id: string`
    : `@Param('id') id: string, @Body() body: Update${pascal}Dto`;
  const call = verb === 'findAll'
    ? `this.findAllUseCase.execute({ page, pageSize })`
    : verb === 'create'
    ? `this.createUseCase.execute(body)`
    : verb === 'findById'
    ? `this.findByIdUseCase.execute(id)`
    : verb === 'update'
    ? `this.updateUseCase.execute(id, body)`
    : `this.deleteUseCase.execute(id)`;
  return `  @${dec}
  @UseGuards(AuthGuard('firebase'))
  @ApiBearerAuth()
  @ApiOperation({ summary: 'en: ${kw} ${pascal} | es: ${kw === 'created' ? 'Crear' : kw === 'listed' ? 'Listar' : kw === 'found' ? 'Buscar' : kw === 'updated' ? 'Actualizar' : 'Eliminar'} ${pascal}' })
  ${verb === 'findAll' ? `@ApiQuery({ name: 'page', required: false })\n  @ApiQuery({ name: 'pageSize', required: false })` : verb === 'findById' || verb === 'delete' ? `@ApiParam({ name: 'id' })` : `@ApiBody({ type: ${verb === 'create' ? `Create${pascal}Dto` : `Update${pascal}Dto`} })`}
  @ApiResponse({ status: ${status}, description: 'en: ${kw}. | es: ${kw}.', type: ${verb === 'delete' ? 'Object' : verb === 'findAll' ? 'Array' : `${pascal}Response`} })
  async ${verb}(@Req() req: AuthenticatedRequest${p ? `, ${p}` : ''}): Promise<${verb === 'delete' ? '{ success: boolean }' : verb === 'findAll' ? '{ items: any[]; total: number }' : `${pascal}Response`}> {
    return ${call}${verb === 'create' || verb === 'update' ? ` as any` : ''};
  }`;
}).join('\n\n')}
}
` : '';

const content = extendsBase ? baseClassController : standaloneController;

const reqDto = `${jdoc([
  biling(`Request DTOs for ${pascal} endpoints.`, `DTOs de request de los endpoints de ${pascal}.`),
])}
import { PartialType } from '@nestjs/swagger';

export class Create${pascal}Dto {
  userId: string;
}

export class Update${pascal}Dto extends PartialType(Create${pascal}Dto) {}
`;

const resDto = `${jdoc([
  biling(`${pascal}Response — read-model of ${pascal} for HTTP responses.`,
    `${pascal}Response — read-model de ${pascal} para respuestas HTTP.`),
])}
import { ${pascal} } from '${path.relative(path.join(moduleDir, 'infrastructure/http/dtos/response'), path.join(moduleDir, 'domain/entities', `${snake}.entity`)).replace(/\\/g, '/')}';

export class ${pascal}Response {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly recordStatus: string,
    public readonly workflowStatus: string,
  ) {}

  static from(entity: ${pascal}): ${pascal}Response {
    return new ${pascal}Response(
      entity.id,
      entity.userId,
      entity.recordStatus,
      entity.workflowStatus,
    );
  }
}
`;

const files: [string, string][] = [
  [path.join(ctlrDir, `${snake}.crud.controller.ts`), content],
  [path.join(moduleDir, 'infrastructure/http/dtos/request', `${snake}.request.dto.ts`), reqDto],
  [path.join(moduleDir, 'infrastructure/http/dtos/response', `${snake}.response.dto.ts`), resDto],
];
let ok = true;
files.forEach(([f, c]) => {
  ok = applyArtifact(action, f, c) && ok;
});

console.log('Verify with check-controller-split / check-crud-controller / check-response-dto / check-swagger-completeness / check-endpoint-contract');
finish(ok);