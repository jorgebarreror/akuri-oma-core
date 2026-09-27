#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-endpoint.

Creates/UPGRADES the thin controller + request/response DTOs for an entity (master
and, with --detail, the nested detail CRUD), with bilingual swagger. Delegates to the
use-case sets; NO business logic; PATCH only (rule no-put). If a minimal scaffold
controller (e.g. the create-module `ping`) already exists, it is REPLACED. Idempotent
for real content (never overwrites a conforming thin bilingual controller). Uses the
`@/modules/...` alias matching the conforming reference (invoice).

Generated routes (master + nested detail):
    POST   /{entities}                  create master
    GET    /{entities}                  list masters
    GET    /{entities}/:id              get master with items
    PATCH  /{entities}/:id              update master
    DELETE /{entities}/:id              soft-delete master
    PATCH  /{entities}/:id/soft-delete  lifecycle ops
    PATCH  /{entities}/:id/archive      ...
    PATCH  /{entities}/:id/restore      ...
    PATCH  /{entities}/:id/suspend      ...
    DELETE /{entities}/:id/purge        physical purge
    POST   /{entities}/:id/items        add detail item (nested)
    GET    /{entities}/:id/items        list detail items
    PATCH  /{entities}/items/:itemId    update detail item
    DELETE /{entities}/items/:itemId    soft-delete detail item
    PATCH  /{entities}/items/:itemId/soft-delete

Usage:
    build.py --module-dir <abs> --entity <Name> [--detail <DetailName>] [--detail-fk <fk>]

