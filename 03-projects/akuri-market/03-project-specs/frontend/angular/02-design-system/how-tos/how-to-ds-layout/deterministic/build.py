#!/usr/bin/env python3
"""Deterministic BUILDER for how-to-ds-layout — ENGINEERING.

Builds ONE outside-in layout primitive (ds-layout / ds-container / ds-row /
ds-section / ds-subsection) under src/shared/design/components/layout/ (the
layout CATEGORY inside components) and exports it in the category barrel.
Idempotent, non-destructive. Styling uses design tokens + Tailwind
(no SCSS). Universal 'ds-' prefix, no product names (ds-tokens-universal).

Usage:
    build.py --root <monorepo-root> --instance <kebab-name> --primitive <kind> [--role <role>]

Exit 0 on success / 1 on an invalid condition of entry.
"""
import argparse, os, re, sys

PRIMITIVES = {"layout", "container", "row", "section", "subsection"}
CONTAINER_ROLES = {"header", "body", "footer", "aside"}


def valid_kebab(name):
    return bool(re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name or ""))


def main():
    ap = argparse.ArgumentParser(description="Deterministic builder")
    ap.add_argument("--root", required=True)
    ap.add_argument("--instance", required=True, help="the instance under the root (decided by the orchestrator — how-tos never assume an instance)")
    ap.add_argument("--primitive", required=True)
    ap.add_argument("--role", help="container role (header|body|footer|aside) — REQUIRED when --primitive container; input data, never defaulted")
    ap.add_argument("--app-root", required=True,
                help="relative path from the instance root to its app-shell where core/modules/shared and app.routes.ts live (e.g. 'src/app'); decided by the orchestrator, never defaulted")
    args = ap.parse_args()


    root = os.path.abspath(args.root)
    target = os.path.join(root, args.instance)
    app_root_path = os.path.join(target, args.app_root)
    src_root_path = os.path.join(target, os.path.dirname(args.app_root))

    if not os.path.isfile(os.path.join(target, "angular.json")):
        print("FAIL: workspace '%s' not bootstrapped (no angular.json)" % target)
        return 1
    if not valid_kebab(args.instance):
        print("FAIL: instance name '%s' is not kebab-case" % args.instance)
        return 1
    kind = args.primitive
    if kind not in PRIMITIVES:
        print("FAIL: primitive '%s' unknown; valid: %s" % (kind, ", ".join(sorted(PRIMITIVES))))
        return 1
    if kind == "container" and args.role and args.role not in CONTAINER_ROLES:
        print("FAIL: role '%s' invalid; valid: %s" % (args.role, ", ".join(sorted(CONTAINER_ROLES))))
        return 1
    if kind == "container" and not args.role:
        print("FAIL: container primitive requires --role (header|body|footer|aside) — the builder never guesses the role")
        return 1

    layout_dir = os.path.join(app_root_path, "shared", "design", "components", "layout")
    barrel = os.path.join(layout_dir, "index.ts")
    if not os.path.isfile(barrel):
        print("FAIL: design-system skeleton missing; components/layout/index.ts absent; run how-to-ds-create first")
        return 1

    file_stem = "ds-%s" % kind
    sel = "ds-%s" % kind
    cls = "Ds%sComponent" % "".join(p.capitalize() for p in kind.split("-"))
    role_line = ""
    if kind == "container":
        role_line = "  readonly role = input<'header' | 'body' | 'footer' | 'aside'>('%s');\n" % args.role
    if kind == "section":
        role_line = "  readonly withSubsections = input(false);\n"

    comp = (
        "import { ChangeDetectionStrategy, Component, input } from '@angular/core';\n\n"
        "@Component({\n"
        "  selector: '%s',\n"
        "  standalone: true,\n"
        "  template: `<ng-content/>`,\n"
        "  styles: `:host { display: block; font-family: var(--ds-font-sans); }`,\n"
        "  changeDetection: ChangeDetectionStrategy.OnPush,\n"
        "})\n"
        "export class %s {\n"
        "%s"
        "}\n" % (sel, cls, role_line)
    )

    path = os.path.join(layout_dir, file_stem + ".ts")
    made = []
    if os.path.exists(path):
        print("PASS: primitive '%s' already exists, nothing to do" % kind)
        return 0
    with open(path, "w") as f:
        f.write(comp)
    made.append("components/layout/%s.ts" % file_stem)

    with open(barrel) as f:
        bt = f.read()
    line = "export * from './%s';\n" % file_stem
    if line not in bt:
        with open(barrel, "a") as f:
            f.write(line)
        made.append("components/layout/index.ts: export %s" % file_stem)

    for m in made:
        print("made:", m)
    return 0


if __name__ == "__main__":
    sys.exit(main())