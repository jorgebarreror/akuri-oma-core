#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-create-module.

This is the deterministic method: given the conditions of entry (--instance,
--module-name, --supradomain) it CONSTRUCTS the module the same way every time,
and it does NOT rely on -- the AI -- to remember the skeleton. Idempotent and
non-destructive: it creates missing folders/files and wires the app.module only
if not already wired. It NEVER deletes or overwrites existing files.

Usage:
    build.py --instance <name> --module-name <kebab> --supradomain <group>

Exit 0 on success / 1 on an invalid condition of entry (it does not guess).
"""
import argparse, os, re, sys

# Canonical OMA module skeleton. Every directory except the module root and
# the non-empty file dirs gets a .gitkeep so empty architecture folders survive
# git (git does not track empty directories).
SKELETON_DIRS = [
    "domain/entities",
    "domain/errors",
    "domain/events",
    "domain/enums",
    "domain/types",
    "domain/ports",
    "application/use-cases",
    "infrastructure/http/controllers",
    "infrastructure/http/dto",
    "__tests__/unit",
    "__tests__/e2e",
    "docs/en",
    "docs/es",
]

INSTANCES = {
    "akuri-back": "/media/alfred/PROJECTS1/AKURI/AKURI-MARKET/03-REPOS/akuri-market-monorepo/akuri-back",
    "akuri-market-backend": "/media/alfred/PROJECTS1/AKURI/AKURI-MARKET/03-REPOS/akuri-market-monorepo/akuri-market-backend",
}

SUPRA = ["core-services", "support-services", "business-domains", "business-operation",
         "business-workflow", "platform-services", "role-services", "business-gap",
         "business-intelligence"]


def resolve_instance(name):
    root = INSTANCES.get(name)
    if not root:
        return None
    return root if os.path.isdir(root) and os.path.isfile(os.path.join(root, "src", "main.ts")) else None


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def kebab_to_class(name):
    return "".join(part.capitalize() for part in name.split("-")) + "Module"


def kebab_to_controller(name):
    return "".join(part.capitalize() for part in name.split("-")) + "Controller"


def ensure_gitkeep(directory):
    """Create the directory if absent and drop a .gitkeep inside it."""
    os.makedirs(directory, exist_ok=True)
    gk = os.path.join(directory, ".gitkeep")
    if not os.path.exists(gk):
        with open(gk, "w") as f:
            f.write("")  # placeholder to persist the empty folder in git
        return True
    return False


def ensure_file(path, content):
    if os.path.exists(path):
        return False
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w") as f:
        f.write(content)
    return True


def wire_module(root, instance, module_dir_name, supradomain):
    """Register <name>.<module> in the instance's src/app.module.ts (idempotent).

    Idempotence is checked by FULL import path (routing to the correct
    supradomain), NOT just the module class name — so a same-name module in a
    different supradomain never produces a wrong or duplicate wiring."""
    app_module = os.path.join(root, "src", "app.module.ts")
    if not os.path.isfile(app_module):
        return False, "app.module.ts not found at %s" % app_module
    with open(app_module) as f:
        text = f.read()
    rel = "modules/%s/%s/%s.module" % (supradomain, module_dir_name, module_dir_name)
    class_name = kebab_to_class(module_dir_name)
    import_line = "import { %s } from './%s';" % (class_name, rel)
    # Idempotent ONLY if the full correct path is already wired.
    if "import { %s } from './%s'" % (class_name, rel) in text \
       and class_name in text.split("imports: [", 1)[1]:
        return True, "already wired (correct path)"
    # If a DIFFERENT module of the same class name exists elsewhere, do not touch
    # it (uniqueness is instance-wide); this build just won't re-wire a wrong one.
    if "import { %s }" % class_name in text:
        return False, "WARNING: conflicting %s import exists; fix it manually" % class_name
    # Insert import after the last import line, then append to imports[].
    lines = text.splitlines(keepends=True)
    last_import_idx = max(i for i, l in enumerate(lines) if l.strip().startswith("import "))
    last_import_end = last_import_idx + 1
    imports_block = re.search(r"imports:\s*\[([^\]]*)\]", text, re.DOTALL)
    if not imports_block:
        return False, "could not locate imports[] in app.module.ts"
    inner = imports_block.group(1)
    new_inner = inner.rstrip()
    new_inner = new_inner + (",\n  " if new_inner.strip() else "") + kebab_to_class(module_dir_name) + "\n  "
    new_text = text[:imports_block.start(1)] + new_inner + text[imports_block.end(1):]
    lines = new_text.splitlines(keepends=True)
    last_import_end = max(i for i, l in enumerate(lines) if l.strip().startswith("import ")) + 1
    new_lines = lines[:last_import_end] + [import_line + "\n"] + lines[last_import_end:]
    with open(app_module, "w") as f:
        f.write("".join(new_lines))
    return True, "wired (%s)" % import_line


def main():
    ap = argparse.ArgumentParser(description="Deterministic OMA module builder")
    ap.add_argument("--instance", required=True)
    ap.add_argument("--module-name", required=True)
    ap.add_argument("--supradomain", required=True)
    args = ap.parse_args()

    # --- conditions of entry (verified, never guessed) ---
    root = resolve_instance(args.instance)
    if not root:
        print("FAIL: unknown or non-bootable instance '%s'" % args.instance)
        return 1
    if not valid_kebab(args.module_name):
        print("FAIL: module name '%s' is not kebab-case" % args.module_name)
        return 1
    if args.supradomain not in SUPRA:
        print("FAIL: supradomain '%s' not in %s" % (args.supradomain, ", ".join(SUPRA)))
        return 1

    mod_root = os.path.join(root, "src", "modules", args.supradomain, args.module_name)

    made = []
    # 1. Skeleton dirs + .gitkeep
    for d in SKELETON_DIRS:
        full = os.path.join(mod_root, d)
        if ensure_gitkeep(full):
            made.append("dir/.gitkeep: %s" % d)

    # 2. Module file (idempotent)
    module_file = os.path.join(mod_root, "%s.module.ts" % args.module_name)
    controller_rel = "infrastructure/http/controllers/%s.controller" % args.module_name
    module_ts = (
        "import { Module } from '@nestjs/common';\n"
        "import { %s } from './%s';\n\n"
        "@Module({\n  controllers: [%s],\n  providers: [],\n})\n"
        "export class %s {}\n" % (
            kebab_to_controller(args.module_name), controller_rel,
            kebab_to_controller(args.module_name), kebab_to_class(args.module_name)))
    if ensure_file(module_file, module_ts):
        made.append("module: %s.module.ts" % args.module_name)

    # 3. Minimal controller (idempotent)
    controller_file = os.path.join(mod_root, controller_rel + ".ts")
    controller_ts = (
        "import { Controller, Get } from '@nestjs/common';\n\n"
        "@Controller('%s')\n"
        "export class %s {\n"
        "  @Get()\n"
        "  ping(): { ok: boolean; module: string } {\n"
        "    return { ok: true, module: '%s' };\n"
        "  }\n"
        "}\n" % (args.module_name, kebab_to_controller(args.module_name), args.module_name))
    if ensure_file(controller_file, controller_ts):
        made.append("controller: %s.controller.ts" % args.module_name)

    # 4. Wire into app.module (idempotent)
    wired, note = wire_module(root, args.module_name, args.module_name, args.supradomain)
    made.append("wire: %s" % note)

    if not made:
        print("PASS: module '%s/%s' already conformant, nothing to do" % (args.supradomain, args.module_name))
    else:
        for m in made:
            print("made:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())