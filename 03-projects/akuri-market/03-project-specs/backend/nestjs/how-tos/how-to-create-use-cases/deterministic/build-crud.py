#!/usr/bin/env python3
"""Deterministic BUILDER for the CRUD (core) use-case set of how-to-create-use-cases.

Creates `application/use-cases/core/<entity>/` for the master (create, find-all,
find-by-id, update, delete) and, with --detail, `core/<detail>/` for a detail
(create, find-by-id, find-by-{master}, update, delete — NO standalone find-all,
per rule master-detail-crud). Each use-case injects the SINGLE module port token
(`{MASTER}_REPOSITORY`), uses the real port interface name (`{Master}RepositoryPort`),
and computes via the entity's `with()` helper (emitted by how-to-create-entity).
NO EventEmitter2 (not part of the stack). Idempotent.

Imports use the `@/modules/...` alias (resolved from the module-dir), matching the
conforming reference (invoice).

Usage:
    build-crud.py --module-dir <abs> --entity <Name> [--detail <DetailName>]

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


def action_capital(action):
    return "".join(part.capitalize() for part in action.replace("-", "_").split("_"))


def alias_root(module_dir):
    m = re.search(r"(?:^|/)src/modules/(.+)$", module_dir.replace(os.sep, "/"))
    if not m:
        return None
    return "@/modules/" + re.sub(r"/+$", "", m.group(1))


def header(action, name, master):
    is_detail = (name != master)
    lines = [
        "/**",
        " * en: %s %s use-case | es: use-case de %s para %s" % (action.replace("-", " "), name, action, name),
    ]
    if is_detail and action == "create":
        lines.append(" * en: MASTER-DETAIL — the detail cannot be created if the master is missing.")
        lines.append(" * es: MAESTRO-DETALLE — el detalle no puede crearse si el maestro no existe.")
    lines.append(" */")
    return "\n".join(lines)


def body(action, name, master):
    pascal = t2p(name)
    snake = t2s(name)
    master_pascal = t2p(master)
    master_snake = t2s(master)
    not_found = "%sNotFoundError" % (master_pascal if snake == master_snake else pascal)
    m_camel = camel(master)
    is_detail = (snake != master_snake)

    if action == "create":
        if is_detail:
            fk = "%sId" % m_camel
            return ("    const master = await this.repo.findById(input.%s);\n"
                    "    if (!master) throw new %sNotFoundError(input.%s);\n"
                    "    const entity = %s.create({ ...input });\n"
                    "    return this.repo.saveItem(entity);") % (fk, master_pascal, fk, pascal)
        return ("    const entity = %s.create({ ...input });\n"
                "    return this.repo.save(entity);") % pascal
    if action == "find-all":
        return "    return this.repo.findAll();"
    if action == "find-by-id":
        return ("    const found = await this.repo.%s(id);\n"
                "    if (!found) throw new %s(id);\n"
                "    return found;") % ("findItemById" if is_detail else "findById", not_found)
    if action.startswith("find-by-"):
        return ("    const master = await this.repo.findById(id);\n"
                "    if (!master) throw new %sNotFoundError(id);\n"
                "    return this.repo.findItemsBy%sId(id);") % (master_pascal, master_pascal)
    if action == "update":
        return ("    const existing = await this.repo.%s(id);\n"
                "    if (!existing) throw new %s(id);\n"
                "    return this.repo.%s(existing.with(input as any));") % (
            "findItemById" if is_detail else "findById", not_found,
            "saveItem" if is_detail else "save")
    if action == "delete":
        return ("    await this.repo.%s(id);\n"
                "    return { success: true };") % ("softDeleteItem" if is_detail else "softDelete")
    return "    throw new Error('unimplemented action');"


def content(name, action, port_symbol, port_interface, alias, master, is_detail):
    pascal = t2p(name)
    snake = t2s(name)
    uc = "%s%sUseCase" % (pascal, action_capital(action))
    base = alias if alias else "../../../.."
    import_lines = [
        "import { Injectable, Inject } from '@nestjs/common';",
        "import { %s } from '%s/domain/ports/%s.repository.port';" % (port_symbol, base, t2s(master)),
        "import type { %s } from '%s/domain/ports/%s.repository.port';" % (port_interface, base, t2s(master)),
        "import { %s } from '%s/domain/entities/%s.entity';" % (pascal, base, snake),
    ]
    error_needed = action in ("find-by-id", "find-by-" + t2s(master), "update", "delete") or (action == "create" and is_detail)
    if error_needed:
        master_pascal = t2p(master)
        err_names = []
        if snake == t2s(master):
            err_names.append("%sNotFoundError" % pascal)
        else:
            if action == "create" or action.startswith("find-by-"):
                err_names.append("%sNotFoundError" % master_pascal)
            if action in ("find-by-id", "update", "delete"):
                err_names.append("%sNotFoundError" % pascal)
        import_lines.append("import { %s } from '%s/domain/errors';" % (", ".join(err_names), base))

    cmd_lines = []
    if action == "create":
        cmd_lines.append("")
        cmd_lines.append("export interface Create%sCommand {" % pascal)
        cmd_lines.append("  code: string;")
        if is_detail:
            cmd_lines.append("  %sId: string;" % camel(master))
            cmd_lines.append("  description?: string;")
            cmd_lines.append("  quantity?: number;")
        else:
            cmd_lines.append("  notes?: string;")
        cmd_lines.append("}")
    elif action == "update":
        cmd_lines.append("")
        cmd_lines.append("export interface Update%sCommand {" % pascal)
        cmd_lines.append("  code?: string;")
        if is_detail:
            cmd_lines.append("  description?: string;")
            cmd_lines.append("  quantity?: number;")
        else:
            cmd_lines.append("  notes?: string;")
        cmd_lines.append("}")

    sig = ""
    ret = "Promise<%s>" % pascal
    if action == "create":
        sig = "input: Create%sCommand, _userId?: string" % pascal
    elif action == "update":
        sig = "id: string, input: Update%sCommand, _userId?: string" % pascal
        ret = "Promise<%s>" % pascal
    elif action == "find-all":
        sig = ""
        ret = "Promise<%s[]>" % pascal
    elif action == "find-by-id":
        sig = "id: string"
        ret = "Promise<%s>" % pascal
    elif action == "delete":
        sig = "id: string"
        ret = "Promise<{ success: boolean }>"
    elif action.startswith("find-by-"):
        sig = "id: string"
        ret = "Promise<%s[]>" % pascal
    else:
        sig = "id: string"

    body_lines = body(action, name, master)
    cls_block = (
        "\n@Injectable()\n"
        "export class {uc} {{\n"
        "  constructor(\n"
        "    @Inject({port_symbol}) private readonly repo: {port_interface},\n"
        "  ) {{}}\n"
        "\n"
        "  async execute({sig}): {ret} {{\n"
        "{body}\n"
        "  }}\n"
        "}}\n"
    ).format(
        uc=uc,
        port_symbol=port_symbol,
        port_interface=port_interface,
        sig=sig,
        ret=ret,
        body=body_lines,
    )
    return header(action, name, master) + "\n" + "\n".join(import_lines + cmd_lines) + cls_block


def write_if_absent(fn, text, created):
    if os.path.exists(fn):
        return
    with open(fn, "w") as f:
        f.write(text)
    created.append(fn[len(os.path.abspath(fn).rsplit(os.sep, 9)[0]):] if False else os.path.relpath(fn))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module-dir", required=True)
    ap.add_argument("--entity", required=True)
    ap.add_argument("--detail", help="optional detail entity for MASTER-DETAIL")
    args = ap.parse_args()

    module_dir = os.path.abspath(args.module_dir)
    core_dir = os.path.join(module_dir, "application", "use-cases", "core")
    os.makedirs(core_dir, exist_ok=True)
    alias = alias_root(module_dir)

    master = args.entity
    port_symbol = "%s_REPOSITORY" % t2s(master).upper()
    port_interface = "%sRepositoryPort" % t2p(master)

    created = []
    master_actions = ["create", "find-all", "find-by-id", "update", "delete"]
    for name, actions, is_detail in [
        (master, master_actions, False),
        (args.detail, ["create", "find-by-id", "find-by-%s" % t2s(master), "update", "delete"], True),
    ]:
        if not name:
            continue
        snake = t2s(name)
        sub = os.path.join(core_dir, snake)
        os.makedirs(sub, exist_ok=True)
        for action in actions:
            fn = os.path.join(sub, "%s.%s.use-case.ts" % (snake, action))
            if os.path.exists(fn):
                continue
            text = content(name, action, port_symbol, port_interface, alias, master, is_detail)
            with open(fn, "w") as f:
                f.write(text)
            created.append("core/%s/%s" % (snake, os.path.basename(fn)))

    if not created:
        print("PASS: CRUD use-cases already present, nothing created")
        return 0
    for c in created:
        print("created:", c)
    print("PASS: CRUD use-case set created")
    return 0


if __name__ == "__main__":
    sys.exit(main())