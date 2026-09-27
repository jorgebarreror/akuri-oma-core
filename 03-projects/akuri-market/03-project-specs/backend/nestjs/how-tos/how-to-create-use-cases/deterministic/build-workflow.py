#!/usr/bin/env python3
"""Deterministic BUILDER for the Workflow (lifecycle) use-case set of how-to-create-use-cases.

Creates `application/use-cases/lifecycle/<entity>/` with the standard 5 lifecycle
use-cases (soft-delete, archive, restore, suspend, purge). Each use-case injects the
SINGLE module port token and calls `repo.<op>()` for the master or `repo.<op>Item()`
for the detail (rule master-detail-crud). NO BaseLifecycleUseCase (removed) and NO
EventEmitter2 (not part of the stack). Imports via the `@/modules/...` alias. Idempotent.

Usage:
    build-workflow.py --module-dir <abs> --entity <Name> [--detail <DetailName>]

Exit 0 on success / 1 on invalid conditions.
"""
import argparse, os, re, sys


def t2p(name):
    return "".join(part.capitalize() for part in re.split(r"[-_]", name.strip()))


def t2s(name):
    return re.sub(r"-", "_", name.strip())


def action_capital(action):
    return "".join(part.capitalize() for part in action.replace("-", "_").split("_"))


def op_method(action, is_item):
    m = action_capital(action)
    m = m[0].lower() + m[1:] if m else m
    return m + ("Item" if is_item else "")


def alias_root(module_dir):
    m = re.search(r"(?:^|/)src/modules/(.+)$", module_dir.replace(os.sep, "/"))
    if not m:
        return None
    return "@/modules/" + re.sub(r"/+$", "", m.group(1))


def content(name, action, port_symbol, port_interface, alias, master, is_item):
    pascal = t2p(name)
    snake = t2s(name)
    cls = "%s%sUseCase" % (pascal, action_capital(action))
    base = alias if alias else "../../../.."
    method = op_method(action, is_item)
    return (
        "/** en: %s %s lifecycle use-case | es: use-case de ciclo de vida %s para %s */\n"
        "import { Injectable, Inject } from '@nestjs/common';\n"
        "import { %s } from '%s/domain/ports/%s.repository.port';\n"
        "import type { %s } from '%s/domain/ports/%s.repository.port';\n"
        "\n"
        "@Injectable()\n"
        "export class %s {\n"
        "  constructor(\n"
        "    @Inject(%s) private readonly repo: %s,\n"
        "  ) {}\n"
        "\n"
        "  async %s(id: string, _userId?: string): Promise<{ success: boolean }> {\n"
        "    await this.repo.%s(id);\n"
        "    return { success: true };\n"
        "  }\n"
        "}\n"
    ) % (
        action, name, action, name,
        port_symbol, base, t2s(master),
        port_interface, base, t2s(master),
        cls,
        port_symbol, port_interface,
        method, method,
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--module-dir", required=True)
    ap.add_argument("--entity", required=True)
    ap.add_argument("--detail", help="optional detail entity for MASTER-DETAIL")
    args = ap.parse_args()

    module_dir = os.path.abspath(args.module_dir)
    base = os.path.join(module_dir, "application", "use-cases", "lifecycle")
    os.makedirs(base, exist_ok=True)
    alias = alias_root(module_dir)

    master = args.entity
    port_symbol = "%s_REPOSITORY" % t2s(master).upper()
    port_interface = "%sRepositoryPort" % t2p(master)

    actions = ["soft-delete", "archive", "restore", "suspend", "purge"]
    created = []
    for name, is_item in [(args.entity, False), (args.detail, True)]:
        if not name:
            continue
        snake = t2s(name)
        sub = os.path.join(base, snake)
        os.makedirs(sub, exist_ok=True)
        for action in actions:
            fn = os.path.join(sub, "%s.%s.use-case.ts" % (snake, action))
            if os.path.exists(fn):
                continue
            with open(fn, "w") as f:
                f.write(content(name, action, port_symbol, port_interface, alias, master, is_item))
            created.append("lifecycle/%s/%s.%s.use-case.ts" % (snake, snake, action))

    if not created:
        print("PASS: workflow use-cases already present, nothing created")
        return 0
    for c in created:
        print("created:", c)
    print("PASS: workflow use-case set created")
    return 0


if __name__ == "__main__":
    sys.exit(main())