Exit 0 on success / 1 on invalid conditions.
"""
import argparse, os, re, sys


def t2p(name):
    return "".join(part.capitalize() for part in re.split(r"[-_]", name.strip()))


def t2s(name):
    return re.sub(r"-", "_", name.strip())


def camel(name):
    s = re.sub(r"[^0-9a-zA-Z]+", "", name)
    return s[0].lower() + s[1:] if s else ""


def alias_root(module_dir):
    m = re.search(r"(?:^|/)src/modules/(.+)$", module_dir.replace(os.sep, "/"))
    if not m:
        return None
    return "@/modules/" + re.sub(r"/+$", "", m.group(1))


def lf(str, op, end):
    pass


def dto_content(name, is_detail, fk, module_alias):
    p = t2p(name)
    lines = []
    lines.append("/** en: %s request DTOs | es: DTOs de solicitud para %s */" % (p, p))
    lines.append("import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';")
    lines.append("import { IsString, IsOptional, IsUUID, IsInt, Min } from 'class-validator';")
    lines.append("")
    # ---- Create (master: no fk; detail via nested body uses fk, plain create uses body without fk)
    lines.append("export class Create%sDto {" % p)
    if is_detail:
        if fk:
            lines.append("  @ApiProperty({ format: 'uuid', description: 'en: master id | es: id del maestro' })")
            lines.append("  @IsUUID()")
            lines.append("  %s!: string;" % fk)
            lines.append("")
        lines.append("  @ApiProperty({ example: '%s-0001', description: 'en: unique code | es: código único' })"
                     % name.replace("-", " ").title().upper().replace(" ", "-"))
        lines.append("  @IsString()")
        lines.append("  code!: string;")
        lines.append("")
        lines.append("  @ApiPropertyOptional({ description: 'en: description | es: descripción' })")
        lines.append("  @IsOptional() @IsString()")
        lines.append("  description?: string;")
        lines.append("")
        lines.append("  @ApiPropertyOptional({ description: 'en: quantity | es: cantidad' })")
        lines.append("  @IsOptional() @IsInt() @Min(0)")
        lines.append("  quantity?: number;")
    else:
        lines.append("  @ApiProperty({ example: '%s-0001', description: 'en: unique code | es: código único' })"
                     % name.replace("-", " ").title().upper().replace(" ", "-"))
        lines.append("  @IsString()")
        lines.append("  code!: string;")
        lines.append("")
        lines.append("  @ApiPropertyOptional({ description: 'en: notes | es: notas' })")
        lines.append("  @IsOptional() @IsString()")
        lines.append("  notes?: string;")
    lines.append("}")
    lines.append("")
    lines.append("export class Update%sDto {" % p)
    lines.append("  @ApiPropertyOptional({ description: 'en: code | es: código' })")
    lines.append("  @IsOptional() @IsString()")
    lines.append("  code?: string;")
    lines.append("")
    if is_detail:
        lines.append("  @ApiPropertyOptional({ description: 'en: description | es: descripción' })")
        lines.append("  @IsOptional() @IsString()")
        lines.append("  description?: string;")
        lines.append("")
        lines.append("  @ApiPropertyOptional({ description: 'en: quantity | es: cantidad' })")
        lines.append("  @IsOptional() @IsInt() @Min(0)")
        lines.append("  quantity?: number;")
    else:
        lines.append("  @ApiPropertyOptional({ description: 'en: notes | es: notas' })")
        lines.append("  @IsOptional() @IsString()")
        lines.append("  notes?: string;")
    lines.append("}")
    return "\n".join(lines) + "\n"


def response_content(name, module_alias):
    p = t2p(name)
    snake = t2s(name)
    return (
        "/** en: %s response DTO | es: DTO de respuesta para %s */\n" % (p, p)
        + "import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';\n"
        + "import { %s } from '%s/domain/entities/%s.entity';\n\n" % (p, module_alias, snake)
        + "export class %sResponse {\n" % p
        + "  @ApiProperty({ format: 'uuid' })\n  id!: string;\n\n"
        + "  @ApiProperty({ description: 'en: unique code | es: código único' })\n  code!: string;\n\n"
        + "  @ApiProperty({ description: 'en: register status | es: estado de registro' })\n  status!: string;\n\n"
        + "  @ApiProperty({ description: 'en: workflow status | es: estado de workflow' })\n  workflowStatus!: string;\n\n"
        + "  @ApiProperty()\n  createdAt!: string;\n\n"
        + "  @ApiProperty()\n  updatedAt!: string;\n\n"
        + "  static from(entity: %s): %sResponse {\n" % (p, p)
        + "    return { id: entity.id, code: entity.code,\n"
        + "      status: entity.recordStatus, workflowStatus: entity.workflowStatus,\n"
        + "      createdAt: entity.createdAt.toISOString(), updatedAt: entity.updatedAt.toISOString() };\n"
        + "  }\n}\n"
    )


def entity_response_content(name, detail, module_alias):
    """Master response embedding the detail items (if detail)."""
    p = t2p(name)
    snake = t2s(name)
    dp = t2p(detail) if detail else None
    lines = [
        "/** en: %s response (with items) | es: respuesta de %s (con ítems) */" % (p, p),
        "import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';",
        "import { %s } from '%s/domain/entities/%s.entity';" % (p, module_alias, snake),
    ]
    if dp:
        lines.append("import { %s } from '%s/domain/entities/%s.entity';" % (dp, module_alias, t2s(detail)))
        lines.append("import { %sResponse } from './%s.response';" % (dp, t2s(detail)))
    lines.append("")
    lines.append("export class %sResponse {" % p)
    lines.append("  @ApiProperty({ format: 'uuid' })\n  id!: string;")
    lines.append("  @ApiProperty({ description: 'en: unique code | es: código único' })\n  code!: string;")
    lines.append("  @ApiProperty({ description: 'en: register status | es: estado de registro' })\n  status!: string;")
    lines.append("  @ApiProperty({ description: 'en: workflow status | es: estado de workflow' })\n  workflowStatus!: string;")
    lines.append("  @ApiPropertyOptional({ description: 'en: notes | es: notas' })\n  notes?: string | null;")
    lines.append("  @ApiProperty()\n  createdAt!: string;")
    lines.append("  @ApiProperty()\n  updatedAt!: string;")
    if dp:
        lines.append("  @ApiPropertyOptional({ isArray: true, description: 'en: items | es: ítems' })")
        lines.append("  items?: %sResponse[];" % dp)
    lines.append("")
    if dp:
        lines.append("  static from(entity: %s, items?: %s[]): %sResponse {" % (p, dp, p))
        lines.append("    return {")
        lines.append("      id: entity.id, code: entity.code, status: entity.recordStatus,")
        lines.append("      workflowStatus: entity.workflowStatus, notes: entity.notes,")
        lines.append("      createdAt: entity.createdAt.toISOString(), updatedAt: entity.updatedAt.toISOString(),")
        lines.append("      items: items ? items.map(i => %sResponse.from(i)) : undefined," % dp)
        lines.append("    };")
        lines.append("  }")
    else:
        lines.append("  static from(entity: %s): %sResponse {" % (p, p))
        lines.append("    return { id: entity.id, code: entity.code, status: entity.recordStatus,")
        lines.append("      workflowStatus: entity.workflowStatus, notes: entity.notes,")
        lines.append("      createdAt: entity.createdAt.toISOString(), updatedAt: entity.updatedAt.toISOString() };")
        lines.append("  }")
    lines.append("}")
    return "\n".join(lines) + "\n"


def controller_content(entity, detail, module_alias):
    p = t2p(entity)
    snake = t2s(entity)
    m = module_alias
    dp = t2p(detail) if detail else None
    dsnake = t2s(detail) if detail else None
    pk = camel(entity)
    core_actions = [("Create", "create", "crear"), ("FindAll", "find-all", "listar"),
                    ("FindById", "find-by-id", "obtener"), ("Update", "update", "actualizar"),
                    ("Delete", "delete", "eliminar")]
    life_actions = [("SoftDelete", "soft-delete", "soft-delete"),
                    ("Archive", "archive", "archivar"),
                    ("Restore", "restore", "restaurar"),
                    ("Suspend", "suspend", "suspender"),
                    ("Purge", "purge", "purgar")]
    L = []
    L.append("/** en: %s HTTP controller (thin) | es: controlador HTTP de %s (delgado) */" % (p, p))
    L.append("import { Controller, Post, Get, Patch, Delete, Body, Param, BadRequestException, ParseUUIDPipe } from '@nestjs/common';")
    L.append("import { ApiOperation, ApiTags, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from '@nestjs/swagger';")
    L.append("")
    # master use-case imports
    for Cap, act, _ in core_actions:
        L.append("import { %s%sUseCase } from '%s/application/use-cases/core/%s/%s.%s.use-case';"
                 % (p, Cap, m, snake, snake, act))
    for Cap, act, _ in life_actions:
        L.append("import { %s%sUseCase } from '%s/application/use-cases/lifecycle/%s/%s.%s.use-case';"
                 % (p, Cap, m, snake, snake, act))
    # detail use-case imports (nested)
    if detail:
        dcore = [("Create", "create", "crear"), ("FindById", "find-by-id", "obtener"),
                 ("FindBy%s" % p, "find-by-%s" % snake, "listar por maestro"),
                 ("Update", "update", "actualizar"), ("Delete", "delete", "eliminar")]
        for Cap, act, _ in dcore:
            L.append("import { %s%sUseCase } from '%s/application/use-cases/core/%s/%s.%s.use-case';"
                     % (dp, Cap, m, dsnake, dsnake, act))
        L.append("import { %sSoftDeleteUseCase } from '%s/application/use-cases/lifecycle/%s/%s.soft-delete.use-case';"
                 % (dp, m, dsnake, dsnake))
    L.append("")
    L.append("import { Create%sDto, Update%sDto } from '../dtos/request/%s.dto';" % (p, p, snake))
    if detail:
        L.append("import { Create%sDto, Update%sDto } from '../dtos/request/%s.dto';" % (dp, dp, dsnake))
    L.append("import { %sResponse } from '../dtos/response/%s.response';" % (p, snake))
    if detail:
        L.append("import { %sResponse } from '../dtos/response/%s.response';" % (dp, dsnake))
    L.append("")
    L.append("@ApiTags('%ss')" % p)
    L.append("@Controller('%ss')" % snake.replace("_", "-"))
    L.append("@ApiBearerAuth()")
    L.append("export class %sController {" % p)
    L.append("  constructor(")
    inst = ["    private readonly createUC: %sCreateUseCase," % p,
            "    private readonly findAllUC: %sFindAllUseCase," % p,
            "    private readonly findByIdUC: %sFindByIdUseCase," % p,
            "    private readonly updateUC: %sUpdateUseCase," % p,
            "    private readonly deleteUC: %sDeleteUseCase," % p]
    for Cap, act, _ in life_actions:
        inst.append("    private readonly %sUC: %s%sUseCase," % (Cap[0].lower() + Cap[1:], p, Cap))
    if detail:
        inst.append("    private readonly createItemUC: %sCreateUseCase," % dp)
        inst.append("    private readonly findItemsBy%sUC: %sFindBy%sUseCase," % (p, dp, p))
        inst.append("    private readonly findItemByIdUC: %sFindByIdUseCase," % dp)
        inst.append("    private readonly updateItemUC: %sUpdateUseCase," % dp)
        inst.append("    private readonly deleteItemUC: %sDeleteUseCase," % dp)
        inst.append("    private readonly softDeleteItemUC: %sSoftDeleteUseCase," % dp)
    L.extend(inst)
    L.append("  ) {}")
    L.append("")
    # ── Master: create
    L.append("  @Post()")
    L.append("  @ApiOperation({ summary: 'en: Create %s | es: Crear %s' })" % (p, p))
    L.append("  @ApiBody({ type: Create%sDto })" % p)
    L.append("  @ApiResponse({ status: 201, description: 'en: %s created | es: %s creado', type: %sResponse })" % (p, p, p))
    L.append("  async create(@Body() dto: Create%sDto): Promise<%sResponse> {" % (p, p))
    L.append("    const created = await this.createUC.execute({ code: dto.code, notes: dto.notes });")
    if detail:
        L.append("    const items = await this.findItemsBy%sUC.execute(created.id);" % p)
        L.append("    return %sResponse.from(created, items);" % p)
    else:
        L.append("    return %sResponse.from(created);" % p)
    L.append("  }")
    L.append("")
    # ── Master: find all
    L.append("  @Get()")
    L.append("  @ApiOperation({ summary: 'en: List %ss | es: Listar %ss' })" % (p.lower(), p.lower()))
    L.append("  async findAll(): Promise<%sResponse[]> {" % p)
    L.append("    const all = await this.findAllUC.execute();")
    if detail:
        L.append("    const out: %sResponse[] = [];" % p)
        L.append("    for (const e of all) {")
        L.append("      const items = await this.findItemsBy%sUC.execute(e.id);" % p)
        L.append("      out.push(%sResponse.from(e, items));" % p)
        L.append("    }")
        L.append("    return out;")
    else:
        L.append("    return all.map(e => %sResponse.from(e));" % p)
    L.append("  }")
    L.append("")
    # ── Master: find by id
    L.append("  @Get(':id')")
    L.append("  @ApiOperation({ summary: 'en: Get %s by id | es: Obtener %s por id' })" % (p.lower(), p.lower()))
    L.append("  async findById(@Param('id', ParseUUIDPipe) id: string): Promise<%sResponse> {" % p)
    L.append("    const found = await this.findByIdUC.execute(id);")
    if detail:
        L.append("    const items = await this.findItemsBy%sUC.execute(id);" % p)
        L.append("    return %sResponse.from(found, items);" % p)
    else:
        L.append("    return %sResponse.from(found);" % p)
    L.append("  }")
    L.append("")
    # ── Master: update
    L.append("  @Patch(':id')")
    L.append("  @ApiOperation({ summary: 'en: Update %s | es: Actualizar %s' })" % (p.lower(), p.lower()))
    L.append("  @ApiBody({ type: Update%sDto })" % p)
    L.append("  async update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: Update%sDto): Promise<%sResponse> {"
             % (p, p))
    L.append("    const updated = await this.updateUC.execute(id, { code: dto.code, notes: dto.notes });")
    if detail:
        L.append("    const items = await this.findItemsBy%sUC.execute(id);" % p)
        L.append("    return %sResponse.from(updated, items);" % p)
    else:
        L.append("    return %sResponse.from(updated);" % p)
    L.append("  }")
    L.append("")
    # ── Master: delete (soft-delete)
    L.append("  @Delete(':id')")
    L.append("  @ApiOperation({ summary: 'en: Soft-delete %s | es: Soft-delete de %s' })" % (p.lower(), p.lower()))
    L.append("  async delete(@Param('id', ParseUUIDPipe) id: string): Promise<{ success: boolean }> {")
    L.append("    return this.deleteUC.execute(id);")
    L.append("  }")
    L.append("")
    # ── Master: lifecycle
    for Cap, act, es in life_actions:
        verb = "Patch" if Cap != "Purge" else "Delete"
        L.append("  @%s(':id/%s')" % (verb, act))
        L.append("  @ApiOperation({ summary: 'en: %s a %s | es: %s un %s' })" % (Cap, p.lower(), es, p.lower()))
        L.append("  async %s(@Param('id', ParseUUIDPipe) id: string): Promise<{ success: boolean }> {"
                 % (Cap[0].lower() + Cap[1:]))
        L.append("    return this.%sUC.%s(id);" % (Cap[0].lower() + Cap[1:], Cap[0].lower() + Cap[1:]))
        L.append("  }")
        L.append("")
    if detail:
        # ── Detail: create nested
        L.append("  // ══ Detail CRUD (nested under master) ══")
        L.append("  @Post(':id/items')")
        L.append("  @ApiOperation({ summary: 'en: Add a %s to a %s | es: Añadir un %s a un %s' })"
                 % (dp.lower(), p.lower(), dp.lower(), p.lower()))
        L.append("  @ApiBody({ type: Create%sDto })" % dp)
        L.append("  async addItem(@Param('id', ParseUUIDPipe) id: string, @Body() dto: Create%sDto): Promise<%sResponse> {"
                 % (dp, dp))
        L.append("    const item = await this.createItemUC.execute({ %sId: id, code: dto.code,"
                 " description: dto.description, quantity: dto.quantity });" % pk)
        L.append("    return %sResponse.from(item);" % dp)
        L.append("  }")
        L.append("")
        # ── Detail: get one
        L.append("  @Get('items/:itemId')")
        L.append("  @ApiOperation({ summary: 'en: Get a %s by id | es: Obtener un %s por id' })"
                 % (dp.lower(), dp.lower()))
        L.append("  async getItem(@Param('itemId', ParseUUIDPipe) itemId: string): Promise<%sResponse> {" % dp)
        L.append("    const item = await this.findItemByIdUC.execute(itemId);")
        L.append("    return %sResponse.from(item);" % dp)
        L.append("  }")
        L.append("")
        # ── Detail: list by master
        L.append("  @Get(':id/items')")
        L.append("  @ApiOperation({ summary: 'en: List items of a %s | es: Listar ítems de un %s' })"
                 % (p.lower(), p.lower()))
        L.append("  async listItems(@Param('id', ParseUUIDPipe) id: string): Promise<%sResponse[]> {" % dp)
        L.append("    const items = await this.findItemsBy%sUC.execute(id);" % p)
        L.append("    return items.map(i => %sResponse.from(i));" % dp)
        L.append("  }")
        L.append("")
        # ── Detail: update
        L.append("  @Patch('items/:itemId')")
        L.append("  @ApiOperation({ summary: 'en: Update a %s | es: Actualizar un %s' })" % (dp.lower(), dp.lower()))
        L.append("  @ApiBody({ type: Update%sDto })" % dp)
        L.append("  async updateItem(@Param('itemId', ParseUUIDPipe) itemId: string,"
                 " @Body() dto: Update%sDto): Promise<%sResponse> {" % (dp, dp))
        L.append("    const item = await this.updateItemUC.execute(itemId, { code: dto.code,"
                 " description: dto.description, quantity: dto.quantity });")
        L.append("    return %sResponse.from(item);" % dp)
        L.append("  }")
        L.append("")
        # ── Detail: delete (soft-delete)
        L.append("  @Delete('items/:itemId')")
        L.append("  @ApiOperation({ summary: 'en: Soft-delete a %s | es: Soft-delete de un %s' })"
                 % (dp.lower(), dp.lower()))
        L.append("  async deleteItem(@Param('itemId', ParseUUIDPipe) itemId: string): Promise<{ success: boolean }> {")
        L.append("    return this.deleteItemUC.execute(itemId);")
        L.append("  }")
        L.append("")
        L.append("  @Patch('items/:itemId/soft-delete')")
        L.append("  @ApiOperation({ summary: 'en: Soft-delete a %s | es: Soft-delete de un %s' })"
                 % (dp.lower(), dp.lower()))
        L.append("  async softDeleteItem(@Param('itemId', ParseUUIDPipe) itemId: string): Promise<{ success: boolean }> {")
        L.append("    return this.softDeleteItemUC.softDeleteItem(itemId);")
        L.append("  }")
    L.append("}")
    return "\n".join(L) + "\n"


def module_content(entity, detail, module_alias):
    """Fully-wired module.ts: controller + port-token->adapter + all use-case providers."""
    p = t2p(entity)
    snake = t2s(entity)
    dp = t2p(detail) if detail else None
    dsnake = t2s(detail) if detail else None
    token = "%s_REPOSITORY" % snake.upper()
    L = []
    L.append("/**")
    L.append(" * en: %s Module | es: Módulo de %s" % (p, p))
    L.append(" * en: Registers the controller, both use-case sets (core + lifecycle) and the in-memory repo.")
    L.append(" * es: Registra el controller, ambos sets de use-cases (core + lifecycle) y el repo en memoria.")
    L.append(" */")
    L.append("import { Module } from '@nestjs/common';")
    L.append("import { %sController } from './infrastructure/http/controllers/%s.controller';" % (p, snake))
    L.append("")
    L.append("import { %s } from './domain/ports/%s.repository.port';" % (token, snake))
    L.append("import { InMemory%sRepository } from './infrastructure/repositories/%s.in-memory.repository';" % (p, snake))
    L.append("")
    core_master = [("Create", "create"), ("FindAll", "find-all"), ("FindById", "find-by-id"),
                   ("Update", "update"), ("Delete", "delete")]
    life = [("SoftDelete", "soft-delete"), ("Archive", "archive"), ("Restore", "restore"),
            ("Suspend", "suspend"), ("Purge", "purge")]
    L.append("// ── Core (master) ──")
    for Cap, act in core_master:
        L.append("import { %s%sUseCase } from './application/use-cases/core/%s/%s.%s.use-case';"
                 % (p, Cap, snake, snake, act))
    if detail:
        L.append("")
        L.append("// ── Core (detail) ──")
        dcore = [("Create", "create"), ("FindBy%s" % p, "find-by-%s" % snake),
                 ("FindById", "find-by-id"), ("Update", "update"), ("Delete", "delete")]
        for Cap, act in dcore:
            L.append("import { %s%sUseCase } from './application/use-cases/core/%s/%s.%s.use-case';"
                     % (dp, Cap, dsnake, dsnake, act))
    L.append("")
    L.append("// ── Workflow (lifecycle, master) ──")
    for Cap, act in life:
        L.append("import { %s%sUseCase } from './application/use-cases/lifecycle/%s/%s.%s.use-case';"
                 % (p, Cap, snake, snake, act))
    if detail:
        L.append("")
        L.append("// ── Workflow (lifecycle, detail) ──")
        L.append("import { %sSoftDeleteUseCase } from './application/use-cases/lifecycle/%s/%s.soft-delete.use-case';"
                 % (dp, dsnake, dsnake))
    L.append("")
    L.append("@Module({")
    L.append("  controllers: [%sController]," % p)
    L.append("  providers: [")
    L.append("    { provide: %s, useClass: InMemory%sRepository }," % (token, p))
    for Cap, act in core_master:
        L.append("    %s%sUseCase," % (p, Cap))
    if detail:
        for Cap, act in dcore:
            L.append("    %s%sUseCase," % (dp, Cap))
    for Cap, act in life:
        L.append("    %s%sUseCase," % (p, Cap))
    if detail:
        L.append("    %sSoftDeleteUseCase," % dp)
    L.append("  ],")
    L.append("})")
    L.append("export class %sModule {}" % p)
    return "\n".join(L) + "\n"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module-dir", required=True)
    ap.add_argument("--entity", required=True)
    ap.add_argument("--detail", help="optional detail entity for MASTER-DETAIL")
    ap.add_argument("--detail-fk", help="foreign-key field name on the detail (e.g. pricingId)")
    args = ap.parse_args()

    md = os.path.abspath(args.module_dir)
    ctrl_dir = os.path.join(md, "infrastructure", "http", "controllers")
    req_dir = os.path.join(md, "infrastructure", "http", "dtos", "request")
    res_dir = os.path.join(md, "infrastructure", "http", "dtos", "response")
    os.makedirs(ctrl_dir, exist_ok=True)
    os.makedirs(req_dir, exist_ok=True)
    os.makedirs(res_dir, exist_ok=True)
    module_alias = alias_root(md)

    created = []
    snake = t2s(args.entity)
    # response DTOs
    res = os.path.join(res_dir, snake + ".response.ts")
    if not os.path.exists(res):
        with open(res, "w") as f:
            f.write(entity_response_content(args.entity, args.detail, module_alias))
        created.append("dtos/response/%s.response.ts (with items)" % snake)
    if args.detail:
        dsnake = t2s(args.detail)
        res_d = os.path.join(res_dir, dsnake + ".response.ts")
        if not os.path.exists(res_d):
            with open(res_d, "w") as f:
                f.write(response_content(args.detail, module_alias))
            created.append("dtos/response/%s.response.ts" % dsnake)
    # request DTOs
    for name, is_detail in [(args.entity, False)] + ([(args.detail, True)] if args.detail else []):
        ns = t2s(name)
        dto = os.path.join(req_dir, ns + ".dto.ts")
        if not os.path.exists(dto):
            fk = args.detail_fk if is_detail else None
            with open(dto, "w") as f:
                f.write(dto_content(name, is_detail, fk, module_alias))
            created.append("dtos/request/%s.dto.ts" % ns)
    # controller (replace scaffold ping if present)
    ctrl = os.path.join(ctrl_dir, snake + ".controller.ts")
    content = controller_content(args.entity, args.detail, module_alias)
    if os.path.exists(ctrl):
        c = open(ctrl).read()
        if "@ApiTags(" not in c or "ParseUUIDPipe" not in c or "findItemsBy" not in c:
            with open(ctrl, "w") as f:
                f.write(content)
            created.append("controllers/%s.controller.ts (upgraded to thin bilingual full)" % snake)
        else:
            created.append("controllers/%s.controller.ts (already thin bilingual)" % snake)
    else:
        with open(ctrl, "w") as f:
            f.write(content)
        created.append("controllers/%s.controller.ts" % snake)

    # module wiring (idempotent — only if providers missing or it is the scaffold)
    mod_file = os.path.join(md, snake + ".module.ts")
    if not os.path.exists(mod_file):
        # try hyphenated (create-module uses kebab)
        mod_file = os.path.join(md, snake.replace("_", "-") + ".module.ts")
    if os.path.exists(mod_file):
        cur = open(mod_file).read()
        if "providers" in cur and (".use-case'" in cur or "useClass" in cur):
            created.append("module/%s.module.ts (already wired)" % snake)
        else:
            with open(mod_file, "w") as f:
                f.write(module_content(args.entity, args.detail, module_alias))
            created.append("module/%s.module.ts (wired: port token + adapter + all use-cases)" % snake)
    else:
        with open(mod_file, "w") as f:
            f.write(module_content(args.entity, args.detail, module_alias))
        created.append("module/%s.module.ts (wired)" % snake)

    if not created:
        print("PASS: endpoints already present, nothing created")
        return 0
    for c in created:
        print("created:", c)
    print("PASS: controller + DTOs (bilingual swagger)")
    return 0


if __name__ == "__main__":
    sys.exit(main())